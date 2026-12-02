@file:OptIn(ExperimentalStdlibApi::class)
package bench.openid4vp.runtime

import java.lang.reflect.Proxy
import java.net.URI
import java.net.URL
import java.time.*
import java.security.SecureRandom
import java.util.concurrent.ConcurrentHashMap
import java.util.concurrent.atomic.AtomicInteger
import kotlin.reflect.*
import kotlin.reflect.full.*
import kotlin.reflect.jvm.*
import kotlinx.coroutines.*
import kotlinx.serialization.json.*
import io.ktor.client.*
import io.ktor.client.engine.cio.*
import io.ktor.client.engine.mock.*
import io.ktor.client.plugins.contentnegotiation.*
import io.ktor.serialization.kotlinx.json.*
import io.ktor.http.*
import com.nimbusds.jose.*
import com.nimbusds.jose.jwk.*

class ApiCall(val id: String, val title: String, val signature: String, val source: String, val parameters: String, val run: suspend (Inputs) -> Any?)
object Values {
    private val next = AtomicInteger()
    val objects = ConcurrentHashMap<String, Any>()
    fun store(value: Any?): String {
        if (value == null) return "null"
        if (value is Result<*>) return store(value.getOrThrow())
        val id = "@${next.incrementAndGet()}"
        objects[id] = value
        val text = runCatching { value.toString() }.getOrDefault(value.javaClass.name)
        val children = when(value) {
            is Pair<*,*> -> "\nfirst = ${store(value.first)}\nsecond = ${store(value.second)}"
            is List<*> -> value.take(20).mapIndexed { n,v -> "[$n] = ${store(v)}" }.joinToString("\n",prefix="\n")
            else -> ""
        }
        return "$id : ${value.javaClass.name}\n$text$children"
    }
}
class Inputs(val args: JsonObject) {
    inline fun <reified T> value(name: String): T = decode(typeOf<T>(), args[name], name) as T
    inline fun <reified T> callback(name: String): T = decode(typeOf<T>(), (args[name] as? JsonObject)?.get("\$return"), name) as T
    @Suppress("UNCHECKED_CAST")
    fun <F : Any> callbackOr(name: String, fixture: F): F {
        val id = (args[name] as? JsonObject)?.get("\$ref")?.jsonPrimitive?.content ?: return fixture
        return (Values.objects[id] ?: error("Unknown callback reference $id")) as F
    }
    inline fun <reified T> values(name: String): List<T> = (args[name] as? JsonArray ?: JsonArray(emptyList())).map { decode(typeOf<T>(),it,name) as T }
}
fun decode(type: KType, json: JsonElement?, label: String, depth: Int = 0): Any? {
    require(depth < 16) { "Input nesting too deep at $label. Use an object reference from an earlier API call." }
    if (json is JsonObject && json["\$ref"] != null) {
        val id = json.getValue("\$ref").jsonPrimitive.content
        val value = Values.objects[id] ?: error("Unknown object reference $id")
        val klass = type.classifier as? KClass<*>
        require(klass == null || klass.isInstance(value)) { "$id has type ${value.javaClass.name}, expected $type" }
        return value
    }
    if ((json == null || json == JsonNull) && type.isMarkedNullable) return null
    val k = type.classifier as? KClass<*> ?: error("Unresolved generic type $type")
    val text = (json as? JsonPrimitive)?.contentOrNull
    return when(k) {
        String::class -> text ?: ""
        Char::class -> text?.firstOrNull() ?: 'a'
        Boolean::class -> text?.toBooleanStrictOrNull() ?: false
        Int::class -> text?.toIntOrNull() ?: 1
        Long::class -> text?.toLongOrNull() ?: 1L
        Short::class -> text?.toShortOrNull() ?: 1.toShort()
        Byte::class -> text?.toByteOrNull() ?: 1.toByte()
        Double::class -> text?.toDoubleOrNull() ?: 1.0
        Float::class -> text?.toFloatOrNull() ?: 1f
        Unit::class -> Unit
        Any::class -> json ?: JsonNull
        JsonElement::class -> json ?: JsonNull
        JsonObject::class -> json as? JsonObject ?: JsonObject(emptyMap())
        JsonArray::class -> json as? JsonArray ?: JsonArray(emptyList())
        JsonPrimitive::class -> json as? JsonPrimitive ?: JsonPrimitive("")
        URI::class -> URI(text ?: "https://issuer.example")
        URL::class -> URL(text ?: "https://issuer.example")
        Instant::class -> if(text == null) Instant.now() else Instant.parse(text)
        Duration::class -> Duration.parse(text ?: "PT5M")
        Clock::class -> if(text == null) Clock.systemUTC() else Clock.fixed(Instant.parse(text), ZoneOffset.UTC)
        SecureRandom::class -> SecureRandom()
        ByteArray::class -> if(text == null) byteArrayOf() else java.util.Base64.getUrlDecoder().decode(text)
        HttpClient::class -> {
            val obj = json as? JsonObject
            val responses = obj?.get("responses") as? JsonObject
            if(responses == null) HttpClient(CIO) { install(ContentNegotiation) { json(Json { ignoreUnknownKeys=true }) }; expectSuccess=false }
            else HttpClient(MockEngine { request ->
                val response = responses[request.url.toString()]?.jsonObject ?: error("No mock response for ${request.url}")
                respond(response["body"]?.jsonPrimitive?.content ?: "{}", HttpStatusCode.fromValue(response["status"]?.jsonPrimitive?.int ?: 200), headersOf(HttpHeaders.ContentType,"application/json"))
            }) { install(ContentNegotiation) { json(Json { ignoreUnknownKeys=true }) } }
        }
        JWSAlgorithm::class -> JWSAlgorithm.parse(text ?: "ES256")
        JWEAlgorithm::class -> JWEAlgorithm.parse(text ?: "ECDH-ES")
        EncryptionMethod::class -> EncryptionMethod.parse(text ?: "A256GCM")
        JWKSet::class -> JWKSet.parse(text ?: json?.toString() ?: error("Supply a JWK set JSON object for $label"))
        JWK::class, ECKey::class, RSAKey::class, OctetKeyPair::class, OctetSequenceKey::class -> JWK.parse(text ?: json?.toString() ?: error("Supply a JWK JSON object for $label"))
        List::class, Collection::class, Iterable::class, Set::class -> {
            val itemType = type.arguments.firstOrNull()?.type ?: typeOf<String>()
            val values = (json as? JsonArray ?: JsonArray(emptyList())).map { decode(itemType,it,label,depth+1) }
            if(k == Set::class) values.toSet() else values
        }
        Map::class -> {
            val kt = type.arguments.getOrNull(0)?.type ?: typeOf<String>()
            val vt = type.arguments.getOrNull(1)?.type ?: typeOf<String>()
            (json as? JsonObject ?: JsonObject(emptyMap())).map { (key,value) -> decode(kt,JsonPrimitive(key),label,depth+1) to decode(vt,value,label,depth+1) }.toMap()
        }
        Pair::class -> {
            val a=json as? JsonArray ?: error("$label expects [first, second]")
            Pair(decode(type.arguments[0].type!!,a[0],label,depth+1),decode(type.arguments[1].type!!,a[1],label,depth+1))
        }
        else -> {
            k.objectInstance?.let { return it }
            if(k.java.isEnum) return k.java.enumConstants.firstOrNull { (it as Enum<*>).name == text } ?: k.java.enumConstants.first()
            val obj=json as? JsonObject ?: JsonObject(emptyMap())
            if(obj["\$type"] != null) {
                val requested=obj.getValue("\$type").jsonPrimitive.content
                val selected=TypeCatalog.types[requested] ?: error("Unknown public type $requested; select a type from the catalog")
                require(k.java.isAssignableFrom(selected.java)) { "$requested is not a $type" }
                return decode(selected.createType(selected.typeParameters.map { KTypeProjection.STAR }),JsonObject(obj.filterKeys { it != "\$type" }),label,depth+1)
            }
            if(k.java.isInterface) {
                require(obj["\$return"] != null) { "$label is interface $type. Supply an existing {\"\$ref\":\"@1\"}, a concrete \$type, or {\"\$return\":...} for a callback." }
                return Proxy.newProxyInstance(k.java.classLoader,arrayOf(k.java)) { proxy,method,params ->
                    when(method.name) {
                        "toString" -> "Callback<$type>"
                        "hashCode" -> System.identityHashCode(proxy)
                        "equals" -> proxy === params?.firstOrNull()
                        else -> decode(method.kotlinFunction?.returnType ?: typeOf<Any?>(),obj["\$return"],label,depth+1)
                    }
                }
            }
            if(k.qualifiedName?.startsWith("kotlin.Function") == true) error("$label expects a callable object reference")
            val ctor = k.constructors.filter { it.visibility==KVisibility.PUBLIC }.minByOrNull { c -> c.parameters.count { !it.isOptional } }
                ?: error("$label: $type needs a factory result object reference or concrete \$type")
            val bindings=ctor.parameters.filter { !it.isOptional || obj.containsKey(it.name) }.associateWith { p -> decode(p.type,obj[p.name],"$label.${p.name}",depth+1) }
            ctor.callBy(bindings)
        }
    }
}
