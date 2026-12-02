[Chinese original](ApiWorkbench.md) · [English document index](../../../../../../DOCUMENTS.en.md)

# ApiWorkbench

## Responsibility

Provide a real public API test workbench for OpenID4VP: on the home page, filter the catalog by title or ID and click to open details; the details page displays the signature, source, and parameter types, accepts JSON to invoke the corresponding library operation, and displays real returned object references, serialization round-trip results, or errors. Catalog search text is saved across launches, while call object references are retained only in process memory. Evidence: `vpapp/src/main/kotlin/Activities.kt:31`, `:38`, `:55`, `:62`, `:82`, `:118`, `:137`; `vpapp/src/main/kotlin/Runtime.kt:26`, `:29`; `vpapp/src/main/kotlin/Catalog.kt:2`.

## Components

- `bench.openid4vp.ui::BenchActivity`
- `bench.openid4vp.ui::MainActivity`
- `bench.openid4vp.ui::ApiActivity`
- `eu.europa.ec.eudi.openid4vp::BenchBindings0`
- `eu.europa.ec.eudi.openid4vp::BenchBindings1`
- `eu.europa.ec.eudi.openid4vp.internal::BenchBindings10`
- `eu.europa.ec.eudi.openid4vp.internal.request::BenchBindings11`
- `eu.europa.ec.eudi.openid4vp::BenchBindings2`
- `eu.europa.ec.eudi.openid4vp::BenchBindings3`
- `eu.europa.ec.eudi.openid4vp::BenchBindings4`
- `eu.europa.ec.eudi.openid4vp::BenchBindings5`
- `eu.europa.ec.eudi.openid4vp::BenchBindings6`
- `eu.europa.ec.eudi.openid4vp::BenchBindings7`
- `eu.europa.ec.eudi.openid4vp.dcql::BenchBindings8`
- `eu.europa.ec.eudi.openid4vp.dcql::BenchBindings9`
- `bench.openid4vp.runtime::Catalog`
- `bench.openid4vp.runtime::ApiCall`
- `bench.openid4vp.runtime::Values`
- `bench.openid4vp.runtime::Inputs`
- `bench.openid4vp.runtime::TypeCatalog`
- `bench.openid4vp.ui::MainActivity::onCreate::refresh`
- `bench.openid4vp.ui::MainActivity::onCreate::beforeTextChanged`
- `bench.openid4vp.ui::MainActivity::onCreate::onTextChanged`
- `bench.openid4vp.ui::MainActivity::onCreate::afterTextChanged`
- `bench.openid4vp.runtime::decode`
- `bench.openid4vp.ui::BenchActivity::setContentView`
- `bench.openid4vp.ui::BenchActivity::column`
- `bench.openid4vp.ui::BenchActivity::label`
- `bench.openid4vp.ui::MainActivity::onCreate`
- `bench.openid4vp.ui::ApiActivity::onDestroy`
- `bench.openid4vp.ui::ApiActivity::onCreate`
- `bench.openid4vp.ui::ApiActivity::renderSerializerRoundTrip`
- `eu.europa.ec.eudi.openid4vp::BenchBindings0::calls`
- `eu.europa.ec.eudi.openid4vp::BenchBindings1::calls`
- `eu.europa.ec.eudi.openid4vp.internal::BenchBindings10::calls`
- `eu.europa.ec.eudi.openid4vp.internal.request::BenchBindings11::calls`
- `eu.europa.ec.eudi.openid4vp::BenchBindings2::calls`
- `eu.europa.ec.eudi.openid4vp::BenchBindings3::calls`
- `eu.europa.ec.eudi.openid4vp::BenchBindings4::calls`
- `eu.europa.ec.eudi.openid4vp::BenchBindings5::calls`
- `eu.europa.ec.eudi.openid4vp::BenchBindings6::calls`
- `eu.europa.ec.eudi.openid4vp::BenchBindings7::calls`
- `eu.europa.ec.eudi.openid4vp.dcql::BenchBindings8::calls`
- `eu.europa.ec.eudi.openid4vp.dcql::BenchBindings9::calls`
- `bench.openid4vp.runtime::Values::store`
- `bench.openid4vp.runtime::Inputs::value`
- `bench.openid4vp.runtime::Inputs::callback`
- `bench.openid4vp.runtime::Inputs::callbackOr`
- `bench.openid4vp.runtime::Inputs::values`

## Key interactions

- The catalog entry buttons in `MainActivity` use `api_id` to open `ApiActivity`; the source, destination, and trigger are documented in `vpapp/src/main/kotlin/Activities.kt:52`, `:58`, `:61`, and `:62`. The HomeGraph callees of `ApiActivity.onCreate` include `Inputs`, `Values.store`, and `renderSerializerRoundTrip` (corresponding to `Runtime.kt:43`, `:29`, and `Activities.kt:137`).
- `Catalog.all` combines 12 `BenchBindings*.calls()` (`vpapp/src/main/kotlin/Catalog.kt:2`); each `ApiCall` retains an executable closure (`Runtime.kt:25`). For example, the `openid4vp_1` closure actually constructs `Client.Preregistered`, and `openid4vp_2` reads `clientId` from the real receiver object; catalog metadata or fixed results must not be used as substitutes (`BenchBindings0.kt:19`, `:20`).
- Input types, existing object references, and callbacks are parsed through `Inputs.value` / `values` / `callback` / `callbackOr` and `decode`; `callbackOr` uses a fixture when no reference is supplied, and unknown references fail (`Runtime.kt:43`—`:54`). This runtime is shared by the details page and individual bindings; HomeGraph callers also lists test callers, so test nodes in the call graph serve only as call evidence and must not be treated as product functionality (`Runtime.kt:43`, per-component appendix).
- The `ApiActivity` execution closure uses a coroutine and a 30-second timeout, and is canceled on destruction; successful results are passed to `Values.store` or through a serialization round trip; exceptions display an error and restore the button (`Activities.kt:79`—`:81`, `:110`—`:133`, `:137`).

## Evidence

### Preferences conflict resolved by implementation

The static inspection marks `storage_presence.preferences` as false, but HomeGraph's source summary for `MainActivity` explicitly shows `getSharedPreferences("catalog", MODE_PRIVATE)` (`Activities.kt:38`), reads `SEARCH_QUERY` (`:39`), whose constant value is `search_query` (`:29`), writes an empty string when initially absent (`:40`—`:41`), persists the current text when input changes (`:70`—`:71`), and restores the text and cursor on the next launch (`:43`—`:47`). There is actually one `catalog` store and one String key `search_query`; the UI's actual default is an empty string, while the underlying read uses null as the missing-value sentinel. Preserve this actual behavior; do not generate a conclusion of “no preference storage” based on false. The inspection was not edited.

### Per-component HomeGraph evidence

The following is the native per-component output from this read-only query; explore, callers, callees, and impact were run for every component. HomeGraph text matching may include symbols with the same name and test calls; facts are determined by named source anchors.

#### `bench.openid4vp.ui::BenchActivity`

##### explore (exit 0)

```text
HomeGraph project root: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r01`
Paths below are repo-relative to that root. Pass them to Read/Grep as-is, or join as `<root>/<relative>` (use `/`). Do not invent experiment/result directory prefixes.

**Exploration: bench.openid4vp.ui::BenchActivity**

> **Coarse locate complete.** Treat Source + trail as already Read for these symbols. Answer from them; Avoid duplicate reads of unchanged ranges; ONE narrow Grep is OK only for residual literals / unindexed wiring — not a repo-wide storm.

Local-symbol focus: **1** seed(s) — compact explore (definition + edge trail, no related-file dump).

**Text usage sites** (no call-edge indexed for these names — scanned in-repo)

- `ui` — vpapp/src/main/kotlin/Activities.kt:1  `package bench.openid4vp.ui`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:1  `package bench.openid4vp.ui`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:11  `import bench.openid4vp.runtime.*`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:34  `title = if(packageName.endsWith("openid4vp")) "EUDI OpenID4VP API Test" else "EUDI OpenID4VCI API Test"`
- `BenchActivity` — vpapp/src/main/kotlin/Activities.kt:31  `class MainActivity : BenchActivity() {`
- `BenchActivity` — vpapp/src/main/kotlin/Activities.kt:78  `class ApiActivity : BenchActivity() {`

> These lines are the in-repo **call/filter sites** for the named member. use the evidence shown from them + Source — Avoid duplicate reads of unchanged ranges;

**Source digests**

> The displayed source ranges are available as evidence. Inspect omitted ranges or changed files when needed; avoid repeating unchanged ranges.

**`vpapp/src/main/kotlin/Activities.kt`** — BenchActivity(class)
```kotlin

14	import kotlinx.serialization.json.*
15	
16	open class BenchActivity : Activity() {
17	    override fun setContentView(view: View) {
18	        val left=view.paddingLeft; val top=view.paddingTop; val right=view.paddingRight; val bottom=view.paddingBottom
19	        view.setOnApplyWindowInsetsListener { v, insets ->
20	            v.setPadding(left+insets.systemWindowInsetLeft,top+insets.systemWindowInsetTop,right+insets.systemWindowInsetRight,bottom+insets.systemWindowInsetBottom)
21	            insets.consumeSystemWindowInsets()
22	        }
23	        super.setContentView(view)
24	        view.requestApplyInsets()
25	    }
26	    fun column(): LinearLayout = LinearLayout(this).also { it.orientation=LinearLayout.VERTICAL; it.setPadding(24,16,24,24) }
27	    fun label(text: String): TextView = TextView(this).also { it.text=text;it.textSize=16f;it.setTextIsSelectable(true);it.setPadding(0,10,0,10) }
28	}
29	private const val SEARCH_QUERY = "search_query"
30	
```

---
> **Compact local explore complete — use the evidence shown.** Avoid duplicate reads of unchanged ranges;


HomeGraph status=full — complete and up to date.

```

##### callers (exit 0)

```text

Callers of "bench.openid4vp.ui::BenchActivity" (2):

method      onCreate
  vpapp/src/main/kotlin/Activities.kt:32

method      onCreate
  vpapp/src/main/kotlin/Activities.kt:82


```

##### callees (exit 0)

```text
ℹ No callees found for "bench.openid4vp.ui::BenchActivity"

```

##### impact (exit 0)

```text

Impact of changing "bench.openid4vp.ui::BenchActivity" — 3 affected symbols:

vpapp/src/main/kotlin/Activities.kt
  method      setContentView:17
  method      onCreate:32
  method      onCreate:82


```

#### `bench.openid4vp.ui::MainActivity`

##### explore (exit 0)

```text
HomeGraph project root: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r01`
Paths below are repo-relative to that root. Pass them to Read/Grep as-is, or join as `<root>/<relative>` (use `/`). Do not invent experiment/result directory prefixes.

**Exploration: bench.openid4vp.ui::MainActivity**

> **Coarse locate complete.** Treat Source + trail as already Read for these symbols. Answer from them; Avoid duplicate reads of unchanged ranges; ONE narrow Grep is OK only for residual literals / unindexed wiring — not a repo-wide storm.

Local-symbol focus: **1** seed(s) — compact explore (definition + edge trail, no related-file dump).

**Blast radius — what depends on these (update/verify before editing)**

- `MainActivity` (vpapp/src/main/kotlin/Activities.kt:31) — 1 caller; tests: `vpapp/src/androidTest/kotlin/bench/tests/ButtonInstrumentedTest.kt`

**Call / use trail**

- `MainActivity` (class) — vpapp/src/main/kotlin/Activities.kt:31
  ← used by `bench.tests` (namespace) — vpapp/src/androidTest/kotlin/bench/tests/ButtonInstrumentedTest.kt:1

> Prefer these call/use sites + Source below. Avoid duplicate reads of unchanged ranges; ONE narrow Grep only for residual unindexed wiring.

**Text usage sites** (no call-edge indexed for these names — scanned in-repo)

- `ui` — vpapp/src/main/kotlin/Activities.kt:1  `package bench.openid4vp.ui`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:1  `package bench.openid4vp.ui`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:11  `import bench.openid4vp.runtime.*`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:34  `title = if(packageName.endsWith("openid4vp")) "EUDI OpenID4VP API Test" else "EUDI OpenID4VCI API Test"`

> These lines are the in-repo **call/filter sites** for the named member. use the evidence shown from them + Source — Avoid duplicate reads of unchanged ranges;

**Source digests**

> The displayed source ranges are available as evidence. Inspect omitted ranges or changed files when needed; avoid repeating unchanged ranges.

**`vpapp/src/main/kotlin/Activities.kt`** — MainActivity(class)
```kotlin

29	private const val SEARCH_QUERY = "search_query"
30	
31	class MainActivity : BenchActivity() {
32	    override fun onCreate(state: Bundle?) {
33	        super.onCreate(state)
34	        title = if(packageName.endsWith("openid4vp")) "EUDI OpenID4VP API 测试" else "EUDI OpenID4VCI API 测试" // API Tests
35	        val root=column()
36	        root.addView(label(title.toString()).also { it.textSize=22f; it.setTextColor(Color.BLACK) })
37	        root.addView(label("每个按钮调用对应的真实公开 API。输入支持 JSON；前次调用产生的 @编号可通过 {\"\$ref\":\"@1\"} 传入。网络请求只在点击相关 API 后执行。")) // Each button invokes the corresponding public API. Enter JSON and use $ref to pass the @ID from a previous call. Requests are sent only when you click the relevant API button.
38	        val preferences = getSharedPreferences("catalog", MODE_PRIVATE)
39	        val savedQuery = preferences.getString(SEARCH_QUERY, null)
40	        if (savedQuery == null) {
41	            preferences.edit().putString(SEARCH_QUERY, "").commit()
42	        }
43	        val search = EditText(this).apply {
44	            hint = "搜索类型、方法或 API 编号" // Search by type, method or API ID
45	            isSingleLine = true
46	            setText(savedQuery.orEmpty())
47	            setSelection(length())
48	        }
49	        root.addView(search)
50	        val count=label("");root.addView(count)
51	        val scroll=ScrollView(this);val list=column();scroll.addView(list);root.addView(scroll,LinearLayout.LayoutParams(-1,0,1f))
52	        fun refresh() {
53	            list.removeAllViews()
54	            val filter=search.text.toString()
55	            val entries=Catalog.all.filter { it.title.contains(filter,true) || it.id.contains(filter,true) }
56	            count.text="公开可调用项：${Catalog.all.size}；当前显示：${entries.size}" // Public API calls available / Currently shown
57	            entries.forEach { api ->
58	                list.addView(Button(this).also { button ->
59	                    button.text="${api.title}\n${api.id}"
60	                    button.isAllCaps=false
61	                    button.setOnClickListener {
62	                        startActivity(Intent(this, ApiActivity::class.java).putExtra("api_id",api.id))
63	                    }
64	                })
65	            }
66	        }
67	        search.addTextChangedListener(object : TextWatcher {
68	            override fun beforeTextChanged(s: CharSequence?, start: Int, count: Int, after: Int) = Unit
69	            override fun onTextChanged(s: CharSequence?, start: Int, before: Int, count: Int) = Unit
70	            override fun afterTextChanged(s: Editable?) {
71	                preferences.edit().putString(SEARCH_QUERY, s?.toString().orEmpty()).apply()
72	      
... (trimmed — answer from visible lines; do not Read the rest)
```

---
> **Compact local explore complete — use the evidence shown.** Avoid duplicate reads of unchanged ranges;


HomeGraph status=full — complete and up to date.

```

##### callers (exit 0)

```text
ℹ No callers found for "bench.openid4vp.ui::MainActivity"

```

##### callees (exit 0)

```text

Callees of "bench.openid4vp.ui::MainActivity" (4):

method      column
  vpapp/src/main/kotlin/Activities.kt:26

method      label
  vpapp/src/main/kotlin/Activities.kt:27

method      setContentView
  vpapp/src/main/kotlin/Activities.kt:17

function    refresh
  vpapp/src/main/kotlin/Activities.kt:52


```

##### impact (exit 0)

```text

Impact of changing "bench.openid4vp.ui::MainActivity" — 1 affected symbols:

vpapp/src/main/kotlin/Activities.kt
  method      onCreate:32


```

#### `bench.openid4vp.ui::ApiActivity`

##### explore (exit 0)

```text
HomeGraph project root: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r01`
Paths below are repo-relative to that root. Pass them to Read/Grep as-is, or join as `<root>/<relative>` (use `/`). Do not invent experiment/result directory prefixes.

**Exploration: bench.openid4vp.ui::ApiActivity**

> **Coarse locate complete.** Treat Source + trail as already Read for these symbols. Answer from them; Avoid duplicate reads of unchanged ranges; ONE narrow Grep is OK only for residual literals / unindexed wiring — not a repo-wide storm.

Local-symbol focus: **1** seed(s) — compact explore (definition + edge trail, no related-file dump).

**Blast radius — what depends on these (update/verify before editing)**

- `ApiActivity` (vpapp/src/main/kotlin/Activities.kt:78) — 1 caller; tests: `vpapp/src/androidTest/kotlin/bench/tests/ButtonInstrumentedTest.kt`

**Call / use trail**

- `ApiActivity` (class) — vpapp/src/main/kotlin/Activities.kt:78
  ← used by `bench.tests` (namespace) — vpapp/src/androidTest/kotlin/bench/tests/ButtonInstrumentedTest.kt:1

> Prefer these call/use sites + Source below. Avoid duplicate reads of unchanged ranges; ONE narrow Grep only for residual unindexed wiring.

**Text usage sites** (no call-edge indexed for these names — scanned in-repo)

- `ui` — vpapp/src/main/kotlin/Activities.kt:1  `package bench.openid4vp.ui`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:1  `package bench.openid4vp.ui`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:11  `import bench.openid4vp.runtime.*`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:34  `title = if(packageName.endsWith("openid4vp")) "EUDI OpenID4VP API Test" else "EUDI OpenID4VCI API Test"`
- `ApiActivity` — vpapp/src/main/kotlin/Activities.kt:62  `startActivity(Intent(this, ApiActivity::class.java).putExtra("api_id",api.id))`

> These lines are the in-repo **call/filter sites** for the named member. use the evidence shown from them + Source — Avoid duplicate reads of unchanged ranges;

**Source digests**

> The displayed source ranges are available as evidence. Inspect omitted ranges or changed files when needed; avoid repeating unchanged ranges.

**`vpapp/src/main/kotlin/Activities.kt`** — ApiActivity(class)
```kotlin

76	    }
77	}
78	class ApiActivity : BenchActivity() {
79	    private val scope=CoroutineScope(SupervisorJob()+Dispatchers.Main)
80	    private val prettyJson = Json { prettyPrint = true }
81	    override fun onDestroy() { scope.cancel();super.onDestroy() }
82	    override fun onCreate(state:Bundle?) {
83	        super.onCreate(state)
84	        val id=intent.getStringExtra("api_id") ?: return finish()
85	        val api=Catalog.all.single { it.id==id };title=api.title
86	        val scroll=ScrollView(this);val root=column();scroll.addView(root)
87	        root.addView(label(api.title));root.addView(label(api.signature));root.addView(label("源码：${api.source}")) // Source
88	        val types=Json.parseToJsonElement(api.parameters).jsonObject
89	        root.addView(label("参数与类型：\n"+types.entries.joinToString("\n") { "${it.key}: ${it.value.jsonPrimitive.content}" })) // Parameters and types
90	        val sample=buildJsonObject { for((key,t) in types) {
91	            val type=t.jsonPrimitive.content
92	            put(key,when {
93	                key=="_receiver" || key=="_extension" -> buildJsonObject { put("\$ref","@1") }
94	                type.trim().endsWith('?') -> JsonNull
95	                type.startsWith("String") -> JsonPrimitive("")
96	                type.startsWith("Boolean") -> JsonPrimitive(false)
97	                type.startsWith("Int") || type.startsWith("Long") -> JsonPrimitive(1)
98	                type.startsWith("List") || type.startsWith("Set") || type.startsWith("Collection") -> JsonArray(emptyList())
99	                else -> JsonObject(emptyMap())
100	            })
101	        }}
102	        val input=EditText(this).also { it.setText(prettyJson.encodeToString(JsonObject.serializer(),sample));it.minLines=5;it.gravity=48;it.setHorizontallyScrolling(false) }
103	        root.addView(input)
104	        val serializerFactory = api.title.endsWith(".serializer()")
105	        if (serializerFactory) {
106	            root.addView(label("填入 {\"json\": <样本>} 可查看编码结果和往返后的 JSON。输入 {} 返回序列化器引用。")) // Enter {"json": <sample>} to view the encoded result and the JSON after a round trip. Enter {} for a serializer reference.
107	        }
108	        root.addView(label("复杂参数可填构造器字段；接口可填 {\"\$type\":\"完整具体类型名\", ...字段} 或现有对象引用。省略的可选构造参数使用库默认值。HTTP 客户端默认使用真实网络；填写 responses 可指定可复现的模拟响应。")) // Supply constructor fields for complex arguments. For an interface, specify the fully qualified concrete type in $type along with its fields, or use an existing object reference. Omitted optional arguments take the library defaults. HTTP uses the real network by default. Set responses for reproducible mock replies.
109	        val run=Button(this).also { it.text="运行 ${api.title}";it.isAllCaps=false };root.addView(run) // Run
110	        val output=label("");root.addView(output)
111	        run.setOnClickListener {
112	            /* Running message truncated in the source excerpt */ run.isEnabled=false;output.text="运
... (trimmed — answer from visible lines; do not Read the rest)
```

---
> **Compact local explore complete — use the evidence shown.** Avoid duplicate reads of unchanged ranges;


HomeGraph status=full — complete and up to date.

```

##### callers (exit 0)

```text
ℹ No callers found for "bench.openid4vp.ui::ApiActivity"

```

##### callees (exit 0)

```text
ℹ No callees found for "bench.openid4vp.ui::ApiActivity"

```

##### impact (exit 0)

```text

Impact of changing "bench.openid4vp.ui::ApiActivity" — 1 affected symbols:

vpapp/src/main/kotlin/Activities.kt
  method      onDestroy:81


```

#### `eu.europa.ec.eudi.openid4vp::BenchBindings0`

##### explore (exit 0)

```text
HomeGraph project root: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r01`
Paths below are repo-relative to that root. Pass them to Read/Grep as-is, or join as `<root>/<relative>` (use `/`). Do not invent experiment/result directory prefixes.

**Exploration: eu.europa.ec.eudi.openid4vp::BenchBindings0**

> **Coarse locate complete.** Treat Source + trail as already Read for these symbols. Answer from them; Avoid duplicate reads of unchanged ranges; ONE narrow Grep is OK only for residual literals / unindexed wiring — not a repo-wide storm.

Local-symbol focus: **1** seed(s) — compact explore (definition + edge trail, no related-file dump).

**Text usage sites** (no call-edge indexed for these names — scanned in-repo)

- `openid4vp` — vpapp/src/main/kotlin/BenchBindings0.kt:2  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings0.kt:3  `import bench.openid4vp.runtime.*`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings0.kt:4  `import eu.europa.ec.eudi.openid4vp.Client.*`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings0.kt:5  `import eu.europa.ec.eudi.openid4vp.dcql.CredentialQueryIds`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings0.kt:6  `import eu.europa.ec.eudi.openid4vp.dcql.DCQL`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings0.kt:7  `import eu.europa.ec.eudi.openid4vp.dcql.QueryId`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings0.kt:8  `import eu.europa.ec.eudi.openid4vp.internal.*`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings0.kt:9  `import eu.europa.ec.eudi.openid4vp.internal.request.RequestUriMethod`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings0.kt:19  `ApiCall("openid4vp_1","Client.Preregistered()","data class Preregistered(\n        val clientId: OriginalClientId,\n    `
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings0.kt:20  `ApiCall("openid4vp_2","Client.Preregistered.clientId","val clientId: OriginalClientId","openid4vp/src/main/kotlin/eu/eur`

> These lines are the in-repo **call/filter sites** for the named member. use the evidence shown from them + Source — Avoid duplicate reads of unchanged ranges;

**Source digests**

> The displayed source ranges are available as evidence. Inspect omitted ranges or changed files when needed; avoid repeating unchanged ranges.

**`vpapp/src/main/kotlin/BenchBindings0.kt`** — BenchBindings0(class)
```kotlin

16	import kotlinx.serialization.Serializable
17	import kotlinx.serialization.json.*
18	object BenchBindings0 { fun calls(): List<ApiCall> = listOf(
19	ApiCall("openid4vp_1","Client.Preregistered()","data class Preregistered(\n        val clientId: OriginalClientId,\n        val legalName: String,\n    ) : Client","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:39","{\"clientId\": \"OriginalClientId\", \"legalName\": \"String\"}") { i -> eu.europa.ec.eudi.openid4vp.Client.Preregistered(i.value<eu.europa.ec.eudi.openid4vp.OriginalClientId>("clientId"), i.value<String>("legalName")) },
20	ApiCall("openid4vp_2","Client.Preregistered.clientId","val clientId: OriginalClientId","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:40","{\"_receiver\": \"eu.europa.ec.eudi.openid4vp.Client.Preregistered\"}") { i -> i.value<eu.europa.ec.eudi.openid4vp.Client.Preregistered> ("_receiver").`clientId` },
21	ApiCall("openid4vp_3","Client.Preregistered.legalName","val legalName: String","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:41","{\"_receiver\": \"eu.europa.ec.eudi.openid4vp.Client.Preregistered\"}") { i -> i.value<eu.europa.ec.eudi.openid4vp.Client.Preregistered> ("_receiver").`legalName` },
22	ApiCall("openid4vp_4","Client.Preregistered.copy()","data class Preregistered(\n        val clientId: OriginalClientId,\n        val legalName: String,\n    ) : Client","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:39","{\"_receiver\": \"eu.europa.ec.eudi.openid4vp.Client.Preregistered\", \"clientId\": \"OriginalClientId\", \"legalName\": \"String\"}") { i -> i.value<eu.europa.ec.eudi.openid4vp.Client.Preregistered> ("_receiver").`copy`(i.value<eu.europa.ec.eudi.openid4vp.OriginalClientId>("clientId"), i.value<String>("legalName")) },
23	ApiCall("openid4vp_5","Client.Preregistered.component1()","val clientId: OriginalClientId","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:40","{\"_receiver\": \"eu.europa.ec.eudi.openid4vp.Client.Preregistered\"}") { i -> i.value<eu.europa.ec.eudi.openid4vp.Client.Preregistered> ("_receiver").`component1`() },
24	ApiCall("openid4vp_6","Client.Preregistered.component2()","val legalName: String","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestRes
... (trimmed — answer from visible lines; do not Read the rest)
```

---
> **Compact local explore complete — use the evidence shown.** Avoid duplicate reads of unchanged ranges;


HomeGraph status=full — complete and up to date.

```

##### callers (exit 0)

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::BenchBindings0"

```

##### callees (exit 0)

```text

Callees of "eu.europa.ec.eudi.openid4vp::BenchBindings0" (20):

method      value
  vpapp/src/main/kotlin/Runtime.kt:44

method      legalName
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:106

method      callbackOr
  vpapp/src/main/kotlin/Runtime.kt:46

class       ApiCall
  vpapp/src/main/kotlin/Runtime.kt:25

class       Preregistered
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:39

class       RedirectUri
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:44

class       DecentralizedIdentifier
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:48

class       VerifierAttestation
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:52

class       X509SanDns
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:56

class       X509Hash
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:61

class       Origin
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:66

class       VerifierInfo
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:292

class       Attestation
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:302

class       Format
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:308

class       Data
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:325

class       ResolvedRequestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:354

class       HttpError
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:371

class       InvalidJarJwt
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:379

class       UnsupportedRequestUriMethod
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:388

class       UnsupportedResponseType
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:400


```

##### impact (exit 0)

```text

Impact of changing "eu.europa.ec.eudi.openid4vp::BenchBindings0" — 1 affected symbols:

vpapp/src/main/kotlin/BenchBindings0.kt
  method      calls:18


```

#### `eu.europa.ec.eudi.openid4vp::BenchBindings1`

##### explore (exit 0)

```text
HomeGraph project root: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r01`
Paths below are repo-relative to that root. Pass them to Read/Grep as-is, or join as `<root>/<relative>` (use `/`). Do not invent experiment/result directory prefixes.

**Exploration: eu.europa.ec.eudi.openid4vp::BenchBindings1**

> **Coarse locate complete.** Treat Source + trail as already Read for these symbols. Answer from them; Avoid duplicate reads of unchanged ranges; ONE narrow Grep is OK only for residual literals / unindexed wiring — not a repo-wide storm.

Local-symbol focus: **1** seed(s) — compact explore (definition + edge trail, no related-file dump).

**Text usage sites** (no call-edge indexed for these names — scanned in-repo)

- `openid4vp` — vpapp/src/main/kotlin/BenchBindings1.kt:2  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings1.kt:3  `import bench.openid4vp.runtime.*`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings1.kt:12  `import eu.europa.ec.eudi.openid4vp.OpenId4VPConfig.Companion.SelfIssued`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings1.kt:13  `import eu.europa.ec.eudi.openid4vp.ResponseEncryptionConfiguration.NotSupported`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings1.kt:14  `import eu.europa.ec.eudi.openid4vp.dcql.DCQL`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings1.kt:21  `ApiCall("openid4vp_246","PreregisteredClient()","/**\n * The out-of-band knowledge of a Verifier, used in [SupportedClie`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings1.kt:22  `ApiCall("openid4vp_247","PreregisteredClient.clientId","val clientId: OriginalClientId","openid4vp/src/main/kotlin/eu/eu`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings1.kt:23  `ApiCall("openid4vp_248","PreregisteredClient.legalName","val legalName: String","openid4vp/src/main/kotlin/eu/europa/ec/`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings1.kt:24  `ApiCall("openid4vp_249","PreregisteredClient.jarConfig","val jarConfig: Pair<JWSAlgorithm, JWKSet>?","openid4vp/src/main`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings1.kt:25  `ApiCall("openid4vp_250","PreregisteredClient.copy()","/**\n * The out-of-band knowledge of a Verifier, used in [Supporte`

> These lines are the in-repo **call/filter sites** for the named member. use the evidence shown from them + Source — Avoid duplicate reads of unchanged ranges;

**Source digests**

> The displayed source ranges are available as evidence. Inspect omitted ranges or changed files when needed; avoid repeating unchanged ranges.

**`vpapp/src/main/kotlin/BenchBindings1.kt`** — BenchBindings1(class)
```kotlin

18	import java.time.Clock
19	import java.time.Duration
20	object BenchBindings1 { fun calls(): List<ApiCall> = listOf(
21	ApiCall("openid4vp_246","PreregisteredClient()","/**\n * The out-of-band knowledge of a Verifier, used in [SupportedClientIdPrefix.Preregistered]\n\n * @param clientId the client id of a trusted verifier\n * @param legalName the name of the trusted verifier\n * @param jarConfig in case, verifier communicates his request using JAR, the signing algorithm\n * that is used to sign his request and his available public keys in form of a JWKSet\n *\n */\ndata class PreregisteredClient(\n    val clientId: OriginalClientId,\n    val legalName: String,\n    val jarConfig: Pair<JWSAlgorithm, JWKSet>?","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:44","{\"clientId\": \"OriginalClientId\", \"legalName\": \"String\", \"jarConfig\": \"Pair<JWSAlgorithm, JWKSet>? (optional in library)\"}") { i -> eu.europa.ec.eudi.openid4vp.PreregisteredClient(i.value<eu.europa.ec.eudi.openid4vp.OriginalClientId>("clientId"), i.value<String>("legalName"), i.value<Pair<JWSAlgorithm, JWKSet>?>("jarConfig")) },
22	ApiCall("openid4vp_247","PreregisteredClient.clientId","val clientId: OriginalClientId","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:45","{\"_receiver\": \"eu.europa.ec.eudi.openid4vp.PreregisteredClient\"}") { i -> i.value<eu.europa.ec.eudi.openid4vp.PreregisteredClient> ("_receiver").`clientId` },
23	ApiCall("openid4vp_248","PreregisteredClient.legalName","val legalName: String","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:46","{\"_receiver\": \"eu.europa.ec.eudi.openid4vp.PreregisteredClient\"}") { i -> i.value<eu.europa.ec.eudi.openid4vp.PreregisteredClient> ("_receiver").`legalName` },
24	ApiCall("openid4vp_249","PreregisteredClient.jarConfig","val jarConfig: Pair<JWSAlgorithm, JWKSet>?","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:47","{\"_receiver\": \"eu.europa.ec.eudi.openid4vp.PreregisteredClient\"}") { i -> i.value<eu.europa.ec.eudi.openid4vp.PreregisteredClient> ("_receiver").`jarConfig` },
25	ApiCall("openid4vp_250","PreregisteredClient.copy()","/**\n * The out-of-band knowledge of a Verifier, used in [SupportedClientIdPrefix.Preregistered]\n\n * @param clientId the client id of a trusted verifier\n * @param legalName the name of the trusted verifier\n * @param jarConfig in case, verifier com
... (trimmed — answer from visible lines; do not Read the rest)
```

---
> **Compact local explore complete — use the evidence shown.** Avoid duplicate reads of unchanged ranges;


HomeGraph status=full — complete and up to date.

```

##### callers (exit 0)

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::BenchBindings1"

```

##### callees (exit 0)

```text

Callees of "eu.europa.ec.eudi.openid4vp::BenchBindings1" (20):

method      value
  vpapp/src/main/kotlin/Runtime.kt:44

method      values
  vpapp/src/main/kotlin/Runtime.kt:51

class       ApiCall
  vpapp/src/main/kotlin/Runtime.kt:25

class       PreregisteredClient
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:44

class       Preregistered
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:39

class       DecentralizedIdentifier
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:48

class       VerifierAttestation
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:52

class       X509SanDns
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:56

class       X509Hash
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:61

class       SdJwtVc
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:197

class       MsoMdoc
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:254

class       VPConfiguration
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:205

class       Supported
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:235

class       Use
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:268

class       Required
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:301

class       Post
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:345

class       Both
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:367

class       Expect
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:399

class       SignedRequestConfiguration
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:415

class       Granted
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:488


```

##### impact (exit 0)

```text

Impact of changing "eu.europa.ec.eudi.openid4vp::BenchBindings1" — 1 affected symbols:

vpapp/src/main/kotlin/BenchBindings1.kt
  method      calls:20


```

#### `eu.europa.ec.eudi.openid4vp.internal::BenchBindings10`

##### explore (exit 0)

```text
HomeGraph project root: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r01`
Paths below are repo-relative to that root. Pass them to Read/Grep as-is, or join as `<root>/<relative>` (use `/`). Do not invent experiment/result directory prefixes.

**Exploration: eu.europa.ec.eudi.openid4vp.internal::BenchBindings10**

> **Coarse locate complete.** Treat Source + trail as already Read for these symbols. Answer from them; Avoid duplicate reads of unchanged ranges; ONE narrow Grep is OK only for residual literals / unindexed wiring — not a repo-wide storm.

Local-symbol focus: **1** seed(s) — compact explore (definition + edge trail, no related-file dump).

**Text usage sites** (no call-edge indexed for these names — scanned in-repo)

- `internal` — vpapp/src/main/kotlin/BenchBindings10.kt:2  `package eu.europa.ec.eudi.openid4vp.internal`
- `internal` — vpapp/src/main/kotlin/BenchBindings10.kt:6  `ApiCall("openid4vp_774","sanOfUniformResourceIdentifier()","fun X509Certificate.sanOfUniformResourceIdentifier(): Result`
- `internal` — vpapp/src/main/kotlin/BenchBindings10.kt:7  `ApiCall("openid4vp_775","sanOfDNSName()","fun X509Certificate.sanOfDNSName(): Result<List<String>>","openid4vp/src/main/`
- `europa` — vpapp/src/main/kotlin/BenchBindings10.kt:2  `package eu.europa.ec.eudi.openid4vp.internal`
- `europa` — vpapp/src/main/kotlin/BenchBindings10.kt:6  `ApiCall("openid4vp_774","sanOfUniformResourceIdentifier()","fun X509Certificate.sanOfUniformResourceIdentifier(): Result`
- `europa` — vpapp/src/main/kotlin/BenchBindings10.kt:7  `ApiCall("openid4vp_775","sanOfDNSName()","fun X509Certificate.sanOfDNSName(): Result<List<String>>","openid4vp/src/main/`
- `ec` — vpapp/src/main/kotlin/BenchBindings10.kt:2  `package eu.europa.ec.eudi.openid4vp.internal`
- `ec` — vpapp/src/main/kotlin/BenchBindings10.kt:6  `ApiCall("openid4vp_774","sanOfUniformResourceIdentifier()","fun X509Certificate.sanOfUniformResourceIdentifier(): Result`
- `ec` — vpapp/src/main/kotlin/BenchBindings10.kt:7  `ApiCall("openid4vp_775","sanOfDNSName()","fun X509Certificate.sanOfDNSName(): Result<List<String>>","openid4vp/src/main/`
- `internal` — vpapp/src/main/kotlin/Catalog.kt:2  `object Catalog { val all: List<ApiCall> by lazy { eu.europa.ec.eudi.openid4vp.BenchBindings0.calls() + eu.europa.ec.eudi`

> These lines are the in-repo **call/filter sites** for the named member. use the evidence shown from them + Source — Avoid duplicate reads of unchanged ranges;

**Source digests**

> The displayed source ranges are available as evidence. Inspect omitted ranges or changed files when needed; avoid repeating unchanged ranges.

**`vpapp/src/main/kotlin/BenchBindings10.kt`** — BenchBindings10(class)
```kotlin

3	import bench.openid4vp.runtime.*
4	import java.security.cert.X509Certificate
5	object BenchBindings10 { fun calls(): List<ApiCall> = listOf(
6	ApiCall("openid4vp_774","sanOfUniformResourceIdentifier()","fun X509Certificate.sanOfUniformResourceIdentifier(): Result<List<String>>","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/X509SubjectAlternativeName.kt:21","{\"_extension\": \"X509Certificate\"}") { i -> i.value<X509Certificate> ("_extension").`sanOfUniformResourceIdentifier`() },
7	ApiCall("openid4vp_775","sanOfDNSName()","fun X509Certificate.sanOfDNSName(): Result<List<String>>","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/X509SubjectAlternativeName.kt:23","{\"_extension\": \"X509Certificate\"}") { i -> i.value<X509Certificate> ("_extension").`sanOfDNSName`() }
8	) }
9	
```

---
> **Compact local explore complete — use the evidence shown.** Avoid duplicate reads of unchanged ranges;


HomeGraph status=full — complete and up to date.

```

##### callers (exit 0)

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp.internal::BenchBindings10"

```

##### callees (exit 0)

```text

Callees of "eu.europa.ec.eudi.openid4vp.internal::BenchBindings10" (2):

method      value
  vpapp/src/main/kotlin/Runtime.kt:44

class       ApiCall
  vpapp/src/main/kotlin/Runtime.kt:25


```

##### impact (exit 0)

```text

Impact of changing "eu.europa.ec.eudi.openid4vp.internal::BenchBindings10" — 1 affected symbols:

vpapp/src/main/kotlin/BenchBindings10.kt
  method      calls:5


```

#### `eu.europa.ec.eudi.openid4vp.internal.request::BenchBindings11`

##### explore (exit 0)

```text
HomeGraph project root: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r01`
Paths below are repo-relative to that root. Pass them to Read/Grep as-is, or join as `<root>/<relative>` (use `/`). Do not invent experiment/result directory prefixes.

**Exploration: eu.europa.ec.eudi.openid4vp.internal.request::BenchBindings11**

> **Coarse locate complete.** Treat Source + trail as already Read for these symbols. Answer from them; Avoid duplicate reads of unchanged ranges; ONE narrow Grep is OK only for residual literals / unindexed wiring — not a repo-wide storm.

Local-symbol focus: **1** seed(s) — compact explore (definition + edge trail, no related-file dump).

**Text usage sites** (no call-edge indexed for these names — scanned in-repo)

- `request` — vpapp/src/main/kotlin/BenchBindings11.kt:2  `package eu.europa.ec.eudi.openid4vp.internal.request`
- `request` — vpapp/src/main/kotlin/BenchBindings11.kt:13  `ApiCall("openid4vp_776","RequestUriMethod.values()","enum class RequestUriMethod ","openid4vp/src/main/kotlin/eu/europa/`
- `request` — vpapp/src/main/kotlin/BenchBindings11.kt:14  `ApiCall("openid4vp_777","RequestUriMethod.valueOf()","enum class RequestUriMethod ","openid4vp/src/main/kotlin/eu/europa`
- `request` — vpapp/src/main/kotlin/BenchBindings11.kt:15  `ApiCall("openid4vp_778","RequestUriMethod.entries","enum class RequestUriMethod ","openid4vp/src/main/kotlin/eu/europa/e`
- `request` — vpapp/src/main/kotlin/BenchBindings11.kt:16  `ApiCall("openid4vp_779","RequestUriMethod.GET","GET,","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/re`
- `request` — vpapp/src/main/kotlin/BenchBindings11.kt:17  `ApiCall("openid4vp_780","RequestUriMethod.POST","POST,","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/`
- `europa` — vpapp/src/main/kotlin/BenchBindings11.kt:2  `package eu.europa.ec.eudi.openid4vp.internal.request`
- `europa` — vpapp/src/main/kotlin/BenchBindings11.kt:4  `import eu.europa.ec.eudi.openid4vp.*`
- `europa` — vpapp/src/main/kotlin/BenchBindings11.kt:13  `ApiCall("openid4vp_776","RequestUriMethod.values()","enum class RequestUriMethod ","openid4vp/src/main/kotlin/eu/europa/`
- `europa` — vpapp/src/main/kotlin/BenchBindings11.kt:14  `ApiCall("openid4vp_777","RequestUriMethod.valueOf()","enum class RequestUriMethod ","openid4vp/src/main/kotlin/eu/europa`

> These lines are the in-repo **call/filter sites** for the named member. use the evidence shown from them + Source — Avoid duplicate reads of unchanged ranges;

**Source digests**

> The displayed source ranges are available as evidence. Inspect omitted ranges or changed files when needed; avoid repeating unchanged ranges.

**`vpapp/src/main/kotlin/BenchBindings11.kt`** — BenchBindings11(class)
```kotlin

10	import kotlinx.serialization.Serializable
11	import kotlinx.serialization.json.*
12	object BenchBindings11 { fun calls(): List<ApiCall> = listOf(
13	ApiCall("openid4vp_776","RequestUriMethod.values()","enum class RequestUriMethod ","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:65","{}") { i -> eu.europa.ec.eudi.openid4vp.internal.request.RequestUriMethod.`values`() },
14	ApiCall("openid4vp_777","RequestUriMethod.valueOf()","enum class RequestUriMethod ","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:65","{\"name\": \"String\"}") { i -> eu.europa.ec.eudi.openid4vp.internal.request.RequestUriMethod.`valueOf`(i.value<String>("name")) },
15	ApiCall("openid4vp_778","RequestUriMethod.entries","enum class RequestUriMethod ","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:65","{}") { i -> eu.europa.ec.eudi.openid4vp.internal.request.RequestUriMethod.`entries` },
16	ApiCall("openid4vp_779","RequestUriMethod.GET","GET,","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:66","{}") { i -> eu.europa.ec.eudi.openid4vp.internal.request.RequestUriMethod.`GET` },
17	ApiCall("openid4vp_780","RequestUriMethod.POST","POST,","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:67","{}") { i -> eu.europa.ec.eudi.openid4vp.internal.request.RequestUriMethod.`POST` }
18	) }
19	
```

---
> **Compact local explore complete — use the evidence shown.** Avoid duplicate reads of unchanged ranges;


HomeGraph status=full — complete and up to date.

```

##### callers (exit 0)

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp.internal.request::BenchBindings11"

```

##### callees (exit 0)

```text

Callees of "eu.europa.ec.eudi.openid4vp.internal.request::BenchBindings11" (2):

method      value
  vpapp/src/main/kotlin/Runtime.kt:44

class       ApiCall
  vpapp/src/main/kotlin/Runtime.kt:25


```

##### impact (exit 0)

```text

Impact of changing "eu.europa.ec.eudi.openid4vp.internal.request::BenchBindings11" — 1 affected symbols:

vpapp/src/main/kotlin/BenchBindings11.kt
  method      calls:12


```

#### `eu.europa.ec.eudi.openid4vp::BenchBindings2`

##### explore (exit 0)

```text
HomeGraph project root: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r01`
Paths below are repo-relative to that root. Pass them to Read/Grep as-is, or join as `<root>/<relative>` (use `/`). Do not invent experiment/result directory prefixes.

**Exploration: eu.europa.ec.eudi.openid4vp::BenchBindings2**

> **Coarse locate complete.** Treat Source + trail as already Read for these symbols. Answer from them; Avoid duplicate reads of unchanged ranges; ONE narrow Grep is OK only for residual literals / unindexed wiring — not a repo-wide storm.

Local-symbol focus: **1** seed(s) — compact explore (definition + edge trail, no related-file dump).

**Text usage sites** (no call-edge indexed for these names — scanned in-repo)

- `openid4vp` — vpapp/src/main/kotlin/BenchBindings2.kt:2  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings2.kt:3  `import bench.openid4vp.runtime.*`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings2.kt:6  `ApiCall("openid4vp_409","ErrorDispatcher.dispatchError()","suspend fun dispatchError(\n        error: AuthorizationReque`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings2.kt:7  `ApiCall("openid4vp_410","ErrorDispatcher.post()","/**\n     * Method forms a suitable authorization response, based on t`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings2.kt:8  `ApiCall("openid4vp_411","ErrorDispatcher.encodeRedirectURI()","/**\n     * Method forms a suitable authorization respons`
- `europa` — vpapp/src/main/kotlin/BenchBindings2.kt:2  `package eu.europa.ec.eudi.openid4vp`
- `europa` — vpapp/src/main/kotlin/BenchBindings2.kt:6  `ApiCall("openid4vp_409","ErrorDispatcher.dispatchError()","suspend fun dispatchError(\n        error: AuthorizationReque`
- `europa` — vpapp/src/main/kotlin/BenchBindings2.kt:7  `ApiCall("openid4vp_410","ErrorDispatcher.post()","/**\n     * Method forms a suitable authorization response, based on t`
- `europa` — vpapp/src/main/kotlin/BenchBindings2.kt:8  `ApiCall("openid4vp_411","ErrorDispatcher.encodeRedirectURI()","/**\n     * Method forms a suitable authorization respons`
- `ec` — vpapp/src/main/kotlin/BenchBindings2.kt:2  `package eu.europa.ec.eudi.openid4vp`

> These lines are the in-repo **call/filter sites** for the named member. use the evidence shown from them + Source — Avoid duplicate reads of unchanged ranges;

**Source digests**

> The displayed source ranges are available as evidence. Inspect omitted ranges or changed files when needed; avoid repeating unchanged ranges.

**`vpapp/src/main/kotlin/BenchBindings2.kt`** — BenchBindings2(class)
```kotlin

3	import bench.openid4vp.runtime.*
4	
5	object BenchBindings2 { fun calls(): List<ApiCall> = listOf(
6	ApiCall("openid4vp_409","ErrorDispatcher.dispatchError()","suspend fun dispatchError(\n        error: AuthorizationRequestError,\n        errorDispatchDetails: ErrorDispatchDetails,\n        encryptionParameters: EncryptionParameters?,\n    ): DispatchOutcome =\n        when (errorDispatchDetails.responseMode) ","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ErrorDispatcher.kt:23","{\"_receiver\": \"eu.europa.ec.eudi.openid4vp.ErrorDispatcher\", \"error\": \"AuthorizationRequestError\", \"errorDispatchDetails\": \"ErrorDispatchDetails\", \"encryptionParameters\": \"EncryptionParameters?\"}") { i -> i.value<eu.europa.ec.eudi.openid4vp.ErrorDispatcher> ("_receiver").`dispatchError`(i.value<eu.europa.ec.eudi.openid4vp.AuthorizationRequestError>("error"), i.value<eu.europa.ec.eudi.openid4vp.ErrorDispatchDetails>("errorDispatchDetails"), i.value<eu.europa.ec.eudi.openid4vp.EncryptionParameters?>("encryptionParameters")) },
7	ApiCall("openid4vp_410","ErrorDispatcher.post()","/**\n     * Method forms a suitable authorization response, based on the [error] and the provided [errorDispatchDetails], then\n     * post it to the Verifier's end-point and returns his response.\n     *\n     * This method is applicable when the [errorDispatchDetails] contains a [ErrorDispatchDetails.responseMode] which is\n     * either [ResponseMode.DirectPost] or [ResponseMode.DirectPostJwt].\n     *\n     * @param error The error to dispatch\n     * [ResponseMode.Query], [ResponseMode.QueryJwt], [ResponseMode.Fragment] or [ResponseMode.FragmentJwt]\n     * @param errorDispatchDetails Details on how to dispatch the error\n     * @return the verifier's response after receiving the authorization response.\n     */\n    suspend fun post(\n        error: AuthorizationRequestError,\n        errorDispatchDetails: ErrorDispatchDetails,\n        encryptionParameters: EncryptionParameters?,\n    ): DispatchOutcome.VerifierResponse","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ErrorDispatcher.kt:50","{\"_receiver\": \"eu.europa.ec.eudi.openid4vp.ErrorDispatcher\", \"error\": \"AuthorizationRequestError\", \"errorDispatchDetails\": \"ErrorDispatchDetails\", \"encryptionParameters\": \"EncryptionParameters?\"}") { i -> i.value<eu.europa.ec.eudi.openid4vp.ErrorDispatcher> ("_receiver").`post`(i.value<
... (trimmed — answer from visible lines; do not Read the rest)
```

---
> **Compact local explore complete — use the evidence shown.** Avoid duplicate reads of unchanged ranges;


HomeGraph status=full — complete and up to date.

```

##### callers (exit 0)

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::BenchBindings2"

```

##### callees (exit 0)

```text

Callees of "eu.europa.ec.eudi.openid4vp::BenchBindings2" (2):

method      value
  vpapp/src/main/kotlin/Runtime.kt:44

class       ApiCall
  vpapp/src/main/kotlin/Runtime.kt:25


```

##### impact (exit 0)

```text

Impact of changing "eu.europa.ec.eudi.openid4vp::BenchBindings2" — 1 affected symbols:

vpapp/src/main/kotlin/BenchBindings2.kt
  method      calls:5


```

#### `eu.europa.ec.eudi.openid4vp::BenchBindings3`

##### explore (exit 0)

```text
HomeGraph project root: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r01`
Paths below are repo-relative to that root. Pass them to Read/Grep as-is, or join as `<root>/<relative>` (use `/`). Do not invent experiment/result directory prefixes.

**Exploration: eu.europa.ec.eudi.openid4vp::BenchBindings3**

> **Coarse locate complete.** Treat Source + trail as already Read for these symbols. Answer from them; Avoid duplicate reads of unchanged ranges; ONE narrow Grep is OK only for residual literals / unindexed wiring — not a repo-wide storm.

Local-symbol focus: **1** seed(s) — compact explore (definition + edge trail, no related-file dump).

**Text usage sites** (no call-edge indexed for these names — scanned in-repo)

- `openid4vp` — vpapp/src/main/kotlin/BenchBindings3.kt:2  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings3.kt:3  `import bench.openid4vp.runtime.*`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings3.kt:6  `ApiCall("openid4vp_412","Format()","@Serializable\n@JvmInline\nvalue class Format(\n    val value: String,\n) ","openid4`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings3.kt:7  `ApiCall("openid4vp_413","Format.value","val value: String","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Format`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings3.kt:8  `ApiCall("openid4vp_414","Format.toString()","override fun toString(): String","openid4vp/src/main/kotlin/eu/europa/ec/eu`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings3.kt:9  `ApiCall("openid4vp_415","Format.Companion","companion object ","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Fo`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings3.kt:10  `ApiCall("openid4vp_416","Format.Companion.MsoMdoc","val MsoMdoc: Format get()","openid4vp/src/main/kotlin/eu/europa/ec/e`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings3.kt:11  `ApiCall("openid4vp_417","Format.Companion.SdJwtVc","val SdJwtVc: Format get()","openid4vp/src/main/kotlin/eu/europa/ec/e`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings3.kt:12  `ApiCall("openid4vp_418","Format.Companion.W3CJwtVcJson","val W3CJwtVcJson: Format get()","openid4vp/src/main/kotlin/eu/e`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings3.kt:13  `ApiCall("openid4vp_810","Format.equals()","fun eu.europa.ec.eudi.openid4vp.Format.equals(kotlin.Any?): kotlin.Boolean","`

> These lines are the in-repo **call/filter sites** for the named member. use the evidence shown from them + Source — Avoid duplicate reads of unchanged ranges;

**Source digests**

> The displayed source ranges are available as evidence. Inspect omitted ranges or changed files when needed; avoid repeating unchanged ranges.

**`vpapp/src/main/kotlin/BenchBindings3.kt`** — BenchBindings3(class)
```kotlin

3	import bench.openid4vp.runtime.*
4	import kotlinx.serialization.Serializable
5	object BenchBindings3 { fun calls(): List<ApiCall> = listOf(
6	ApiCall("openid4vp_412","Format()","@Serializable\n@JvmInline\nvalue class Format(\n    val value: String,\n) ","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Format.kt:22","{\"value\": \"String\"}") { i -> eu.europa.ec.eudi.openid4vp.Format(i.value<String>("value")) },
7	ApiCall("openid4vp_413","Format.value","val value: String","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Format.kt:23","{\"_receiver\": \"eu.europa.ec.eudi.openid4vp.Format\"}") { i -> i.value<eu.europa.ec.eudi.openid4vp.Format> ("_receiver").`value` },
8	ApiCall("openid4vp_414","Format.toString()","override fun toString(): String","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Format.kt:29","{\"_receiver\": \"eu.europa.ec.eudi.openid4vp.Format\"}") { i -> i.value<eu.europa.ec.eudi.openid4vp.Format> ("_receiver").`toString`() },
9	ApiCall("openid4vp_415","Format.Companion","companion object ","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Format.kt:31","{}") { i -> eu.europa.ec.eudi.openid4vp.Format.`Companion` },
10	ApiCall("openid4vp_416","Format.Companion.MsoMdoc","val MsoMdoc: Format get()","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Format.kt:32","{}") { i -> eu.europa.ec.eudi.openid4vp.Format.Companion.`MsoMdoc` },
11	ApiCall("openid4vp_417","Format.Companion.SdJwtVc","val SdJwtVc: Format get()","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Format.kt:33","{}") { i -> eu.europa.ec.eudi.openid4vp.Format.Companion.`SdJwtVc` },
12	ApiCall("openid4vp_418","Format.Companion.W3CJwtVcJson","val W3CJwtVcJson: Format get()","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Format.kt:34","{}") { i -> eu.europa.ec.eudi.openid4vp.Format.Companion.`W3CJwtVcJson` },
13	ApiCall("openid4vp_810","Format.equals()","fun eu.europa.ec.eudi.openid4vp.Format.equals(kotlin.Any?): kotlin.Boolean","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Format.kt:22","{\"_receiver\": \"eu.europa.ec.eudi.openid4vp.Format\", \"other\": \"kotlin.Any?\"}") { i -> i.value<eu.europa.ec.eudi.openid4vp.Format> ("_receiver").`equals`(i.value<kotlin.Any?>("other")) },
14	ApiCall("openid4vp_811","Format.hashCode()","fun eu.europa.ec.eudi.openid4vp.Format.hashCode(): kotlin.Int","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Format.kt:22
... (trimmed — answer from visible lines; do not Read the rest)
```

---
> **Compact local explore complete — use the evidence shown.** Avoid duplicate reads of unchanged ranges;


HomeGraph status=full — complete and up to date.

```

##### callers (exit 0)

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::BenchBindings3"

```

##### callees (exit 0)

```text

Callees of "eu.europa.ec.eudi.openid4vp::BenchBindings3" (3):

method      value
  vpapp/src/main/kotlin/Runtime.kt:44

class       ApiCall
  vpapp/src/main/kotlin/Runtime.kt:25

class       Format
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:308


```

##### impact (exit 0)

```text

Impact of changing "eu.europa.ec.eudi.openid4vp::BenchBindings3" — 1 affected symbols:

vpapp/src/main/kotlin/BenchBindings3.kt
  method      calls:5


```

#### `eu.europa.ec.eudi.openid4vp::BenchBindings4`

##### explore (exit 0)

```text
HomeGraph project root: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r01`
Paths below are repo-relative to that root. Pass them to Read/Grep as-is, or join as `<root>/<relative>` (use `/`). Do not invent experiment/result directory prefixes.

**Exploration: eu.europa.ec.eudi.openid4vp::BenchBindings4**

> **Coarse locate complete.** Treat Source + trail as already Read for these symbols. Answer from them; Avoid duplicate reads of unchanged ranges; ONE narrow Grep is OK only for residual literals / unindexed wiring — not a repo-wide storm.

Local-symbol focus: **1** seed(s) — compact explore (definition + edge trail, no related-file dump).

**Text usage sites** (no call-edge indexed for these names — scanned in-repo)

- `openid4vp` — vpapp/src/main/kotlin/BenchBindings4.kt:2  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings4.kt:3  `import bench.openid4vp.runtime.*`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings4.kt:7  `ApiCall("openid4vp_419","OpenId4Vp.Companion","companion object ","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings4.kt:8  `ApiCall("openid4vp_420","OpenId4Vp.Companion.overRedirects()","fun overRedirects(\n            openId4VPConfig: OpenId4V`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings4.kt:9  `ApiCall("openid4vp_421","OpenId4Vp.Companion.overDcApi()","fun overDcApi(openId4VPConfig: OpenId4VPConfig): OverDcAPI ",`
- `europa` — vpapp/src/main/kotlin/BenchBindings4.kt:2  `package eu.europa.ec.eudi.openid4vp`
- `europa` — vpapp/src/main/kotlin/BenchBindings4.kt:7  `ApiCall("openid4vp_419","OpenId4Vp.Companion","companion object ","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp`
- `europa` — vpapp/src/main/kotlin/BenchBindings4.kt:8  `ApiCall("openid4vp_420","OpenId4Vp.Companion.overRedirects()","fun overRedirects(\n            openId4VPConfig: OpenId4V`
- `europa` — vpapp/src/main/kotlin/BenchBindings4.kt:9  `ApiCall("openid4vp_421","OpenId4Vp.Companion.overDcApi()","fun overDcApi(openId4VPConfig: OpenId4VPConfig): OverDcAPI ",`
- `ec` — vpapp/src/main/kotlin/BenchBindings4.kt:2  `package eu.europa.ec.eudi.openid4vp`

> These lines are the in-repo **call/filter sites** for the named member. use the evidence shown from them + Source — Avoid duplicate reads of unchanged ranges;

**Source digests**

> The displayed source ranges are available as evidence. Inspect omitted ranges or changed files when needed; avoid repeating unchanged ranges.

**`vpapp/src/main/kotlin/BenchBindings4.kt`** — BenchBindings4(class)
```kotlin

4	import io.ktor.client.*
5	import kotlinx.serialization.json.JsonObject
6	object BenchBindings4 { fun calls(): List<ApiCall> = listOf(
7	ApiCall("openid4vp_419","OpenId4Vp.Companion","companion object ","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:49","{}") { i -> eu.europa.ec.eudi.openid4vp.OpenId4Vp.`Companion` },
8	ApiCall("openid4vp_420","OpenId4Vp.Companion.overRedirects()","fun overRedirects(\n            openId4VPConfig: OpenId4VPConfig,\n            httpClient: HttpClient,\n        ): OverRedirects ","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:50","{\"openId4VPConfig\": \"OpenId4VPConfig\", \"httpClient\": \"HttpClient\"}") { i -> eu.europa.ec.eudi.openid4vp.OpenId4Vp.Companion.`overRedirects`(i.value<eu.europa.ec.eudi.openid4vp.OpenId4VPConfig>("openId4VPConfig"), i.value<HttpClient>("httpClient")) },
9	ApiCall("openid4vp_421","OpenId4Vp.Companion.overDcApi()","fun overDcApi(openId4VPConfig: OpenId4VPConfig): OverDcAPI ","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:78","{\"openId4VPConfig\": \"OpenId4VPConfig\"}") { i -> eu.europa.ec.eudi.openid4vp.OpenId4Vp.Companion.`overDcApi`(i.value<eu.europa.ec.eudi.openid4vp.OpenId4VPConfig>("openId4VPConfig")) }
10	) }
11	
```

---
> **Compact local explore complete — use the evidence shown.** Avoid duplicate reads of unchanged ranges;


HomeGraph status=full — complete and up to date.

```

##### callers (exit 0)

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::BenchBindings4"

```

##### callees (exit 0)

```text

Callees of "eu.europa.ec.eudi.openid4vp::BenchBindings4" (2):

method      value
  vpapp/src/main/kotlin/Runtime.kt:44

class       ApiCall
  vpapp/src/main/kotlin/Runtime.kt:25


```

##### impact (exit 0)

```text

Impact of changing "eu.europa.ec.eudi.openid4vp::BenchBindings4" — 1 affected symbols:

vpapp/src/main/kotlin/BenchBindings4.kt
  method      calls:6


```

#### `eu.europa.ec.eudi.openid4vp::BenchBindings5`

##### explore (exit 0)

```text
HomeGraph project root: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r01`
Paths below are repo-relative to that root. Pass them to Read/Grep as-is, or join as `<root>/<relative>` (use `/`). Do not invent experiment/result directory prefixes.

**Exploration: eu.europa.ec.eudi.openid4vp::BenchBindings5**

> **Coarse locate complete.** Treat Source + trail as already Read for these symbols. Answer from them; Avoid duplicate reads of unchanged ranges; ONE narrow Grep is OK only for residual literals / unindexed wiring — not a repo-wide storm.

Local-symbol focus: **1** seed(s) — compact explore (definition + edge trail, no related-file dump).

**Text usage sites** (no call-edge indexed for these names — scanned in-repo)

- `openid4vp` — vpapp/src/main/kotlin/BenchBindings5.kt:2  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings5.kt:3  `import bench.openid4vp.runtime.*`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings5.kt:7  `ApiCall("openid4vp_422","Consensus.NegativeConsensus","/**\n     * No consensus. Holder decided to reject\n     * the re`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings5.kt:8  `ApiCall("openid4vp_423","Consensus.PositiveConsensus()","/**\n     * Positive consensus. Holder decided to respond to th`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings5.kt:9  `ApiCall("openid4vp_424","Consensus.PositiveConsensus.verifiablePresentations","val verifiablePresentations: VerifiablePr`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings5.kt:10  `ApiCall("openid4vp_425","Consensus.PositiveConsensus.copy()","/**\n     * Positive consensus. Holder decided to respond `
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings5.kt:11  `ApiCall("openid4vp_426","Consensus.PositiveConsensus.component1()","val verifiablePresentations: VerifiablePresentations`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings5.kt:12  `ApiCall("openid4vp_427","DispatchOutcome.RedirectURI()","/**\n     * In case verifier requested response to be redirecte`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings5.kt:13  `ApiCall("openid4vp_428","DispatchOutcome.RedirectURI.value","val value: URI","openid4vp/src/main/kotlin/eu/europa/ec/eud`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings5.kt:14  `ApiCall("openid4vp_429","DispatchOutcome.RedirectURI.copy()","/**\n     * In case verifier requested response to be redi`

> These lines are the in-repo **call/filter sites** for the named member. use the evidence shown from them + Source — Avoid duplicate reads of unchanged ranges;

**Source digests**

> The displayed source ranges are available as evidence. Inspect omitted ranges or changed files when needed; avoid repeating unchanged ranges.

**`vpapp/src/main/kotlin/BenchBindings5.kt`** — BenchBindings5(class)
```kotlin

4	import java.net.URI
5	import kotlinx.serialization.json.JsonObject
6	object BenchBindings5 { fun calls(): List<ApiCall> = listOf(
7	ApiCall("openid4vp_422","Consensus.NegativeConsensus","/**\n     * No consensus. Holder decided to reject\n     * the request\n     */\n    data object NegativeConsensus : Consensus ","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt:30","{}") { i -> eu.europa.ec.eudi.openid4vp.Consensus.`NegativeConsensus` },
8	ApiCall("openid4vp_423","Consensus.PositiveConsensus()","/**\n     * Positive consensus. Holder decided to respond to the request.\n     * The wallet has claims that fulfill Verifier's query, and the holder has chosen the claims to include.\n     *\n     * @property verifiablePresentations the Verifiable Presentations to be included in the authorization response\n     */\n    data class PositiveConsensus(\n        val verifiablePresentations: VerifiablePresentations,\n    ) : Consensus","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt:40","{\"verifiablePresentations\": \"VerifiablePresentations\"}") { i -> eu.europa.ec.eudi.openid4vp.Consensus.PositiveConsensus(i.value<eu.europa.ec.eudi.openid4vp.VerifiablePresentations>("verifiablePresentations")) },
9	ApiCall("openid4vp_424","Consensus.PositiveConsensus.verifiablePresentations","val verifiablePresentations: VerifiablePresentations","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt:41","{\"_receiver\": \"eu.europa.ec.eudi.openid4vp.Consensus.PositiveConsensus\"}") { i -> i.value<eu.europa.ec.eudi.openid4vp.Consensus.PositiveConsensus> ("_receiver").`verifiablePresentations` },
10	ApiCall("openid4vp_425","Consensus.PositiveConsensus.copy()","/**\n     * Positive consensus. Holder decided to respond to the request.\n     * The wallet has claims that fulfill Verifier's query, and the holder has chosen the claims to include.\n     *\n     * @property verifiablePresentations the Verifiable Presentations to be included in the authorization response\n     */\n    data class PositiveConsensus(\n        val verifiablePresentations: VerifiablePresentations,\n    ) : Consensus","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt:40","{\"_receiver\": \"eu.europa.ec.eudi.openid4vp.Consensus.PositiveConsensus\", \"verifiablePresentations\": \"VerifiablePresentations\"}") { i -> i.value<eu.eu
... (trimmed — answer from visible lines; do not Read the rest)
```

---
> **Compact local explore complete — use the evidence shown.** Avoid duplicate reads of unchanged ranges;


HomeGraph status=full — complete and up to date.

```

##### callers (exit 0)

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::BenchBindings5"

```

##### callees (exit 0)

```text

Callees of "eu.europa.ec.eudi.openid4vp::BenchBindings5" (6):

method      value
  vpapp/src/main/kotlin/Runtime.kt:44

class       ApiCall
  vpapp/src/main/kotlin/Runtime.kt:25

class       PositiveConsensus
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt:40

class       RedirectURI
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt:54

class       Accepted
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt:66

class       Rejected
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt:77


```

##### impact (exit 0)

```text

Impact of changing "eu.europa.ec.eudi.openid4vp::BenchBindings5" — 1 affected symbols:

vpapp/src/main/kotlin/BenchBindings5.kt
  method      calls:6


```

#### `eu.europa.ec.eudi.openid4vp::BenchBindings6`

##### explore (exit 0)

```text
HomeGraph project root: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r01`
Paths below are repo-relative to that root. Pass them to Read/Grep as-is, or join as `<root>/<relative>` (use `/`). Do not invent experiment/result directory prefixes.

**Exploration: eu.europa.ec.eudi.openid4vp::BenchBindings6**

> **Coarse locate complete.** Treat Source + trail as already Read for these symbols. Answer from them; Avoid duplicate reads of unchanged ranges; ONE narrow Grep is OK only for residual literals / unindexed wiring — not a repo-wide storm.

Local-symbol focus: **1** seed(s) — compact explore (definition + edge trail, no related-file dump).

**Text usage sites** (no call-edge indexed for these names — scanned in-repo)

- `openid4vp` — vpapp/src/main/kotlin/BenchBindings6.kt:2  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings6.kt:3  `import bench.openid4vp.runtime.*`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings6.kt:6  `ApiCall("openid4vp_444","OpenId4VPSpec","/**\n * [OpenId For Verifiable presentations](https://openid.net/specs/openid-4`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings6.kt:7  `ApiCall("openid4vp_445","OpenId4VPSpec.RESPONSE_URI","const val RESPONSE_URI: String","openid4vp/src/main/kotlin/eu/euro`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings6.kt:8  `ApiCall("openid4vp_446","OpenId4VPSpec.DCQL_QUERY","const val DCQL_QUERY: String","openid4vp/src/main/kotlin/eu/europa/e`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings6.kt:9  `ApiCall("openid4vp_447","OpenId4VPSpec.NONCE","const val NONCE: String","openid4vp/src/main/kotlin/eu/europa/ec/eudi/ope`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings6.kt:10  `ApiCall("openid4vp_448","OpenId4VPSpec.CLIENT_ID_PREFIX_SEPARATOR","const val CLIENT_ID_PREFIX_SEPARATOR","openid4vp/src`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings6.kt:11  `ApiCall("openid4vp_449","OpenId4VPSpec.CLIENT_ID_PREFIX_PRE_REGISTERED","const val CLIENT_ID_PREFIX_PRE_REGISTERED","ope`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings6.kt:12  `ApiCall("openid4vp_450","OpenId4VPSpec.CLIENT_ID_PREFIX_REDIRECT_URI","const val CLIENT_ID_PREFIX_REDIRECT_URI","openid4`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings6.kt:13  `ApiCall("openid4vp_451","OpenId4VPSpec.CLIENT_ID_PREFIX_OPENID_FEDERATION","const val CLIENT_ID_PREFIX_OPENID_FEDERATION`

> These lines are the in-repo **call/filter sites** for the named member. use the evidence shown from them + Source — Avoid duplicate reads of unchanged ranges;

**Source digests**

> The displayed source ranges are available as evidence. Inspect omitted ranges or changed files when needed; avoid repeating unchanged ranges.

**`vpapp/src/main/kotlin/BenchBindings6.kt`** — BenchBindings6(class)
```kotlin

3	import bench.openid4vp.runtime.*
4	
5	object BenchBindings6 { fun calls(): List<ApiCall> = listOf(
6	ApiCall("openid4vp_444","OpenId4VPSpec","/**\n * [OpenId For Verifiable presentations](https://openid.net/specs/openid-4-verifiable-presentations-1_0.html)\n */\nobject OpenId4VPSpec ","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:21","{}") { i -> `OpenId4VPSpec` },
7	ApiCall("openid4vp_445","OpenId4VPSpec.RESPONSE_URI","const val RESPONSE_URI: String","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:22","{}") { i -> eu.europa.ec.eudi.openid4vp.OpenId4VPSpec.`RESPONSE_URI` },
8	ApiCall("openid4vp_446","OpenId4VPSpec.DCQL_QUERY","const val DCQL_QUERY: String","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:23","{}") { i -> eu.europa.ec.eudi.openid4vp.OpenId4VPSpec.`DCQL_QUERY` },
9	ApiCall("openid4vp_447","OpenId4VPSpec.NONCE","const val NONCE: String","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:24","{}") { i -> eu.europa.ec.eudi.openid4vp.OpenId4VPSpec.`NONCE` },
10	ApiCall("openid4vp_448","OpenId4VPSpec.CLIENT_ID_PREFIX_SEPARATOR","const val CLIENT_ID_PREFIX_SEPARATOR","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:26","{}") { i -> eu.europa.ec.eudi.openid4vp.OpenId4VPSpec.`CLIENT_ID_PREFIX_SEPARATOR` },
11	ApiCall("openid4vp_449","OpenId4VPSpec.CLIENT_ID_PREFIX_PRE_REGISTERED","const val CLIENT_ID_PREFIX_PRE_REGISTERED","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:27","{}") { i -> eu.europa.ec.eudi.openid4vp.OpenId4VPSpec.`CLIENT_ID_PREFIX_PRE_REGISTERED` },
12	ApiCall("openid4vp_450","OpenId4VPSpec.CLIENT_ID_PREFIX_REDIRECT_URI","const val CLIENT_ID_PREFIX_REDIRECT_URI","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:28","{}") { i -> eu.europa.ec.eudi.openid4vp.OpenId4VPSpec.`CLIENT_ID_PREFIX_REDIRECT_URI` },
13	ApiCall("openid4vp_451","OpenId4VPSpec.CLIENT_ID_PREFIX_OPENID_FEDERATION","const val CLIENT_ID_PREFIX_OPENID_FEDERATION","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:29","{}") { i -> eu.europa.ec.eudi.openid4vp.OpenId4VPSpec.`CLIENT_ID_PREFIX_OPENID_FEDERATION` },
14	ApiCall("openid4vp_452","OpenId4VPSpec.CLIENT_ID_PREFIX_DECENTRALIZED_IDENTIFIER","const val CLIENT_ID_PREFIX_DECENTRALIZED_IDENTIFIER","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:30","{}") { i -> eu.europa.ec.eudi.openid4vp.OpenId4VPSpec.`CLIE
... (trimmed — answer from visible lines; do not Read the rest)
```

---
> **Compact local explore complete — use the evidence shown.** Avoid duplicate reads of unchanged ranges;


HomeGraph status=full — complete and up to date.

```

##### callers (exit 0)

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::BenchBindings6"

```

##### callees (exit 0)

```text

Callees of "eu.europa.ec.eudi.openid4vp::BenchBindings6" (1):

class       ApiCall
  vpapp/src/main/kotlin/Runtime.kt:25


```

##### impact (exit 0)

```text

Impact of changing "eu.europa.ec.eudi.openid4vp::BenchBindings6" — 1 affected symbols:

vpapp/src/main/kotlin/BenchBindings6.kt
  method      calls:5


```

#### `eu.europa.ec.eudi.openid4vp::BenchBindings7`

##### explore (exit 0)

```text
HomeGraph project root: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r01`
Paths below are repo-relative to that root. Pass them to Read/Grep as-is, or join as `<root>/<relative>` (use `/`). Do not invent experiment/result directory prefixes.

**Exploration: eu.europa.ec.eudi.openid4vp::BenchBindings7**

> **Coarse locate complete.** Treat Source + trail as already Read for these symbols. Answer from them; Avoid duplicate reads of unchanged ranges; ONE narrow Grep is OK only for residual literals / unindexed wiring — not a repo-wide storm.

Local-symbol focus: **1** seed(s) — compact explore (definition + edge trail, no related-file dump).

**Text usage sites** (no call-edge indexed for these names — scanned in-repo)

- `openid4vp` — vpapp/src/main/kotlin/BenchBindings7.kt:2  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings7.kt:3  `import bench.openid4vp.runtime.*`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings7.kt:9  `import eu.europa.ec.eudi.openid4vp.dcql.QueryId`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings7.kt:17  `ApiCall("openid4vp_521","Scope.value","val value: String","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.k`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings7.kt:18  `ApiCall("openid4vp_522","Scope.items()","fun items(): List<Scope> =\n        when (value) ","openid4vp/src/main/kotlin/e`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings7.kt:19  `ApiCall("openid4vp_523","Scope.plus()","operator fun plus(other: Scope): Scope","openid4vp/src/main/kotlin/eu/europa/ec/`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings7.kt:20  `ApiCall("openid4vp_524","Scope.contains()","operator fun contains(other: Scope): Boolean ","openid4vp/src/main/kotlin/eu`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings7.kt:21  `ApiCall("openid4vp_525","Scope.Companion","companion object ","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Typ`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings7.kt:22  `ApiCall("openid4vp_526","Scope.Companion.mergeOrNull()","fun List<Scope>.mergeOrNull(): Scope? =\n            if (isEmpt`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings7.kt:23  `ApiCall("openid4vp_527","Scope.Companion.OpenId","val OpenId","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Typ`

> These lines are the in-repo **call/filter sites** for the named member. use the evidence shown from them + Source — Avoid duplicate reads of unchanged ranges;

**Source digests**

> The displayed source ranges are available as evidence. Inspect omitted ranges or changed files when needed; avoid repeating unchanged ranges.

**`vpapp/src/main/kotlin/BenchBindings7.kt`** — BenchBindings7(class)
```kotlin

14	import kotlinx.serialization.UseSerializers
15	import kotlinx.serialization.json.JsonObject
16	object BenchBindings7 { fun calls(): List<ApiCall> = listOf(
17	ApiCall("openid4vp_521","Scope.value","val value: String","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:36","{\"_receiver\": \"eu.europa.ec.eudi.openid4vp.Scope\"}") { i -> i.value<eu.europa.ec.eudi.openid4vp.Scope> ("_receiver").`value` },
18	ApiCall("openid4vp_522","Scope.items()","fun items(): List<Scope> =\n        when (value) ","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:38","{\"_receiver\": \"eu.europa.ec.eudi.openid4vp.Scope\"}") { i -> i.value<eu.europa.ec.eudi.openid4vp.Scope> ("_receiver").`items`() },
19	ApiCall("openid4vp_523","Scope.plus()","operator fun plus(other: Scope): Scope","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:44","{\"_receiver\": \"eu.europa.ec.eudi.openid4vp.Scope\", \"other\": \"Scope\"}") { i -> i.value<eu.europa.ec.eudi.openid4vp.Scope> ("_receiver").`plus`(i.value<eu.europa.ec.eudi.openid4vp.Scope>("other")) },
20	ApiCall("openid4vp_524","Scope.contains()","operator fun contains(other: Scope): Boolean ","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:46","{\"_receiver\": \"eu.europa.ec.eudi.openid4vp.Scope\", \"other\": \"Scope\"}") { i -> i.value<eu.europa.ec.eudi.openid4vp.Scope> ("_receiver").`contains`(i.value<eu.europa.ec.eudi.openid4vp.Scope>("other")) },
21	ApiCall("openid4vp_525","Scope.Companion","companion object ","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:52","{}") { i -> eu.europa.ec.eudi.openid4vp.Scope.`Companion` },
22	ApiCall("openid4vp_526","Scope.Companion.mergeOrNull()","fun List<Scope>.mergeOrNull(): Scope? =\n            if (isEmpty())\n                null\n            else\n                fold(EMPTY, Scope::plus)","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:53","{\"_extension\": \"List<eu.europa.ec.eudi.openid4vp.Scope>\"}") { i -> with(eu.europa.ec.eudi.openid4vp.Scope.Companion) { i.value<List<eu.europa.ec.eudi.openid4vp.Scope>> ("_extension").`mergeOrNull`() } },
23	ApiCall("openid4vp_527","Scope.Companion.OpenId","val OpenId","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:59","{}") { i -> eu.europa.ec.eudi.openid4vp.Scope.Companion.`OpenId` },
24	ApiCall("openid4vp_528","Scope.Companion.make()","fun make(s: String): Scope? =\n
... (trimmed — answer from visible lines; do not Read the rest)
```

---
> **Compact local explore complete — use the evidence shown.** Avoid duplicate reads of unchanged ranges;


HomeGraph status=full — complete and up to date.

```

##### callers (exit 0)

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::BenchBindings7"

```

##### callees (exit 0)

```text

Callees of "eu.europa.ec.eudi.openid4vp::BenchBindings7" (20):

method      value
  vpapp/src/main/kotlin/Runtime.kt:44

class       ApiCall
  vpapp/src/main/kotlin/Runtime.kt:25

class       Scope
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:34

class       VerifierId
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:162

class       CoseAlgorithm
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:351

class       Query
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:227

class       QueryJwt
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:231

class       Fragment
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:239

class       FragmentJwt
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:243

class       DirectPost
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:247

class       DirectPostJwt
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:251

class       Generic
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:279

class       JsonObj
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:284

class       VerifiablePresentations
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:290

class       ResponseEncryptionSpecification
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:303

class       DiffieHellman
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:315

class       HashAlgorithm
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:325

class       TransactionDataType
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:340

class       VpFormatsSupported
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:359

class       SdJwtVc
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:197


```

##### impact (exit 0)

```text

Impact of changing "eu.europa.ec.eudi.openid4vp::BenchBindings7" — 1 affected symbols:

vpapp/src/main/kotlin/BenchBindings7.kt
  method      calls:16


```

#### `eu.europa.ec.eudi.openid4vp.dcql::BenchBindings8`

##### explore (exit 0)

```text
HomeGraph project root: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r01`
Paths below are repo-relative to that root. Pass them to Read/Grep as-is, or join as `<root>/<relative>` (use `/`). Do not invent experiment/result directory prefixes.

**Exploration: eu.europa.ec.eudi.openid4vp.dcql::BenchBindings8**

> **Coarse locate complete.** Treat Source + trail as already Read for these symbols. Answer from them; Avoid duplicate reads of unchanged ranges; ONE narrow Grep is OK only for residual literals / unindexed wiring — not a repo-wide storm.

Local-symbol focus: **1** seed(s) — compact explore (definition + edge trail, no related-file dump).

**Text usage sites** (no call-edge indexed for these names — scanned in-repo)

- `dcql` — vpapp/src/main/kotlin/BenchBindings8.kt:2  `package eu.europa.ec.eudi.openid4vp.dcql`
- `dcql` — vpapp/src/main/kotlin/BenchBindings8.kt:14  `ApiCall("openid4vp_630","ClaimPath()","/**\n * The path is a non-empty [list][value] of [elements][ClaimPathElement],\n `
- `dcql` — vpapp/src/main/kotlin/BenchBindings8.kt:15  `ApiCall("openid4vp_631","ClaimPath.value","val value: List<ClaimPathElement>","openid4vp/src/main/kotlin/eu/europa/ec/eu`
- `dcql` — vpapp/src/main/kotlin/BenchBindings8.kt:16  `ApiCall("openid4vp_632","ClaimPath.toString()","override fun toString(): String","openid4vp/src/main/kotlin/eu/europa/ec`
- `dcql` — vpapp/src/main/kotlin/BenchBindings8.kt:17  `ApiCall("openid4vp_633","ClaimPath.plus()","operator fun plus(other: ClaimPathElement): ClaimPath","openid4vp/src/main/k`
- `dcql` — vpapp/src/main/kotlin/BenchBindings8.kt:18  `ApiCall("openid4vp_634","ClaimPath.plus()","operator fun plus(other: ClaimPath): ClaimPath","openid4vp/src/main/kotlin/e`
- `dcql` — vpapp/src/main/kotlin/BenchBindings8.kt:19  `ApiCall("openid4vp_635","ClaimPath.contains()","operator fun contains(that: ClaimPath): Boolean =\n        value.foldInd`
- `dcql` — vpapp/src/main/kotlin/BenchBindings8.kt:20  `ApiCall("openid4vp_636","ClaimPath.allArrayElements()","/**\n     * Appends a wild-card indicator [ClaimPathElement.AllA`
- `dcql` — vpapp/src/main/kotlin/BenchBindings8.kt:21  `ApiCall("openid4vp_637","ClaimPath.arrayElement()","/**\n     * Appends an indexed path [ClaimPathElement.ArrayElement]\`
- `dcql` — vpapp/src/main/kotlin/BenchBindings8.kt:22  `ApiCall("openid4vp_638","ClaimPath.claim()","/**\n     * Appends a named path [ClaimPathElement.Claim]\n     */\n    fun`

> These lines are the in-repo **call/filter sites** for the named member. use the evidence shown from them + Source — Avoid duplicate reads of unchanged ranges;

**Source digests**

> The displayed source ranges are available as evidence. Inspect omitted ranges or changed files when needed; avoid repeating unchanged ranges.

**`vpapp/src/main/kotlin/BenchBindings8.kt`** — BenchBindings8(class)
```kotlin

11	import kotlinx.serialization.json.*
12	import kotlinx.serialization.serializer
13	object BenchBindings8 { fun calls(): List<ApiCall> = listOf(
14	ApiCall("openid4vp_630","ClaimPath()","/**\n * The path is a non-empty [list][value] of [elements][ClaimPathElement],\n * null values, or non-negative integers.\n * It is used to [select][SelectPath] a particular claim in the credential or a set of claims.\n *\n * It is [serialized][ClaimPathSerializer] as a [JsonArray] which may contain\n * string, `null`, or integer elements\n */\n@Serializable(with","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:42","{\"value\": \"List<ClaimPathElement>\"}") { i -> eu.europa.ec.eudi.openid4vp.dcql.ClaimPath(i.value<List<eu.europa.ec.eudi.openid4vp.dcql.ClaimPathElement>>("value")) },
15	ApiCall("openid4vp_631","ClaimPath.value","val value: List<ClaimPathElement>","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:43","{\"_receiver\": \"eu.europa.ec.eudi.openid4vp.dcql.ClaimPath\"}") { i -> i.value<eu.europa.ec.eudi.openid4vp.dcql.ClaimPath> ("_receiver").`value` },
16	ApiCall("openid4vp_632","ClaimPath.toString()","override fun toString(): String","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:49","{\"_receiver\": \"eu.europa.ec.eudi.openid4vp.dcql.ClaimPath\"}") { i -> i.value<eu.europa.ec.eudi.openid4vp.dcql.ClaimPath> ("_receiver").`toString`() },
17	ApiCall("openid4vp_633","ClaimPath.plus()","operator fun plus(other: ClaimPathElement): ClaimPath","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:51","{\"_receiver\": \"eu.europa.ec.eudi.openid4vp.dcql.ClaimPath\", \"other\": \"ClaimPathElement\"}") { i -> i.value<eu.europa.ec.eudi.openid4vp.dcql.ClaimPath> ("_receiver").`plus`(i.value<eu.europa.ec.eudi.openid4vp.dcql.ClaimPathElement>("other")) },
18	ApiCall("openid4vp_634","ClaimPath.plus()","operator fun plus(other: ClaimPath): ClaimPath","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:53","{\"_receiver\": \"eu.europa.ec.eudi.openid4vp.dcql.ClaimPath\", \"other\": \"ClaimPath\"}") { i -> i.value<eu.europa.ec.eudi.openid4vp.dcql.ClaimPath> ("_receiver").`plus`(i.value<eu.europa.ec.eudi.openid4vp.dcql.ClaimPath>("other")) },
19	ApiCall("openid4vp_635","ClaimPath.contains()","operator fun contains(that: ClaimPath): Boolean =\n        value.foldIndexed(this.value.size <= th
... (trimmed — answer from visible lines; do not Read the rest)
```

---
> **Compact local explore complete — use the evidence shown.** Avoid duplicate reads of unchanged ranges;


HomeGraph status=full — complete and up to date.

```

##### callers (exit 0)

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp.dcql::BenchBindings8"

```

##### callees (exit 0)

```text

Callees of "eu.europa.ec.eudi.openid4vp.dcql::BenchBindings8" (6):

method      value
  vpapp/src/main/kotlin/Runtime.kt:44

method      callbackOr
  vpapp/src/main/kotlin/Runtime.kt:46

class       ApiCall
  vpapp/src/main/kotlin/Runtime.kt:25

class       ClaimPath
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:40

class       ArrayElement
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:130

class       Claim
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:146


```

##### impact (exit 0)

```text

Impact of changing "eu.europa.ec.eudi.openid4vp.dcql::BenchBindings8" — 1 affected symbols:

vpapp/src/main/kotlin/BenchBindings8.kt
  method      calls:13


```

#### `eu.europa.ec.eudi.openid4vp.dcql::BenchBindings9`

##### explore (exit 0)

```text
HomeGraph project root: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r01`
Paths below are repo-relative to that root. Pass them to Read/Grep as-is, or join as `<root>/<relative>` (use `/`). Do not invent experiment/result directory prefixes.

**Exploration: eu.europa.ec.eudi.openid4vp.dcql::BenchBindings9**

> **Coarse locate complete.** Treat Source + trail as already Read for these symbols. Answer from them; Avoid duplicate reads of unchanged ranges; ONE narrow Grep is OK only for residual literals / unindexed wiring — not a repo-wide storm.

Local-symbol focus: **1** seed(s) — compact explore (definition + edge trail, no related-file dump).

**Text usage sites** (no call-edge indexed for these names — scanned in-repo)

- `dcql` — vpapp/src/main/kotlin/BenchBindings9.kt:2  `package eu.europa.ec.eudi.openid4vp.dcql`
- `dcql` — vpapp/src/main/kotlin/BenchBindings9.kt:12  `ApiCall("openid4vp_660","DCQL()","@Serializable\ndata class DCQL(\n    /**\n     * A non-empty list of [Credential Queri`
- `dcql` — vpapp/src/main/kotlin/BenchBindings9.kt:13  `ApiCall("openid4vp_661","DCQL.credentials","/**\n     * A non-empty list of [Credential Queries][CredentialQuery], that `
- `dcql` — vpapp/src/main/kotlin/BenchBindings9.kt:14  `ApiCall("openid4vp_662","DCQL.credentialSets","/**\n     * A non-empty list of [credential set queries][CredentialSetQue`
- `dcql` — vpapp/src/main/kotlin/BenchBindings9.kt:15  `ApiCall("openid4vp_663","DCQL.copy()","@Serializable\ndata class DCQL(\n    /**\n     * A non-empty list of [Credential `
- `dcql` — vpapp/src/main/kotlin/BenchBindings9.kt:16  `ApiCall("openid4vp_664","DCQL.component1()","/**\n     * A non-empty list of [Credential Queries][CredentialQuery], that`
- `dcql` — vpapp/src/main/kotlin/BenchBindings9.kt:17  `ApiCall("openid4vp_665","DCQL.component2()","/**\n     * A non-empty list of [credential set queries][CredentialSetQuery`
- `dcql` — vpapp/src/main/kotlin/BenchBindings9.kt:18  `ApiCall("openid4vp_666","Credentials()","/**\n * A non-empty list of [credential queries][CredentialQuery],\n * having u`
- `dcql` — vpapp/src/main/kotlin/BenchBindings9.kt:19  `ApiCall("openid4vp_667","Credentials.value","val value: List<CredentialQuery>","openid4vp/src/main/kotlin/eu/europa/ec/e`
- `dcql` — vpapp/src/main/kotlin/BenchBindings9.kt:20  `ApiCall("openid4vp_668","Credentials.ids","val ids: List<QueryId> get()","openid4vp/src/main/kotlin/eu/europa/ec/eudi/op`

> These lines are the in-repo **call/filter sites** for the named member. use the evidence shown from them + Source — Avoid duplicate reads of unchanged ranges;

**Source digests**

> The displayed source ranges are available as evidence. Inspect omitted ranges or changed files when needed; avoid repeating unchanged ranges.

**`vpapp/src/main/kotlin/BenchBindings9.kt`** — BenchBindings9(class)
```kotlin

9	import kotlinx.serialization.Serializable
10	import kotlinx.serialization.json.*
11	object BenchBindings9 { fun calls(): List<ApiCall> = listOf(
12	ApiCall("openid4vp_660","DCQL()","@Serializable\ndata class DCQL(\n    /**\n     * A non-empty list of [Credential Queries][CredentialQuery], that specify the requested Verifiable Credentials\n     */\n    @SerialName(OpenId4VPSpec.DCQL_CREDENTIALS) @Required val credentials: Credentials,\n    /**\n     * A non-empty list of [credential set queries][CredentialSetQuery], that specifies additional constraints\n     * on which of the requested Verifiable Credentials to return\n     */\n    @SerialName(OpenId4VPSpec.DCQL_CREDENTIAL_SETS) val credentialSets: CredentialSets?","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:28","{\"credentials\": \"Credentials\", \"credentialSets\": \"CredentialSets? (optional in library)\"}") { i -> eu.europa.ec.eudi.openid4vp.dcql.DCQL(i.value<eu.europa.ec.eudi.openid4vp.dcql.Credentials>("credentials"), i.value<eu.europa.ec.eudi.openid4vp.dcql.CredentialSets?>("credentialSets")) },
13	ApiCall("openid4vp_661","DCQL.credentials","/**\n     * A non-empty list of [Credential Queries][CredentialQuery], that specify the requested Verifiable Credentials\n     */\n    @SerialName(OpenId4VPSpec.DCQL_CREDENTIALS) @Required val credentials: Credentials","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:32","{\"_receiver\": \"eu.europa.ec.eudi.openid4vp.dcql.DCQL\"}") { i -> i.value<eu.europa.ec.eudi.openid4vp.dcql.DCQL> ("_receiver").`credentials` },
14	ApiCall("openid4vp_662","DCQL.credentialSets","/**\n     * A non-empty list of [credential set queries][CredentialSetQuery], that specifies additional constraints\n     * on which of the requested Verifiable Credentials to return\n     */\n    @SerialName(OpenId4VPSpec.DCQL_CREDENTIAL_SETS) val credentialSets: CredentialSets?","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:37","{\"_receiver\": \"eu.europa.ec.eudi.openid4vp.dcql.DCQL\"}") { i -> i.value<eu.europa.ec.eudi.openid4vp.dcql.DCQL> ("_receiver").`credentialSets` },
15	ApiCall("openid4vp_663","DCQL.copy()","@Serializable\ndata class DCQL(\n    /**\n     * A non-empty list of [Credential Queries][CredentialQuery], that specify the requested Verifiable Credentials\n     */\n    @SerialName(OpenId4VPSpec.DCQL_CREDENTIALS) @Required val credentials: 
... (trimmed — answer from visible lines; do not Read the rest)
```

---
> **Compact local explore complete — use the evidence shown.** Avoid duplicate reads of unchanged ranges;


HomeGraph status=full — complete and up to date.

```

##### callers (exit 0)

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp.dcql::BenchBindings9"

```

##### callees (exit 0)

```text

Callees of "eu.europa.ec.eudi.openid4vp.dcql::BenchBindings9" (18):

method      value
  vpapp/src/main/kotlin/Runtime.kt:44

method      values
  vpapp/src/main/kotlin/Runtime.kt:51

class       ApiCall
  vpapp/src/main/kotlin/Runtime.kt:25

class       DCQL
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:27

class       Credentials
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:48

class       CredentialSets
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:79

class       TrustedAuthorityType
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:134

class       TrustedAuthority
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:152

class       QueryId
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:178

class       CredentialQuery
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:193

class       ClaimSet
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:331

class       CredentialSetQuery
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:372

class       CredentialQueryIds
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:404

class       ClaimId
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:436

class       ClaimsQuery
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:448

class       DCQLMetaSdJwtVcExtensions
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:517

class       MsoMdocDocType
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:537

class       DCQLMetaMsoMdocExtensions
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:552


```

##### impact (exit 0)

```text

Impact of changing "eu.europa.ec.eudi.openid4vp.dcql::BenchBindings9" — 1 affected symbols:

vpapp/src/main/kotlin/BenchBindings9.kt
  method      calls:11


```

#### `bench.openid4vp.runtime::Catalog`

##### explore (exit 0)

```text
HomeGraph project root: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r01`
Paths below are repo-relative to that root. Pass them to Read/Grep as-is, or join as `<root>/<relative>` (use `/`). Do not invent experiment/result directory prefixes.

**Exploration: bench.openid4vp.runtime::Catalog**

Found 22 symbols across 2 files.

**Dependency list**

Files importing `runtime`, `openid4vp`, `Catalog`, `bench` (100 total):

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` (line 18)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` (line 19)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` (line 20)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` (line 21)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` (line 22)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt` (line 26)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt` (line 27)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt` (line 28)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt` (line 18)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt` (line 19)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt` (line 20)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/DID.kt` (line 18)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt` (line 20)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt` (line 21)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt` (line 22)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt` (line 22)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt` (line 23)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt` (line 24)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt` (line 25)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt` (line 26)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt` (line 27)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt` (line 18)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt` (line 19)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt` (line 18)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt` (line 18)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt` (line 19)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt` (line 34)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt` (line 37)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt` (line 26)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt` (line 27)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt` (line 18)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt` (line 19)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/UriSupport.kt` (line 19)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ValidatedClientMetaData.kt` (line 18)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ValidatedClientMetaData.kt` (line 19)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ValidatedClientMetaData.kt` (line 20)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/WalletMetaData.kt` (line 20)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationRequestErrorCode.kt` (line 18)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationRequestErrorCode.kt` (line 19)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationRequestErrorCode.kt` (line 20)
- … and 60 more

> use the evidence shown.** Complete list of **100** matching import site(s) for `runtime`, `openid4vp`, `Catalog`, `bench`. Avoid duplicate reads of unchanged ranges;

**Anchors**

- `vpapp/src/main/kotlin/Catalog.kt` — `Catalog`(class:2), `all`(constant:2), `bench.openid4vp.runtime`(namespace:1)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `AuthorizationRequestOverHttpResolver`(interface:702), `AuthorizationRequestOverDCApiResolver`(interface:715), `ErrorDispatchDetails`(class:686), `Resolution`(interface:650)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt` — `ensureMsoMdoc`(method:482), `MsoMdocClaimsQueryExtension`(interface:564), `DCQL`(class:27)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt` — `OpenId4VPConfig`(class:538), `SupportedClientIdPrefix`(interface:69), `SelfIssued`(constant:619), `supportedClientIdPrefix`(method:623)
- `vpapp/src/main/kotlin/Activities.kt` — `refresh`(function:52), `onCreate`(method:82), `bench.openid4vp.ui`(namespace:1), `ApiActivity`(class:78)
- `vpapp/src/main/kotlin/BenchBindings1.kt` — `eu.europa.ec.eudi.openid4vp`(namespace:2), `calls`(method:20)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt` — `OpenId4Vp`(interface:37), `OverRedirects`(interface:38), `OverDcAPI`(interface:44), `overRedirects`(method:50)
- `vpapp/src/main/kotlin/Runtime.kt` — `Inputs`(class:43), `Values`(class:26), `decode`(function:53), `ApiCall`(class:25)
- `vpapp/src/main/kotlin/TypeCatalog.kt` — `TypeCatalog`(class:3), `types`(constant:3), `bench.openid4vp.runtime`(namespace:1)

> Body digests only for the top **2** file(s) below; remaining anchors are path-only.

**Source digests**

> The displayed source ranges are available as evidence. Inspect omitted ranges or changed files when needed; avoid repeating unchanged ranges.

**`vpapp/src/main/kotlin/Catalog.kt`** — Catalog(class), all(constant), bench.openid4vp.runtime(namespace)

```kotlin
1	package bench.openid4vp.runtime
2	object Catalog { val all: List<ApiCall> by lazy { eu.europa.ec.eudi.openid4vp.BenchBindings0.calls() + eu.europa.ec.eudi.openid4vp.BenchBindings1.calls() + eu.europa.ec.eudi.openid4vp.BenchBindings2.calls() + eu.europa.ec.eudi.openid4vp.BenchBindings3.calls() + eu.europa.ec.eudi.openid4vp.BenchBindings4.calls() + eu.europa.ec.eudi.openid4vp.BenchBindings5.calls() + eu.europa.ec.eudi.openid4vp.BenchBindings6.calls() + eu.europa.ec.eudi.openid4vp.BenchBindings7.calls() + eu.europa.ec.eudi.openid4vp.dcql.BenchBindings8.calls() + eu.europa.ec.eudi.openid4vp.dcql.BenchBindings9.calls() + eu.europa.ec.eudi.openid4vp.internal.BenchBindings10.calls() + eu.europa.ec.eudi.openid4vp.internal.request.BenchBindings11.calls() } }
3	
```

**`openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt`** — eu.europa.ec.eudi.openid4vp(namespace), query-anchor(anchor)
> ⚠ Filename does not match primary declaration: file `Config` vs `OpenId4VPConfig` — prefer the declaration name for edits and follow-up queries.

```kotlin
14	 * limitations under the License.
15	 */
16	package eu.europa.ec.eudi.openid4vp
17	
18	import com.nimbusds.jose.EncryptionMethod
```


> Some file sections were trimmed for size. For a specific symbol you still need, run another `homegraph_explore` with its exact name — line-numbered source, cheaper and more complete than Read.

> Retrieval returned the evidence shown above. Check missing requirements, continue the requested edits, and verify the resulting code.

HomeGraph status=full — complete and up to date.

```

##### callers (exit 0)

```text

Callers of "bench.openid4vp.runtime::Catalog" (20):

namespace   bench.tests
  vpapp/src/androidTest/kotlin/bench/tests/ButtonInstrumentedTest.kt:1

namespace   bench
  vpapp/src/test/kotlin/bench/ClaimBindingTests.kt:1

namespace   bench
  vpapp/src/test/kotlin/bench/FixtureContracts.kt:1

namespace   bench
  vpapp/src/test/kotlin/bench/PresentationBindingTest.kt:1

namespace   bench
  vpapp/src/test/kotlin/bench/PublicModelTest.kt:1

namespace   bench
  vpapp/src/test/kotlin/bench/PublicSurfaceTest.kt:1

namespace   bench
  vpapp/src/test/kotlin/bench/RequestResolutionBindingTest.kt:1

method      everyCatalogEntryAppearsAsButton
  vpapp/src/androidTest/kotlin/bench/tests/ButtonInstrumentedTest.kt:34

method      runButtonInvokesLibraryConstructor
  vpapp/src/androidTest/kotlin/bench/tests/ButtonInstrumentedTest.kt:45

method      catalogRestoresSearchOnNextLaunch
  vpapp/src/androidTest/kotlin/bench/tests/ButtonInstrumentedTest.kt:133

function    refresh
  vpapp/src/main/kotlin/Activities.kt:52

method      onCreate
  vpapp/src/main/kotlin/Activities.kt:82

method      call
  vpapp/src/test/kotlin/bench/ClaimBindingTests.kt:31

function    call
  vpapp/src/test/kotlin/bench/FixtureContracts.kt:83

method      runApi
  vpapp/src/test/kotlin/bench/PresentationBindingTest.kt:50

method      call
  vpapp/src/test/kotlin/bench/PublicApiTest.kt:10

method      eachButtonHasUniqueCallable
  vpapp/src/test/kotlin/bench/PublicApiTest.kt:11

method      formatConstructorAndGetterInvokeLibrary
  vpapp/src/test/kotlin/bench/PublicApiTest.kt:12

method      exercisesPublicModel
  vpapp/src/test/kotlin/bench/PublicModelTest.kt:29

method      compiledCatalogMatchesReleaseInventory
  vpapp/src/test/kotlin/bench/PublicSurfaceTest.kt:40


```

##### callees (exit 0)

```text
ℹ No callees found for "bench.openid4vp.runtime::Catalog"

```

##### impact (exit 0)

```text

Impact of changing "bench.openid4vp.runtime::Catalog" — 71 affected symbols:

vpapp/src/main/kotlin/Catalog.kt
  class       Catalog:2
  constant    all:2

openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt
  class       VerifiablePresentations:290

openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/Example.kt
  method      holderConsent:300

openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponseBuilderTest.kt
  function    test:105

openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponseDispatcherTest.kt
  function    test:111

openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt
  function    test:250
  method      vpTokenWithMultipleMixedPresentations:531
  method      vpTokenWithMultipleGenericPresentations:561
  method      dcqlVpTokenWithGenericPresentation:613
  method      `if response mode is dc_api, positive consensus is assembled as vp_token JsonObject`:954
  method      `if response mode is dc_api jwt, positive consensus is assembled as an encrypted response embedded in JsonObject`:999

vpapp/src/main/kotlin/BenchBindings7.kt
  method      calls:16

openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt
  method      ensureMsoMdoc:482
  method      ensureValid:301
  method      mdoc:467

vpapp/src/test/kotlin/bench/PublicApiTest.kt
  method      eachButtonHasUniqueCallable:11
  method      call:10
  method      formatConstructorAndGetterInvokeLibrary:12
  method      queryIdValidatesRealInput:23

vpapp/src/androidTest/kotlin/bench/tests/ButtonInstrumentedTest.kt
  namespace   bench.tests:1
  method      everyCatalogEntryAppearsAsButton:34
  method      runButtonInvokesLibraryConstructor:45
  method      catalogRestoresSearchOnNextLaunch:133

vpapp/src/test/kotlin/bench/ClaimBindingTests.kt
  namespace   bench:1
  method      call:31
  function    serialize:39
  function    deserialize:42
  method      `openid4vp_633 openid4vp_634 openid4vp_635 openid4vp_636 openid4vp_637 openid4vp_638 openid4vp_639 openid4vp_640 openid4vp_641 openid4vp_645 openid4vp_654 openid4vp_655 exact claim path operations`:50

vpapp/src/test/kotlin/bench/FixtureContracts.kt
  namespace   bench:1
  method      property:167
  function    call:83
  method      verifiesBinding:72

vpapp/src/test/kotlin/bench/PresentationBindingTest.kt
  namespace   bench:1
  method      runApi:50
  method      openid4vp_36_certificateCommonName:18
  method      openid4vp_37_omissionUsesLibraryDefaultAndExplicitCallbackStillWorks:23

vpapp/src/test/kotlin/bench/PublicModelTest.kt
  namespace   bench:1
  method      property:63
  method      exercisesPublicModel:29

vpapp/src/test/kotlin/bench/PublicSurfaceTest.kt
  namespace   bench:1
  method      declaredPropertyValue:126
  method      compiledCatalogMatchesReleaseInventory:40
  method      exercisesPublicDeclaration:61
  method      cases:143

vpapp/src/test/kotlin/bench/RequestResolutionBindingTest.kt
  namespace   bench:1
  method      call:78
  method      `openid4vp_420 openid4vp_244 resolves local presentation request`:27
  method      `openid4vp_421 openid4vp_245 rejects unsupported DC API protocol`:48
  method      `openid4vp_521 openid4vp_522 openid4vp_523 openid4vp_524 openid4vp_526 openid4vp_528 scope contract`:57

vpapp/src/main/kotlin/Activities.kt
  function    refresh:52
  function    afterTextChanged:70
  method      onCreate:32
  method      onCreate:82

vpapp/src/test/kotlin/bench/P1PresentationContractsTest.kt
  method      failure:203
  method      `openid4vp_43 openid4vp_44 openid4vp_45 openid4vp_54 openid4vp_61 transaction data wire and rejection`:21
  method      `openid4vp_303 openid4vp_317 openid4vp_326 openid4vp_327 openid4vp_328 openid4vp_585 encryption configuration`:64
  method      `openid4vp_330 openid4vp_353 openid4vp_383 openid4vp_405 openid4vp_406 openid4vp_412 request and wallet configuration`:114

vpapp/src/test/kotlin/bench/P1PresentationProtocolTest.kt
  method      openid4vp_244_fetchesGetAndPostAndRejectsInvalidSignedRequest:45
  method      `openid4vp_245 openid4vp_421 parses DC API and enforces configured formats`:115
  method      verifyDispatch:144

vpapp/src/test/kotlin/bench/PresentationOperationsTest.kt
  method      `openid4vp_282 openid4vp_283 openid4vp_344 openid4vp_345 openid4vp_540 openid4vp_542 openid4vp_552 client and request methods`:27
  method      `openid4vp_214 openid4vp_215 openid4vp_229 openid4vp_230 resolution failures and success callback`:50
  method      `openid4vp_254 openid4vp_255 openid4vp_372 openid4vp_774 openid4vp_775 forwards certificate and DID inputs`:76
  method      `openid4vp_43 openid4vp_44 openid4vp_45 openid4vp_54 openid4vp_61 openid4vp_83 transaction and verifier data`:104
  method      `openid4vp_692 openid4vp_693 openid4vp_694 trusted authority factory types`:129
  method      verifyDcql:143
  method      `openid4vp_409 openid4vp_410 openid4vp_411 openid4vp_439 openid4vp_440 openid4vp_441 openid4vp_442 openid4vp_443 response dispatch`:190

vpapp/src/test/kotlin/bench/SerializerFactoryTest.kt
  method      encodesDecodesAndRejectsInvalidInput:23

vpapp/src/test/kotlin/bench/SignedDcApiBindingTest.kt
  method      `openid4vp_245 openid4vp_421 signed DC API validates origins signature and validity`:42
  function    request:74


```

#### `bench.openid4vp.runtime::ApiCall`

##### explore (exit 0)

```text
HomeGraph project root: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r01`
Paths below are repo-relative to that root. Pass them to Read/Grep as-is, or join as `<root>/<relative>` (use `/`). Do not invent experiment/result directory prefixes.

**Exploration: bench.openid4vp.runtime::ApiCall**

> **Coarse locate complete.** Treat Source + trail as already Read for these symbols. Answer from them; Avoid duplicate reads of unchanged ranges; ONE narrow Grep is OK only for residual literals / unindexed wiring — not a repo-wide storm.

Local-symbol focus: **3** seed(s), **2** caller/callee neighbor(s) — compact explore (definition + edge trail, no related-file dump).

**Blast radius — what depends on these (update/verify before editing)**

- `ApiCall` (vpapp/src/main/kotlin/Runtime.kt:25) — 3 callers in `vpapp/src/main/kotlin/BenchBindings7.kt`, `vpapp/src/main/kotlin/BenchBindings0.kt`; tests: `vpapp/src/test/kotlin/bench/PublicSurfaceTest.kt`

**Call / use trail**

- `ApiCall` (class) — vpapp/src/main/kotlin/Runtime.kt:25
  ← used by `calls` (method) — vpapp/src/main/kotlin/BenchBindings7.kt:16
  ← used by `bench` (namespace) — vpapp/src/test/kotlin/bench/PublicSurfaceTest.kt:1
  ← used by `calls` (method) — vpapp/src/main/kotlin/BenchBindings0.kt:18
- `calls` (method) — vpapp/src/main/kotlin/BenchBindings7.kt:16
  → calls `value` (method) — vpapp/src/main/kotlin/Runtime.kt:44
  → calls `ApiCall` (class) — vpapp/src/main/kotlin/Runtime.kt:25
  → calls `Scope` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:34
  → calls `VerifierId` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:162
  → calls `CoseAlgorithm` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:351
  → calls `Query` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:227
  → calls `QueryJwt` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:231
  → calls `Fragment` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:239
- `calls` (method) — vpapp/src/main/kotlin/BenchBindings0.kt:18
  → calls `value` (method) — vpapp/src/main/kotlin/Runtime.kt:44
  → calls `legalName` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:106
  → calls `callbackOr` (method) — vpapp/src/main/kotlin/Runtime.kt:46
  → calls `ApiCall` (class) — vpapp/src/main/kotlin/Runtime.kt:25
  → calls `Preregistered` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:39
  → calls `RedirectUri` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:44
  → calls `DecentralizedIdentifier` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:48
  → calls `VerifierAttestation` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:52

> Prefer these call/use sites + Source below. Avoid duplicate reads of unchanged ranges; ONE narrow Grep only for residual unindexed wiring.

**Text usage sites** (no call-edge indexed for these names — scanned in-repo)

- `runtime` — vpapp/src/main/kotlin/BenchBindings0.kt:3  `import bench.openid4vp.runtime.*`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings0.kt:2  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings0.kt:3  `import bench.openid4vp.runtime.*`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings0.kt:4  `import eu.europa.ec.eudi.openid4vp.Client.*`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings0.kt:5  `import eu.europa.ec.eudi.openid4vp.dcql.CredentialQueryIds`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings0.kt:6  `import eu.europa.ec.eudi.openid4vp.dcql.DCQL`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings0.kt:7  `import eu.europa.ec.eudi.openid4vp.dcql.QueryId`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings0.kt:8  `import eu.europa.ec.eudi.openid4vp.internal.*`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings0.kt:9  `import eu.europa.ec.eudi.openid4vp.internal.request.RequestUriMethod`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings0.kt:19  `ApiCall("openid4vp_1","Client.Preregistered()","data class Preregistered(\n        val clientId: OriginalClientId,\n    `

> These lines are the in-repo **call/filter sites** for the named member. use the evidence shown from them + Source — Avoid duplicate reads of unchanged ranges;

**Source digests**

> The displayed source ranges are available as evidence. Inspect omitted ranges or changed files when needed; avoid repeating unchanged ranges.

**`vpapp/src/main/kotlin/Runtime.kt`** — ApiCall(class)
```kotlin

23	import com.nimbusds.jose.jwk.*
24	
25	class ApiCall(val id: String, val title: String, val signature: String, val source: String, val parameters: String, val run: suspend (Inputs) -> Any?)
26	object Values {
27	    private val next = AtomicInteger()
```

---
> **Compact local explore complete — use the evidence shown.** Avoid duplicate reads of unchanged ranges;


HomeGraph status=full — complete and up to date.

```

##### callers (exit 0)

```text

Callers of "bench.openid4vp.runtime::ApiCall" (3):

method      calls
  vpapp/src/main/kotlin/BenchBindings7.kt:16

namespace   bench
  vpapp/src/test/kotlin/bench/PublicSurfaceTest.kt:1

method      calls
  vpapp/src/main/kotlin/BenchBindings0.kt:18


```

##### callees (exit 0)

```text
ℹ No callees found for "bench.openid4vp.runtime::ApiCall"

```

##### impact (exit 0)

```text

Impact of changing "bench.openid4vp.runtime::ApiCall" — 14 affected symbols:

vpapp/src/main/kotlin/Runtime.kt
  class       ApiCall:25

vpapp/src/main/kotlin/BenchBindings7.kt
  method      calls:16

vpapp/src/test/kotlin/bench/PublicSurfaceTest.kt
  namespace   bench:1

vpapp/src/main/kotlin/BenchBindings0.kt
  method      calls:18

vpapp/src/main/kotlin/BenchBindings1.kt
  method      calls:20

vpapp/src/main/kotlin/BenchBindings10.kt
  method      calls:5

vpapp/src/main/kotlin/BenchBindings11.kt
  method      calls:12

vpapp/src/main/kotlin/BenchBindings2.kt
  method      calls:5

vpapp/src/main/kotlin/BenchBindings3.kt
  method      calls:5

vpapp/src/main/kotlin/BenchBindings4.kt
  method      calls:6

vpapp/src/main/kotlin/BenchBindings5.kt
  method      calls:6

vpapp/src/main/kotlin/BenchBindings6.kt
  method      calls:5

vpapp/src/main/kotlin/BenchBindings8.kt
  method      calls:13

vpapp/src/main/kotlin/BenchBindings9.kt
  method      calls:11


```

#### `bench.openid4vp.runtime::Values`

##### explore (exit 0)

```text
HomeGraph project root: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r01`
Paths below are repo-relative to that root. Pass them to Read/Grep as-is, or join as `<root>/<relative>` (use `/`). Do not invent experiment/result directory prefixes.

**Exploration: bench.openid4vp.runtime::Values**

Found 28 symbols across 2 files.

**Dependency list**

Files importing `runtime`, `openid4vp`, `Values`, `bench` (101 total):

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` (line 18)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` (line 19)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` (line 20)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` (line 21)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` (line 22)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt` (line 26)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt` (line 27)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt` (line 28)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt` (line 26)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt` (line 18)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt` (line 19)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt` (line 20)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/DID.kt` (line 18)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt` (line 20)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt` (line 21)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt` (line 22)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt` (line 22)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt` (line 23)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt` (line 24)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt` (line 25)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt` (line 26)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt` (line 27)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt` (line 18)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt` (line 19)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt` (line 18)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt` (line 18)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt` (line 19)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt` (line 34)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt` (line 37)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt` (line 26)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt` (line 27)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt` (line 18)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt` (line 19)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/UriSupport.kt` (line 19)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ValidatedClientMetaData.kt` (line 18)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ValidatedClientMetaData.kt` (line 19)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ValidatedClientMetaData.kt` (line 20)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/WalletMetaData.kt` (line 20)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationRequestErrorCode.kt` (line 18)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationRequestErrorCode.kt` (line 19)
- … and 61 more

> use the evidence shown.** Complete list of **101** matching import site(s) for `runtime`, `openid4vp`, `Values`, `bench`. Avoid duplicate reads of unchanged ranges;

**Anchors**

- `vpapp/src/main/kotlin/Runtime.kt` — `values`(method:51), `Values`(class:26), `Inputs`(class:43), `decode`(function:53)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `toString`(method:300), `Preregistered`(class:39), `DecentralizedIdentifier`(class:48), `VerifierAttestation`(class:52)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt` — `OpenId4VPConfig`(class:538), `PreregisteredClient`(class:44), `VPConfiguration`(class:205), `Supported`(class:235)
- `vpapp/src/main/kotlin/BenchBindings1.kt` — `calls`(method:20), `BenchBindings1`(class:20)
- `vpapp/src/main/kotlin/BenchBindings9.kt` — `calls`(method:11)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt` — `ClaimPath`(class:40), `ClaimPathElement`(interface:116), `ClaimPathSerializer`(class:200)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt` — `OpenId4Vp`(interface:37), `OverRedirects`(interface:38), `OverDcAPI`(interface:44), `overRedirects`(method:50)

> Body digests only for the top **2** file(s) below; remaining anchors are path-only.

**Source digests**

> The displayed source ranges are available as evidence. Inspect omitted ranges or changed files when needed; avoid repeating unchanged ranges.

**`vpapp/src/main/kotlin/Runtime.kt`** — bench.openid4vp.runtime(namespace), query-anchor(anchor), imports(imports)
> ⚠ Filename does not match primary declaration: file `Runtime` vs `Values` — prefer the declaration name for edits and follow-up queries.

```kotlin
1	@file:OptIn(ExperimentalStdlibApi::class)
2	package bench.openid4vp.runtime
3	
4	import java.lang.reflect.Proxy
5	import java.net.URI
6	import java.net.URL
7	import java.time.*
```

**`openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt`** — query-anchor(anchor), imports(imports), calls(calls), eu.europa.ec.eudi.openid4vp(namespace), Client(imports), +3 more
> ⚠ Filename does not match primary declaration: file `AuthorizationRequestResolver` vs `Preregistered` — prefer the declaration name for edits and follow-up queries.

```kotlin
14	 * limitations under the License.
15	 */
16	package eu.europa.ec.eudi.openid4vp
17	
18	import eu.europa.ec.eudi.openid4vp.Client.*
19	import eu.europa.ec.eudi.openid4vp.dcql.CredentialQueryIds
20	import eu.europa.ec.eudi.openid4vp.dcql.DCQL
21	import eu.europa.ec.eudi.openid4vp.dcql.QueryId
22	import eu.europa.ec.eudi.openid4vp.internal.*
23	import eu.europa.ec.eudi.openid4vp.internal.request.RequestUriMethod
24	import kotlinx.io.bytestring.decodeToByteString
25	import kotlinx.io.bytestring.decodeToString

... (gap) ...

700	 *
701	 */
702	fun interface AuthorizationRequestOverHttpResolver {
703	    /**
704	     * Tries to validate and request the provided [uri] into a [ResolvedRequestObject].
705	     */
706	    suspend fun resolveRequestUri(uri: String): Resolution
707	}
708	
```


> Some file sections were trimmed for size. For a specific symbol you still need, run another `homegraph_explore` with its exact name — line-numbered source, cheaper and more complete than Read.

> Retrieval returned the evidence shown above. Check missing requirements, continue the requested edits, and verify the resulting code.

HomeGraph status=full — complete and up to date.

```

##### callers (exit 0)

```text

Callers of "bench.openid4vp.runtime::Values" (2):

method      calls
  vpapp/src/main/kotlin/BenchBindings1.kt:20

method      calls
  vpapp/src/main/kotlin/BenchBindings9.kt:11


```

##### callees (exit 0)

```text

Callees of "bench.openid4vp.runtime::Values" (1):

function    decode
  vpapp/src/main/kotlin/Runtime.kt:53


```

##### impact (exit 0)

```text

Impact of changing "bench.openid4vp.runtime::Values" — 3 affected symbols:

vpapp/src/main/kotlin/Runtime.kt
  method      values:51

vpapp/src/main/kotlin/BenchBindings1.kt
  method      calls:20

vpapp/src/main/kotlin/BenchBindings9.kt
  method      calls:11


```

#### `bench.openid4vp.runtime::Inputs`

##### explore (exit 0)

```text
HomeGraph project root: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r01`
Paths below are repo-relative to that root. Pass them to Read/Grep as-is, or join as `<root>/<relative>` (use `/`). Do not invent experiment/result directory prefixes.

**Exploration: bench.openid4vp.runtime::Inputs**

> **Coarse locate complete.** Treat Source + trail as already Read for these symbols. Answer from them; Avoid duplicate reads of unchanged ranges; ONE narrow Grep is OK only for residual literals / unindexed wiring — not a repo-wide storm.

Local-symbol focus: **2** seed(s), **1** caller/callee neighbor(s) — compact explore (definition + edge trail, no related-file dump).

**Blast radius — what depends on these (update/verify before editing)**

- `Inputs` (vpapp/src/main/kotlin/Runtime.kt:43) — 16 callers in `vpapp/src/main/kotlin/Activities.kt`; tests: `vpapp/src/test/kotlin/bench/ClaimBindingTests.kt`, `vpapp/src/test/kotlin/bench/FixtureContracts.kt`, `vpapp/src/test/kotlin/bench/PresentationBindingTest.kt`, `vpapp/src/test/kotlin/bench/PublicModelTest.kt` +3

**Call / use trail**

- `Inputs` (class) — vpapp/src/main/kotlin/Runtime.kt:43
  ← used by `bench` (namespace) — vpapp/src/test/kotlin/bench/ClaimBindingTests.kt:1
  ← used by `bench` (namespace) — vpapp/src/test/kotlin/bench/FixtureContracts.kt:1
  ← used by `bench` (namespace) — vpapp/src/test/kotlin/bench/PresentationBindingTest.kt:1
  ← used by `bench` (namespace) — vpapp/src/test/kotlin/bench/PublicModelTest.kt:1
  ← used by `bench` (namespace) — vpapp/src/test/kotlin/bench/PublicSurfaceTest.kt:1
  ← used by `bench` (namespace) — vpapp/src/test/kotlin/bench/RequestResolutionBindingTest.kt:1
  ← used by `onCreate` (method) — vpapp/src/main/kotlin/Activities.kt:82
  ← used by `call` (method) — vpapp/src/test/kotlin/bench/ClaimBindingTests.kt:31
  ← used by `call` (function) — vpapp/src/test/kotlin/bench/FixtureContracts.kt:83
  ← used by `runApi` (method) — vpapp/src/test/kotlin/bench/PresentationBindingTest.kt:50
  ← used by `call` (method) — vpapp/src/test/kotlin/bench/PublicApiTest.kt:10
  ← used by `formatConstructorAndGetterInvokeLibrary` (method) — vpapp/src/test/kotlin/bench/PublicApiTest.kt:12
- `onCreate` (method) — vpapp/src/main/kotlin/Activities.kt:82
  → calls `column` (method) — vpapp/src/main/kotlin/Activities.kt:26
  → calls `label` (method) — vpapp/src/main/kotlin/Activities.kt:27
  → calls `serializer` (method) — vpapp/src/test/kotlin/bench/ClaimBindingTests.kt:36
  → calls `toString` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:300
  → calls `renderSerializerRoundTrip` (method) — vpapp/src/main/kotlin/Activities.kt:137
  → calls `store` (method) — vpapp/src/main/kotlin/Runtime.kt:29
  → calls `setContentView` (method) — vpapp/src/main/kotlin/Activities.kt:17
  → calls `Inputs` (class) — vpapp/src/main/kotlin/Runtime.kt:43

> Prefer these call/use sites + Source below. Avoid duplicate reads of unchanged ranges; ONE narrow Grep only for residual unindexed wiring.

**Text usage sites** (no call-edge indexed for these names — scanned in-repo)

- `runtime` — vpapp/src/main/kotlin/Activities.kt:11  `import bench.openid4vp.runtime.*`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:1  `package bench.openid4vp.ui`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:11  `import bench.openid4vp.runtime.*`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:34  `title = if(packageName.endsWith("openid4vp")) "EUDI OpenID4VP API Test" else "EUDI OpenID4VCI API Test"`
- `Inputs` — vpapp/src/main/kotlin/Activities.kt:118  `val value = api.run(Inputs(args))`
- `runtime` — vpapp/src/main/kotlin/Runtime.kt:2  `package bench.openid4vp.runtime`
- `openid4vp` — vpapp/src/main/kotlin/Runtime.kt:2  `package bench.openid4vp.runtime`
- `Inputs` — vpapp/src/main/kotlin/Runtime.kt:25  `class ApiCall(val id: String, val title: String, val signature: String, val source: String, val parameters: String, val `

> These lines are the in-repo **call/filter sites** for the named member. use the evidence shown from them + Source — Avoid duplicate reads of unchanged ranges;

**Source digests**

> The displayed source ranges are available as evidence. Inspect omitted ranges or changed files when needed; avoid repeating unchanged ranges.

**`vpapp/src/main/kotlin/Runtime.kt`** — Inputs(class)
```kotlin

41	    }
42	}
43	class Inputs(val args: JsonObject) {
44	    inline fun <reified T> value(name: String): T = decode(typeOf<T>(), args[name], name) as T
45	    inline fun <reified T> callback(name: String): T = decode(typeOf<T>(), (args[name] as? JsonObject)?.get("\$return"), name) as T
46	    @Suppress("UNCHECKED_CAST")
47	    fun <F : Any> callbackOr(name: String, fixture: F): F {
48	        val id = (args[name] as? JsonObject)?.get("\$ref")?.jsonPrimitive?.content ?: return fixture
49	        return (Values.objects[id] ?: error("Unknown callback reference $id")) as F
50	    }
51	    inline fun <reified T> values(name: String): List<T> = (args[name] as? JsonArray ?: JsonArray(emptyList())).map { decode(typeOf<T>(),it,name) as T }
52	}
53	fun decode(type: KType, json: JsonElement?, label: String, depth: Int = 0): Any? {
54	    require(depth < 16) { "Input nesting too deep at $label. Use an object reference from an earlier API call." }
```

---
> **Compact local explore complete — use the evidence shown.** Avoid duplicate reads of unchanged ranges;


HomeGraph status=full — complete and up to date.

```

##### callers (exit 0)

```text

Callers of "bench.openid4vp.runtime::Inputs" (1):

method      calls
  vpapp/src/main/kotlin/BenchBindings0.kt:18


```

##### callees (exit 0)

```text

Callees of "bench.openid4vp.runtime::Inputs" (1):

function    decode
  vpapp/src/main/kotlin/Runtime.kt:53


```

##### impact (exit 0)

```text

Impact of changing "bench.openid4vp.runtime::Inputs" — 12 affected symbols:

vpapp/src/main/kotlin/Runtime.kt
  method      value:44

vpapp/src/main/kotlin/BenchBindings0.kt
  method      calls:18

vpapp/src/main/kotlin/BenchBindings1.kt
  method      calls:20

vpapp/src/main/kotlin/BenchBindings10.kt
  method      calls:5

vpapp/src/main/kotlin/BenchBindings11.kt
  method      calls:12

vpapp/src/main/kotlin/BenchBindings2.kt
  method      calls:5

vpapp/src/main/kotlin/BenchBindings3.kt
  method      calls:5

vpapp/src/main/kotlin/BenchBindings4.kt
  method      calls:6

vpapp/src/main/kotlin/BenchBindings5.kt
  method      calls:6

vpapp/src/main/kotlin/BenchBindings7.kt
  method      calls:16

vpapp/src/main/kotlin/BenchBindings8.kt
  method      calls:13

vpapp/src/main/kotlin/BenchBindings9.kt
  method      calls:11


```

#### `bench.openid4vp.runtime::TypeCatalog`

##### explore (exit 0)

```text
HomeGraph project root: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r01`
Paths below are repo-relative to that root. Pass them to Read/Grep as-is, or join as `<root>/<relative>` (use `/`). Do not invent experiment/result directory prefixes.

**Exploration: bench.openid4vp.runtime::TypeCatalog**

> **Coarse locate complete.** Treat Source + trail as already Read for these symbols. Answer from them; Avoid duplicate reads of unchanged ranges; ONE narrow Grep is OK only for residual literals / unindexed wiring — not a repo-wide storm.

Local-symbol focus: **2** seed(s), **1** caller/callee neighbor(s) — compact explore (definition + edge trail, no related-file dump).

**Blast radius — what depends on these (update/verify before editing)**

- `TypeCatalog` (vpapp/src/main/kotlin/TypeCatalog.kt:3) — 7 callers in `vpapp/src/main/kotlin/Runtime.kt`; tests: `vpapp/src/test/kotlin/bench/FixtureContracts.kt`, `vpapp/src/test/kotlin/bench/PublicModelTest.kt`, `vpapp/src/test/kotlin/bench/PublicSurfaceTest.kt`
- `decode` (vpapp/src/main/kotlin/Runtime.kt:53) — 4 callers in `vpapp/src/main/kotlin/Runtime.kt`; tests: `vpapp/src/test/kotlin/bench/PublicApiTest.kt`

**Call / use trail**

- `TypeCatalog` (class) — vpapp/src/main/kotlin/TypeCatalog.kt:3
  ← used by `bench` (namespace) — vpapp/src/test/kotlin/bench/FixtureContracts.kt:1
  ← used by `bench` (namespace) — vpapp/src/test/kotlin/bench/PublicModelTest.kt:1
  ← used by `bench` (namespace) — vpapp/src/test/kotlin/bench/PublicSurfaceTest.kt:1
  ← used by `decode` (function) — vpapp/src/main/kotlin/Runtime.kt:53
  ← used by `verifiesBinding` (method) — vpapp/src/test/kotlin/bench/FixtureContracts.kt:72
  ← used by `concrete` (method) — vpapp/src/test/kotlin/bench/FixtureContracts.kt:220
  ← used by `exercisesPublicDeclaration` (method) — vpapp/src/test/kotlin/bench/PublicSurfaceTest.kt:61
- `decode` (function) — vpapp/src/main/kotlin/Runtime.kt:53
  ← used by `value` (method) — vpapp/src/main/kotlin/Runtime.kt:44
  ← used by `callback` (method) — vpapp/src/main/kotlin/Runtime.kt:45
  ← used by `values` (method) — vpapp/src/main/kotlin/Runtime.kt:51
  ← used by `publicObjectsAreUsableAsInterfaceInputs` (method) — vpapp/src/test/kotlin/bench/PublicApiTest.kt:19
  → calls `json` (field) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:129
  → calls `MockEngine` (function) — openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcherTest.kt:348
  → calls `toString` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:300
  → calls `filter` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:425
  → calls `Values` (class) — vpapp/src/main/kotlin/Runtime.kt:26
  → calls `TypeCatalog` (class) — vpapp/src/main/kotlin/TypeCatalog.kt:3

> Prefer these call/use sites + Source below. Avoid duplicate reads of unchanged ranges; ONE narrow Grep only for residual unindexed wiring.

**Text usage sites** (no call-edge indexed for these names — scanned in-repo)

- `runtime` — vpapp/src/main/kotlin/TypeCatalog.kt:1  `package bench.openid4vp.runtime`
- `openid4vp` — vpapp/src/main/kotlin/TypeCatalog.kt:1  `package bench.openid4vp.runtime`
- `openid4vp` — vpapp/src/main/kotlin/TypeCatalog.kt:4  `"eu.europa.ec.eudi.openid4vp.Client" to eu.europa.ec.eudi.openid4vp.Client::class,`
- `openid4vp` — vpapp/src/main/kotlin/TypeCatalog.kt:5  `"eu.europa.ec.eudi.openid4vp.Client.Preregistered" to eu.europa.ec.eudi.openid4vp.Client.Preregistered::class,`
- `openid4vp` — vpapp/src/main/kotlin/TypeCatalog.kt:6  `"eu.europa.ec.eudi.openid4vp.Client.RedirectUri" to eu.europa.ec.eudi.openid4vp.Client.RedirectUri::class,`
- `openid4vp` — vpapp/src/main/kotlin/TypeCatalog.kt:7  `"eu.europa.ec.eudi.openid4vp.Client.DecentralizedIdentifier" to eu.europa.ec.eudi.openid4vp.Client.DecentralizedIdentifi`
- `openid4vp` — vpapp/src/main/kotlin/TypeCatalog.kt:8  `"eu.europa.ec.eudi.openid4vp.Client.VerifierAttestation" to eu.europa.ec.eudi.openid4vp.Client.VerifierAttestation::clas`
- `openid4vp` — vpapp/src/main/kotlin/TypeCatalog.kt:9  `"eu.europa.ec.eudi.openid4vp.Client.X509SanDns" to eu.europa.ec.eudi.openid4vp.Client.X509SanDns::class,`
- `openid4vp` — vpapp/src/main/kotlin/TypeCatalog.kt:10  `"eu.europa.ec.eudi.openid4vp.Client.X509Hash" to eu.europa.ec.eudi.openid4vp.Client.X509Hash::class,`
- `openid4vp` — vpapp/src/main/kotlin/TypeCatalog.kt:11  `"eu.europa.ec.eudi.openid4vp.Client.Origin" to eu.europa.ec.eudi.openid4vp.Client.Origin::class,`

> These lines are the in-repo **call/filter sites** for the named member. use the evidence shown from them + Source — Avoid duplicate reads of unchanged ranges;

**Source digests**

> The displayed source ranges are available as evidence. Inspect omitted ranges or changed files when needed; avoid repeating unchanged ranges.

**`vpapp/src/main/kotlin/TypeCatalog.kt`** — TypeCatalog(class)
```kotlin

1	package bench.openid4vp.runtime
2	import kotlin.reflect.KClass
3	object TypeCatalog { val types: Map<String,KClass<*>> = mapOf(
4	"eu.europa.ec.eudi.openid4vp.Client" to eu.europa.ec.eudi.openid4vp.Client::class,
5	"eu.europa.ec.eudi.openid4vp.Client.Preregistered" to eu.europa.ec.eudi.openid4vp.Client.Preregistered::class,
6	"eu.europa.ec.eudi.openid4vp.Client.RedirectUri" to eu.europa.ec.eudi.openid4vp.Client.RedirectUri::class,
7	"eu.europa.ec.eudi.openid4vp.Client.DecentralizedIdentifier" to eu.europa.ec.eudi.openid4vp.Client.DecentralizedIdentifier::class,
8	"eu.europa.ec.eudi.openid4vp.Client.VerifierAttestation" to eu.europa.ec.eudi.openid4vp.Client.VerifierAttestation::class,
9	"eu.europa.ec.eudi.openid4vp.Client.X509SanDns" to eu.europa.ec.eudi.openid4vp.Client.X509SanDns::class,
10	"eu.europa.ec.eudi.openid4vp.Client.X509Hash" to eu.europa.ec.eudi.openid4vp.Client.X509Hash::class,
11	"eu.europa.ec.eudi.openid4vp.Client.Origin" to eu.europa.ec.eudi.openid4vp.Client.Origin::class,
12	"eu.europa.ec.eudi.openid4vp.TransactionData" to eu.europa.ec.eudi.openid4vp.TransactionData::class,
13	"eu.europa.ec.eudi.openid4vp.TransactionData.Companion" to eu.europa.ec.eudi.openid4vp.TransactionData.Companion::class,
14	"eu.europa.ec.eudi.openid4vp.TransactionData.SdJwtVc" to eu.europa.ec.eudi.openid4vp.TransactionData.SdJwtVc::class,
15	"eu.europa.ec.eudi.openid4vp.TransactionData.SdJwtVc.Companion" to eu.europa.ec.eudi.openid4vp.TransactionData.SdJwtVc.Companion::class,
16	"eu.europa.ec.eudi.openid4vp.TransactionData.MsoMdoc" to eu.europa.ec.eudi.openid4vp.TransactionData.MsoMdoc::class,
17	"eu.europa.ec.eudi.openid4vp.TransactionData.MsoMdoc.Companion" to eu.europa.ec.eudi.openid4vp.TransactionData.MsoMdoc.Companion::class,
18	"eu.europa.ec.eudi.openid4vp.VerifierInfo" to eu.europa.ec.eudi.openid4vp.VerifierInfo::class,
19	"eu.europa.ec.eudi.openid4vp.VerifierInfo.Attestation" to eu.europa.ec.eudi.openid4vp.VerifierInfo.Attestation::class,
20	"eu.europa.ec.eudi.openid4vp.VerifierInfo.Attestation.Format" to eu.europa.ec.eudi.openid4vp.VerifierInfo.Attestation.Format::class,
21	"eu.europa.ec.eudi.openid4vp.VerifierInfo.Attestation.Format.Companion" to eu.europa.ec.eudi.openid4vp.VerifierInfo.Attestation.Format.Companion::class,
22	"eu.europa.ec.eudi.openid4vp.VerifierInfo.Attestation.Data" to eu.europa.ec.eudi.openid4vp.VerifierInfo.Attestation.Data::class,
23	"eu.europa.ec.eudi.openi
... (trimmed — answer from visible lines; do not Read the rest)
```

---
> **Compact local explore complete — use the evidence shown.** Avoid duplicate reads of unchanged ranges;


HomeGraph status=full — complete and up to date.

```

##### callers (exit 0)

```text

Callers of "bench.openid4vp.runtime::TypeCatalog" (7):

namespace   bench
  vpapp/src/test/kotlin/bench/FixtureContracts.kt:1

namespace   bench
  vpapp/src/test/kotlin/bench/PublicModelTest.kt:1

namespace   bench
  vpapp/src/test/kotlin/bench/PublicSurfaceTest.kt:1

function    decode
  vpapp/src/main/kotlin/Runtime.kt:53

method      verifiesBinding
  vpapp/src/test/kotlin/bench/FixtureContracts.kt:72

method      concrete
  vpapp/src/test/kotlin/bench/FixtureContracts.kt:220

method      exercisesPublicDeclaration
  vpapp/src/test/kotlin/bench/PublicSurfaceTest.kt:61


```

##### callees (exit 0)

```text
ℹ No callees found for "bench.openid4vp.runtime::TypeCatalog"

```

##### impact (exit 0)

```text

Impact of changing "bench.openid4vp.runtime::TypeCatalog" — 15 affected symbols:

vpapp/src/main/kotlin/TypeCatalog.kt
  class       TypeCatalog:3
  constant    types:3

vpapp/src/test/kotlin/bench/FixtureContracts.kt
  namespace   bench:1
  method      verifiesBinding:72
  method      concrete:220
  method      receiver:200
  method      sample:247

vpapp/src/test/kotlin/bench/PublicModelTest.kt
  namespace   bench:1

vpapp/src/test/kotlin/bench/PublicSurfaceTest.kt
  namespace   bench:1
  method      exercisesPublicDeclaration:61

vpapp/src/main/kotlin/Runtime.kt
  function    decode:53
  method      value:44
  method      callback:45
  method      values:51

vpapp/src/test/kotlin/bench/PublicApiTest.kt
  method      publicObjectsAreUsableAsInterfaceInputs:19


```

#### `bench.openid4vp.ui::MainActivity::onCreate::refresh`

##### explore (exit 0)

```text
HomeGraph project root: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r01`
Paths below are repo-relative to that root. Pass them to Read/Grep as-is, or join as `<root>/<relative>` (use `/`). Do not invent experiment/result directory prefixes.

**Exploration: bench.openid4vp.ui::MainActivity::onCreate::refresh**

> **Coarse locate complete.** Treat Source + trail as already Read for these symbols. Answer from them; Avoid duplicate reads of unchanged ranges; ONE narrow Grep is OK only for residual literals / unindexed wiring — not a repo-wide storm.

Local-symbol focus: **12** seed(s), **9** caller/callee neighbor(s) — compact explore (definition + edge trail, no related-file dump).

**Blast radius — what depends on these (update/verify before editing)**

- `MainActivity` (vpapp/src/main/kotlin/Activities.kt:31) — 1 caller; tests: `vpapp/src/androidTest/kotlin/bench/tests/ButtonInstrumentedTest.kt`
- `column` (vpapp/src/main/kotlin/Activities.kt:26) — 2 callers in `vpapp/src/main/kotlin/Activities.kt`; ⚠️ no covering tests found
- `label` (vpapp/src/main/kotlin/Activities.kt:27) — 2 callers in `vpapp/src/main/kotlin/Activities.kt`; ⚠️ no covering tests found

**Call / use trail**

- `MainActivity` (class) — vpapp/src/main/kotlin/Activities.kt:31
  ← used by `bench.tests` (namespace) — vpapp/src/androidTest/kotlin/bench/tests/ButtonInstrumentedTest.kt:1
- `onCreate` (method) — vpapp/src/main/kotlin/Activities.kt:32
  → calls `column` (method) — vpapp/src/main/kotlin/Activities.kt:26
  → calls `label` (method) — vpapp/src/main/kotlin/Activities.kt:27
  → calls `setContentView` (method) — vpapp/src/main/kotlin/Activities.kt:17
  → calls `refresh` (function) — vpapp/src/main/kotlin/Activities.kt:52
- `onCreate` (method) — vpapp/src/main/kotlin/Activities.kt:82
  → calls `column` (method) — vpapp/src/main/kotlin/Activities.kt:26
  → calls `label` (method) — vpapp/src/main/kotlin/Activities.kt:27
  → calls `serializer` (method) — vpapp/src/test/kotlin/bench/ClaimBindingTests.kt:36
  → calls `toString` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:300
  → calls `renderSerializerRoundTrip` (method) — vpapp/src/main/kotlin/Activities.kt:137
  → calls `store` (method) — vpapp/src/main/kotlin/Runtime.kt:29
  → calls `setContentView` (method) — vpapp/src/main/kotlin/Activities.kt:17
  → calls `Inputs` (class) — vpapp/src/main/kotlin/Runtime.kt:43
- `column` (method) — vpapp/src/main/kotlin/Activities.kt:26
  ← used by `onCreate` (method) — vpapp/src/main/kotlin/Activities.kt:32
  ← used by `onCreate` (method) — vpapp/src/main/kotlin/Activities.kt:82
- `label` (method) — vpapp/src/main/kotlin/Activities.kt:27
  ← used by `onCreate` (method) — vpapp/src/main/kotlin/Activities.kt:32
  ← used by `onCreate` (method) — vpapp/src/main/kotlin/Activities.kt:82
- `setContentView` (method) — vpapp/src/main/kotlin/Activities.kt:17
  ← used by `onCreate` (method) — vpapp/src/main/kotlin/Activities.kt:32
  ← used by `onCreate` (method) — vpapp/src/main/kotlin/Activities.kt:82

> Prefer these call/use sites + Source below. Avoid duplicate reads of unchanged ranges; ONE narrow Grep only for residual unindexed wiring.

**Text usage sites** (no call-edge indexed for these names — scanned in-repo)

- `ui` — vpapp/src/main/kotlin/Activities.kt:1  `package bench.openid4vp.ui`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:1  `package bench.openid4vp.ui`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:11  `import bench.openid4vp.runtime.*`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:34  `title = if(packageName.endsWith("openid4vp")) "EUDI OpenID4VP API Test" else "EUDI OpenID4VCI API Test"`

> These lines are the in-repo **call/filter sites** for the named member. use the evidence shown from them + Source — Avoid duplicate reads of unchanged ranges;

**Source digests**

> The displayed source ranges are available as evidence. Inspect omitted ranges or changed files when needed; avoid repeating unchanged ranges.

**`vpapp/src/main/kotlin/Activities.kt`** — setContentView(method), column(method), label(method), MainActivity(class), onCreate(method), refresh(function)
```kotlin

30	
31	class MainActivity : BenchActivity() {
32	    override fun onCreate(state: Bundle?) {
33	        super.onCreate(state)
34	        title = if(packageName.endsWith("openid4vp")) "EUDI OpenID4VP API 测试" else "EUDI OpenID4VCI API 测试" // API Tests
35	        val root=column()
36	        root.addView(label(title.toString()).also { it.textSize=22f; it.setTextColor(Color.BLACK) })
37	        root.addView(label("每个按钮调用对应的真实公开 API。输入支持 JSON；前次调用产生的 @编号可通过 {\"\$ref\":\"@1\"} 传入。网络请求只在点击相关 API 后执行。")) // Each button invokes the corresponding public API. Enter JSON and use $ref to pass the @ID from a previous call. Requests are sent only when you click the relevant API button.
38	        val preferences = getSharedPreferences("catalog", MODE_PRIVATE)
39	        val savedQuery = preferences.getString(SEARCH_QUERY, null)
40	        if (savedQuery == null) {
41	            preferences.edit().putString(SEARCH_QUERY, "").commit()
42	        }
43	        val search = EditText(this).apply {
44	            hint = "搜索类型、方法或 API 编号" // Search by type, method or API ID
45	            isSingleLine = true
46	            setText(savedQuery.orEmpty())
47	            setSelection(length())
48	        }
49	        root.addView(search)
50	        val count=label("");root.addView(count)
51	        val scroll=ScrollView(this);val list=column();scroll.addView(list);root.addView(scroll,LinearLayout.LayoutParams(-1,0,1f))
52	        fun refresh() {
53	            list.removeAllViews()
54	            val filter=search.text.toString()
55	            val entries=Catalog.all.filter { it.title.contains(filter,true) || it.id.contains(filter,true) }
56	            count.text="公开可调用项：${Catalog.all.size}；当前显示：${entries.size}" // Public API calls available / Currently shown
57	            entries.forEach { api ->
58	                list.addView(Button(this).also { button ->
59	                    button.text="${api.title}\n${api.id}"
60	                    button.isAllCaps=false
61	                    button.setOnClickListener {
62	                        startActivity(Intent(this, ApiActivity::class.java).putExtra("api_id",api.id))
63	                    }
64	                })
65	            }
66	        }
67	        search.addTextChangedListener(object : TextWatcher {
68	            override fun beforeTextChanged(s: CharSequence?, start: Int, count: Int, after: Int) = Unit
69	            override fun onTextChanged(s: CharSequence?, start: Int, before: Int, count: Int) = Unit
70	            override fun afterTextChanged(s: Editable?) {
71	                preferences.edit().putString(SEARCH_QUERY, s
... (trimmed — answer from visible lines; do not Read the rest)
```

---
> **Compact local explore complete — use the evidence shown.** Avoid duplicate reads of unchanged ranges;


HomeGraph status=full — complete and up to date.

```

##### callers (exit 0)

```text

Callers of "bench.openid4vp.ui::MainActivity::onCreate::refresh" (2):

function    afterTextChanged
  vpapp/src/main/kotlin/Activities.kt:70

method      onCreate
  vpapp/src/main/kotlin/Activities.kt:32


```

##### callees (exit 0)

```text

Callees of "bench.openid4vp.ui::MainActivity::onCreate::refresh" (4):

method      toString
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:300

method      filter
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:425

method      contains
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:46

class       Catalog
  vpapp/src/main/kotlin/Catalog.kt:2


```

##### impact (exit 0)

```text

Impact of changing "bench.openid4vp.ui::MainActivity::onCreate::refresh" — 3 affected symbols:

vpapp/src/main/kotlin/Activities.kt
  function    refresh:52
  function    afterTextChanged:70
  method      onCreate:32


```

#### `bench.openid4vp.ui::MainActivity::onCreate::beforeTextChanged`

##### explore (exit 0)

```text
HomeGraph project root: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r01`
Paths below are repo-relative to that root. Pass them to Read/Grep as-is, or join as `<root>/<relative>` (use `/`). Do not invent experiment/result directory prefixes.

**Exploration: bench.openid4vp.ui::MainActivity::onCreate::beforeTextChanged**

> **Coarse locate complete.** Treat Source + trail as already Read for these symbols. Answer from them; Avoid duplicate reads of unchanged ranges; ONE narrow Grep is OK only for residual literals / unindexed wiring — not a repo-wide storm.

Local-symbol focus: **2** seed(s) — compact explore (definition + edge trail, no related-file dump).

**Blast radius — what depends on these (update/verify before editing)**

- `MainActivity` (vpapp/src/main/kotlin/Activities.kt:31) — 1 caller; tests: `vpapp/src/androidTest/kotlin/bench/tests/ButtonInstrumentedTest.kt`

**Call / use trail**

- `MainActivity` (class) — vpapp/src/main/kotlin/Activities.kt:31
  ← used by `bench.tests` (namespace) — vpapp/src/androidTest/kotlin/bench/tests/ButtonInstrumentedTest.kt:1

> Prefer these call/use sites + Source below. Avoid duplicate reads of unchanged ranges; ONE narrow Grep only for residual unindexed wiring.

**Text usage sites** (no call-edge indexed for these names — scanned in-repo)

- `ui` — vpapp/src/main/kotlin/Activities.kt:1  `package bench.openid4vp.ui`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:1  `package bench.openid4vp.ui`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:11  `import bench.openid4vp.runtime.*`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:34  `title = if(packageName.endsWith("openid4vp")) "EUDI OpenID4VP API Test" else "EUDI OpenID4VCI API Test"`

> These lines are the in-repo **call/filter sites** for the named member. use the evidence shown from them + Source — Avoid duplicate reads of unchanged ranges;

**Source digests**

> The displayed source ranges are available as evidence. Inspect omitted ranges or changed files when needed; avoid repeating unchanged ranges.

**`vpapp/src/main/kotlin/Activities.kt`** — MainActivity(class), beforeTextChanged(function)
```kotlin

66	        }
67	        search.addTextChangedListener(object : TextWatcher {
68	            override fun beforeTextChanged(s: CharSequence?, start: Int, count: Int, after: Int) = Unit
69	            override fun onTextChanged(s: CharSequence?, start: Int, before: Int, count: Int) = Unit
70	            override fun afterTextChanged(s: Editable?) {
```

---
> **Compact local explore complete — use the evidence shown.** Avoid duplicate reads of unchanged ranges;


HomeGraph status=full — complete and up to date.

```

##### callers (exit 0)

```text
ℹ No callers found for "bench.openid4vp.ui::MainActivity::onCreate::beforeTextChanged"

```

##### callees (exit 0)

```text
ℹ No callees found for "bench.openid4vp.ui::MainActivity::onCreate::beforeTextChanged"

```

##### impact (exit 0)

```text

Impact of changing "bench.openid4vp.ui::MainActivity::onCreate::beforeTextChanged" — 1 affected symbols:

vpapp/src/main/kotlin/Activities.kt
  function    beforeTextChanged:68


```

#### `bench.openid4vp.ui::MainActivity::onCreate::onTextChanged`

##### explore (exit 0)

```text
HomeGraph project root: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r01`
Paths below are repo-relative to that root. Pass them to Read/Grep as-is, or join as `<root>/<relative>` (use `/`). Do not invent experiment/result directory prefixes.

**Exploration: bench.openid4vp.ui::MainActivity::onCreate::onTextChanged**

> **Coarse locate complete.** Treat Source + trail as already Read for these symbols. Answer from them; Avoid duplicate reads of unchanged ranges; ONE narrow Grep is OK only for residual literals / unindexed wiring — not a repo-wide storm.

Local-symbol focus: **2** seed(s) — compact explore (definition + edge trail, no related-file dump).

**Blast radius — what depends on these (update/verify before editing)**

- `MainActivity` (vpapp/src/main/kotlin/Activities.kt:31) — 1 caller; tests: `vpapp/src/androidTest/kotlin/bench/tests/ButtonInstrumentedTest.kt`

**Call / use trail**

- `MainActivity` (class) — vpapp/src/main/kotlin/Activities.kt:31
  ← used by `bench.tests` (namespace) — vpapp/src/androidTest/kotlin/bench/tests/ButtonInstrumentedTest.kt:1

> Prefer these call/use sites + Source below. Avoid duplicate reads of unchanged ranges; ONE narrow Grep only for residual unindexed wiring.

**Text usage sites** (no call-edge indexed for these names — scanned in-repo)

- `ui` — vpapp/src/main/kotlin/Activities.kt:1  `package bench.openid4vp.ui`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:1  `package bench.openid4vp.ui`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:11  `import bench.openid4vp.runtime.*`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:34  `title = if(packageName.endsWith("openid4vp")) "EUDI OpenID4VP API Test" else "EUDI OpenID4VCI API Test"`

> These lines are the in-repo **call/filter sites** for the named member. use the evidence shown from them + Source — Avoid duplicate reads of unchanged ranges;

**Source digests**

> The displayed source ranges are available as evidence. Inspect omitted ranges or changed files when needed; avoid repeating unchanged ranges.

**`vpapp/src/main/kotlin/Activities.kt`** — MainActivity(class), onTextChanged(function)
```kotlin

67	        search.addTextChangedListener(object : TextWatcher {
68	            override fun beforeTextChanged(s: CharSequence?, start: Int, count: Int, after: Int) = Unit
69	            override fun onTextChanged(s: CharSequence?, start: Int, before: Int, count: Int) = Unit
70	            override fun afterTextChanged(s: Editable?) {
71	                preferences.edit().putString(SEARCH_QUERY, s?.toString().orEmpty()).apply()
```

---
> **Compact local explore complete — use the evidence shown.** Avoid duplicate reads of unchanged ranges;


HomeGraph status=full — complete and up to date.

```

##### callers (exit 0)

```text
ℹ No callers found for "bench.openid4vp.ui::MainActivity::onCreate::onTextChanged"

```

##### callees (exit 0)

```text
ℹ No callees found for "bench.openid4vp.ui::MainActivity::onCreate::onTextChanged"

```

##### impact (exit 0)

```text

Impact of changing "bench.openid4vp.ui::MainActivity::onCreate::onTextChanged" — 1 affected symbols:

vpapp/src/main/kotlin/Activities.kt
  function    onTextChanged:69


```

#### `bench.openid4vp.ui::MainActivity::onCreate::afterTextChanged`

##### explore (exit 0)

```text
HomeGraph project root: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r01`
Paths below are repo-relative to that root. Pass them to Read/Grep as-is, or join as `<root>/<relative>` (use `/`). Do not invent experiment/result directory prefixes.

**Exploration: bench.openid4vp.ui::MainActivity::onCreate::afterTextChanged**

> **Coarse locate complete.** Treat Source + trail as already Read for these symbols. Answer from them; Avoid duplicate reads of unchanged ranges; ONE narrow Grep is OK only for residual literals / unindexed wiring — not a repo-wide storm.

Local-symbol focus: **4** seed(s), **2** caller/callee neighbor(s) — compact explore (definition + edge trail, no related-file dump).

**Blast radius — what depends on these (update/verify before editing)**

- `MainActivity` (vpapp/src/main/kotlin/Activities.kt:31) — 1 caller; tests: `vpapp/src/androidTest/kotlin/bench/tests/ButtonInstrumentedTest.kt`
- `apply` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:185) — 3 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt`, `vpapp/src/main/kotlin/Activities.kt`; ⚠️ no covering tests found
- `refresh` (vpapp/src/main/kotlin/Activities.kt:52) — 2 callers in `vpapp/src/main/kotlin/Activities.kt`; ⚠️ no covering tests found

**Call / use trail**

- `MainActivity` (class) — vpapp/src/main/kotlin/Activities.kt:31
  ← used by `bench.tests` (namespace) — vpapp/src/androidTest/kotlin/bench/tests/ButtonInstrumentedTest.kt:1
- `afterTextChanged` (function) — vpapp/src/main/kotlin/Activities.kt:70
  → calls `apply` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:185
  → calls `refresh` (function) — vpapp/src/main/kotlin/Activities.kt:52
- `apply` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:185
  ← used by `ensureKnownIds` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:96
  ← used by `verifierAttestation` (function) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:390
  ← used by `afterTextChanged` (function) — vpapp/src/main/kotlin/Activities.kt:70
  → calls `matchExpectedClientPrefix` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:221
  → calls `asException` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:638
  → calls `MultiSignedRequestsPolicy` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:398
  → calls `RequestValidationError` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:378
- `refresh` (function) — vpapp/src/main/kotlin/Activities.kt:52
  ← used by `afterTextChanged` (function) — vpapp/src/main/kotlin/Activities.kt:70
  ← used by `onCreate` (method) — vpapp/src/main/kotlin/Activities.kt:32
  → calls `toString` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:300
  → calls `filter` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:425
  → calls `contains` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:46
  → calls `Catalog` (class) — vpapp/src/main/kotlin/Catalog.kt:2

> Prefer these call/use sites + Source below. Avoid duplicate reads of unchanged ranges; ONE narrow Grep only for residual unindexed wiring.

**Text usage sites** (no call-edge indexed for these names — scanned in-repo)

- `ui` — vpapp/src/main/kotlin/Activities.kt:1  `package bench.openid4vp.ui`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:1  `package bench.openid4vp.ui`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:11  `import bench.openid4vp.runtime.*`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:34  `title = if(packageName.endsWith("openid4vp")) "EUDI OpenID4VP API Test" else "EUDI OpenID4VCI API Test"`

> These lines are the in-repo **call/filter sites** for the named member. use the evidence shown from them + Source — Avoid duplicate reads of unchanged ranges;

**Source digests**

> The displayed source ranges are available as evidence. Inspect omitted ranges or changed files when needed; avoid repeating unchanged ranges.

**`vpapp/src/main/kotlin/Activities.kt`** — MainActivity(class), refresh(function), afterTextChanged(function)
```kotlin

68	            override fun beforeTextChanged(s: CharSequence?, start: Int, count: Int, after: Int) = Unit
69	            override fun onTextChanged(s: CharSequence?, start: Int, before: Int, count: Int) = Unit
70	            override fun afterTextChanged(s: Editable?) {
71	                preferences.edit().putString(SEARCH_QUERY, s?.toString().orEmpty()).apply()
72	                refresh()
73	            }
74	        })
75	        setContentView(root);refresh()
```

---
> **Compact local explore complete — use the evidence shown.** Avoid duplicate reads of unchanged ranges;


HomeGraph status=full — complete and up to date.

```

##### callers (exit 0)

```text
ℹ No callers found for "bench.openid4vp.ui::MainActivity::onCreate::afterTextChanged"

```

##### callees (exit 0)

```text

Callees of "bench.openid4vp.ui::MainActivity::onCreate::afterTextChanged" (2):

method      apply
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:185

function    refresh
  vpapp/src/main/kotlin/Activities.kt:52


```

##### impact (exit 0)

```text

Impact of changing "bench.openid4vp.ui::MainActivity::onCreate::afterTextChanged" — 1 affected symbols:

vpapp/src/main/kotlin/Activities.kt
  function    afterTextChanged:70


```

#### `bench.openid4vp.runtime::decode`

##### explore (exit 0)

```text
HomeGraph project root: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r01`
Paths below are repo-relative to that root. Pass them to Read/Grep as-is, or join as `<root>/<relative>` (use `/`). Do not invent experiment/result directory prefixes.

**Exploration: bench.openid4vp.runtime::decode**

Found 38 symbols across 2 files.

**Dependency list**

Files importing `runtime`, `openid4vp`, `decode`, `bench` (114 total):

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` (line 18)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` (line 19)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` (line 20)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` (line 21)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` (line 22)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` (line 24)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` (line 25)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt` (line 26)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt` (line 27)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt` (line 28)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt` (line 21)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt` (line 18)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt` (line 19)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt` (line 20)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/DID.kt` (line 18)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/JWSAlgorithmSerializer.kt` (line 23)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt` (line 20)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt` (line 21)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt` (line 22)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt` (line 22)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt` (line 23)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt` (line 24)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt` (line 25)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt` (line 26)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt` (line 27)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt` (line 18)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt` (line 19)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt` (line 25)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt` (line 18)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt` (line 20)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt` (line 18)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt` (line 19)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt` (line 34)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt` (line 37)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt` (line 26)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt` (line 27)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt` (line 18)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt` (line 19)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt` (line 27)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/UriSupport.kt` (line 19)
- … and 74 more

> use the evidence shown.** Complete list of **114** matching import site(s) for `runtime`, `openid4vp`, `decode`, `bench`. Avoid duplicate reads of unchanged ranges;

**Anchors**

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `decode`(method:134), `TransactionData`(interface:127), `parse`(method:146), `type`(method:139)
- `vpapp/src/main/kotlin/Runtime.kt` — `decode`(function:53), `bench.openid4vp.runtime`(namespace:2), `value`(method:44), `callback`(method:45)
- `vpapp/src/main/kotlin/TypeCatalog.kt` — `TypeCatalog`(class:3)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt` — `optionalTransactionData`(method:173), `requiredResponseUriAndNotProvidedRedirectUri`(function:237), `validateDCApiRequestObject`(method:34), `validateHttpRequestObject`(method:83)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt` — `x5c`(method:342), `clientIdFromProtectedHeader`(method:242), `ClientAuthenticator`(class:154), `invalidJarJwt`(function:512)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt` — `isTrusted`(method:59), `OpenId4VPConfig`(class:538), `SupportedClientIdPrefix`(interface:69), `PreregisteredClient`(class:44)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt` — `OpenId4Vp`(interface:37), `OverRedirects`(interface:38), `OverDcAPI`(interface:44), `overRedirects`(method:50)

> Body digests only for the top **2** file(s) below; remaining anchors are path-only.

**Source digests**

> The displayed source ranges are available as evidence. Inspect omitted ranges or changed files when needed; avoid repeating unchanged ranges.

**`openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt`** — query-anchor(anchor), imports(imports), calls(calls), eu.europa.ec.eudi.openid4vp(namespace), Client(imports), +3 more
> ⚠ Filename does not match primary declaration: file `AuthorizationRequestResolver` vs `TransactionData` — prefer the declaration name for edits and follow-up queries.

```kotlin
14	 * limitations under the License.
15	 */
16	package eu.europa.ec.eudi.openid4vp
17	
18	import eu.europa.ec.eudi.openid4vp.Client.*
19	import eu.europa.ec.eudi.openid4vp.dcql.CredentialQueryIds
20	import eu.europa.ec.eudi.openid4vp.dcql.DCQL
21	import eu.europa.ec.eudi.openid4vp.dcql.QueryId
22	import eu.europa.ec.eudi.openid4vp.internal.*
23	import eu.europa.ec.eudi.openid4vp.internal.request.RequestUriMethod
24	import kotlinx.io.bytestring.decodeToByteString
25	import kotlinx.io.bytestring.decodeToString

... (gap) ...

700	 *
701	 */
702	fun interface AuthorizationRequestOverHttpResolver {
703	    /**
704	     * Tries to validate and request the provided [uri] into a [ResolvedRequestObject].
705	     */
706	    suspend fun resolveRequestUri(uri: String): Resolution
707	}
708	

... (gap) ...

725	     *         or [Resolution.Invalid] if the resolution failed due to an error.
726	     */
727	    suspend fun resolveRequestObject(
728	        protocol: String,
729	        origin: String,
730	        requestData: JsonObject,
731	    ): Resolution
732	}
733	
```

**`vpapp/src/main/kotlin/Runtime.kt`** — bench.openid4vp.runtime(namespace), query-anchor(anchor), imports(imports)
> ⚠ Filename does not match primary declaration: file `Runtime` vs `Values` — prefer the declaration name for edits and follow-up queries.

```kotlin
1	@file:OptIn(ExperimentalStdlibApi::class)
2	package bench.openid4vp.runtime
3	
4	import java.lang.reflect.Proxy
5	import java.net.URI
6	import java.net.URL
7	import java.time.*
```


> Some file sections were trimmed for size. For a specific symbol you still need, run another `homegraph_explore` with its exact name — line-numbered source, cheaper and more complete than Read.

> Retrieval returned the evidence shown above. Check missing requirements, continue the requested edits, and verify the resulting code.

HomeGraph status=full — complete and up to date.

```

##### callers (exit 0)

```text

Callers of "bench.openid4vp.runtime::decode" (4):

method      value
  vpapp/src/main/kotlin/Runtime.kt:44

method      callback
  vpapp/src/main/kotlin/Runtime.kt:45

method      values
  vpapp/src/main/kotlin/Runtime.kt:51

method      publicObjectsAreUsableAsInterfaceInputs
  vpapp/src/test/kotlin/bench/PublicApiTest.kt:19


```

##### callees (exit 0)

```text

Callees of "bench.openid4vp.runtime::decode" (6):

field       json
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:129

function    MockEngine
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcherTest.kt:348

method      toString
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:300

method      filter
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:425

class       Values
  vpapp/src/main/kotlin/Runtime.kt:26

class       TypeCatalog
  vpapp/src/main/kotlin/TypeCatalog.kt:3


```

##### impact (exit 0)

```text

Impact of changing "bench.openid4vp.runtime::decode" — 16 affected symbols:

vpapp/src/main/kotlin/Runtime.kt
  function    decode:53
  method      value:44
  method      callback:45
  method      values:51

vpapp/src/main/kotlin/BenchBindings0.kt
  method      calls:18

vpapp/src/main/kotlin/BenchBindings1.kt
  method      calls:20

vpapp/src/main/kotlin/BenchBindings10.kt
  method      calls:5

vpapp/src/main/kotlin/BenchBindings11.kt
  method      calls:12

vpapp/src/main/kotlin/BenchBindings2.kt
  method      calls:5

vpapp/src/main/kotlin/BenchBindings3.kt
  method      calls:5

vpapp/src/main/kotlin/BenchBindings4.kt
  method      calls:6

vpapp/src/main/kotlin/BenchBindings5.kt
  method      calls:6

vpapp/src/main/kotlin/BenchBindings7.kt
  method      calls:16

vpapp/src/main/kotlin/BenchBindings8.kt
  method      calls:13

vpapp/src/main/kotlin/BenchBindings9.kt
  method      calls:11

vpapp/src/test/kotlin/bench/PublicApiTest.kt
  method      publicObjectsAreUsableAsInterfaceInputs:19


```

#### `bench.openid4vp.ui::BenchActivity::setContentView`

##### explore (exit 0)

```text
HomeGraph project root: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r01`
Paths below are repo-relative to that root. Pass them to Read/Grep as-is, or join as `<root>/<relative>` (use `/`). Do not invent experiment/result directory prefixes.

**Exploration: bench.openid4vp.ui::BenchActivity::setContentView**

> **Coarse locate complete.** Treat Source + trail as already Read for these symbols. Answer from them; Avoid duplicate reads of unchanged ranges; ONE narrow Grep is OK only for residual literals / unindexed wiring — not a repo-wide storm.

Local-symbol focus: **4** seed(s), **2** caller/callee neighbor(s) — compact explore (definition + edge trail, no related-file dump).

**Blast radius — what depends on these (update/verify before editing)**

- `setContentView` (vpapp/src/main/kotlin/Activities.kt:17) — 2 callers in `vpapp/src/main/kotlin/Activities.kt`; ⚠️ no covering tests found

**Call / use trail**

- `setContentView` (method) — vpapp/src/main/kotlin/Activities.kt:17
  ← used by `onCreate` (method) — vpapp/src/main/kotlin/Activities.kt:32
  ← used by `onCreate` (method) — vpapp/src/main/kotlin/Activities.kt:82
- `onCreate` (method) — vpapp/src/main/kotlin/Activities.kt:32
  → calls `column` (method) — vpapp/src/main/kotlin/Activities.kt:26
  → calls `label` (method) — vpapp/src/main/kotlin/Activities.kt:27
  → calls `setContentView` (method) — vpapp/src/main/kotlin/Activities.kt:17
  → calls `refresh` (function) — vpapp/src/main/kotlin/Activities.kt:52
- `onCreate` (method) — vpapp/src/main/kotlin/Activities.kt:82
  → calls `column` (method) — vpapp/src/main/kotlin/Activities.kt:26
  → calls `label` (method) — vpapp/src/main/kotlin/Activities.kt:27
  → calls `serializer` (method) — vpapp/src/test/kotlin/bench/ClaimBindingTests.kt:36
  → calls `toString` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:300
  → calls `renderSerializerRoundTrip` (method) — vpapp/src/main/kotlin/Activities.kt:137
  → calls `store` (method) — vpapp/src/main/kotlin/Runtime.kt:29
  → calls `setContentView` (method) — vpapp/src/main/kotlin/Activities.kt:17
  → calls `Inputs` (class) — vpapp/src/main/kotlin/Runtime.kt:43

> Prefer these call/use sites + Source below. Avoid duplicate reads of unchanged ranges; ONE narrow Grep only for residual unindexed wiring.

**Source digests**

> The displayed source ranges are available as evidence. Inspect omitted ranges or changed files when needed; avoid repeating unchanged ranges.

**`vpapp/src/main/kotlin/Activities.kt`** — BenchActivity(class), setContentView(method), onCreate(method), onCreate(method)
```kotlin

15	
16	open class BenchActivity : Activity() {
17	    override fun setContentView(view: View) {
18	        val left=view.paddingLeft; val top=view.paddingTop; val right=view.paddingRight; val bottom=view.paddingBottom
19	        view.setOnApplyWindowInsetsListener { v, insets ->
20	            v.setPadding(left+insets.systemWindowInsetLeft,top+insets.systemWindowInsetTop,right+insets.systemWindowInsetRight,bottom+insets.systemWindowInsetBottom)
21	            insets.consumeSystemWindowInsets()
22	        }
23	        super.setContentView(view)
24	        view.requestApplyInsets()
25	    }
26	    fun column(): LinearLayout = LinearLayout(this).also { it.orientation=LinearLayout.VERTICAL; it.setPadding(24,16,24,24) }
27	    fun label(text: String): TextView = TextView(this).also { it.text=text;it.textSize=16f;it.setTextIsSelectable(true);it.setPadding(0,10,0,10) }
```

---
> **Compact local explore complete — use the evidence shown.** Avoid duplicate reads of unchanged ranges;


HomeGraph status=full — complete and up to date.

```

##### callers (exit 0)

```text

Callers of "bench.openid4vp.ui::BenchActivity::setContentView" (2):

method      onCreate
  vpapp/src/main/kotlin/Activities.kt:32

method      onCreate
  vpapp/src/main/kotlin/Activities.kt:82


```

##### callees (exit 0)

```text
ℹ No callees found for "bench.openid4vp.ui::BenchActivity::setContentView"

```

##### impact (exit 0)

```text

Impact of changing "bench.openid4vp.ui::BenchActivity::setContentView" — 3 affected symbols:

vpapp/src/main/kotlin/Activities.kt
  method      setContentView:17
  method      onCreate:32
  method      onCreate:82


```

#### `bench.openid4vp.ui::BenchActivity::column`

##### explore (exit 0)

```text
HomeGraph project root: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r01`
Paths below are repo-relative to that root. Pass them to Read/Grep as-is, or join as `<root>/<relative>` (use `/`). Do not invent experiment/result directory prefixes.

**Exploration: bench.openid4vp.ui::BenchActivity::column**

> **Coarse locate complete.** Treat Source + trail as already Read for these symbols. Answer from them; Avoid duplicate reads of unchanged ranges; ONE narrow Grep is OK only for residual literals / unindexed wiring — not a repo-wide storm.

Local-symbol focus: **2** seed(s) — compact explore (definition + edge trail, no related-file dump).

**Blast radius — what depends on these (update/verify before editing)**

- `column` (vpapp/src/main/kotlin/Activities.kt:26) — 2 callers in `vpapp/src/main/kotlin/Activities.kt`; ⚠️ no covering tests found

**Call / use trail**

- `column` (method) — vpapp/src/main/kotlin/Activities.kt:26
  ← used by `onCreate` (method) — vpapp/src/main/kotlin/Activities.kt:32
  ← used by `onCreate` (method) — vpapp/src/main/kotlin/Activities.kt:82

> Prefer these call/use sites + Source below. Avoid duplicate reads of unchanged ranges; ONE narrow Grep only for residual unindexed wiring.

**Text usage sites** (no call-edge indexed for these names — scanned in-repo)

- `ui` — vpapp/src/main/kotlin/Activities.kt:1  `package bench.openid4vp.ui`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:1  `package bench.openid4vp.ui`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:11  `import bench.openid4vp.runtime.*`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:34  `title = if(packageName.endsWith("openid4vp")) "EUDI OpenID4VP API Test" else "EUDI OpenID4VCI API Test"`
- `BenchActivity` — vpapp/src/main/kotlin/Activities.kt:31  `class MainActivity : BenchActivity() {`
- `BenchActivity` — vpapp/src/main/kotlin/Activities.kt:78  `class ApiActivity : BenchActivity() {`

> These lines are the in-repo **call/filter sites** for the named member. use the evidence shown from them + Source — Avoid duplicate reads of unchanged ranges;

**Source digests**

> The displayed source ranges are available as evidence. Inspect omitted ranges or changed files when needed; avoid repeating unchanged ranges.

**`vpapp/src/main/kotlin/Activities.kt`** — BenchActivity(class), column(method)
```kotlin

14	import kotlinx.serialization.json.*
15	
16	open class BenchActivity : Activity() {
17	    override fun setContentView(view: View) {
18	        val left=view.paddingLeft; val top=view.paddingTop; val right=view.paddingRight; val bottom=view.paddingBottom
19	        view.setOnApplyWindowInsetsListener { v, insets ->
20	            v.setPadding(left+insets.systemWindowInsetLeft,top+insets.systemWindowInsetTop,right+insets.systemWindowInsetRight,bottom+insets.systemWindowInsetBottom)
21	            insets.consumeSystemWindowInsets()
22	        }
23	        super.setContentView(view)
24	        view.requestApplyInsets()
25	    }
26	    fun column(): LinearLayout = LinearLayout(this).also { it.orientation=LinearLayout.VERTICAL; it.setPadding(24,16,24,24) }
27	    fun label(text: String): TextView = TextView(this).also { it.text=text;it.textSize=16f;it.setTextIsSelectable(true);it.setPadding(0,10,0,10) }
28	}
29	private const val SEARCH_QUERY = "search_query"
30	
```

---
> **Compact local explore complete — use the evidence shown.** Avoid duplicate reads of unchanged ranges;


HomeGraph status=full — complete and up to date.

```

##### callers (exit 0)

```text

Callers of "bench.openid4vp.ui::BenchActivity::column" (2):

method      onCreate
  vpapp/src/main/kotlin/Activities.kt:32

method      onCreate
  vpapp/src/main/kotlin/Activities.kt:82


```

##### callees (exit 0)

```text
ℹ No callees found for "bench.openid4vp.ui::BenchActivity::column"

```

##### impact (exit 0)

```text

Impact of changing "bench.openid4vp.ui::BenchActivity::column" — 3 affected symbols:

vpapp/src/main/kotlin/Activities.kt
  method      column:26
  method      onCreate:32
  method      onCreate:82


```

#### `bench.openid4vp.ui::BenchActivity::label`

##### explore (exit 0)

```text
HomeGraph project root: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r01`
Paths below are repo-relative to that root. Pass them to Read/Grep as-is, or join as `<root>/<relative>` (use `/`). Do not invent experiment/result directory prefixes.

**Exploration: bench.openid4vp.ui::BenchActivity::label**

> **Coarse locate complete.** Treat Source + trail as already Read for these symbols. Answer from them; Avoid duplicate reads of unchanged ranges; ONE narrow Grep is OK only for residual literals / unindexed wiring — not a repo-wide storm.

Local-symbol focus: **1** seed(s) — compact explore (definition + edge trail, no related-file dump).

**Text usage sites** (no call-edge indexed for these names — scanned in-repo)

- `ui` — vpapp/src/main/kotlin/Activities.kt:1  `package bench.openid4vp.ui`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:1  `package bench.openid4vp.ui`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:11  `import bench.openid4vp.runtime.*`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:34  `title = if(packageName.endsWith("openid4vp")) "EUDI OpenID4VP API Test" else "EUDI OpenID4VCI API Test"`
- `BenchActivity` — vpapp/src/main/kotlin/Activities.kt:31  `class MainActivity : BenchActivity() {`
- `BenchActivity` — vpapp/src/main/kotlin/Activities.kt:78  `class ApiActivity : BenchActivity() {`

> These lines are the in-repo **call/filter sites** for the named member. use the evidence shown from them + Source — Avoid duplicate reads of unchanged ranges;

**Source digests**

> The displayed source ranges are available as evidence. Inspect omitted ranges or changed files when needed; avoid repeating unchanged ranges.

**`vpapp/src/main/kotlin/Activities.kt`** — BenchActivity(class)
```kotlin

14	import kotlinx.serialization.json.*
15	
16	open class BenchActivity : Activity() {
17	    override fun setContentView(view: View) {
18	        val left=view.paddingLeft; val top=view.paddingTop; val right=view.paddingRight; val bottom=view.paddingBottom
19	        view.setOnApplyWindowInsetsListener { v, insets ->
20	            v.setPadding(left+insets.systemWindowInsetLeft,top+insets.systemWindowInsetTop,right+insets.systemWindowInsetRight,bottom+insets.systemWindowInsetBottom)
21	            insets.consumeSystemWindowInsets()
22	        }
23	        super.setContentView(view)
24	        view.requestApplyInsets()
25	    }
26	    fun column(): LinearLayout = LinearLayout(this).also { it.orientation=LinearLayout.VERTICAL; it.setPadding(24,16,24,24) }
27	    fun label(text: String): TextView = TextView(this).also { it.text=text;it.textSize=16f;it.setTextIsSelectable(true);it.setPadding(0,10,0,10) }
28	}
29	private const val SEARCH_QUERY = "search_query"
30	
```

---
> **Compact local explore complete — use the evidence shown.** Avoid duplicate reads of unchanged ranges;


HomeGraph status=full — complete and up to date.

```

##### callers (exit 0)

```text

Callers of "bench.openid4vp.ui::BenchActivity::label" (2):

method      onCreate
  vpapp/src/main/kotlin/Activities.kt:32

method      onCreate
  vpapp/src/main/kotlin/Activities.kt:82


```

##### callees (exit 0)

```text
ℹ No callees found for "bench.openid4vp.ui::BenchActivity::label"

```

##### impact (exit 0)

```text

Impact of changing "bench.openid4vp.ui::BenchActivity::label" — 3 affected symbols:

vpapp/src/main/kotlin/Activities.kt
  method      label:27
  method      onCreate:32
  method      onCreate:82


```

#### `bench.openid4vp.ui::MainActivity::onCreate`

##### explore (exit 0)

```text
HomeGraph project root: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r01`
Paths below are repo-relative to that root. Pass them to Read/Grep as-is, or join as `<root>/<relative>` (use `/`). Do not invent experiment/result directory prefixes.

**Exploration: bench.openid4vp.ui::MainActivity::onCreate**

> **Coarse locate complete.** Treat Source + trail as already Read for these symbols. Answer from them; Avoid duplicate reads of unchanged ranges; ONE narrow Grep is OK only for residual literals / unindexed wiring — not a repo-wide storm.

Local-symbol focus: **12** seed(s), **9** caller/callee neighbor(s) — compact explore (definition + edge trail, no related-file dump).

**Blast radius — what depends on these (update/verify before editing)**

- `MainActivity` (vpapp/src/main/kotlin/Activities.kt:31) — 1 caller; tests: `vpapp/src/androidTest/kotlin/bench/tests/ButtonInstrumentedTest.kt`
- `column` (vpapp/src/main/kotlin/Activities.kt:26) — 2 callers in `vpapp/src/main/kotlin/Activities.kt`; ⚠️ no covering tests found
- `label` (vpapp/src/main/kotlin/Activities.kt:27) — 2 callers in `vpapp/src/main/kotlin/Activities.kt`; ⚠️ no covering tests found

**Call / use trail**

- `MainActivity` (class) — vpapp/src/main/kotlin/Activities.kt:31
  ← used by `bench.tests` (namespace) — vpapp/src/androidTest/kotlin/bench/tests/ButtonInstrumentedTest.kt:1
- `onCreate` (method) — vpapp/src/main/kotlin/Activities.kt:32
  → calls `column` (method) — vpapp/src/main/kotlin/Activities.kt:26
  → calls `label` (method) — vpapp/src/main/kotlin/Activities.kt:27
  → calls `setContentView` (method) — vpapp/src/main/kotlin/Activities.kt:17
  → calls `refresh` (function) — vpapp/src/main/kotlin/Activities.kt:52
- `onCreate` (method) — vpapp/src/main/kotlin/Activities.kt:82
  → calls `column` (method) — vpapp/src/main/kotlin/Activities.kt:26
  → calls `label` (method) — vpapp/src/main/kotlin/Activities.kt:27
  → calls `serializer` (method) — vpapp/src/test/kotlin/bench/ClaimBindingTests.kt:36
  → calls `toString` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:300
  → calls `renderSerializerRoundTrip` (method) — vpapp/src/main/kotlin/Activities.kt:137
  → calls `store` (method) — vpapp/src/main/kotlin/Runtime.kt:29
  → calls `setContentView` (method) — vpapp/src/main/kotlin/Activities.kt:17
  → calls `Inputs` (class) — vpapp/src/main/kotlin/Runtime.kt:43
- `column` (method) — vpapp/src/main/kotlin/Activities.kt:26
  ← used by `onCreate` (method) — vpapp/src/main/kotlin/Activities.kt:32
  ← used by `onCreate` (method) — vpapp/src/main/kotlin/Activities.kt:82
- `label` (method) — vpapp/src/main/kotlin/Activities.kt:27
  ← used by `onCreate` (method) — vpapp/src/main/kotlin/Activities.kt:32
  ← used by `onCreate` (method) — vpapp/src/main/kotlin/Activities.kt:82
- `setContentView` (method) — vpapp/src/main/kotlin/Activities.kt:17
  ← used by `onCreate` (method) — vpapp/src/main/kotlin/Activities.kt:32
  ← used by `onCreate` (method) — vpapp/src/main/kotlin/Activities.kt:82

> Prefer these call/use sites + Source below. Avoid duplicate reads of unchanged ranges; ONE narrow Grep only for residual unindexed wiring.

**Text usage sites** (no call-edge indexed for these names — scanned in-repo)

- `ui` — vpapp/src/main/kotlin/Activities.kt:1  `package bench.openid4vp.ui`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:1  `package bench.openid4vp.ui`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:11  `import bench.openid4vp.runtime.*`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:34  `title = if(packageName.endsWith("openid4vp")) "EUDI OpenID4VP API Test" else "EUDI OpenID4VCI API Test"`

> These lines are the in-repo **call/filter sites** for the named member. use the evidence shown from them + Source — Avoid duplicate reads of unchanged ranges;

**Source digests**

> The displayed source ranges are available as evidence. Inspect omitted ranges or changed files when needed; avoid repeating unchanged ranges.

**`vpapp/src/main/kotlin/Activities.kt`** — setContentView(method), column(method), label(method), MainActivity(class), onCreate(method), refresh(function)
```kotlin

30	
31	class MainActivity : BenchActivity() {
32	    override fun onCreate(state: Bundle?) {
33	        super.onCreate(state)
34	        title = if(packageName.endsWith("openid4vp")) "EUDI OpenID4VP API 测试" else "EUDI OpenID4VCI API 测试" // API Tests
35	        val root=column()
36	        root.addView(label(title.toString()).also { it.textSize=22f; it.setTextColor(Color.BLACK) })
37	        root.addView(label("每个按钮调用对应的真实公开 API。输入支持 JSON；前次调用产生的 @编号可通过 {\"\$ref\":\"@1\"} 传入。网络请求只在点击相关 API 后执行。")) // Each button invokes the corresponding public API. Enter JSON and use $ref to pass the @ID from a previous call. Requests are sent only when you click the relevant API button.
38	        val preferences = getSharedPreferences("catalog", MODE_PRIVATE)
39	        val savedQuery = preferences.getString(SEARCH_QUERY, null)
40	        if (savedQuery == null) {
41	            preferences.edit().putString(SEARCH_QUERY, "").commit()
42	        }
43	        val search = EditText(this).apply {
44	            hint = "搜索类型、方法或 API 编号" // Search by type, method or API ID
45	            isSingleLine = true
46	            setText(savedQuery.orEmpty())
47	            setSelection(length())
48	        }
49	        root.addView(search)
50	        val count=label("");root.addView(count)
51	        val scroll=ScrollView(this);val list=column();scroll.addView(list);root.addView(scroll,LinearLayout.LayoutParams(-1,0,1f))
52	        fun refresh() {
53	            list.removeAllViews()
54	            val filter=search.text.toString()
55	            val entries=Catalog.all.filter { it.title.contains(filter,true) || it.id.contains(filter,true) }
56	            count.text="公开可调用项：${Catalog.all.size}；当前显示：${entries.size}" // Public API calls available / Currently shown
57	            entries.forEach { api ->
58	                list.addView(Button(this).also { button ->
59	                    button.text="${api.title}\n${api.id}"
60	                    button.isAllCaps=false
61	                    button.setOnClickListener {
62	                        startActivity(Intent(this, ApiActivity::class.java).putExtra("api_id",api.id))
63	                    }
64	                })
65	            }
66	        }
67	        search.addTextChangedListener(object : TextWatcher {
68	            override fun beforeTextChanged(s: CharSequence?, start: Int, count: Int, after: Int) = Unit
69	            override fun onTextChanged(s: CharSequence?, start: Int, before: Int, count: Int) = Unit
70	            override fun afterTextChanged(s: Editable?) {
71	                preferences.edit().putString(SEARCH_QUERY, s
... (trimmed — answer from visible lines; do not Read the rest)
```

---
> **Compact local explore complete — use the evidence shown.** Avoid duplicate reads of unchanged ranges;


HomeGraph status=full — complete and up to date.

```

##### callers (exit 0)

```text
ℹ No callers found for "bench.openid4vp.ui::MainActivity::onCreate"

```

##### callees (exit 0)

```text

Callees of "bench.openid4vp.ui::MainActivity::onCreate" (4):

method      column
  vpapp/src/main/kotlin/Activities.kt:26

method      label
  vpapp/src/main/kotlin/Activities.kt:27

method      setContentView
  vpapp/src/main/kotlin/Activities.kt:17

function    refresh
  vpapp/src/main/kotlin/Activities.kt:52


```

##### impact (exit 0)

```text

Impact of changing "bench.openid4vp.ui::MainActivity::onCreate" — 1 affected symbols:

vpapp/src/main/kotlin/Activities.kt
  method      onCreate:32


```

#### `bench.openid4vp.ui::ApiActivity::onDestroy`

##### explore (exit 0)

```text
HomeGraph project root: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r01`
Paths below are repo-relative to that root. Pass them to Read/Grep as-is, or join as `<root>/<relative>` (use `/`). Do not invent experiment/result directory prefixes.

**Exploration: bench.openid4vp.ui::ApiActivity::onDestroy**

> **Coarse locate complete.** Treat Source + trail as already Read for these symbols. Answer from them; Avoid duplicate reads of unchanged ranges; ONE narrow Grep is OK only for residual literals / unindexed wiring — not a repo-wide storm.

Local-symbol focus: **2** seed(s) — compact explore (definition + edge trail, no related-file dump).

**Blast radius — what depends on these (update/verify before editing)**

- `ApiActivity` (vpapp/src/main/kotlin/Activities.kt:78) — 1 caller; tests: `vpapp/src/androidTest/kotlin/bench/tests/ButtonInstrumentedTest.kt`

**Call / use trail**

- `ApiActivity` (class) — vpapp/src/main/kotlin/Activities.kt:78
  ← used by `bench.tests` (namespace) — vpapp/src/androidTest/kotlin/bench/tests/ButtonInstrumentedTest.kt:1

> Prefer these call/use sites + Source below. Avoid duplicate reads of unchanged ranges; ONE narrow Grep only for residual unindexed wiring.

**Text usage sites** (no call-edge indexed for these names — scanned in-repo)

- `ui` — vpapp/src/main/kotlin/Activities.kt:1  `package bench.openid4vp.ui`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:1  `package bench.openid4vp.ui`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:11  `import bench.openid4vp.runtime.*`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:34  `title = if(packageName.endsWith("openid4vp")) "EUDI OpenID4VP API Test" else "EUDI OpenID4VCI API Test"`
- `ApiActivity` — vpapp/src/main/kotlin/Activities.kt:62  `startActivity(Intent(this, ApiActivity::class.java).putExtra("api_id",api.id))`

> These lines are the in-repo **call/filter sites** for the named member. use the evidence shown from them + Source — Avoid duplicate reads of unchanged ranges;

**Source digests**

> The displayed source ranges are available as evidence. Inspect omitted ranges or changed files when needed; avoid repeating unchanged ranges.

**`vpapp/src/main/kotlin/Activities.kt`** — ApiActivity(class), onDestroy(method)
```kotlin

79	    private val scope=CoroutineScope(SupervisorJob()+Dispatchers.Main)
80	    private val prettyJson = Json { prettyPrint = true }
81	    override fun onDestroy() { scope.cancel();super.onDestroy() }
82	    override fun onCreate(state:Bundle?) {
83	        super.onCreate(state)
```

---
> **Compact local explore complete — use the evidence shown.** Avoid duplicate reads of unchanged ranges;


HomeGraph status=full — complete and up to date.

```

##### callers (exit 0)

```text
ℹ No callers found for "bench.openid4vp.ui::ApiActivity::onDestroy"

```

##### callees (exit 0)

```text
ℹ No callees found for "bench.openid4vp.ui::ApiActivity::onDestroy"

```

##### impact (exit 0)

```text

Impact of changing "bench.openid4vp.ui::ApiActivity::onDestroy" — 1 affected symbols:

vpapp/src/main/kotlin/Activities.kt
  method      onDestroy:81


```

#### `bench.openid4vp.ui::ApiActivity::onCreate`

##### explore (exit 0)

```text
HomeGraph project root: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r01`
Paths below are repo-relative to that root. Pass them to Read/Grep as-is, or join as `<root>/<relative>` (use `/`). Do not invent experiment/result directory prefixes.

**Exploration: bench.openid4vp.ui::ApiActivity::onCreate**

> **Coarse locate complete.** Treat Source + trail as already Read for these symbols. Answer from them; Avoid duplicate reads of unchanged ranges; ONE narrow Grep is OK only for residual literals / unindexed wiring — not a repo-wide storm.

Local-symbol focus: **12** seed(s), **9** caller/callee neighbor(s) — compact explore (definition + edge trail, no related-file dump).

**Blast radius — what depends on these (update/verify before editing)**

- `ApiActivity` (vpapp/src/main/kotlin/Activities.kt:78) — 1 caller; tests: `vpapp/src/androidTest/kotlin/bench/tests/ButtonInstrumentedTest.kt`
- `column` (vpapp/src/main/kotlin/Activities.kt:26) — 2 callers in `vpapp/src/main/kotlin/Activities.kt`; ⚠️ no covering tests found
- `label` (vpapp/src/main/kotlin/Activities.kt:27) — 2 callers in `vpapp/src/main/kotlin/Activities.kt`; ⚠️ no covering tests found

**Call / use trail**

- `ApiActivity` (class) — vpapp/src/main/kotlin/Activities.kt:78
  ← used by `bench.tests` (namespace) — vpapp/src/androidTest/kotlin/bench/tests/ButtonInstrumentedTest.kt:1
- `onCreate` (method) — vpapp/src/main/kotlin/Activities.kt:32
  → calls `column` (method) — vpapp/src/main/kotlin/Activities.kt:26
  → calls `label` (method) — vpapp/src/main/kotlin/Activities.kt:27
  → calls `setContentView` (method) — vpapp/src/main/kotlin/Activities.kt:17
  → calls `refresh` (function) — vpapp/src/main/kotlin/Activities.kt:52
- `onCreate` (method) — vpapp/src/main/kotlin/Activities.kt:82
  → calls `column` (method) — vpapp/src/main/kotlin/Activities.kt:26
  → calls `label` (method) — vpapp/src/main/kotlin/Activities.kt:27
  → calls `serializer` (method) — vpapp/src/test/kotlin/bench/ClaimBindingTests.kt:36
  → calls `toString` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:300
  → calls `renderSerializerRoundTrip` (method) — vpapp/src/main/kotlin/Activities.kt:137
  → calls `store` (method) — vpapp/src/main/kotlin/Runtime.kt:29
  → calls `setContentView` (method) — vpapp/src/main/kotlin/Activities.kt:17
  → calls `Inputs` (class) — vpapp/src/main/kotlin/Runtime.kt:43
- `column` (method) — vpapp/src/main/kotlin/Activities.kt:26
  ← used by `onCreate` (method) — vpapp/src/main/kotlin/Activities.kt:32
  ← used by `onCreate` (method) — vpapp/src/main/kotlin/Activities.kt:82
- `label` (method) — vpapp/src/main/kotlin/Activities.kt:27
  ← used by `onCreate` (method) — vpapp/src/main/kotlin/Activities.kt:32
  ← used by `onCreate` (method) — vpapp/src/main/kotlin/Activities.kt:82
- `setContentView` (method) — vpapp/src/main/kotlin/Activities.kt:17
  ← used by `onCreate` (method) — vpapp/src/main/kotlin/Activities.kt:32
  ← used by `onCreate` (method) — vpapp/src/main/kotlin/Activities.kt:82

> Prefer these call/use sites + Source below. Avoid duplicate reads of unchanged ranges; ONE narrow Grep only for residual unindexed wiring.

**Text usage sites** (no call-edge indexed for these names — scanned in-repo)

- `ui` — vpapp/src/main/kotlin/Activities.kt:1  `package bench.openid4vp.ui`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:1  `package bench.openid4vp.ui`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:11  `import bench.openid4vp.runtime.*`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:34  `title = if(packageName.endsWith("openid4vp")) "EUDI OpenID4VP API Test" else "EUDI OpenID4VCI API Test"`
- `ApiActivity` — vpapp/src/main/kotlin/Activities.kt:62  `startActivity(Intent(this, ApiActivity::class.java).putExtra("api_id",api.id))`

> These lines are the in-repo **call/filter sites** for the named member. use the evidence shown from them + Source — Avoid duplicate reads of unchanged ranges;

**Source digests**

> The displayed source ranges are available as evidence. Inspect omitted ranges or changed files when needed; avoid repeating unchanged ranges.

**`vpapp/src/main/kotlin/Activities.kt`** — setContentView(method), column(method), label(method), onCreate(method), refresh(function), ApiActivity(class)
```kotlin

30	
31	class MainActivity : BenchActivity() {
32	    override fun onCreate(state: Bundle?) {
33	        super.onCreate(state)
34	        title = if(packageName.endsWith("openid4vp")) "EUDI OpenID4VP API 测试" else "EUDI OpenID4VCI API 测试" // API Tests
35	        val root=column()
36	        root.addView(label(title.toString()).also { it.textSize=22f; it.setTextColor(Color.BLACK) })
37	        root.addView(label("每个按钮调用对应的真实公开 API。输入支持 JSON；前次调用产生的 @编号可通过 {\"\$ref\":\"@1\"} 传入。网络请求只在点击相关 API 后执行。")) // Each button invokes the corresponding public API. Enter JSON and use $ref to pass the @ID from a previous call. Requests are sent only when you click the relevant API button.
38	        val preferences = getSharedPreferences("catalog", MODE_PRIVATE)
39	        val savedQuery = preferences.getString(SEARCH_QUERY, null)
40	        if (savedQuery == null) {
41	            preferences.edit().putString(SEARCH_QUERY, "").commit()
42	        }
43	        val search = EditText(this).apply {
44	            hint = "搜索类型、方法或 API 编号" // Search by type, method or API ID
45	            isSingleLine = true
46	            setText(savedQuery.orEmpty())
47	            setSelection(length())
48	        }
49	        root.addView(search)
50	        val count=label("");root.addView(count)
51	        val scroll=ScrollView(this);val list=column();scroll.addView(list);root.addView(scroll,LinearLayout.LayoutParams(-1,0,1f))
52	        fun refresh() {
53	            list.removeAllViews()
54	            val filter=search.text.toString()
55	            val entries=Catalog.all.filter { it.title.contains(filter,true) || it.id.contains(filter,true) }
56	            count.text="公开可调用项：${Catalog.all.size}；当前显示：${entries.size}" // Public API calls available / Currently shown
57	            entries.forEach { api ->
58	                list.addView(Button(this).also { button ->
59	                    button.text="${api.title}\n${api.id}"
60	                    button.isAllCaps=false
61	                    button.setOnClickListener {
62	                        startActivity(Intent(this, ApiActivity::class.java).putExtra("api_id",api.id))
63	                    }
64	                })
65	            }
66	        }
67	        search.addTextChangedListener(object : TextWatcher {
68	            override fun beforeTextChanged(s: CharSequence?, start: Int, count: Int, after: Int) = Unit
69	            override fun onTextChanged(s: CharSequence?, start: Int, before: Int, count: Int) = Unit
70	            override fun afterTextChanged(s: Editable?) {
71	                preferences.edit().putString(SEARCH_QUERY, s?
... (trimmed — answer from visible lines; do not Read the rest)
```

---
> **Compact local explore complete — use the evidence shown.** Avoid duplicate reads of unchanged ranges;


HomeGraph status=full — complete and up to date.

```

##### callers (exit 0)

```text
ℹ No callers found for "bench.openid4vp.ui::ApiActivity::onCreate"

```

##### callees (exit 0)

```text

Callees of "bench.openid4vp.ui::ApiActivity::onCreate" (9):

method      column
  vpapp/src/main/kotlin/Activities.kt:26

method      label
  vpapp/src/main/kotlin/Activities.kt:27

method      serializer
  vpapp/src/test/kotlin/bench/ClaimBindingTests.kt:36

method      toString
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:300

method      renderSerializerRoundTrip
  vpapp/src/main/kotlin/Activities.kt:137

method      store
  vpapp/src/main/kotlin/Runtime.kt:29

method      setContentView
  vpapp/src/main/kotlin/Activities.kt:17

class       Inputs
  vpapp/src/main/kotlin/Runtime.kt:43

class       Catalog
  vpapp/src/main/kotlin/Catalog.kt:2


```

##### impact (exit 0)

```text

Impact of changing "bench.openid4vp.ui::ApiActivity::onCreate" — 1 affected symbols:

vpapp/src/main/kotlin/Activities.kt
  method      onCreate:82


```

#### `bench.openid4vp.ui::ApiActivity::renderSerializerRoundTrip`

##### explore (exit 0)

```text
HomeGraph project root: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r01`
Paths below are repo-relative to that root. Pass them to Read/Grep as-is, or join as `<root>/<relative>` (use `/`). Do not invent experiment/result directory prefixes.

**Exploration: bench.openid4vp.ui::ApiActivity::renderSerializerRoundTrip**

> **Coarse locate complete.** Treat Source + trail as already Read for these symbols. Answer from them; Avoid duplicate reads of unchanged ranges; ONE narrow Grep is OK only for residual literals / unindexed wiring — not a repo-wide storm.

Local-symbol focus: **3** seed(s), **1** caller/callee neighbor(s) — compact explore (definition + edge trail, no related-file dump).

**Blast radius — what depends on these (update/verify before editing)**

- `ApiActivity` (vpapp/src/main/kotlin/Activities.kt:78) — 1 caller; tests: `vpapp/src/androidTest/kotlin/bench/tests/ButtonInstrumentedTest.kt`
- `renderSerializerRoundTrip` (vpapp/src/main/kotlin/Activities.kt:137) — 1 caller in `vpapp/src/main/kotlin/Activities.kt`; ⚠️ no covering tests found

**Call / use trail**

- `ApiActivity` (class) — vpapp/src/main/kotlin/Activities.kt:78
  ← used by `bench.tests` (namespace) — vpapp/src/androidTest/kotlin/bench/tests/ButtonInstrumentedTest.kt:1
- `renderSerializerRoundTrip` (method) — vpapp/src/main/kotlin/Activities.kt:137
  ← used by `onCreate` (method) — vpapp/src/main/kotlin/Activities.kt:82
  → calls `serializer` (method) — vpapp/src/test/kotlin/bench/ClaimBindingTests.kt:36
- `onCreate` (method) — vpapp/src/main/kotlin/Activities.kt:82
  → calls `column` (method) — vpapp/src/main/kotlin/Activities.kt:26
  → calls `label` (method) — vpapp/src/main/kotlin/Activities.kt:27
  → calls `serializer` (method) — vpapp/src/test/kotlin/bench/ClaimBindingTests.kt:36
  → calls `toString` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:300
  → calls `renderSerializerRoundTrip` (method) — vpapp/src/main/kotlin/Activities.kt:137
  → calls `store` (method) — vpapp/src/main/kotlin/Runtime.kt:29
  → calls `setContentView` (method) — vpapp/src/main/kotlin/Activities.kt:17
  → calls `Inputs` (class) — vpapp/src/main/kotlin/Runtime.kt:43

> Prefer these call/use sites + Source below. Avoid duplicate reads of unchanged ranges; ONE narrow Grep only for residual unindexed wiring.

**Text usage sites** (no call-edge indexed for these names — scanned in-repo)

- `ui` — vpapp/src/main/kotlin/Activities.kt:1  `package bench.openid4vp.ui`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:1  `package bench.openid4vp.ui`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:11  `import bench.openid4vp.runtime.*`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:34  `title = if(packageName.endsWith("openid4vp")) "EUDI OpenID4VP API Test" else "EUDI OpenID4VCI API Test"`
- `ApiActivity` — vpapp/src/main/kotlin/Activities.kt:62  `startActivity(Intent(this, ApiActivity::class.java).putExtra("api_id",api.id))`

> These lines are the in-repo **call/filter sites** for the named member. use the evidence shown from them + Source — Avoid duplicate reads of unchanged ranges;

**Source digests**

> The displayed source ranges are available as evidence. Inspect omitted ranges or changed files when needed; avoid repeating unchanged ranges.

**`vpapp/src/main/kotlin/Activities.kt`** — ApiActivity(class), onCreate(method), renderSerializerRoundTrip(method)
```kotlin

135	    }
136	
137	    @Suppress("UNCHECKED_CAST")
138	    private fun renderSerializerRoundTrip(serializer: KSerializer<*>, sample: JsonElement): String {
139	        val codec = serializer as KSerializer<Any?>
140	        val decoded = Json.decodeFromJsonElement(codec, sample)
141	        val encoded = Json.encodeToJsonElement(codec, decoded)
142	        val roundTripped = Json.decodeFromJsonElement(codec, encoded)
143	        val result = buildJsonObject {
144	            put("encoded", encoded)
145	            put("roundTrip", Json.encodeToJsonElement(codec, roundTripped))
146	        }
147	        return prettyJson.encodeToString(JsonObject.serializer(), result)
148	    }
149	}
150	
```

---
> **Compact local explore complete — use the evidence shown.** Avoid duplicate reads of unchanged ranges;


HomeGraph status=full — complete and up to date.

```

##### callers (exit 0)

```text

Callers of "bench.openid4vp.ui::ApiActivity::renderSerializerRoundTrip" (1):

method      onCreate
  vpapp/src/main/kotlin/Activities.kt:82


```

##### callees (exit 0)

```text

Callees of "bench.openid4vp.ui::ApiActivity::renderSerializerRoundTrip" (1):

method      serializer
  vpapp/src/test/kotlin/bench/ClaimBindingTests.kt:36


```

##### impact (exit 0)

```text

Impact of changing "bench.openid4vp.ui::ApiActivity::renderSerializerRoundTrip" — 2 affected symbols:

vpapp/src/main/kotlin/Activities.kt
  method      renderSerializerRoundTrip:137
  method      onCreate:82


```

#### `eu.europa.ec.eudi.openid4vp::BenchBindings0::calls`

##### explore (exit 0)

```text
HomeGraph project root: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r01`
Paths below are repo-relative to that root. Pass them to Read/Grep as-is, or join as `<root>/<relative>` (use `/`). Do not invent experiment/result directory prefixes.

**Exploration: eu.europa.ec.eudi.openid4vp::BenchBindings0::calls**

> **Coarse locate complete.** Treat Source + trail as already Read for these symbols. Answer from them; Avoid duplicate reads of unchanged ranges; ONE narrow Grep is OK only for residual literals / unindexed wiring — not a repo-wide storm.

Local-symbol focus: **1** seed(s) — compact explore (definition + edge trail, no related-file dump).

**Text usage sites** (no call-edge indexed for these names — scanned in-repo)

- `openid4vp` — vpapp/src/main/kotlin/BenchBindings0.kt:2  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings0.kt:3  `import bench.openid4vp.runtime.*`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings0.kt:4  `import eu.europa.ec.eudi.openid4vp.Client.*`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings0.kt:5  `import eu.europa.ec.eudi.openid4vp.dcql.CredentialQueryIds`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings0.kt:6  `import eu.europa.ec.eudi.openid4vp.dcql.DCQL`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings0.kt:7  `import eu.europa.ec.eudi.openid4vp.dcql.QueryId`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings0.kt:8  `import eu.europa.ec.eudi.openid4vp.internal.*`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings0.kt:9  `import eu.europa.ec.eudi.openid4vp.internal.request.RequestUriMethod`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings0.kt:19  `ApiCall("openid4vp_1","Client.Preregistered()","data class Preregistered(\n        val clientId: OriginalClientId,\n    `
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings0.kt:20  `ApiCall("openid4vp_2","Client.Preregistered.clientId","val clientId: OriginalClientId","openid4vp/src/main/kotlin/eu/eur`

> These lines are the in-repo **call/filter sites** for the named member. use the evidence shown from them + Source — Avoid duplicate reads of unchanged ranges;

**Source digests**

> The displayed source ranges are available as evidence. Inspect omitted ranges or changed files when needed; avoid repeating unchanged ranges.

**`vpapp/src/main/kotlin/BenchBindings0.kt`** — BenchBindings0(class)
```kotlin

16	import kotlinx.serialization.Serializable
17	import kotlinx.serialization.json.*
18	object BenchBindings0 { fun calls(): List<ApiCall> = listOf(
19	ApiCall("openid4vp_1","Client.Preregistered()","data class Preregistered(\n        val clientId: OriginalClientId,\n        val legalName: String,\n    ) : Client","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:39","{\"clientId\": \"OriginalClientId\", \"legalName\": \"String\"}") { i -> eu.europa.ec.eudi.openid4vp.Client.Preregistered(i.value<eu.europa.ec.eudi.openid4vp.OriginalClientId>("clientId"), i.value<String>("legalName")) },
20	ApiCall("openid4vp_2","Client.Preregistered.clientId","val clientId: OriginalClientId","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:40","{\"_receiver\": \"eu.europa.ec.eudi.openid4vp.Client.Preregistered\"}") { i -> i.value<eu.europa.ec.eudi.openid4vp.Client.Preregistered> ("_receiver").`clientId` },
21	ApiCall("openid4vp_3","Client.Preregistered.legalName","val legalName: String","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:41","{\"_receiver\": \"eu.europa.ec.eudi.openid4vp.Client.Preregistered\"}") { i -> i.value<eu.europa.ec.eudi.openid4vp.Client.Preregistered> ("_receiver").`legalName` },
22	ApiCall("openid4vp_4","Client.Preregistered.copy()","data class Preregistered(\n        val clientId: OriginalClientId,\n        val legalName: String,\n    ) : Client","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:39","{\"_receiver\": \"eu.europa.ec.eudi.openid4vp.Client.Preregistered\", \"clientId\": \"OriginalClientId\", \"legalName\": \"String\"}") { i -> i.value<eu.europa.ec.eudi.openid4vp.Client.Preregistered> ("_receiver").`copy`(i.value<eu.europa.ec.eudi.openid4vp.OriginalClientId>("clientId"), i.value<String>("legalName")) },
23	ApiCall("openid4vp_5","Client.Preregistered.component1()","val clientId: OriginalClientId","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:40","{\"_receiver\": \"eu.europa.ec.eudi.openid4vp.Client.Preregistered\"}") { i -> i.value<eu.europa.ec.eudi.openid4vp.Client.Preregistered> ("_receiver").`component1`() },
24	ApiCall("openid4vp_6","Client.Preregistered.component2()","val legalName: String","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestRes
... (trimmed — answer from visible lines; do not Read the rest)
```

---
> **Compact local explore complete — use the evidence shown.** Avoid duplicate reads of unchanged ranges;


HomeGraph status=full — complete and up to date.

```

##### callers (exit 0)

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::BenchBindings0::calls"

```

##### callees (exit 0)

```text

Callees of "eu.europa.ec.eudi.openid4vp::BenchBindings0::calls" (20):

method      value
  vpapp/src/main/kotlin/Runtime.kt:44

method      legalName
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:106

method      callbackOr
  vpapp/src/main/kotlin/Runtime.kt:46

class       ApiCall
  vpapp/src/main/kotlin/Runtime.kt:25

class       Preregistered
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:39

class       RedirectUri
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:44

class       DecentralizedIdentifier
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:48

class       VerifierAttestation
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:52

class       X509SanDns
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:56

class       X509Hash
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:61

class       Origin
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:66

class       VerifierInfo
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:292

class       Attestation
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:302

class       Format
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:308

class       Data
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:325

class       ResolvedRequestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:354

class       HttpError
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:371

class       InvalidJarJwt
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:379

class       UnsupportedRequestUriMethod
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:388

class       UnsupportedResponseType
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:400


```

##### impact (exit 0)

```text

Impact of changing "eu.europa.ec.eudi.openid4vp::BenchBindings0::calls" — 1 affected symbols:

vpapp/src/main/kotlin/BenchBindings0.kt
  method      calls:18


```

#### `eu.europa.ec.eudi.openid4vp::BenchBindings1::calls`

##### explore (exit 0)

```text
HomeGraph project root: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r01`
Paths below are repo-relative to that root. Pass them to Read/Grep as-is, or join as `<root>/<relative>` (use `/`). Do not invent experiment/result directory prefixes.

**Exploration: eu.europa.ec.eudi.openid4vp::BenchBindings1::calls**

> **Coarse locate complete.** Treat Source + trail as already Read for these symbols. Answer from them; Avoid duplicate reads of unchanged ranges; ONE narrow Grep is OK only for residual literals / unindexed wiring — not a repo-wide storm.

Local-symbol focus: **1** seed(s) — compact explore (definition + edge trail, no related-file dump).

**Text usage sites** (no call-edge indexed for these names — scanned in-repo)

- `openid4vp` — vpapp/src/main/kotlin/BenchBindings1.kt:2  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings1.kt:3  `import bench.openid4vp.runtime.*`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings1.kt:12  `import eu.europa.ec.eudi.openid4vp.OpenId4VPConfig.Companion.SelfIssued`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings1.kt:13  `import eu.europa.ec.eudi.openid4vp.ResponseEncryptionConfiguration.NotSupported`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings1.kt:14  `import eu.europa.ec.eudi.openid4vp.dcql.DCQL`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings1.kt:21  `ApiCall("openid4vp_246","PreregisteredClient()","/**\n * The out-of-band knowledge of a Verifier, used in [SupportedClie`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings1.kt:22  `ApiCall("openid4vp_247","PreregisteredClient.clientId","val clientId: OriginalClientId","openid4vp/src/main/kotlin/eu/eu`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings1.kt:23  `ApiCall("openid4vp_248","PreregisteredClient.legalName","val legalName: String","openid4vp/src/main/kotlin/eu/europa/ec/`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings1.kt:24  `ApiCall("openid4vp_249","PreregisteredClient.jarConfig","val jarConfig: Pair<JWSAlgorithm, JWKSet>?","openid4vp/src/main`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings1.kt:25  `ApiCall("openid4vp_250","PreregisteredClient.copy()","/**\n * The out-of-band knowledge of a Verifier, used in [Supporte`

> These lines are the in-repo **call/filter sites** for the named member. use the evidence shown from them + Source — Avoid duplicate reads of unchanged ranges;

**Source digests**

> The displayed source ranges are available as evidence. Inspect omitted ranges or changed files when needed; avoid repeating unchanged ranges.

**`vpapp/src/main/kotlin/BenchBindings1.kt`** — BenchBindings1(class)
```kotlin

18	import java.time.Clock
19	import java.time.Duration
20	object BenchBindings1 { fun calls(): List<ApiCall> = listOf(
21	ApiCall("openid4vp_246","PreregisteredClient()","/**\n * The out-of-band knowledge of a Verifier, used in [SupportedClientIdPrefix.Preregistered]\n\n * @param clientId the client id of a trusted verifier\n * @param legalName the name of the trusted verifier\n * @param jarConfig in case, verifier communicates his request using JAR, the signing algorithm\n * that is used to sign his request and his available public keys in form of a JWKSet\n *\n */\ndata class PreregisteredClient(\n    val clientId: OriginalClientId,\n    val legalName: String,\n    val jarConfig: Pair<JWSAlgorithm, JWKSet>?","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:44","{\"clientId\": \"OriginalClientId\", \"legalName\": \"String\", \"jarConfig\": \"Pair<JWSAlgorithm, JWKSet>? (optional in library)\"}") { i -> eu.europa.ec.eudi.openid4vp.PreregisteredClient(i.value<eu.europa.ec.eudi.openid4vp.OriginalClientId>("clientId"), i.value<String>("legalName"), i.value<Pair<JWSAlgorithm, JWKSet>?>("jarConfig")) },
22	ApiCall("openid4vp_247","PreregisteredClient.clientId","val clientId: OriginalClientId","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:45","{\"_receiver\": \"eu.europa.ec.eudi.openid4vp.PreregisteredClient\"}") { i -> i.value<eu.europa.ec.eudi.openid4vp.PreregisteredClient> ("_receiver").`clientId` },
23	ApiCall("openid4vp_248","PreregisteredClient.legalName","val legalName: String","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:46","{\"_receiver\": \"eu.europa.ec.eudi.openid4vp.PreregisteredClient\"}") { i -> i.value<eu.europa.ec.eudi.openid4vp.PreregisteredClient> ("_receiver").`legalName` },
24	ApiCall("openid4vp_249","PreregisteredClient.jarConfig","val jarConfig: Pair<JWSAlgorithm, JWKSet>?","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:47","{\"_receiver\": \"eu.europa.ec.eudi.openid4vp.PreregisteredClient\"}") { i -> i.value<eu.europa.ec.eudi.openid4vp.PreregisteredClient> ("_receiver").`jarConfig` },
25	ApiCall("openid4vp_250","PreregisteredClient.copy()","/**\n * The out-of-band knowledge of a Verifier, used in [SupportedClientIdPrefix.Preregistered]\n\n * @param clientId the client id of a trusted verifier\n * @param legalName the name of the trusted verifier\n * @param jarConfig in case, verifier com
... (trimmed — answer from visible lines; do not Read the rest)
```

---
> **Compact local explore complete — use the evidence shown.** Avoid duplicate reads of unchanged ranges;


HomeGraph status=full — complete and up to date.

```

##### callers (exit 0)

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::BenchBindings1::calls"

```

##### callees (exit 0)

```text

Callees of "eu.europa.ec.eudi.openid4vp::BenchBindings1::calls" (20):

method      value
  vpapp/src/main/kotlin/Runtime.kt:44

method      values
  vpapp/src/main/kotlin/Runtime.kt:51

class       ApiCall
  vpapp/src/main/kotlin/Runtime.kt:25

class       PreregisteredClient
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:44

class       Preregistered
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:39

class       DecentralizedIdentifier
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:48

class       VerifierAttestation
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:52

class       X509SanDns
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:56

class       X509Hash
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:61

class       SdJwtVc
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:197

class       MsoMdoc
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:254

class       VPConfiguration
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:205

class       Supported
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:235

class       Use
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:268

class       Required
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:301

class       Post
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:345

class       Both
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:367

class       Expect
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:399

class       SignedRequestConfiguration
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:415

class       Granted
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:488


```

##### impact (exit 0)

```text

Impact of changing "eu.europa.ec.eudi.openid4vp::BenchBindings1::calls" — 1 affected symbols:

vpapp/src/main/kotlin/BenchBindings1.kt
  method      calls:20


```

#### `eu.europa.ec.eudi.openid4vp.internal::BenchBindings10::calls`

##### explore (exit 0)

```text
HomeGraph project root: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r01`
Paths below are repo-relative to that root. Pass them to Read/Grep as-is, or join as `<root>/<relative>` (use `/`). Do not invent experiment/result directory prefixes.

**Exploration: eu.europa.ec.eudi.openid4vp.internal::BenchBindings10::calls**

> **Coarse locate complete.** Treat Source + trail as already Read for these symbols. Answer from them; Avoid duplicate reads of unchanged ranges; ONE narrow Grep is OK only for residual literals / unindexed wiring — not a repo-wide storm.

Local-symbol focus: **1** seed(s) — compact explore (definition + edge trail, no related-file dump).

**Text usage sites** (no call-edge indexed for these names — scanned in-repo)

- `internal` — vpapp/src/main/kotlin/BenchBindings10.kt:2  `package eu.europa.ec.eudi.openid4vp.internal`
- `internal` — vpapp/src/main/kotlin/BenchBindings10.kt:6  `ApiCall("openid4vp_774","sanOfUniformResourceIdentifier()","fun X509Certificate.sanOfUniformResourceIdentifier(): Result`
- `internal` — vpapp/src/main/kotlin/BenchBindings10.kt:7  `ApiCall("openid4vp_775","sanOfDNSName()","fun X509Certificate.sanOfDNSName(): Result<List<String>>","openid4vp/src/main/`
- `europa` — vpapp/src/main/kotlin/BenchBindings10.kt:2  `package eu.europa.ec.eudi.openid4vp.internal`
- `europa` — vpapp/src/main/kotlin/BenchBindings10.kt:6  `ApiCall("openid4vp_774","sanOfUniformResourceIdentifier()","fun X509Certificate.sanOfUniformResourceIdentifier(): Result`
- `europa` — vpapp/src/main/kotlin/BenchBindings10.kt:7  `ApiCall("openid4vp_775","sanOfDNSName()","fun X509Certificate.sanOfDNSName(): Result<List<String>>","openid4vp/src/main/`
- `ec` — vpapp/src/main/kotlin/BenchBindings10.kt:2  `package eu.europa.ec.eudi.openid4vp.internal`
- `ec` — vpapp/src/main/kotlin/BenchBindings10.kt:6  `ApiCall("openid4vp_774","sanOfUniformResourceIdentifier()","fun X509Certificate.sanOfUniformResourceIdentifier(): Result`
- `ec` — vpapp/src/main/kotlin/BenchBindings10.kt:7  `ApiCall("openid4vp_775","sanOfDNSName()","fun X509Certificate.sanOfDNSName(): Result<List<String>>","openid4vp/src/main/`
- `internal` — vpapp/src/main/kotlin/Catalog.kt:2  `object Catalog { val all: List<ApiCall> by lazy { eu.europa.ec.eudi.openid4vp.BenchBindings0.calls() + eu.europa.ec.eudi`

> These lines are the in-repo **call/filter sites** for the named member. use the evidence shown from them + Source — Avoid duplicate reads of unchanged ranges;

**Source digests**

> The displayed source ranges are available as evidence. Inspect omitted ranges or changed files when needed; avoid repeating unchanged ranges.

**`vpapp/src/main/kotlin/BenchBindings10.kt`** — BenchBindings10(class)
```kotlin

3	import bench.openid4vp.runtime.*
4	import java.security.cert.X509Certificate
5	object BenchBindings10 { fun calls(): List<ApiCall> = listOf(
6	ApiCall("openid4vp_774","sanOfUniformResourceIdentifier()","fun X509Certificate.sanOfUniformResourceIdentifier(): Result<List<String>>","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/X509SubjectAlternativeName.kt:21","{\"_extension\": \"X509Certificate\"}") { i -> i.value<X509Certificate> ("_extension").`sanOfUniformResourceIdentifier`() },
7	ApiCall("openid4vp_775","sanOfDNSName()","fun X509Certificate.sanOfDNSName(): Result<List<String>>","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/X509SubjectAlternativeName.kt:23","{\"_extension\": \"X509Certificate\"}") { i -> i.value<X509Certificate> ("_extension").`sanOfDNSName`() }
8	) }
9	
```

---
> **Compact local explore complete — use the evidence shown.** Avoid duplicate reads of unchanged ranges;


HomeGraph status=full — complete and up to date.

```

##### callers (exit 0)

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp.internal::BenchBindings10::calls"

```

##### callees (exit 0)

```text

Callees of "eu.europa.ec.eudi.openid4vp.internal::BenchBindings10::calls" (2):

method      value
  vpapp/src/main/kotlin/Runtime.kt:44

class       ApiCall
  vpapp/src/main/kotlin/Runtime.kt:25


```

##### impact (exit 0)

```text

Impact of changing "eu.europa.ec.eudi.openid4vp.internal::BenchBindings10::calls" — 1 affected symbols:

vpapp/src/main/kotlin/BenchBindings10.kt
  method      calls:5


```

#### `eu.europa.ec.eudi.openid4vp.internal.request::BenchBindings11::calls`

##### explore (exit 0)

```text
HomeGraph project root: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r01`
Paths below are repo-relative to that root. Pass them to Read/Grep as-is, or join as `<root>/<relative>` (use `/`). Do not invent experiment/result directory prefixes.

**Exploration: eu.europa.ec.eudi.openid4vp.internal.request::BenchBindings11::calls**

> **Coarse locate complete.** Treat Source + trail as already Read for these symbols. Answer from them; Avoid duplicate reads of unchanged ranges; ONE narrow Grep is OK only for residual literals / unindexed wiring — not a repo-wide storm.

Local-symbol focus: **1** seed(s) — compact explore (definition + edge trail, no related-file dump).

**Text usage sites** (no call-edge indexed for these names — scanned in-repo)

- `request` — vpapp/src/main/kotlin/BenchBindings11.kt:2  `package eu.europa.ec.eudi.openid4vp.internal.request`
- `request` — vpapp/src/main/kotlin/BenchBindings11.kt:13  `ApiCall("openid4vp_776","RequestUriMethod.values()","enum class RequestUriMethod ","openid4vp/src/main/kotlin/eu/europa/`
- `request` — vpapp/src/main/kotlin/BenchBindings11.kt:14  `ApiCall("openid4vp_777","RequestUriMethod.valueOf()","enum class RequestUriMethod ","openid4vp/src/main/kotlin/eu/europa`
- `request` — vpapp/src/main/kotlin/BenchBindings11.kt:15  `ApiCall("openid4vp_778","RequestUriMethod.entries","enum class RequestUriMethod ","openid4vp/src/main/kotlin/eu/europa/e`
- `request` — vpapp/src/main/kotlin/BenchBindings11.kt:16  `ApiCall("openid4vp_779","RequestUriMethod.GET","GET,","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/re`
- `request` — vpapp/src/main/kotlin/BenchBindings11.kt:17  `ApiCall("openid4vp_780","RequestUriMethod.POST","POST,","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/`
- `europa` — vpapp/src/main/kotlin/BenchBindings11.kt:2  `package eu.europa.ec.eudi.openid4vp.internal.request`
- `europa` — vpapp/src/main/kotlin/BenchBindings11.kt:4  `import eu.europa.ec.eudi.openid4vp.*`
- `europa` — vpapp/src/main/kotlin/BenchBindings11.kt:13  `ApiCall("openid4vp_776","RequestUriMethod.values()","enum class RequestUriMethod ","openid4vp/src/main/kotlin/eu/europa/`
- `europa` — vpapp/src/main/kotlin/BenchBindings11.kt:14  `ApiCall("openid4vp_777","RequestUriMethod.valueOf()","enum class RequestUriMethod ","openid4vp/src/main/kotlin/eu/europa`

> These lines are the in-repo **call/filter sites** for the named member. use the evidence shown from them + Source — Avoid duplicate reads of unchanged ranges;

**Source digests**

> The displayed source ranges are available as evidence. Inspect omitted ranges or changed files when needed; avoid repeating unchanged ranges.

**`vpapp/src/main/kotlin/BenchBindings11.kt`** — BenchBindings11(class)
```kotlin

10	import kotlinx.serialization.Serializable
11	import kotlinx.serialization.json.*
12	object BenchBindings11 { fun calls(): List<ApiCall> = listOf(
13	ApiCall("openid4vp_776","RequestUriMethod.values()","enum class RequestUriMethod ","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:65","{}") { i -> eu.europa.ec.eudi.openid4vp.internal.request.RequestUriMethod.`values`() },
14	ApiCall("openid4vp_777","RequestUriMethod.valueOf()","enum class RequestUriMethod ","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:65","{\"name\": \"String\"}") { i -> eu.europa.ec.eudi.openid4vp.internal.request.RequestUriMethod.`valueOf`(i.value<String>("name")) },
15	ApiCall("openid4vp_778","RequestUriMethod.entries","enum class RequestUriMethod ","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:65","{}") { i -> eu.europa.ec.eudi.openid4vp.internal.request.RequestUriMethod.`entries` },
16	ApiCall("openid4vp_779","RequestUriMethod.GET","GET,","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:66","{}") { i -> eu.europa.ec.eudi.openid4vp.internal.request.RequestUriMethod.`GET` },
17	ApiCall("openid4vp_780","RequestUriMethod.POST","POST,","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:67","{}") { i -> eu.europa.ec.eudi.openid4vp.internal.request.RequestUriMethod.`POST` }
18	) }
19	
```

---
> **Compact local explore complete — use the evidence shown.** Avoid duplicate reads of unchanged ranges;


HomeGraph status=full — complete and up to date.

```

##### callers (exit 0)

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp.internal.request::BenchBindings11::calls"

```

##### callees (exit 0)

```text

Callees of "eu.europa.ec.eudi.openid4vp.internal.request::BenchBindings11::calls" (2):

method      value
  vpapp/src/main/kotlin/Runtime.kt:44

class       ApiCall
  vpapp/src/main/kotlin/Runtime.kt:25


```

##### impact (exit 0)

```text

Impact of changing "eu.europa.ec.eudi.openid4vp.internal.request::BenchBindings11::calls" — 1 affected symbols:

vpapp/src/main/kotlin/BenchBindings11.kt
  method      calls:12


```

#### `eu.europa.ec.eudi.openid4vp::BenchBindings2::calls`

##### explore (exit 0)

```text
HomeGraph project root: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r01`
Paths below are repo-relative to that root. Pass them to Read/Grep as-is, or join as `<root>/<relative>` (use `/`). Do not invent experiment/result directory prefixes.

**Exploration: eu.europa.ec.eudi.openid4vp::BenchBindings2::calls**

> **Coarse locate complete.** Treat Source + trail as already Read for these symbols. Answer from them; Avoid duplicate reads of unchanged ranges; ONE narrow Grep is OK only for residual literals / unindexed wiring — not a repo-wide storm.

Local-symbol focus: **1** seed(s) — compact explore (definition + edge trail, no related-file dump).

**Text usage sites** (no call-edge indexed for these names — scanned in-repo)

- `openid4vp` — vpapp/src/main/kotlin/BenchBindings2.kt:2  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings2.kt:3  `import bench.openid4vp.runtime.*`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings2.kt:6  `ApiCall("openid4vp_409","ErrorDispatcher.dispatchError()","suspend fun dispatchError(\n        error: AuthorizationReque`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings2.kt:7  `ApiCall("openid4vp_410","ErrorDispatcher.post()","/**\n     * Method forms a suitable authorization response, based on t`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings2.kt:8  `ApiCall("openid4vp_411","ErrorDispatcher.encodeRedirectURI()","/**\n     * Method forms a suitable authorization respons`
- `europa` — vpapp/src/main/kotlin/BenchBindings2.kt:2  `package eu.europa.ec.eudi.openid4vp`
- `europa` — vpapp/src/main/kotlin/BenchBindings2.kt:6  `ApiCall("openid4vp_409","ErrorDispatcher.dispatchError()","suspend fun dispatchError(\n        error: AuthorizationReque`
- `europa` — vpapp/src/main/kotlin/BenchBindings2.kt:7  `ApiCall("openid4vp_410","ErrorDispatcher.post()","/**\n     * Method forms a suitable authorization response, based on t`
- `europa` — vpapp/src/main/kotlin/BenchBindings2.kt:8  `ApiCall("openid4vp_411","ErrorDispatcher.encodeRedirectURI()","/**\n     * Method forms a suitable authorization respons`
- `ec` — vpapp/src/main/kotlin/BenchBindings2.kt:2  `package eu.europa.ec.eudi.openid4vp`

> These lines are the in-repo **call/filter sites** for the named member. use the evidence shown from them + Source — Avoid duplicate reads of unchanged ranges;

**Source digests**

> The displayed source ranges are available as evidence. Inspect omitted ranges or changed files when needed; avoid repeating unchanged ranges.

**`vpapp/src/main/kotlin/BenchBindings2.kt`** — BenchBindings2(class)
```kotlin

3	import bench.openid4vp.runtime.*
4	
5	object BenchBindings2 { fun calls(): List<ApiCall> = listOf(
6	ApiCall("openid4vp_409","ErrorDispatcher.dispatchError()","suspend fun dispatchError(\n        error: AuthorizationRequestError,\n        errorDispatchDetails: ErrorDispatchDetails,\n        encryptionParameters: EncryptionParameters?,\n    ): DispatchOutcome =\n        when (errorDispatchDetails.responseMode) ","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ErrorDispatcher.kt:23","{\"_receiver\": \"eu.europa.ec.eudi.openid4vp.ErrorDispatcher\", \"error\": \"AuthorizationRequestError\", \"errorDispatchDetails\": \"ErrorDispatchDetails\", \"encryptionParameters\": \"EncryptionParameters?\"}") { i -> i.value<eu.europa.ec.eudi.openid4vp.ErrorDispatcher> ("_receiver").`dispatchError`(i.value<eu.europa.ec.eudi.openid4vp.AuthorizationRequestError>("error"), i.value<eu.europa.ec.eudi.openid4vp.ErrorDispatchDetails>("errorDispatchDetails"), i.value<eu.europa.ec.eudi.openid4vp.EncryptionParameters?>("encryptionParameters")) },
7	ApiCall("openid4vp_410","ErrorDispatcher.post()","/**\n     * Method forms a suitable authorization response, based on the [error] and the provided [errorDispatchDetails], then\n     * post it to the Verifier's end-point and returns his response.\n     *\n     * This method is applicable when the [errorDispatchDetails] contains a [ErrorDispatchDetails.responseMode] which is\n     * either [ResponseMode.DirectPost] or [ResponseMode.DirectPostJwt].\n     *\n     * @param error The error to dispatch\n     * [ResponseMode.Query], [ResponseMode.QueryJwt], [ResponseMode.Fragment] or [ResponseMode.FragmentJwt]\n     * @param errorDispatchDetails Details on how to dispatch the error\n     * @return the verifier's response after receiving the authorization response.\n     */\n    suspend fun post(\n        error: AuthorizationRequestError,\n        errorDispatchDetails: ErrorDispatchDetails,\n        encryptionParameters: EncryptionParameters?,\n    ): DispatchOutcome.VerifierResponse","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ErrorDispatcher.kt:50","{\"_receiver\": \"eu.europa.ec.eudi.openid4vp.ErrorDispatcher\", \"error\": \"AuthorizationRequestError\", \"errorDispatchDetails\": \"ErrorDispatchDetails\", \"encryptionParameters\": \"EncryptionParameters?\"}") { i -> i.value<eu.europa.ec.eudi.openid4vp.ErrorDispatcher> ("_receiver").`post`(i.value<
... (trimmed — answer from visible lines; do not Read the rest)
```

---
> **Compact local explore complete — use the evidence shown.** Avoid duplicate reads of unchanged ranges;


HomeGraph status=full — complete and up to date.

```

##### callers (exit 0)

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::BenchBindings2::calls"

```

##### callees (exit 0)

```text

Callees of "eu.europa.ec.eudi.openid4vp::BenchBindings2::calls" (2):

method      value
  vpapp/src/main/kotlin/Runtime.kt:44

class       ApiCall
  vpapp/src/main/kotlin/Runtime.kt:25


```

##### impact (exit 0)

```text

Impact of changing "eu.europa.ec.eudi.openid4vp::BenchBindings2::calls" — 1 affected symbols:

vpapp/src/main/kotlin/BenchBindings2.kt
  method      calls:5


```

#### `eu.europa.ec.eudi.openid4vp::BenchBindings3::calls`

##### explore (exit 0)

```text
HomeGraph project root: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r01`
Paths below are repo-relative to that root. Pass them to Read/Grep as-is, or join as `<root>/<relative>` (use `/`). Do not invent experiment/result directory prefixes.

**Exploration: eu.europa.ec.eudi.openid4vp::BenchBindings3::calls**

> **Coarse locate complete.** Treat Source + trail as already Read for these symbols. Answer from them; Avoid duplicate reads of unchanged ranges; ONE narrow Grep is OK only for residual literals / unindexed wiring — not a repo-wide storm.

Local-symbol focus: **1** seed(s) — compact explore (definition + edge trail, no related-file dump).

**Text usage sites** (no call-edge indexed for these names — scanned in-repo)

- `openid4vp` — vpapp/src/main/kotlin/BenchBindings3.kt:2  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings3.kt:3  `import bench.openid4vp.runtime.*`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings3.kt:6  `ApiCall("openid4vp_412","Format()","@Serializable\n@JvmInline\nvalue class Format(\n    val value: String,\n) ","openid4`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings3.kt:7  `ApiCall("openid4vp_413","Format.value","val value: String","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Format`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings3.kt:8  `ApiCall("openid4vp_414","Format.toString()","override fun toString(): String","openid4vp/src/main/kotlin/eu/europa/ec/eu`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings3.kt:9  `ApiCall("openid4vp_415","Format.Companion","companion object ","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Fo`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings3.kt:10  `ApiCall("openid4vp_416","Format.Companion.MsoMdoc","val MsoMdoc: Format get()","openid4vp/src/main/kotlin/eu/europa/ec/e`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings3.kt:11  `ApiCall("openid4vp_417","Format.Companion.SdJwtVc","val SdJwtVc: Format get()","openid4vp/src/main/kotlin/eu/europa/ec/e`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings3.kt:12  `ApiCall("openid4vp_418","Format.Companion.W3CJwtVcJson","val W3CJwtVcJson: Format get()","openid4vp/src/main/kotlin/eu/e`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings3.kt:13  `ApiCall("openid4vp_810","Format.equals()","fun eu.europa.ec.eudi.openid4vp.Format.equals(kotlin.Any?): kotlin.Boolean","`

> These lines are the in-repo **call/filter sites** for the named member. use the evidence shown from them + Source — Avoid duplicate reads of unchanged ranges;

**Source digests**

> The displayed source ranges are available as evidence. Inspect omitted ranges or changed files when needed; avoid repeating unchanged ranges.

**`vpapp/src/main/kotlin/BenchBindings3.kt`** — BenchBindings3(class)
```kotlin

3	import bench.openid4vp.runtime.*
4	import kotlinx.serialization.Serializable
5	object BenchBindings3 { fun calls(): List<ApiCall> = listOf(
6	ApiCall("openid4vp_412","Format()","@Serializable\n@JvmInline\nvalue class Format(\n    val value: String,\n) ","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Format.kt:22","{\"value\": \"String\"}") { i -> eu.europa.ec.eudi.openid4vp.Format(i.value<String>("value")) },
7	ApiCall("openid4vp_413","Format.value","val value: String","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Format.kt:23","{\"_receiver\": \"eu.europa.ec.eudi.openid4vp.Format\"}") { i -> i.value<eu.europa.ec.eudi.openid4vp.Format> ("_receiver").`value` },
8	ApiCall("openid4vp_414","Format.toString()","override fun toString(): String","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Format.kt:29","{\"_receiver\": \"eu.europa.ec.eudi.openid4vp.Format\"}") { i -> i.value<eu.europa.ec.eudi.openid4vp.Format> ("_receiver").`toString`() },
9	ApiCall("openid4vp_415","Format.Companion","companion object ","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Format.kt:31","{}") { i -> eu.europa.ec.eudi.openid4vp.Format.`Companion` },
10	ApiCall("openid4vp_416","Format.Companion.MsoMdoc","val MsoMdoc: Format get()","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Format.kt:32","{}") { i -> eu.europa.ec.eudi.openid4vp.Format.Companion.`MsoMdoc` },
11	ApiCall("openid4vp_417","Format.Companion.SdJwtVc","val SdJwtVc: Format get()","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Format.kt:33","{}") { i -> eu.europa.ec.eudi.openid4vp.Format.Companion.`SdJwtVc` },
12	ApiCall("openid4vp_418","Format.Companion.W3CJwtVcJson","val W3CJwtVcJson: Format get()","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Format.kt:34","{}") { i -> eu.europa.ec.eudi.openid4vp.Format.Companion.`W3CJwtVcJson` },
13	ApiCall("openid4vp_810","Format.equals()","fun eu.europa.ec.eudi.openid4vp.Format.equals(kotlin.Any?): kotlin.Boolean","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Format.kt:22","{\"_receiver\": \"eu.europa.ec.eudi.openid4vp.Format\", \"other\": \"kotlin.Any?\"}") { i -> i.value<eu.europa.ec.eudi.openid4vp.Format> ("_receiver").`equals`(i.value<kotlin.Any?>("other")) },
14	ApiCall("openid4vp_811","Format.hashCode()","fun eu.europa.ec.eudi.openid4vp.Format.hashCode(): kotlin.Int","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Format.kt:22
... (trimmed — answer from visible lines; do not Read the rest)
```

---
> **Compact local explore complete — use the evidence shown.** Avoid duplicate reads of unchanged ranges;


HomeGraph status=full — complete and up to date.

```

##### callers (exit 0)

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::BenchBindings3::calls"

```

##### callees (exit 0)

```text

Callees of "eu.europa.ec.eudi.openid4vp::BenchBindings3::calls" (3):

method      value
  vpapp/src/main/kotlin/Runtime.kt:44

class       ApiCall
  vpapp/src/main/kotlin/Runtime.kt:25

class       Format
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:308


```

##### impact (exit 0)

```text

Impact of changing "eu.europa.ec.eudi.openid4vp::BenchBindings3::calls" — 1 affected symbols:

vpapp/src/main/kotlin/BenchBindings3.kt
  method      calls:5


```

#### `eu.europa.ec.eudi.openid4vp::BenchBindings4::calls`

##### explore (exit 0)

```text
HomeGraph project root: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r01`
Paths below are repo-relative to that root. Pass them to Read/Grep as-is, or join as `<root>/<relative>` (use `/`). Do not invent experiment/result directory prefixes.

**Exploration: eu.europa.ec.eudi.openid4vp::BenchBindings4::calls**

> **Coarse locate complete.** Treat Source + trail as already Read for these symbols. Answer from them; Avoid duplicate reads of unchanged ranges; ONE narrow Grep is OK only for residual literals / unindexed wiring — not a repo-wide storm.

Local-symbol focus: **1** seed(s) — compact explore (definition + edge trail, no related-file dump).

**Text usage sites** (no call-edge indexed for these names — scanned in-repo)

- `openid4vp` — vpapp/src/main/kotlin/BenchBindings4.kt:2  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings4.kt:3  `import bench.openid4vp.runtime.*`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings4.kt:7  `ApiCall("openid4vp_419","OpenId4Vp.Companion","companion object ","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings4.kt:8  `ApiCall("openid4vp_420","OpenId4Vp.Companion.overRedirects()","fun overRedirects(\n            openId4VPConfig: OpenId4V`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings4.kt:9  `ApiCall("openid4vp_421","OpenId4Vp.Companion.overDcApi()","fun overDcApi(openId4VPConfig: OpenId4VPConfig): OverDcAPI ",`
- `europa` — vpapp/src/main/kotlin/BenchBindings4.kt:2  `package eu.europa.ec.eudi.openid4vp`
- `europa` — vpapp/src/main/kotlin/BenchBindings4.kt:7  `ApiCall("openid4vp_419","OpenId4Vp.Companion","companion object ","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp`
- `europa` — vpapp/src/main/kotlin/BenchBindings4.kt:8  `ApiCall("openid4vp_420","OpenId4Vp.Companion.overRedirects()","fun overRedirects(\n            openId4VPConfig: OpenId4V`
- `europa` — vpapp/src/main/kotlin/BenchBindings4.kt:9  `ApiCall("openid4vp_421","OpenId4Vp.Companion.overDcApi()","fun overDcApi(openId4VPConfig: OpenId4VPConfig): OverDcAPI ",`
- `ec` — vpapp/src/main/kotlin/BenchBindings4.kt:2  `package eu.europa.ec.eudi.openid4vp`

> These lines are the in-repo **call/filter sites** for the named member. use the evidence shown from them + Source — Avoid duplicate reads of unchanged ranges;

**Source digests**

> The displayed source ranges are available as evidence. Inspect omitted ranges or changed files when needed; avoid repeating unchanged ranges.

**`vpapp/src/main/kotlin/BenchBindings4.kt`** — BenchBindings4(class)
```kotlin

4	import io.ktor.client.*
5	import kotlinx.serialization.json.JsonObject
6	object BenchBindings4 { fun calls(): List<ApiCall> = listOf(
7	ApiCall("openid4vp_419","OpenId4Vp.Companion","companion object ","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:49","{}") { i -> eu.europa.ec.eudi.openid4vp.OpenId4Vp.`Companion` },
8	ApiCall("openid4vp_420","OpenId4Vp.Companion.overRedirects()","fun overRedirects(\n            openId4VPConfig: OpenId4VPConfig,\n            httpClient: HttpClient,\n        ): OverRedirects ","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:50","{\"openId4VPConfig\": \"OpenId4VPConfig\", \"httpClient\": \"HttpClient\"}") { i -> eu.europa.ec.eudi.openid4vp.OpenId4Vp.Companion.`overRedirects`(i.value<eu.europa.ec.eudi.openid4vp.OpenId4VPConfig>("openId4VPConfig"), i.value<HttpClient>("httpClient")) },
9	ApiCall("openid4vp_421","OpenId4Vp.Companion.overDcApi()","fun overDcApi(openId4VPConfig: OpenId4VPConfig): OverDcAPI ","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:78","{\"openId4VPConfig\": \"OpenId4VPConfig\"}") { i -> eu.europa.ec.eudi.openid4vp.OpenId4Vp.Companion.`overDcApi`(i.value<eu.europa.ec.eudi.openid4vp.OpenId4VPConfig>("openId4VPConfig")) }
10	) }
11	
```

---
> **Compact local explore complete — use the evidence shown.** Avoid duplicate reads of unchanged ranges;


HomeGraph status=full — complete and up to date.

```

##### callers (exit 0)

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::BenchBindings4::calls"

```

##### callees (exit 0)

```text

Callees of "eu.europa.ec.eudi.openid4vp::BenchBindings4::calls" (2):

method      value
  vpapp/src/main/kotlin/Runtime.kt:44

class       ApiCall
  vpapp/src/main/kotlin/Runtime.kt:25


```

##### impact (exit 0)

```text

Impact of changing "eu.europa.ec.eudi.openid4vp::BenchBindings4::calls" — 1 affected symbols:

vpapp/src/main/kotlin/BenchBindings4.kt
  method      calls:6


```

#### `eu.europa.ec.eudi.openid4vp::BenchBindings5::calls`

##### explore (exit 0)

```text
HomeGraph project root: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r01`
Paths below are repo-relative to that root. Pass them to Read/Grep as-is, or join as `<root>/<relative>` (use `/`). Do not invent experiment/result directory prefixes.

**Exploration: eu.europa.ec.eudi.openid4vp::BenchBindings5::calls**

> **Coarse locate complete.** Treat Source + trail as already Read for these symbols. Answer from them; Avoid duplicate reads of unchanged ranges; ONE narrow Grep is OK only for residual literals / unindexed wiring — not a repo-wide storm.

Local-symbol focus: **1** seed(s) — compact explore (definition + edge trail, no related-file dump).

**Text usage sites** (no call-edge indexed for these names — scanned in-repo)

- `openid4vp` — vpapp/src/main/kotlin/BenchBindings5.kt:2  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings5.kt:3  `import bench.openid4vp.runtime.*`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings5.kt:7  `ApiCall("openid4vp_422","Consensus.NegativeConsensus","/**\n     * No consensus. Holder decided to reject\n     * the re`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings5.kt:8  `ApiCall("openid4vp_423","Consensus.PositiveConsensus()","/**\n     * Positive consensus. Holder decided to respond to th`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings5.kt:9  `ApiCall("openid4vp_424","Consensus.PositiveConsensus.verifiablePresentations","val verifiablePresentations: VerifiablePr`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings5.kt:10  `ApiCall("openid4vp_425","Consensus.PositiveConsensus.copy()","/**\n     * Positive consensus. Holder decided to respond `
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings5.kt:11  `ApiCall("openid4vp_426","Consensus.PositiveConsensus.component1()","val verifiablePresentations: VerifiablePresentations`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings5.kt:12  `ApiCall("openid4vp_427","DispatchOutcome.RedirectURI()","/**\n     * In case verifier requested response to be redirecte`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings5.kt:13  `ApiCall("openid4vp_428","DispatchOutcome.RedirectURI.value","val value: URI","openid4vp/src/main/kotlin/eu/europa/ec/eud`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings5.kt:14  `ApiCall("openid4vp_429","DispatchOutcome.RedirectURI.copy()","/**\n     * In case verifier requested response to be redi`

> These lines are the in-repo **call/filter sites** for the named member. use the evidence shown from them + Source — Avoid duplicate reads of unchanged ranges;

**Source digests**

> The displayed source ranges are available as evidence. Inspect omitted ranges or changed files when needed; avoid repeating unchanged ranges.

**`vpapp/src/main/kotlin/BenchBindings5.kt`** — BenchBindings5(class)
```kotlin

4	import java.net.URI
5	import kotlinx.serialization.json.JsonObject
6	object BenchBindings5 { fun calls(): List<ApiCall> = listOf(
7	ApiCall("openid4vp_422","Consensus.NegativeConsensus","/**\n     * No consensus. Holder decided to reject\n     * the request\n     */\n    data object NegativeConsensus : Consensus ","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt:30","{}") { i -> eu.europa.ec.eudi.openid4vp.Consensus.`NegativeConsensus` },
8	ApiCall("openid4vp_423","Consensus.PositiveConsensus()","/**\n     * Positive consensus. Holder decided to respond to the request.\n     * The wallet has claims that fulfill Verifier's query, and the holder has chosen the claims to include.\n     *\n     * @property verifiablePresentations the Verifiable Presentations to be included in the authorization response\n     */\n    data class PositiveConsensus(\n        val verifiablePresentations: VerifiablePresentations,\n    ) : Consensus","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt:40","{\"verifiablePresentations\": \"VerifiablePresentations\"}") { i -> eu.europa.ec.eudi.openid4vp.Consensus.PositiveConsensus(i.value<eu.europa.ec.eudi.openid4vp.VerifiablePresentations>("verifiablePresentations")) },
9	ApiCall("openid4vp_424","Consensus.PositiveConsensus.verifiablePresentations","val verifiablePresentations: VerifiablePresentations","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt:41","{\"_receiver\": \"eu.europa.ec.eudi.openid4vp.Consensus.PositiveConsensus\"}") { i -> i.value<eu.europa.ec.eudi.openid4vp.Consensus.PositiveConsensus> ("_receiver").`verifiablePresentations` },
10	ApiCall("openid4vp_425","Consensus.PositiveConsensus.copy()","/**\n     * Positive consensus. Holder decided to respond to the request.\n     * The wallet has claims that fulfill Verifier's query, and the holder has chosen the claims to include.\n     *\n     * @property verifiablePresentations the Verifiable Presentations to be included in the authorization response\n     */\n    data class PositiveConsensus(\n        val verifiablePresentations: VerifiablePresentations,\n    ) : Consensus","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt:40","{\"_receiver\": \"eu.europa.ec.eudi.openid4vp.Consensus.PositiveConsensus\", \"verifiablePresentations\": \"VerifiablePresentations\"}") { i -> i.value<eu.eu
... (trimmed — answer from visible lines; do not Read the rest)
```

---
> **Compact local explore complete — use the evidence shown.** Avoid duplicate reads of unchanged ranges;


HomeGraph status=full — complete and up to date.

```

##### callers (exit 0)

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::BenchBindings5::calls"

```

##### callees (exit 0)

```text

Callees of "eu.europa.ec.eudi.openid4vp::BenchBindings5::calls" (6):

method      value
  vpapp/src/main/kotlin/Runtime.kt:44

class       ApiCall
  vpapp/src/main/kotlin/Runtime.kt:25

class       PositiveConsensus
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt:40

class       RedirectURI
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt:54

class       Accepted
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt:66

class       Rejected
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt:77


```

##### impact (exit 0)

```text

Impact of changing "eu.europa.ec.eudi.openid4vp::BenchBindings5::calls" — 1 affected symbols:

vpapp/src/main/kotlin/BenchBindings5.kt
  method      calls:6


```

#### `eu.europa.ec.eudi.openid4vp::BenchBindings6::calls`

##### explore (exit 0)

```text
HomeGraph project root: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r01`
Paths below are repo-relative to that root. Pass them to Read/Grep as-is, or join as `<root>/<relative>` (use `/`). Do not invent experiment/result directory prefixes.

**Exploration: eu.europa.ec.eudi.openid4vp::BenchBindings6::calls**

> **Coarse locate complete.** Treat Source + trail as already Read for these symbols. Answer from them; Avoid duplicate reads of unchanged ranges; ONE narrow Grep is OK only for residual literals / unindexed wiring — not a repo-wide storm.

Local-symbol focus: **1** seed(s) — compact explore (definition + edge trail, no related-file dump).

**Text usage sites** (no call-edge indexed for these names — scanned in-repo)

- `openid4vp` — vpapp/src/main/kotlin/BenchBindings6.kt:2  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings6.kt:3  `import bench.openid4vp.runtime.*`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings6.kt:6  `ApiCall("openid4vp_444","OpenId4VPSpec","/**\n * [OpenId For Verifiable presentations](https://openid.net/specs/openid-4`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings6.kt:7  `ApiCall("openid4vp_445","OpenId4VPSpec.RESPONSE_URI","const val RESPONSE_URI: String","openid4vp/src/main/kotlin/eu/euro`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings6.kt:8  `ApiCall("openid4vp_446","OpenId4VPSpec.DCQL_QUERY","const val DCQL_QUERY: String","openid4vp/src/main/kotlin/eu/europa/e`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings6.kt:9  `ApiCall("openid4vp_447","OpenId4VPSpec.NONCE","const val NONCE: String","openid4vp/src/main/kotlin/eu/europa/ec/eudi/ope`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings6.kt:10  `ApiCall("openid4vp_448","OpenId4VPSpec.CLIENT_ID_PREFIX_SEPARATOR","const val CLIENT_ID_PREFIX_SEPARATOR","openid4vp/src`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings6.kt:11  `ApiCall("openid4vp_449","OpenId4VPSpec.CLIENT_ID_PREFIX_PRE_REGISTERED","const val CLIENT_ID_PREFIX_PRE_REGISTERED","ope`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings6.kt:12  `ApiCall("openid4vp_450","OpenId4VPSpec.CLIENT_ID_PREFIX_REDIRECT_URI","const val CLIENT_ID_PREFIX_REDIRECT_URI","openid4`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings6.kt:13  `ApiCall("openid4vp_451","OpenId4VPSpec.CLIENT_ID_PREFIX_OPENID_FEDERATION","const val CLIENT_ID_PREFIX_OPENID_FEDERATION`

> These lines are the in-repo **call/filter sites** for the named member. use the evidence shown from them + Source — Avoid duplicate reads of unchanged ranges;

**Source digests**

> The displayed source ranges are available as evidence. Inspect omitted ranges or changed files when needed; avoid repeating unchanged ranges.

**`vpapp/src/main/kotlin/BenchBindings6.kt`** — BenchBindings6(class)
```kotlin

3	import bench.openid4vp.runtime.*
4	
5	object BenchBindings6 { fun calls(): List<ApiCall> = listOf(
6	ApiCall("openid4vp_444","OpenId4VPSpec","/**\n * [OpenId For Verifiable presentations](https://openid.net/specs/openid-4-verifiable-presentations-1_0.html)\n */\nobject OpenId4VPSpec ","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:21","{}") { i -> `OpenId4VPSpec` },
7	ApiCall("openid4vp_445","OpenId4VPSpec.RESPONSE_URI","const val RESPONSE_URI: String","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:22","{}") { i -> eu.europa.ec.eudi.openid4vp.OpenId4VPSpec.`RESPONSE_URI` },
8	ApiCall("openid4vp_446","OpenId4VPSpec.DCQL_QUERY","const val DCQL_QUERY: String","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:23","{}") { i -> eu.europa.ec.eudi.openid4vp.OpenId4VPSpec.`DCQL_QUERY` },
9	ApiCall("openid4vp_447","OpenId4VPSpec.NONCE","const val NONCE: String","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:24","{}") { i -> eu.europa.ec.eudi.openid4vp.OpenId4VPSpec.`NONCE` },
10	ApiCall("openid4vp_448","OpenId4VPSpec.CLIENT_ID_PREFIX_SEPARATOR","const val CLIENT_ID_PREFIX_SEPARATOR","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:26","{}") { i -> eu.europa.ec.eudi.openid4vp.OpenId4VPSpec.`CLIENT_ID_PREFIX_SEPARATOR` },
11	ApiCall("openid4vp_449","OpenId4VPSpec.CLIENT_ID_PREFIX_PRE_REGISTERED","const val CLIENT_ID_PREFIX_PRE_REGISTERED","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:27","{}") { i -> eu.europa.ec.eudi.openid4vp.OpenId4VPSpec.`CLIENT_ID_PREFIX_PRE_REGISTERED` },
12	ApiCall("openid4vp_450","OpenId4VPSpec.CLIENT_ID_PREFIX_REDIRECT_URI","const val CLIENT_ID_PREFIX_REDIRECT_URI","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:28","{}") { i -> eu.europa.ec.eudi.openid4vp.OpenId4VPSpec.`CLIENT_ID_PREFIX_REDIRECT_URI` },
13	ApiCall("openid4vp_451","OpenId4VPSpec.CLIENT_ID_PREFIX_OPENID_FEDERATION","const val CLIENT_ID_PREFIX_OPENID_FEDERATION","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:29","{}") { i -> eu.europa.ec.eudi.openid4vp.OpenId4VPSpec.`CLIENT_ID_PREFIX_OPENID_FEDERATION` },
14	ApiCall("openid4vp_452","OpenId4VPSpec.CLIENT_ID_PREFIX_DECENTRALIZED_IDENTIFIER","const val CLIENT_ID_PREFIX_DECENTRALIZED_IDENTIFIER","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:30","{}") { i -> eu.europa.ec.eudi.openid4vp.OpenId4VPSpec.`CLIE
... (trimmed — answer from visible lines; do not Read the rest)
```

---
> **Compact local explore complete — use the evidence shown.** Avoid duplicate reads of unchanged ranges;


HomeGraph status=full — complete and up to date.

```

##### callers (exit 0)

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::BenchBindings6::calls"

```

##### callees (exit 0)

```text

Callees of "eu.europa.ec.eudi.openid4vp::BenchBindings6::calls" (1):

class       ApiCall
  vpapp/src/main/kotlin/Runtime.kt:25


```

##### impact (exit 0)

```text

Impact of changing "eu.europa.ec.eudi.openid4vp::BenchBindings6::calls" — 1 affected symbols:

vpapp/src/main/kotlin/BenchBindings6.kt
  method      calls:5


```

#### `eu.europa.ec.eudi.openid4vp::BenchBindings7::calls`

##### explore (exit 0)

```text
HomeGraph project root: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r01`
Paths below are repo-relative to that root. Pass them to Read/Grep as-is, or join as `<root>/<relative>` (use `/`). Do not invent experiment/result directory prefixes.

**Exploration: eu.europa.ec.eudi.openid4vp::BenchBindings7::calls**

> **Coarse locate complete.** Treat Source + trail as already Read for these symbols. Answer from them; Avoid duplicate reads of unchanged ranges; ONE narrow Grep is OK only for residual literals / unindexed wiring — not a repo-wide storm.

Local-symbol focus: **1** seed(s) — compact explore (definition + edge trail, no related-file dump).

**Text usage sites** (no call-edge indexed for these names — scanned in-repo)

- `openid4vp` — vpapp/src/main/kotlin/BenchBindings7.kt:2  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings7.kt:3  `import bench.openid4vp.runtime.*`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings7.kt:9  `import eu.europa.ec.eudi.openid4vp.dcql.QueryId`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings7.kt:17  `ApiCall("openid4vp_521","Scope.value","val value: String","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.k`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings7.kt:18  `ApiCall("openid4vp_522","Scope.items()","fun items(): List<Scope> =\n        when (value) ","openid4vp/src/main/kotlin/e`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings7.kt:19  `ApiCall("openid4vp_523","Scope.plus()","operator fun plus(other: Scope): Scope","openid4vp/src/main/kotlin/eu/europa/ec/`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings7.kt:20  `ApiCall("openid4vp_524","Scope.contains()","operator fun contains(other: Scope): Boolean ","openid4vp/src/main/kotlin/eu`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings7.kt:21  `ApiCall("openid4vp_525","Scope.Companion","companion object ","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Typ`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings7.kt:22  `ApiCall("openid4vp_526","Scope.Companion.mergeOrNull()","fun List<Scope>.mergeOrNull(): Scope? =\n            if (isEmpt`
- `openid4vp` — vpapp/src/main/kotlin/BenchBindings7.kt:23  `ApiCall("openid4vp_527","Scope.Companion.OpenId","val OpenId","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Typ`

> These lines are the in-repo **call/filter sites** for the named member. use the evidence shown from them + Source — Avoid duplicate reads of unchanged ranges;

**Source digests**

> The displayed source ranges are available as evidence. Inspect omitted ranges or changed files when needed; avoid repeating unchanged ranges.

**`vpapp/src/main/kotlin/BenchBindings7.kt`** — BenchBindings7(class)
```kotlin

14	import kotlinx.serialization.UseSerializers
15	import kotlinx.serialization.json.JsonObject
16	object BenchBindings7 { fun calls(): List<ApiCall> = listOf(
17	ApiCall("openid4vp_521","Scope.value","val value: String","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:36","{\"_receiver\": \"eu.europa.ec.eudi.openid4vp.Scope\"}") { i -> i.value<eu.europa.ec.eudi.openid4vp.Scope> ("_receiver").`value` },
18	ApiCall("openid4vp_522","Scope.items()","fun items(): List<Scope> =\n        when (value) ","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:38","{\"_receiver\": \"eu.europa.ec.eudi.openid4vp.Scope\"}") { i -> i.value<eu.europa.ec.eudi.openid4vp.Scope> ("_receiver").`items`() },
19	ApiCall("openid4vp_523","Scope.plus()","operator fun plus(other: Scope): Scope","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:44","{\"_receiver\": \"eu.europa.ec.eudi.openid4vp.Scope\", \"other\": \"Scope\"}") { i -> i.value<eu.europa.ec.eudi.openid4vp.Scope> ("_receiver").`plus`(i.value<eu.europa.ec.eudi.openid4vp.Scope>("other")) },
20	ApiCall("openid4vp_524","Scope.contains()","operator fun contains(other: Scope): Boolean ","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:46","{\"_receiver\": \"eu.europa.ec.eudi.openid4vp.Scope\", \"other\": \"Scope\"}") { i -> i.value<eu.europa.ec.eudi.openid4vp.Scope> ("_receiver").`contains`(i.value<eu.europa.ec.eudi.openid4vp.Scope>("other")) },
21	ApiCall("openid4vp_525","Scope.Companion","companion object ","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:52","{}") { i -> eu.europa.ec.eudi.openid4vp.Scope.`Companion` },
22	ApiCall("openid4vp_526","Scope.Companion.mergeOrNull()","fun List<Scope>.mergeOrNull(): Scope? =\n            if (isEmpty())\n                null\n            else\n                fold(EMPTY, Scope::plus)","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:53","{\"_extension\": \"List<eu.europa.ec.eudi.openid4vp.Scope>\"}") { i -> with(eu.europa.ec.eudi.openid4vp.Scope.Companion) { i.value<List<eu.europa.ec.eudi.openid4vp.Scope>> ("_extension").`mergeOrNull`() } },
23	ApiCall("openid4vp_527","Scope.Companion.OpenId","val OpenId","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:59","{}") { i -> eu.europa.ec.eudi.openid4vp.Scope.Companion.`OpenId` },
24	ApiCall("openid4vp_528","Scope.Companion.make()","fun make(s: String): Scope? =\n
... (trimmed — answer from visible lines; do not Read the rest)
```

---
> **Compact local explore complete — use the evidence shown.** Avoid duplicate reads of unchanged ranges;


HomeGraph status=full — complete and up to date.

```

##### callers (exit 0)

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::BenchBindings7::calls"

```

##### callees (exit 0)

```text

Callees of "eu.europa.ec.eudi.openid4vp::BenchBindings7::calls" (20):

method      value
  vpapp/src/main/kotlin/Runtime.kt:44

class       ApiCall
  vpapp/src/main/kotlin/Runtime.kt:25

class       Scope
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:34

class       VerifierId
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:162

class       CoseAlgorithm
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:351

class       Query
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:227

class       QueryJwt
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:231

class       Fragment
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:239

class       FragmentJwt
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:243

class       DirectPost
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:247

class       DirectPostJwt
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:251

class       Generic
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:279

class       JsonObj
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:284

class       VerifiablePresentations
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:290

class       ResponseEncryptionSpecification
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:303

class       DiffieHellman
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:315

class       HashAlgorithm
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:325

class       TransactionDataType
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:340

class       VpFormatsSupported
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:359

class       SdJwtVc
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:197


```

##### impact (exit 0)

```text

Impact of changing "eu.europa.ec.eudi.openid4vp::BenchBindings7::calls" — 1 affected symbols:

vpapp/src/main/kotlin/BenchBindings7.kt
  method      calls:16


```

#### `eu.europa.ec.eudi.openid4vp.dcql::BenchBindings8::calls`

##### explore (exit 0)

```text
HomeGraph project root: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r01`
Paths below are repo-relative to that root. Pass them to Read/Grep as-is, or join as `<root>/<relative>` (use `/`). Do not invent experiment/result directory prefixes.

**Exploration: eu.europa.ec.eudi.openid4vp.dcql::BenchBindings8::calls**

> **Coarse locate complete.** Treat Source + trail as already Read for these symbols. Answer from them; Avoid duplicate reads of unchanged ranges; ONE narrow Grep is OK only for residual literals / unindexed wiring — not a repo-wide storm.

Local-symbol focus: **1** seed(s) — compact explore (definition + edge trail, no related-file dump).

**Text usage sites** (no call-edge indexed for these names — scanned in-repo)

- `dcql` — vpapp/src/main/kotlin/BenchBindings8.kt:2  `package eu.europa.ec.eudi.openid4vp.dcql`
- `dcql` — vpapp/src/main/kotlin/BenchBindings8.kt:14  `ApiCall("openid4vp_630","ClaimPath()","/**\n * The path is a non-empty [list][value] of [elements][ClaimPathElement],\n `
- `dcql` — vpapp/src/main/kotlin/BenchBindings8.kt:15  `ApiCall("openid4vp_631","ClaimPath.value","val value: List<ClaimPathElement>","openid4vp/src/main/kotlin/eu/europa/ec/eu`
- `dcql` — vpapp/src/main/kotlin/BenchBindings8.kt:16  `ApiCall("openid4vp_632","ClaimPath.toString()","override fun toString(): String","openid4vp/src/main/kotlin/eu/europa/ec`
- `dcql` — vpapp/src/main/kotlin/BenchBindings8.kt:17  `ApiCall("openid4vp_633","ClaimPath.plus()","operator fun plus(other: ClaimPathElement): ClaimPath","openid4vp/src/main/k`
- `dcql` — vpapp/src/main/kotlin/BenchBindings8.kt:18  `ApiCall("openid4vp_634","ClaimPath.plus()","operator fun plus(other: ClaimPath): ClaimPath","openid4vp/src/main/kotlin/e`
- `dcql` — vpapp/src/main/kotlin/BenchBindings8.kt:19  `ApiCall("openid4vp_635","ClaimPath.contains()","operator fun contains(that: ClaimPath): Boolean =\n        value.foldInd`
- `dcql` — vpapp/src/main/kotlin/BenchBindings8.kt:20  `ApiCall("openid4vp_636","ClaimPath.allArrayElements()","/**\n     * Appends a wild-card indicator [ClaimPathElement.AllA`
- `dcql` — vpapp/src/main/kotlin/BenchBindings8.kt:21  `ApiCall("openid4vp_637","ClaimPath.arrayElement()","/**\n     * Appends an indexed path [ClaimPathElement.ArrayElement]\`
- `dcql` — vpapp/src/main/kotlin/BenchBindings8.kt:22  `ApiCall("openid4vp_638","ClaimPath.claim()","/**\n     * Appends a named path [ClaimPathElement.Claim]\n     */\n    fun`

> These lines are the in-repo **call/filter sites** for the named member. use the evidence shown from them + Source — Avoid duplicate reads of unchanged ranges;

**Source digests**

> The displayed source ranges are available as evidence. Inspect omitted ranges or changed files when needed; avoid repeating unchanged ranges.

**`vpapp/src/main/kotlin/BenchBindings8.kt`** — BenchBindings8(class)
```kotlin

11	import kotlinx.serialization.json.*
12	import kotlinx.serialization.serializer
13	object BenchBindings8 { fun calls(): List<ApiCall> = listOf(
14	ApiCall("openid4vp_630","ClaimPath()","/**\n * The path is a non-empty [list][value] of [elements][ClaimPathElement],\n * null values, or non-negative integers.\n * It is used to [select][SelectPath] a particular claim in the credential or a set of claims.\n *\n * It is [serialized][ClaimPathSerializer] as a [JsonArray] which may contain\n * string, `null`, or integer elements\n */\n@Serializable(with","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:42","{\"value\": \"List<ClaimPathElement>\"}") { i -> eu.europa.ec.eudi.openid4vp.dcql.ClaimPath(i.value<List<eu.europa.ec.eudi.openid4vp.dcql.ClaimPathElement>>("value")) },
15	ApiCall("openid4vp_631","ClaimPath.value","val value: List<ClaimPathElement>","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:43","{\"_receiver\": \"eu.europa.ec.eudi.openid4vp.dcql.ClaimPath\"}") { i -> i.value<eu.europa.ec.eudi.openid4vp.dcql.ClaimPath> ("_receiver").`value` },
16	ApiCall("openid4vp_632","ClaimPath.toString()","override fun toString(): String","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:49","{\"_receiver\": \"eu.europa.ec.eudi.openid4vp.dcql.ClaimPath\"}") { i -> i.value<eu.europa.ec.eudi.openid4vp.dcql.ClaimPath> ("_receiver").`toString`() },
17	ApiCall("openid4vp_633","ClaimPath.plus()","operator fun plus(other: ClaimPathElement): ClaimPath","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:51","{\"_receiver\": \"eu.europa.ec.eudi.openid4vp.dcql.ClaimPath\", \"other\": \"ClaimPathElement\"}") { i -> i.value<eu.europa.ec.eudi.openid4vp.dcql.ClaimPath> ("_receiver").`plus`(i.value<eu.europa.ec.eudi.openid4vp.dcql.ClaimPathElement>("other")) },
18	ApiCall("openid4vp_634","ClaimPath.plus()","operator fun plus(other: ClaimPath): ClaimPath","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:53","{\"_receiver\": \"eu.europa.ec.eudi.openid4vp.dcql.ClaimPath\", \"other\": \"ClaimPath\"}") { i -> i.value<eu.europa.ec.eudi.openid4vp.dcql.ClaimPath> ("_receiver").`plus`(i.value<eu.europa.ec.eudi.openid4vp.dcql.ClaimPath>("other")) },
19	ApiCall("openid4vp_635","ClaimPath.contains()","operator fun contains(that: ClaimPath): Boolean =\n        value.foldIndexed(this.value.size <= th
... (trimmed — answer from visible lines; do not Read the rest)
```

---
> **Compact local explore complete — use the evidence shown.** Avoid duplicate reads of unchanged ranges;


HomeGraph status=full — complete and up to date.

```

##### callers (exit 0)

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp.dcql::BenchBindings8::calls"

```

##### callees (exit 0)

```text

Callees of "eu.europa.ec.eudi.openid4vp.dcql::BenchBindings8::calls" (6):

method      value
  vpapp/src/main/kotlin/Runtime.kt:44

method      callbackOr
  vpapp/src/main/kotlin/Runtime.kt:46

class       ApiCall
  vpapp/src/main/kotlin/Runtime.kt:25

class       ClaimPath
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:40

class       ArrayElement
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:130

class       Claim
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:146


```

##### impact (exit 0)

```text

Impact of changing "eu.europa.ec.eudi.openid4vp.dcql::BenchBindings8::calls" — 1 affected symbols:

vpapp/src/main/kotlin/BenchBindings8.kt
  method      calls:13


```

#### `eu.europa.ec.eudi.openid4vp.dcql::BenchBindings9::calls`

##### explore (exit 0)

```text
HomeGraph project root: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r01`
Paths below are repo-relative to that root. Pass them to Read/Grep as-is, or join as `<root>/<relative>` (use `/`). Do not invent experiment/result directory prefixes.

**Exploration: eu.europa.ec.eudi.openid4vp.dcql::BenchBindings9::calls**

> **Coarse locate complete.** Treat Source + trail as already Read for these symbols. Answer from them; Avoid duplicate reads of unchanged ranges; ONE narrow Grep is OK only for residual literals / unindexed wiring — not a repo-wide storm.

Local-symbol focus: **1** seed(s) — compact explore (definition + edge trail, no related-file dump).

**Text usage sites** (no call-edge indexed for these names — scanned in-repo)

- `dcql` — vpapp/src/main/kotlin/BenchBindings9.kt:2  `package eu.europa.ec.eudi.openid4vp.dcql`
- `dcql` — vpapp/src/main/kotlin/BenchBindings9.kt:12  `ApiCall("openid4vp_660","DCQL()","@Serializable\ndata class DCQL(\n    /**\n     * A non-empty list of [Credential Queri`
- `dcql` — vpapp/src/main/kotlin/BenchBindings9.kt:13  `ApiCall("openid4vp_661","DCQL.credentials","/**\n     * A non-empty list of [Credential Queries][CredentialQuery], that `
- `dcql` — vpapp/src/main/kotlin/BenchBindings9.kt:14  `ApiCall("openid4vp_662","DCQL.credentialSets","/**\n     * A non-empty list of [credential set queries][CredentialSetQue`
- `dcql` — vpapp/src/main/kotlin/BenchBindings9.kt:15  `ApiCall("openid4vp_663","DCQL.copy()","@Serializable\ndata class DCQL(\n    /**\n     * A non-empty list of [Credential `
- `dcql` — vpapp/src/main/kotlin/BenchBindings9.kt:16  `ApiCall("openid4vp_664","DCQL.component1()","/**\n     * A non-empty list of [Credential Queries][CredentialQuery], that`
- `dcql` — vpapp/src/main/kotlin/BenchBindings9.kt:17  `ApiCall("openid4vp_665","DCQL.component2()","/**\n     * A non-empty list of [credential set queries][CredentialSetQuery`
- `dcql` — vpapp/src/main/kotlin/BenchBindings9.kt:18  `ApiCall("openid4vp_666","Credentials()","/**\n * A non-empty list of [credential queries][CredentialQuery],\n * having u`
- `dcql` — vpapp/src/main/kotlin/BenchBindings9.kt:19  `ApiCall("openid4vp_667","Credentials.value","val value: List<CredentialQuery>","openid4vp/src/main/kotlin/eu/europa/ec/e`
- `dcql` — vpapp/src/main/kotlin/BenchBindings9.kt:20  `ApiCall("openid4vp_668","Credentials.ids","val ids: List<QueryId> get()","openid4vp/src/main/kotlin/eu/europa/ec/eudi/op`

> These lines are the in-repo **call/filter sites** for the named member. use the evidence shown from them + Source — Avoid duplicate reads of unchanged ranges;

**Source digests**

> The displayed source ranges are available as evidence. Inspect omitted ranges or changed files when needed; avoid repeating unchanged ranges.

**`vpapp/src/main/kotlin/BenchBindings9.kt`** — BenchBindings9(class)
```kotlin

9	import kotlinx.serialization.Serializable
10	import kotlinx.serialization.json.*
11	object BenchBindings9 { fun calls(): List<ApiCall> = listOf(
12	ApiCall("openid4vp_660","DCQL()","@Serializable\ndata class DCQL(\n    /**\n     * A non-empty list of [Credential Queries][CredentialQuery], that specify the requested Verifiable Credentials\n     */\n    @SerialName(OpenId4VPSpec.DCQL_CREDENTIALS) @Required val credentials: Credentials,\n    /**\n     * A non-empty list of [credential set queries][CredentialSetQuery], that specifies additional constraints\n     * on which of the requested Verifiable Credentials to return\n     */\n    @SerialName(OpenId4VPSpec.DCQL_CREDENTIAL_SETS) val credentialSets: CredentialSets?","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:28","{\"credentials\": \"Credentials\", \"credentialSets\": \"CredentialSets? (optional in library)\"}") { i -> eu.europa.ec.eudi.openid4vp.dcql.DCQL(i.value<eu.europa.ec.eudi.openid4vp.dcql.Credentials>("credentials"), i.value<eu.europa.ec.eudi.openid4vp.dcql.CredentialSets?>("credentialSets")) },
13	ApiCall("openid4vp_661","DCQL.credentials","/**\n     * A non-empty list of [Credential Queries][CredentialQuery], that specify the requested Verifiable Credentials\n     */\n    @SerialName(OpenId4VPSpec.DCQL_CREDENTIALS) @Required val credentials: Credentials","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:32","{\"_receiver\": \"eu.europa.ec.eudi.openid4vp.dcql.DCQL\"}") { i -> i.value<eu.europa.ec.eudi.openid4vp.dcql.DCQL> ("_receiver").`credentials` },
14	ApiCall("openid4vp_662","DCQL.credentialSets","/**\n     * A non-empty list of [credential set queries][CredentialSetQuery], that specifies additional constraints\n     * on which of the requested Verifiable Credentials to return\n     */\n    @SerialName(OpenId4VPSpec.DCQL_CREDENTIAL_SETS) val credentialSets: CredentialSets?","openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:37","{\"_receiver\": \"eu.europa.ec.eudi.openid4vp.dcql.DCQL\"}") { i -> i.value<eu.europa.ec.eudi.openid4vp.dcql.DCQL> ("_receiver").`credentialSets` },
15	ApiCall("openid4vp_663","DCQL.copy()","@Serializable\ndata class DCQL(\n    /**\n     * A non-empty list of [Credential Queries][CredentialQuery], that specify the requested Verifiable Credentials\n     */\n    @SerialName(OpenId4VPSpec.DCQL_CREDENTIALS) @Required val credentials: 
... (trimmed — answer from visible lines; do not Read the rest)
```

---
> **Compact local explore complete — use the evidence shown.** Avoid duplicate reads of unchanged ranges;


HomeGraph status=full — complete and up to date.

```

##### callers (exit 0)

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp.dcql::BenchBindings9::calls"

```

##### callees (exit 0)

```text

Callees of "eu.europa.ec.eudi.openid4vp.dcql::BenchBindings9::calls" (18):

method      value
  vpapp/src/main/kotlin/Runtime.kt:44

method      values
  vpapp/src/main/kotlin/Runtime.kt:51

class       ApiCall
  vpapp/src/main/kotlin/Runtime.kt:25

class       DCQL
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:27

class       Credentials
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:48

class       CredentialSets
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:79

class       TrustedAuthorityType
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:134

class       TrustedAuthority
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:152

class       QueryId
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:178

class       CredentialQuery
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:193

class       ClaimSet
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:331

class       CredentialSetQuery
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:372

class       CredentialQueryIds
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:404

class       ClaimId
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:436

class       ClaimsQuery
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:448

class       DCQLMetaSdJwtVcExtensions
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:517

class       MsoMdocDocType
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:537

class       DCQLMetaMsoMdocExtensions
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:552


```

##### impact (exit 0)

```text

Impact of changing "eu.europa.ec.eudi.openid4vp.dcql::BenchBindings9::calls" — 1 affected symbols:

vpapp/src/main/kotlin/BenchBindings9.kt
  method      calls:11


```

#### `bench.openid4vp.runtime::Values::store`

##### explore (exit 0)

```text
HomeGraph project root: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r01`
Paths below are repo-relative to that root. Pass them to Read/Grep as-is, or join as `<root>/<relative>` (use `/`). Do not invent experiment/result directory prefixes.

**Exploration: bench.openid4vp.runtime::Values::store**

Found 26 symbols across 2 files.

**Dependency list**

Files importing `runtime`, `openid4vp`, `Values`, `bench`, `store` (101 total):

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` (line 18)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` (line 19)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` (line 20)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` (line 21)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` (line 22)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt` (line 26)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt` (line 27)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt` (line 28)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt` (line 26)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt` (line 18)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt` (line 19)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt` (line 20)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/DID.kt` (line 18)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt` (line 20)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt` (line 21)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt` (line 22)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt` (line 22)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt` (line 23)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt` (line 24)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt` (line 25)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt` (line 26)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt` (line 27)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt` (line 18)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt` (line 19)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt` (line 18)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt` (line 18)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt` (line 19)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt` (line 34)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt` (line 37)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt` (line 26)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt` (line 27)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt` (line 18)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt` (line 19)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/UriSupport.kt` (line 19)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ValidatedClientMetaData.kt` (line 18)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ValidatedClientMetaData.kt` (line 19)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ValidatedClientMetaData.kt` (line 20)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/WalletMetaData.kt` (line 20)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationRequestErrorCode.kt` (line 18)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationRequestErrorCode.kt` (line 19)
- … and 61 more

> use the evidence shown.** Complete list of **101** matching import site(s) for `runtime`, `openid4vp`, `Values`, `bench`, `store`. Avoid duplicate reads of unchanged ranges;

**Anchors**

- `vpapp/src/main/kotlin/Runtime.kt` — `store`(method:29), `values`(method:51), `Values`(class:26), `next`(constant:27)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `toString`(method:300), `Preregistered`(class:39), `DecentralizedIdentifier`(class:48), `VerifierAttestation`(class:52)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt` — `OpenId4VPConfig`(class:538), `PreregisteredClient`(class:44), `SupportedClientIdPrefix`(interface:69), `SelfIssued`(constant:619)
- `vpapp/src/main/kotlin/BenchBindings1.kt` — `calls`(method:20), `BenchBindings1`(class:20)
- `vpapp/src/main/kotlin/Activities.kt` — `onCreate`(method:82), `ApiActivity`(class:78), `column`(method:26), `label`(method:27)
- `vpapp/src/main/kotlin/BenchBindings9.kt` — `calls`(method:11)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt` — `ClaimPath`(class:40), `ClaimPathElement`(interface:116), `ClaimPathSerializer`(class:200)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt` — `OpenId4Vp`(interface:37), `OverRedirects`(interface:38), `OverDcAPI`(interface:44), `overRedirects`(method:50)

> Body digests only for the top **2** file(s) below; remaining anchors are path-only.

**Source digests**

> The displayed source ranges are available as evidence. Inspect omitted ranges or changed files when needed; avoid repeating unchanged ranges.

**`vpapp/src/main/kotlin/Runtime.kt`** — bench.openid4vp.runtime(namespace), query-anchor(anchor), imports(imports)
> ⚠ Filename does not match primary declaration: file `Runtime` vs `Values` — prefer the declaration name for edits and follow-up queries.

```kotlin
1	@file:OptIn(ExperimentalStdlibApi::class)
2	package bench.openid4vp.runtime
3	
4	import java.lang.reflect.Proxy
5	import java.net.URI
6	import java.net.URL
7	import java.time.*
```

**`openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt`** — query-anchor(anchor), imports(imports), calls(calls), eu.europa.ec.eudi.openid4vp(namespace), Client(imports), +3 more
> ⚠ Filename does not match primary declaration: file `AuthorizationRequestResolver` vs `Preregistered` — prefer the declaration name for edits and follow-up queries.

```kotlin
14	 * limitations under the License.
15	 */
16	package eu.europa.ec.eudi.openid4vp
17	
18	import eu.europa.ec.eudi.openid4vp.Client.*
19	import eu.europa.ec.eudi.openid4vp.dcql.CredentialQueryIds
20	import eu.europa.ec.eudi.openid4vp.dcql.DCQL
21	import eu.europa.ec.eudi.openid4vp.dcql.QueryId
22	import eu.europa.ec.eudi.openid4vp.internal.*
23	import eu.europa.ec.eudi.openid4vp.internal.request.RequestUriMethod
24	import kotlinx.io.bytestring.decodeToByteString
25	import kotlinx.io.bytestring.decodeToString

... (gap) ...

700	 *
701	 */
702	fun interface AuthorizationRequestOverHttpResolver {
703	    /**
704	     * Tries to validate and request the provided [uri] into a [ResolvedRequestObject].
705	     */
706	    suspend fun resolveRequestUri(uri: String): Resolution
707	}
708	
```


> Some file sections were trimmed for size. For a specific symbol you still need, run another `homegraph_explore` with its exact name — line-numbered source, cheaper and more complete than Read.

> Retrieval returned the evidence shown above. Check missing requirements, continue the requested edits, and verify the resulting code.

HomeGraph status=full — complete and up to date.

```

##### callers (exit 0)

```text

Callers of "bench.openid4vp.runtime::Values::store" (6):

method      onCreate
  vpapp/src/main/kotlin/Activities.kt:82

method      reference
  vpapp/src/test/kotlin/bench/PresentationBindingTest.kt:45

method      formatConstructorAndGetterInvokeLibrary
  vpapp/src/test/kotlin/bench/PublicApiTest.kt:12

method      exercisesPublicModel
  vpapp/src/test/kotlin/bench/PublicModelTest.kt:29

method      exercisesPublicDeclaration
  vpapp/src/test/kotlin/bench/PublicSurfaceTest.kt:61

method      ref
  vpapp/src/test/kotlin/bench/RequestResolutionBindingTest.kt:76


```

##### callees (exit 0)

```text
ℹ No callees found for "bench.openid4vp.runtime::Values::store"

```

##### impact (exit 0)

```text

Impact of changing "bench.openid4vp.runtime::Values::store" — 12 affected symbols:

vpapp/src/main/kotlin/Runtime.kt
  method      store:29

vpapp/src/main/kotlin/Activities.kt
  method      onCreate:82

vpapp/src/test/kotlin/bench/PresentationBindingTest.kt
  method      reference:45
  method      openid4vp_36_certificateCommonName:18
  method      openid4vp_37_omissionUsesLibraryDefaultAndExplicitCallbackStillWorks:23

vpapp/src/test/kotlin/bench/PublicApiTest.kt
  method      formatConstructorAndGetterInvokeLibrary:12

vpapp/src/test/kotlin/bench/PublicModelTest.kt
  method      exercisesPublicModel:29

vpapp/src/test/kotlin/bench/PublicSurfaceTest.kt
  method      exercisesPublicDeclaration:61

vpapp/src/test/kotlin/bench/RequestResolutionBindingTest.kt
  method      ref:76
  method      `openid4vp_420 openid4vp_244 resolves local presentation request`:27
  method      `openid4vp_421 openid4vp_245 rejects unsupported DC API protocol`:48
  method      `openid4vp_521 openid4vp_522 openid4vp_523 openid4vp_524 openid4vp_526 openid4vp_528 scope contract`:57


```

#### `bench.openid4vp.runtime::Inputs::value`

##### explore (exit 0)

```text
HomeGraph project root: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r01`
Paths below are repo-relative to that root. Pass them to Read/Grep as-is, or join as `<root>/<relative>` (use `/`). Do not invent experiment/result directory prefixes.

**Exploration: bench.openid4vp.runtime::Inputs::value**

> **Coarse locate complete.** Treat Source + trail as already Read for these symbols. Answer from them; Avoid duplicate reads of unchanged ranges; ONE narrow Grep is OK only for residual literals / unindexed wiring — not a repo-wide storm.

Local-symbol focus: **2** seed(s), **1** caller/callee neighbor(s) — compact explore (definition + edge trail, no related-file dump).

**Blast radius — what depends on these (update/verify before editing)**

- `Inputs` (vpapp/src/main/kotlin/Runtime.kt:43) — 16 callers in `vpapp/src/main/kotlin/Activities.kt`; tests: `vpapp/src/test/kotlin/bench/ClaimBindingTests.kt`, `vpapp/src/test/kotlin/bench/FixtureContracts.kt`, `vpapp/src/test/kotlin/bench/PresentationBindingTest.kt`, `vpapp/src/test/kotlin/bench/PublicModelTest.kt` +3

**Call / use trail**

- `Inputs` (class) — vpapp/src/main/kotlin/Runtime.kt:43
  ← used by `bench` (namespace) — vpapp/src/test/kotlin/bench/ClaimBindingTests.kt:1
  ← used by `bench` (namespace) — vpapp/src/test/kotlin/bench/FixtureContracts.kt:1
  ← used by `bench` (namespace) — vpapp/src/test/kotlin/bench/PresentationBindingTest.kt:1
  ← used by `bench` (namespace) — vpapp/src/test/kotlin/bench/PublicModelTest.kt:1
  ← used by `bench` (namespace) — vpapp/src/test/kotlin/bench/PublicSurfaceTest.kt:1
  ← used by `bench` (namespace) — vpapp/src/test/kotlin/bench/RequestResolutionBindingTest.kt:1
  ← used by `onCreate` (method) — vpapp/src/main/kotlin/Activities.kt:82
  ← used by `call` (method) — vpapp/src/test/kotlin/bench/ClaimBindingTests.kt:31
  ← used by `call` (function) — vpapp/src/test/kotlin/bench/FixtureContracts.kt:83
  ← used by `runApi` (method) — vpapp/src/test/kotlin/bench/PresentationBindingTest.kt:50
  ← used by `call` (method) — vpapp/src/test/kotlin/bench/PublicApiTest.kt:10
  ← used by `formatConstructorAndGetterInvokeLibrary` (method) — vpapp/src/test/kotlin/bench/PublicApiTest.kt:12
- `onCreate` (method) — vpapp/src/main/kotlin/Activities.kt:82
  → calls `column` (method) — vpapp/src/main/kotlin/Activities.kt:26
  → calls `label` (method) — vpapp/src/main/kotlin/Activities.kt:27
  → calls `serializer` (method) — vpapp/src/test/kotlin/bench/ClaimBindingTests.kt:36
  → calls `toString` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:300
  → calls `renderSerializerRoundTrip` (method) — vpapp/src/main/kotlin/Activities.kt:137
  → calls `store` (method) — vpapp/src/main/kotlin/Runtime.kt:29
  → calls `setContentView` (method) — vpapp/src/main/kotlin/Activities.kt:17
  → calls `Inputs` (class) — vpapp/src/main/kotlin/Runtime.kt:43

> Prefer these call/use sites + Source below. Avoid duplicate reads of unchanged ranges; ONE narrow Grep only for residual unindexed wiring.

**Text usage sites** (no call-edge indexed for these names — scanned in-repo)

- `runtime` — vpapp/src/main/kotlin/Activities.kt:11  `import bench.openid4vp.runtime.*`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:1  `package bench.openid4vp.ui`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:11  `import bench.openid4vp.runtime.*`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:34  `title = if(packageName.endsWith("openid4vp")) "EUDI OpenID4VP API Test" else "EUDI OpenID4VCI API Test"`
- `Inputs` — vpapp/src/main/kotlin/Activities.kt:118  `val value = api.run(Inputs(args))`
- `runtime` — vpapp/src/main/kotlin/Runtime.kt:2  `package bench.openid4vp.runtime`
- `openid4vp` — vpapp/src/main/kotlin/Runtime.kt:2  `package bench.openid4vp.runtime`
- `Inputs` — vpapp/src/main/kotlin/Runtime.kt:25  `class ApiCall(val id: String, val title: String, val signature: String, val source: String, val parameters: String, val `

> These lines are the in-repo **call/filter sites** for the named member. use the evidence shown from them + Source — Avoid duplicate reads of unchanged ranges;

**Source digests**

> The displayed source ranges are available as evidence. Inspect omitted ranges or changed files when needed; avoid repeating unchanged ranges.

**`vpapp/src/main/kotlin/Runtime.kt`** — Inputs(class)
```kotlin

41	    }
42	}
43	class Inputs(val args: JsonObject) {
44	    inline fun <reified T> value(name: String): T = decode(typeOf<T>(), args[name], name) as T
45	    inline fun <reified T> callback(name: String): T = decode(typeOf<T>(), (args[name] as? JsonObject)?.get("\$return"), name) as T
46	    @Suppress("UNCHECKED_CAST")
47	    fun <F : Any> callbackOr(name: String, fixture: F): F {
48	        val id = (args[name] as? JsonObject)?.get("\$ref")?.jsonPrimitive?.content ?: return fixture
49	        return (Values.objects[id] ?: error("Unknown callback reference $id")) as F
50	    }
51	    inline fun <reified T> values(name: String): List<T> = (args[name] as? JsonArray ?: JsonArray(emptyList())).map { decode(typeOf<T>(),it,name) as T }
52	}
53	fun decode(type: KType, json: JsonElement?, label: String, depth: Int = 0): Any? {
54	    require(depth < 16) { "Input nesting too deep at $label. Use an object reference from an earlier API call." }
```

---
> **Compact local explore complete — use the evidence shown.** Avoid duplicate reads of unchanged ranges;


HomeGraph status=full — complete and up to date.

```

##### callers (exit 0)

```text

Callers of "bench.openid4vp.runtime::Inputs::value" (1):

method      calls
  vpapp/src/main/kotlin/BenchBindings0.kt:18


```

##### callees (exit 0)

```text

Callees of "bench.openid4vp.runtime::Inputs::value" (1):

function    decode
  vpapp/src/main/kotlin/Runtime.kt:53


```

##### impact (exit 0)

```text

Impact of changing "bench.openid4vp.runtime::Inputs::value" — 12 affected symbols:

vpapp/src/main/kotlin/Runtime.kt
  method      value:44

vpapp/src/main/kotlin/BenchBindings0.kt
  method      calls:18

vpapp/src/main/kotlin/BenchBindings1.kt
  method      calls:20

vpapp/src/main/kotlin/BenchBindings10.kt
  method      calls:5

vpapp/src/main/kotlin/BenchBindings11.kt
  method      calls:12

vpapp/src/main/kotlin/BenchBindings2.kt
  method      calls:5

vpapp/src/main/kotlin/BenchBindings3.kt
  method      calls:5

vpapp/src/main/kotlin/BenchBindings4.kt
  method      calls:6

vpapp/src/main/kotlin/BenchBindings5.kt
  method      calls:6

vpapp/src/main/kotlin/BenchBindings7.kt
  method      calls:16

vpapp/src/main/kotlin/BenchBindings8.kt
  method      calls:13

vpapp/src/main/kotlin/BenchBindings9.kt
  method      calls:11


```

#### `bench.openid4vp.runtime::Inputs::callback`

##### explore (exit 0)

```text
HomeGraph project root: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r01`
Paths below are repo-relative to that root. Pass them to Read/Grep as-is, or join as `<root>/<relative>` (use `/`). Do not invent experiment/result directory prefixes.

**Exploration: bench.openid4vp.runtime::Inputs::callback**

> **Coarse locate complete.** Treat Source + trail as already Read for these symbols. Answer from them; Avoid duplicate reads of unchanged ranges; ONE narrow Grep is OK only for residual literals / unindexed wiring — not a repo-wide storm.

Local-symbol focus: **3** seed(s), **1** caller/callee neighbor(s) — compact explore (definition + edge trail, no related-file dump).

**Blast radius — what depends on these (update/verify before editing)**

- `Inputs` (vpapp/src/main/kotlin/Runtime.kt:43) — 16 callers in `vpapp/src/main/kotlin/Activities.kt`; tests: `vpapp/src/test/kotlin/bench/ClaimBindingTests.kt`, `vpapp/src/test/kotlin/bench/FixtureContracts.kt`, `vpapp/src/test/kotlin/bench/PresentationBindingTest.kt`, `vpapp/src/test/kotlin/bench/PublicModelTest.kt` +3

**Call / use trail**

- `Inputs` (class) — vpapp/src/main/kotlin/Runtime.kt:43
  ← used by `bench` (namespace) — vpapp/src/test/kotlin/bench/ClaimBindingTests.kt:1
  ← used by `bench` (namespace) — vpapp/src/test/kotlin/bench/FixtureContracts.kt:1
  ← used by `bench` (namespace) — vpapp/src/test/kotlin/bench/PresentationBindingTest.kt:1
  ← used by `bench` (namespace) — vpapp/src/test/kotlin/bench/PublicModelTest.kt:1
  ← used by `bench` (namespace) — vpapp/src/test/kotlin/bench/PublicSurfaceTest.kt:1
  ← used by `bench` (namespace) — vpapp/src/test/kotlin/bench/RequestResolutionBindingTest.kt:1
  ← used by `onCreate` (method) — vpapp/src/main/kotlin/Activities.kt:82
  ← used by `call` (method) — vpapp/src/test/kotlin/bench/ClaimBindingTests.kt:31
  ← used by `call` (function) — vpapp/src/test/kotlin/bench/FixtureContracts.kt:83
  ← used by `runApi` (method) — vpapp/src/test/kotlin/bench/PresentationBindingTest.kt:50
  ← used by `call` (method) — vpapp/src/test/kotlin/bench/PublicApiTest.kt:10
  ← used by `formatConstructorAndGetterInvokeLibrary` (method) — vpapp/src/test/kotlin/bench/PublicApiTest.kt:12
- `callback` (method) — vpapp/src/main/kotlin/Runtime.kt:45
  → calls `decode` (function) — vpapp/src/main/kotlin/Runtime.kt:53
- `onCreate` (method) — vpapp/src/main/kotlin/Activities.kt:82
  → calls `column` (method) — vpapp/src/main/kotlin/Activities.kt:26
  → calls `label` (method) — vpapp/src/main/kotlin/Activities.kt:27
  → calls `serializer` (method) — vpapp/src/test/kotlin/bench/ClaimBindingTests.kt:36
  → calls `toString` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:300
  → calls `renderSerializerRoundTrip` (method) — vpapp/src/main/kotlin/Activities.kt:137
  → calls `store` (method) — vpapp/src/main/kotlin/Runtime.kt:29
  → calls `setContentView` (method) — vpapp/src/main/kotlin/Activities.kt:17
  → calls `Inputs` (class) — vpapp/src/main/kotlin/Runtime.kt:43

> Prefer these call/use sites + Source below. Avoid duplicate reads of unchanged ranges; ONE narrow Grep only for residual unindexed wiring.

**Text usage sites** (no call-edge indexed for these names — scanned in-repo)

- `runtime` — vpapp/src/main/kotlin/Activities.kt:11  `import bench.openid4vp.runtime.*`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:1  `package bench.openid4vp.ui`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:11  `import bench.openid4vp.runtime.*`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:34  `title = if(packageName.endsWith("openid4vp")) "EUDI OpenID4VP API Test" else "EUDI OpenID4VCI API Test"`
- `Inputs` — vpapp/src/main/kotlin/Activities.kt:118  `val value = api.run(Inputs(args))`
- `runtime` — vpapp/src/main/kotlin/Runtime.kt:2  `package bench.openid4vp.runtime`
- `openid4vp` — vpapp/src/main/kotlin/Runtime.kt:2  `package bench.openid4vp.runtime`
- `Inputs` — vpapp/src/main/kotlin/Runtime.kt:25  `class ApiCall(val id: String, val title: String, val signature: String, val source: String, val parameters: String, val `

> These lines are the in-repo **call/filter sites** for the named member. use the evidence shown from them + Source — Avoid duplicate reads of unchanged ranges;

**Source digests**

> The displayed source ranges are available as evidence. Inspect omitted ranges or changed files when needed; avoid repeating unchanged ranges.

**`vpapp/src/main/kotlin/Runtime.kt`** — Inputs(class), callback(method)
```kotlin

41	    }
42	}
43	class Inputs(val args: JsonObject) {
44	    inline fun <reified T> value(name: String): T = decode(typeOf<T>(), args[name], name) as T
45	    inline fun <reified T> callback(name: String): T = decode(typeOf<T>(), (args[name] as? JsonObject)?.get("\$return"), name) as T
46	    @Suppress("UNCHECKED_CAST")
47	    fun <F : Any> callbackOr(name: String, fixture: F): F {
48	        val id = (args[name] as? JsonObject)?.get("\$ref")?.jsonPrimitive?.content ?: return fixture
49	        return (Values.objects[id] ?: error("Unknown callback reference $id")) as F
50	    }
51	    inline fun <reified T> values(name: String): List<T> = (args[name] as? JsonArray ?: JsonArray(emptyList())).map { decode(typeOf<T>(),it,name) as T }
52	}
53	fun decode(type: KType, json: JsonElement?, label: String, depth: Int = 0): Any? {
54	    require(depth < 16) { "Input nesting too deep at $label. Use an object reference from an earlier API call." }
```

---
> **Compact local explore complete — use the evidence shown.** Avoid duplicate reads of unchanged ranges;


HomeGraph status=full — complete and up to date.

```

##### callers (exit 0)

```text
ℹ No callers found for "bench.openid4vp.runtime::Inputs::callback"

```

##### callees (exit 0)

```text

Callees of "bench.openid4vp.runtime::Inputs::callback" (1):

function    decode
  vpapp/src/main/kotlin/Runtime.kt:53


```

##### impact (exit 0)

```text

Impact of changing "bench.openid4vp.runtime::Inputs::callback" — 1 affected symbols:

vpapp/src/main/kotlin/Runtime.kt
  method      callback:45


```

#### `bench.openid4vp.runtime::Inputs::callbackOr`

##### explore (exit 0)

```text
HomeGraph project root: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r01`
Paths below are repo-relative to that root. Pass them to Read/Grep as-is, or join as `<root>/<relative>` (use `/`). Do not invent experiment/result directory prefixes.

**Exploration: bench.openid4vp.runtime::Inputs::callbackOr**

Found 24 symbols across 2 files.

**Dependency list**

Files importing `runtime`, `openid4vp`, `Inputs`, `bench` (102 total):

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` (line 18)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` (line 19)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` (line 20)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` (line 21)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` (line 22)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt` (line 26)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt` (line 27)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt` (line 28)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt` (line 18)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt` (line 19)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt` (line 20)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/DID.kt` (line 18)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt` (line 20)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt` (line 21)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt` (line 22)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt` (line 22)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt` (line 23)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt` (line 24)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt` (line 25)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt` (line 26)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt` (line 27)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt` (line 18)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt` (line 19)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt` (line 18)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt` (line 18)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt` (line 19)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt` (line 34)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt` (line 37)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt` (line 26)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt` (line 27)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt` (line 18)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt` (line 19)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/UriSupport.kt` (line 19)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ValidatedClientMetaData.kt` (line 18)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ValidatedClientMetaData.kt` (line 19)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ValidatedClientMetaData.kt` (line 20)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/WalletMetaData.kt` (line 20)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationRequestErrorCode.kt` (line 18)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationRequestErrorCode.kt` (line 19)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationRequestErrorCode.kt` (line 20)
- … and 62 more

> use the evidence shown.** Complete list of **102** matching import site(s) for `runtime`, `openid4vp`, `Inputs`, `bench`. Avoid duplicate reads of unchanged ranges;

**Anchors**

- `vpapp/src/main/kotlin/Runtime.kt` — `callbackOr`(method:46), `callback`(method:45), `Inputs`(class:43), `Values`(class:26)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `legalName`(method:106), `Preregistered`(class:39), `RedirectUri`(class:44), `DecentralizedIdentifier`(class:48)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt` — `OpenId4VPConfig`(class:538), `SelfIssued`(constant:619), `supportedClientIdPrefix`(method:623), `eu.europa.ec.eudi.openid4vp`(namespace:16)
- `vpapp/src/main/kotlin/BenchBindings0.kt` — `calls`(method:18), `BenchBindings0`(class:18)
- `vpapp/src/main/kotlin/BenchBindings8.kt` — `calls`(method:13)
- `vpapp/src/main/kotlin/Activities.kt` — `onCreate`(method:82)
- `vpapp/src/main/kotlin/BenchBindings1.kt` — `calls`(method:20)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt` — `OpenId4Vp`(interface:37), `OverRedirects`(interface:38), `OverDcAPI`(interface:44), `overRedirects`(method:50)

> Body digests only for the top **2** file(s) below; remaining anchors are path-only.

**Source digests**

> The displayed source ranges are available as evidence. Inspect omitted ranges or changed files when needed; avoid repeating unchanged ranges.

**`vpapp/src/main/kotlin/Runtime.kt`** — bench.openid4vp.runtime(namespace), query-anchor(anchor), imports(imports)
> ⚠ Filename does not match primary declaration: file `Runtime` vs `Inputs` — prefer the declaration name for edits and follow-up queries.

```kotlin
1	@file:OptIn(ExperimentalStdlibApi::class)
2	package bench.openid4vp.runtime
3	
4	import java.lang.reflect.Proxy
5	import java.net.URI
6	import java.net.URL
7	import java.time.*
```

**`openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt`** — query-anchor(anchor), toString(method)
> ⚠ Filename does not match primary declaration: file `AuthorizationRequestResolver` vs `Preregistered` — prefer the declaration name for edits and follow-up queries.

```kotlin
14	 * limitations under the License.
15	 */
16	package eu.europa.ec.eudi.openid4vp
17	
18	import eu.europa.ec.eudi.openid4vp.Client.*
19	import eu.europa.ec.eudi.openid4vp.dcql.CredentialQueryIds
20	import eu.europa.ec.eudi.openid4vp.dcql.DCQL
21	import eu.europa.ec.eudi.openid4vp.dcql.QueryId
22	import eu.europa.ec.eudi.openid4vp.internal.*
23	import eu.europa.ec.eudi.openid4vp.internal.request.RequestUriMethod
24	import kotlinx.io.bytestring.decodeToByteString
25	import kotlinx.io.bytestring.decodeToString

... (gap) ...

298	    }
299	
300	    override fun toString(): String = attestations.toString()
301	
302	    @Serializable
```


> Some file sections were trimmed for size. For a specific symbol you still need, run another `homegraph_explore` with its exact name — line-numbered source, cheaper and more complete than Read.

> Retrieval returned the evidence shown above. Check missing requirements, continue the requested edits, and verify the resulting code.

HomeGraph status=full — complete and up to date.

```

##### callers (exit 0)

```text

Callers of "bench.openid4vp.runtime::Inputs::callbackOr" (2):

method      calls
  vpapp/src/main/kotlin/BenchBindings0.kt:18

method      calls
  vpapp/src/main/kotlin/BenchBindings8.kt:13


```

##### callees (exit 0)

```text

Callees of "bench.openid4vp.runtime::Inputs::callbackOr" (1):

class       Values
  vpapp/src/main/kotlin/Runtime.kt:26


```

##### impact (exit 0)

```text

Impact of changing "bench.openid4vp.runtime::Inputs::callbackOr" — 3 affected symbols:

vpapp/src/main/kotlin/Runtime.kt
  method      callbackOr:46

vpapp/src/main/kotlin/BenchBindings0.kt
  method      calls:18

vpapp/src/main/kotlin/BenchBindings8.kt
  method      calls:13


```

#### `bench.openid4vp.runtime::Inputs::values`

##### explore (exit 0)

```text
HomeGraph project root: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r01`
Paths below are repo-relative to that root. Pass them to Read/Grep as-is, or join as `<root>/<relative>` (use `/`). Do not invent experiment/result directory prefixes.

**Exploration: bench.openid4vp.runtime::Inputs::values**

> **Coarse locate complete.** Treat Source + trail as already Read for these symbols. Answer from them; Avoid duplicate reads of unchanged ranges; ONE narrow Grep is OK only for residual literals / unindexed wiring — not a repo-wide storm.

Local-symbol focus: **2** seed(s), **1** caller/callee neighbor(s) — compact explore (definition + edge trail, no related-file dump).

**Blast radius — what depends on these (update/verify before editing)**

- `Inputs` (vpapp/src/main/kotlin/Runtime.kt:43) — 16 callers in `vpapp/src/main/kotlin/Activities.kt`; tests: `vpapp/src/test/kotlin/bench/ClaimBindingTests.kt`, `vpapp/src/test/kotlin/bench/FixtureContracts.kt`, `vpapp/src/test/kotlin/bench/PresentationBindingTest.kt`, `vpapp/src/test/kotlin/bench/PublicModelTest.kt` +3

**Call / use trail**

- `Inputs` (class) — vpapp/src/main/kotlin/Runtime.kt:43
  ← used by `bench` (namespace) — vpapp/src/test/kotlin/bench/ClaimBindingTests.kt:1
  ← used by `bench` (namespace) — vpapp/src/test/kotlin/bench/FixtureContracts.kt:1
  ← used by `bench` (namespace) — vpapp/src/test/kotlin/bench/PresentationBindingTest.kt:1
  ← used by `bench` (namespace) — vpapp/src/test/kotlin/bench/PublicModelTest.kt:1
  ← used by `bench` (namespace) — vpapp/src/test/kotlin/bench/PublicSurfaceTest.kt:1
  ← used by `bench` (namespace) — vpapp/src/test/kotlin/bench/RequestResolutionBindingTest.kt:1
  ← used by `onCreate` (method) — vpapp/src/main/kotlin/Activities.kt:82
  ← used by `call` (method) — vpapp/src/test/kotlin/bench/ClaimBindingTests.kt:31
  ← used by `call` (function) — vpapp/src/test/kotlin/bench/FixtureContracts.kt:83
  ← used by `runApi` (method) — vpapp/src/test/kotlin/bench/PresentationBindingTest.kt:50
  ← used by `call` (method) — vpapp/src/test/kotlin/bench/PublicApiTest.kt:10
  ← used by `formatConstructorAndGetterInvokeLibrary` (method) — vpapp/src/test/kotlin/bench/PublicApiTest.kt:12
- `onCreate` (method) — vpapp/src/main/kotlin/Activities.kt:82
  → calls `column` (method) — vpapp/src/main/kotlin/Activities.kt:26
  → calls `label` (method) — vpapp/src/main/kotlin/Activities.kt:27
  → calls `serializer` (method) — vpapp/src/test/kotlin/bench/ClaimBindingTests.kt:36
  → calls `toString` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:300
  → calls `renderSerializerRoundTrip` (method) — vpapp/src/main/kotlin/Activities.kt:137
  → calls `store` (method) — vpapp/src/main/kotlin/Runtime.kt:29
  → calls `setContentView` (method) — vpapp/src/main/kotlin/Activities.kt:17
  → calls `Inputs` (class) — vpapp/src/main/kotlin/Runtime.kt:43

> Prefer these call/use sites + Source below. Avoid duplicate reads of unchanged ranges; ONE narrow Grep only for residual unindexed wiring.

**Text usage sites** (no call-edge indexed for these names — scanned in-repo)

- `runtime` — vpapp/src/main/kotlin/Activities.kt:11  `import bench.openid4vp.runtime.*`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:1  `package bench.openid4vp.ui`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:11  `import bench.openid4vp.runtime.*`
- `openid4vp` — vpapp/src/main/kotlin/Activities.kt:34  `title = if(packageName.endsWith("openid4vp")) "EUDI OpenID4VP API Test" else "EUDI OpenID4VCI API Test"`
- `Inputs` — vpapp/src/main/kotlin/Activities.kt:118  `val value = api.run(Inputs(args))`
- `runtime` — vpapp/src/main/kotlin/Runtime.kt:2  `package bench.openid4vp.runtime`
- `openid4vp` — vpapp/src/main/kotlin/Runtime.kt:2  `package bench.openid4vp.runtime`
- `Inputs` — vpapp/src/main/kotlin/Runtime.kt:25  `class ApiCall(val id: String, val title: String, val signature: String, val source: String, val parameters: String, val `

> These lines are the in-repo **call/filter sites** for the named member. use the evidence shown from them + Source — Avoid duplicate reads of unchanged ranges;

**Source digests**

> The displayed source ranges are available as evidence. Inspect omitted ranges or changed files when needed; avoid repeating unchanged ranges.

**`vpapp/src/main/kotlin/Runtime.kt`** — Inputs(class)
```kotlin

41	    }
42	}
43	class Inputs(val args: JsonObject) {
44	    inline fun <reified T> value(name: String): T = decode(typeOf<T>(), args[name], name) as T
45	    inline fun <reified T> callback(name: String): T = decode(typeOf<T>(), (args[name] as? JsonObject)?.get("\$return"), name) as T
46	    @Suppress("UNCHECKED_CAST")
47	    fun <F : Any> callbackOr(name: String, fixture: F): F {
48	        val id = (args[name] as? JsonObject)?.get("\$ref")?.jsonPrimitive?.content ?: return fixture
49	        return (Values.objects[id] ?: error("Unknown callback reference $id")) as F
50	    }
51	    inline fun <reified T> values(name: String): List<T> = (args[name] as? JsonArray ?: JsonArray(emptyList())).map { decode(typeOf<T>(),it,name) as T }
52	}
53	fun decode(type: KType, json: JsonElement?, label: String, depth: Int = 0): Any? {
54	    require(depth < 16) { "Input nesting too deep at $label. Use an object reference from an earlier API call." }
```

---
> **Compact local explore complete — use the evidence shown.** Avoid duplicate reads of unchanged ranges;


HomeGraph status=full — complete and up to date.

```

##### callers (exit 0)

```text

Callers of "bench.openid4vp.runtime::Inputs::values" (2):

method      calls
  vpapp/src/main/kotlin/BenchBindings1.kt:20

method      calls
  vpapp/src/main/kotlin/BenchBindings9.kt:11


```

##### callees (exit 0)

```text

Callees of "bench.openid4vp.runtime::Inputs::values" (1):

function    decode
  vpapp/src/main/kotlin/Runtime.kt:53


```

##### impact (exit 0)

```text

Impact of changing "bench.openid4vp.runtime::Inputs::values" — 3 affected symbols:

vpapp/src/main/kotlin/Runtime.kt
  method      values:51

vpapp/src/main/kotlin/BenchBindings1.kt
  method      calls:20

vpapp/src/main/kotlin/BenchBindings9.kt
  method      calls:11


```

