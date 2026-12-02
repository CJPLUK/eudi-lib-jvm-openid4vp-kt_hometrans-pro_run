package bench.openid4vp.ui

import android.app.Activity
import android.os.Bundle
import android.content.Intent
import android.graphics.Color
import android.text.Editable
import android.text.TextWatcher
import android.view.View
import android.widget.*
import bench.openid4vp.runtime.*
import kotlinx.coroutines.*
import kotlinx.serialization.KSerializer
import kotlinx.serialization.json.*

open class BenchActivity : Activity() {
    override fun setContentView(view: View) {
        val left=view.paddingLeft; val top=view.paddingTop; val right=view.paddingRight; val bottom=view.paddingBottom
        view.setOnApplyWindowInsetsListener { v, insets ->
            v.setPadding(left+insets.systemWindowInsetLeft,top+insets.systemWindowInsetTop,right+insets.systemWindowInsetRight,bottom+insets.systemWindowInsetBottom)
            insets.consumeSystemWindowInsets()
        }
        super.setContentView(view)
        view.requestApplyInsets()
    }
    fun column(): LinearLayout = LinearLayout(this).also { it.orientation=LinearLayout.VERTICAL; it.setPadding(24,16,24,24) }
    fun label(text: String): TextView = TextView(this).also { it.text=text;it.textSize=16f;it.setTextIsSelectable(true);it.setPadding(0,10,0,10) }
}
class MainActivity : BenchActivity() {
    override fun onCreate(state: Bundle?) {
        super.onCreate(state)
        title = if(packageName.endsWith("openid4vp")) "EUDI OpenID4VP API 测试" else "EUDI OpenID4VCI API 测试"
        val root=column()
        root.addView(label(title.toString()).also { it.textSize=22f; it.setTextColor(Color.BLACK) })
        root.addView(label("每个按钮调用对应的真实公开 API。输入支持 JSON；前次调用产生的 @编号可通过 {\"\$ref\":\"@1\"} 传入。网络请求只在点击相关 API 后执行。"))
        val preferences = getSharedPreferences("catalog", MODE_PRIVATE)
        if (!preferences.contains("search_query")) {
            preferences.edit().putString("search_query", "").commit()
        }
        val search = EditText(this).apply {
            hint = "搜索类型、方法或 API 编号"
            isSingleLine = true
            setText(preferences.getString("search_query", ""))
            setSelection(length())
        }
        root.addView(search)
        val count=label("");root.addView(count)
        val scroll=ScrollView(this);val list=column();scroll.addView(list);root.addView(scroll,LinearLayout.LayoutParams(-1,0,1f))
        fun refresh() {
            list.removeAllViews()
            val filter=search.text.toString()
            val entries=Catalog.all.filter { it.title.contains(filter,true) || it.id.contains(filter,true) }
            count.text="公开可调用项：${Catalog.all.size}；当前显示：${entries.size}"
            entries.forEach { api ->
                list.addView(Button(this).also { button ->
                    button.text="${api.title}\n${api.id}"
                    button.isAllCaps=false
                    button.setOnClickListener {
                        startActivity(Intent(this, ApiActivity::class.java).putExtra("api_id",api.id))
                    }
                })
            }
        }
        search.addTextChangedListener(object : TextWatcher {
            override fun beforeTextChanged(s: CharSequence?, start: Int, count: Int, after: Int) = Unit
            override fun onTextChanged(s: CharSequence?, start: Int, before: Int, count: Int) = Unit
            override fun afterTextChanged(s: Editable?) {
                preferences.edit().putString("search_query", s?.toString().orEmpty()).apply()
                refresh()
            }
        })
        setContentView(root);refresh()
    }
}
class ApiActivity : BenchActivity() {
    private val scope=CoroutineScope(SupervisorJob()+Dispatchers.Main)
    private val prettyJson = Json { prettyPrint = true }
    override fun onDestroy() { scope.cancel();super.onDestroy() }
    override fun onCreate(state:Bundle?) {
        super.onCreate(state)
        val id=intent.getStringExtra("api_id") ?: return finish()
        val api=Catalog.all.single { it.id==id };title=api.title
        val scroll=ScrollView(this);val root=column();scroll.addView(root)
        root.addView(label(api.title));root.addView(label(api.signature));root.addView(label("源码：${api.source}"))
        val types=Json.parseToJsonElement(api.parameters).jsonObject
        root.addView(label("参数与类型：\n"+types.entries.joinToString("\n") { "${it.key}: ${it.value.jsonPrimitive.content}" }))
        val sample=buildJsonObject { for((key,t) in types) {
            val type=t.jsonPrimitive.content
            put(key,when {
                key=="_receiver" || key=="_extension" -> buildJsonObject { put("\$ref","@1") }
                type.trim().endsWith('?') -> JsonNull
                type.startsWith("String") -> JsonPrimitive("")
                type.startsWith("Boolean") -> JsonPrimitive(false)
                type.startsWith("Int") || type.startsWith("Long") -> JsonPrimitive(1)
                type.startsWith("List") || type.startsWith("Set") || type.startsWith("Collection") -> JsonArray(emptyList())
                else -> JsonObject(emptyMap())
            })
        }}
        val input=EditText(this).also { it.setText(prettyJson.encodeToString(JsonObject.serializer(),sample));it.minLines=5;it.gravity=48;it.setHorizontallyScrolling(false) }
        root.addView(input)
        val serializerFactory = api.title.endsWith(".serializer()")
        if (serializerFactory) {
            root.addView(label("填入 {\"json\": <样本>} 可查看编码结果和往返后的 JSON。输入 {} 返回序列化器引用。"))
        }
        root.addView(label("复杂参数可填构造器字段；接口可填 {\"\$type\":\"完整具体类型名\", ...字段} 或现有对象引用。省略的可选构造参数使用库默认值。HTTP 客户端默认使用真实网络；填写 responses 可指定可复现的模拟响应。"))
        val run=Button(this).also { it.text="运行 ${api.title}";it.isAllCaps=false };root.addView(run)
        val output=label("");root.addView(output)
        run.setOnClickListener {
            run.isEnabled=false;output.text="运行中…"
            scope.launch {
                try {
                    val args=Json.parseToJsonElement(input.text.toString()).jsonObject
                    val result = withContext(Dispatchers.IO) {
                        withTimeout(30000) {
                            val value = api.run(Inputs(args))
                            val sample = if (serializerFactory) args["json"] else null
                            if (sample != null && value is KSerializer<*>) {
                                renderSerializerRoundTrip(value, sample)
                            } else {
                                Values.store(value)
                            }
                        }
                    }
                    output.text="调用完成\n$result"
                } catch(e:Throwable) {
                    if(e is CancellationException && e !is TimeoutCancellationException) throw e
                    output.text="调用失败：${e.javaClass.name}\n${e.cause?.message ?: e.message}\n${e.stackTrace.take(8).joinToString("\n")}"
                } finally { run.isEnabled=true }
            }
        }
        setContentView(scroll)
    }

    @Suppress("UNCHECKED_CAST")
    private fun renderSerializerRoundTrip(serializer: KSerializer<*>, sample: JsonElement): String {
        val codec = serializer as KSerializer<Any?>
        val decoded = Json.decodeFromJsonElement(codec, sample)
        val encoded = Json.encodeToJsonElement(codec, decoded)
        val roundTripped = Json.decodeFromJsonElement(codec, encoded)
        val result = buildJsonObject {
            put("encoded", encoded)
            put("roundTrip", Json.encodeToJsonElement(codec, roundTripped))
        }
        return prettyJson.encodeToString(JsonObject.serializer(), result)
    }
}
