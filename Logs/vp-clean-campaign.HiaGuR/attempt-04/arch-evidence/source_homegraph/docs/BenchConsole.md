# BenchConsole

## Responsibility

承担 OpenID4VP 公开 API 的交互测试宿主：目录页按名称或编号搜索，详情页展示签名、源码与参数，收集 JSON 后执行对应真实调用，并呈现结果对象引用或错误；目录聚合与调用契约分别位于 `vpapp/src/main/kotlin/Catalog.kt:2`、`vpapp/src/main/kotlin/Runtime.kt:25`，两个 UI 入口位于 `vpapp/src/main/kotlin/Activities.kt:30` 与 `vpapp/src/main/kotlin/Activities.kt:79`。它服务于协议库能力的可操作验证，目标迁移必须保留条目与真实实现的绑定关系。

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

- `MainActivity.onCreate` 使用 `Catalog.all` 过滤标题或编号，生成按钮，通过 `api_id` 进入 `ApiActivity`；`catalog/search_query` 首次初始化为空字符串，后续编辑立即写入偏好，重开页面恢复。依据 `Activities.kt:30`、`:36`、`:49`、`:59`、`:64`。`beforeTextChanged` 与 `onTextChanged` 无业务动作，`afterTextChanged` 写偏好并刷新。
- `Catalog.all` 惰性聚合全部十二个 `BenchBindings*.calls()`；每条 `ApiCall` 携带编号、标题、签名、源码、参数类型及 suspend 运行函数。依据 `Catalog.kt:2` 与 `Runtime.kt:25`。本次直接统计本源目录 inventory.callables 与所有绑定，均为 1210，绑定编号唯一数也是 1210；此为源码目录核对结果，不代表运行验收。
- `ApiActivity.onCreate` 根据 ID 精确选择单条 API，生成 JSON 示例，点击运行后先禁用按钮，解析 JSON，再在 IO 上执行 `api.run(Inputs(args))`，30 秒超时；成功显示调用完成，异常显示异常类型、信息与八条堆栈，finally 恢复按钮。非超时取消继续向上传递。依据 `Activities.kt:79`、`:108`、`:115`、`:125`。
- 详情页持有 `SupervisorJob + Main` 协程作用域，销毁时取消；跨调用对象缓存是进程级 `Values.objects` 内存映射，并非持久化库。`Values.store` 展开 Result，保存真实非空对象为递增 `@编号`，对 Pair 和最多二十个 List 元素递归呈现。依据 `Activities.kt:75`、`:78`、`Runtime.kt:26`、`:29`。
- `Inputs.value/callback/values` 通过 `decode` 把 JSON 转换成目标 Kotlin 类型。`$ref` 从对象缓存提取且检查类型；`$type` 必须在 `TypeCatalog.types` 注册并且可赋值；可选构造参数未提供时保留库默认值；接口支持引用、具体类型或回调返回。依据 `Runtime.kt:43`、`:53`、`:55`、`:120`、`:126`、`:138` 和 `TypeCatalog.kt:3`。
- HTTP 参数缺少 responses 时建立真实 CIO 客户端；显式 responses 时使用 MockEngine 且按完整请求 URL 找响应，未注册 URL 报错。依据 `Runtime.kt:88`。不能把所有网络请求换成静态成功结果。
- serializer 工厂在输入含 json 样本且返回 KSerializer 时执行 decode → encode → decode → encode，展示 encoded、roundTrip；否则保存序列化器真实对象引用。依据 `Activities.kt:101`、`:116`、`:134`。
- HomeGraph `callees ApiActivity.onCreate` 找到 `Inputs`、`Values.store`、`renderSerializerRoundTrip`、`Catalog`；`callers decode` 找到 `Inputs.value/callback/values`；`callees BenchBindings5.calls` 找到协议 `PositiveConsensus`、`RedirectURI`、`Accepted`、`Rejected`，锚点分别为 `Runtime.kt:44`、`Runtime.kt:25` 与 `openid4vp/.../ResponseDispatching.kt:40`、`:54`、`:66`、`:77`。图中同名 serializer 等测试符号可能产生粗粒度关联，业务结论已以上述实际源文件复核，不把测试文件当生产依赖。

## Evidence

路径均相对 `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r04`。逐一对上列 49 个 component 执行了 `homegraph explore -p <SRC_REPO>`（qualifiedName 和简名/成员名定位），命令均 exit 0、status=full；结合 callers/callees 与直接源文件逐行核实。以下是可复核锚点。

| 文件锚点 | 事实 |
|---|---|
| `vpapp/src/main/kotlin/Activities.kt:17` | 统一窗口 inset、布局与文本辅助 |
| `vpapp/src/main/kotlin/Activities.kt:30` | 目录入口、搜索恢复和刷新 |
| `vpapp/src/main/kotlin/Activities.kt:79` | 参数页、点击执行、结果与异常 |
| `vpapp/src/main/kotlin/Activities.kt:134` | 序列化往返展示 |
| `vpapp/src/main/kotlin/Catalog.kt:2` | 十二组真实调用的完整目录聚合 |
| `vpapp/src/main/kotlin/Runtime.kt:25` | ApiCall 契约 |
| `vpapp/src/main/kotlin/Runtime.kt:29` | 对象编号和真实对象缓存 |
| `vpapp/src/main/kotlin/Runtime.kt:43` | 输入转换门面 |
| `vpapp/src/main/kotlin/Runtime.kt:53` | 引用、复杂参数与网络客户端构造 |
| `vpapp/src/main/kotlin/TypeCatalog.kt:3` | 具体类型注册映射 |
| `vpapp/src/main/kotlin/BenchBindings0.kt:18` | 真实 API 绑定组，448 项 |
| `vpapp/src/main/kotlin/BenchBindings1.kt:20` | 真实 API 绑定组，241 项 |
| `vpapp/src/main/kotlin/BenchBindings2.kt:5` | 真实 API 绑定组，3 项 |
| `vpapp/src/main/kotlin/BenchBindings3.kt:5` | 真实 API 绑定组，10 项 |
| `vpapp/src/main/kotlin/BenchBindings4.kt:6` | 真实 API 绑定组，3 项 |
| `vpapp/src/main/kotlin/BenchBindings5.kt:6` | 真实 API 绑定组，37 项 |
| `vpapp/src/main/kotlin/BenchBindings6.kt:5` | 真实 API 绑定组，77 项 |
| `vpapp/src/main/kotlin/BenchBindings7.kt:16` | 真实 API 绑定组，173 项 |
| `vpapp/src/main/kotlin/BenchBindings8.kt:13` | 真实 API 绑定组，39 项 |
| `vpapp/src/main/kotlin/BenchBindings9.kt:11` | 真实 API 绑定组，172 项 |
| `vpapp/src/main/kotlin/BenchBindings10.kt:5` | 真实 API 绑定组，2 项 |
| `vpapp/src/main/kotlin/BenchBindings11.kt:12` | 真实 API 绑定组，5 项 |

实现链示例：`BenchBindings0.kt:19` 的 Client.Preregistered 构造器真正调用库类；`BenchBindings4.kt:8`、`:9` 调用 OpenId4Vp.overRedirects/overDcApi 工厂；`BenchBindings2.kt:6`、`:7`、`:8` 调用错误分发、HTTP POST、重定向编码；`BenchBindings9.kt:12` 构造 DCQL；`BenchBindings10.kt:6`、`:7` 调用真实证书 SAN 扩展。源 `api/openid4vp/inventory.json`、`bindings.json` 作为声明清单，运行 UI 的真源仍是 `Catalog.all` 的绑定函数。

此文档为本轮静态语义证据，不宣称设备交互、快照恢复、UI 或协议逻辑验收通过。
