[Chinese original](BenchConsole.md) · [English document index](../../../../../../DOCUMENTS.en.md)

# BenchConsole

## Responsibility

Serves as the interaction test host for OpenID4VP public API calls: the catalog page supports searching by name or number; the detail page displays the signature, source code, and parameters, collects JSON, executes the corresponding real call, and presents a result object reference or an error. Catalog aggregation and call contracts are located in `vpapp/src/main/kotlin/Catalog.kt:2` and `vpapp/src/main/kotlin/Runtime.kt:25` respectively, and the two UI entry points are in `vpapp/src/main/kotlin/Activities.kt:30` and `vpapp/src/main/kotlin/Activities.kt:79`. It enables hands-on verification of protocol library capabilities; the target migration must preserve the bindings between entries and their real implementations.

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

- `MainActivity.onCreate` uses `Catalog.all` to filter titles or numbers, generates buttons, and navigates to `ApiActivity` through `api_id`; `catalog/search_query` is initialized to an empty string on first use, subsequent edits are immediately written to preferences, and reopening the page restores it. Based on `Activities.kt:30`, `:36`, `:49`, `:59`, and `:64`. `beforeTextChanged` and `onTextChanged` have no business actions; `afterTextChanged` writes preferences and refreshes.
- `Catalog.all` lazily aggregates all twelve `BenchBindings*.calls()` groups; each `ApiCall` carries a number, title, signature, source code, parameter types, and a suspend execution function. Based on `Catalog.kt:2` and `Runtime.kt:25`. Direct counts of inventory.callables and all bindings in this source catalog were both 1210, and the number of unique binding numbers was also 1210; this is a source catalog cross-check result and does not represent runtime acceptance.
- `ApiActivity.onCreate` selects exactly one API by ID and generates sample JSON. Clicking Run first disables the button, parses the JSON, and then executes `api.run(Inputs(args))` on IO with a 30-second timeout. Success displays “调用完成” (“Call completed”); exceptions display the exception type, message, and eight stack trace entries; finally restores the button. Non-timeout cancellation continues to propagate upward. Based on `Activities.kt:79`, `:108`, `:115`, and `:125`.
- The detail page holds a `SupervisorJob + Main` coroutine scope and cancels it when destroyed; the object cache shared across calls is a process-level `Values.objects` in-memory map, rather than a persistent store. `Values.store` unwraps Result, saves real non-null objects under incrementing `@number` references, and recursively renders Pair values and up to twenty List elements. Based on `Activities.kt:75`, `:78`, `Runtime.kt:26`, and `:29`.
- `Inputs.value/callback/values` converts JSON to the target Kotlin type through `decode`. `$ref` is retrieved from the object cache and type-checked; `$type` must be registered in `TypeCatalog.types` and assignable; omitted optional constructor parameters retain the library defaults; interfaces support references, concrete types, or callback return values. Based on `Runtime.kt:43`, `:53`, `:55`, `:120`, `:126`, `:138`, and `TypeCatalog.kt:3`.
- When HTTP parameters omit responses, a real CIO client is created; when responses is explicitly provided, MockEngine is used and responses are looked up by the full request URL, with an error for unregistered URLs. Based on `Runtime.kt:88`. All network requests must not be replaced with static success results.
- When the input contains a json sample and the serializer factory returns KSerializer, it performs decode → encode → decode → encode and displays encoded and roundTrip; otherwise, it saves a reference to the real serializer object. Based on `Activities.kt:101`, `:116`, and `:134`.
- HomeGraph `callees ApiActivity.onCreate` found `Inputs`, `Values.store`, `renderSerializerRoundTrip`, and `Catalog`; `callers decode` found `Inputs.value/callback/values`; `callees BenchBindings5.calls` found protocols `PositiveConsensus`, `RedirectURI`, `Accepted`, and `Rejected`, with anchors `Runtime.kt:44`, `Runtime.kt:25` and `openid4vp/.../ResponseDispatching.kt:40`, `:54`, `:66`, and `:77` respectively. Same-named test symbols such as serializer may produce coarse-grained associations in the graph. The business conclusions have been cross-checked against the actual source files above; test files are not treated as production dependencies.

## Evidence

All paths are relative to `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r04`. `homegraph explore -p <SRC_REPO>` was executed for each of the 49 components listed above (located by qualifiedName and short name/member name); all commands returned exit 0 and status=full. These were verified line by line using callers/callees and the source files directly. The following anchors can be independently checked.

| File anchor | Fact |
|---|---|
| `vpapp/src/main/kotlin/Activities.kt:17` | Common window insets, layout, and text helpers |
| `vpapp/src/main/kotlin/Activities.kt:30` | Catalog entry point, search restoration, and refresh |
| `vpapp/src/main/kotlin/Activities.kt:79` | Parameter page, click-to-run execution, results, and exceptions |
| `vpapp/src/main/kotlin/Activities.kt:134` | Serialization round-trip display |
| `vpapp/src/main/kotlin/Catalog.kt:2` | Complete catalog aggregation of twelve groups of real calls |
| `vpapp/src/main/kotlin/Runtime.kt:25` | ApiCall contract |
| `vpapp/src/main/kotlin/Runtime.kt:29` | Object numbering and real object cache |
| `vpapp/src/main/kotlin/Runtime.kt:43` | Input conversion facade |
| `vpapp/src/main/kotlin/Runtime.kt:53` | References, complex parameters, and network client construction |
| `vpapp/src/main/kotlin/TypeCatalog.kt:3` | Concrete type registration map |
| `vpapp/src/main/kotlin/BenchBindings0.kt:18` | Real API binding group, 448 entries |
| `vpapp/src/main/kotlin/BenchBindings1.kt:20` | Real API binding group, 241 entries |
| `vpapp/src/main/kotlin/BenchBindings2.kt:5` | Real API binding group, 3 entries |
| `vpapp/src/main/kotlin/BenchBindings3.kt:5` | Real API binding group, 10 entries |
| `vpapp/src/main/kotlin/BenchBindings4.kt:6` | Real API binding group, 3 entries |
| `vpapp/src/main/kotlin/BenchBindings5.kt:6` | Real API binding group, 37 entries |
| `vpapp/src/main/kotlin/BenchBindings6.kt:5` | Real API binding group, 77 entries |
| `vpapp/src/main/kotlin/BenchBindings7.kt:16` | Real API binding group, 173 entries |
| `vpapp/src/main/kotlin/BenchBindings8.kt:13` | Real API binding group, 39 entries |
| `vpapp/src/main/kotlin/BenchBindings9.kt:11` | Real API binding group, 172 entries |
| `vpapp/src/main/kotlin/BenchBindings10.kt:5` | Real API binding group, 2 entries |
| `vpapp/src/main/kotlin/BenchBindings11.kt:12` | Real API binding group, 5 entries |

Implementation chain examples: the Client.Preregistered constructor in `BenchBindings0.kt:19` actually invokes the library class; `BenchBindings4.kt:8` and `:9` invoke the OpenId4Vp.overRedirects/overDcApi factory; `BenchBindings2.kt:6`, `:7`, and `:8` invoke error dispatch, HTTP POST, and redirect encoding; `BenchBindings9.kt:12` constructs DCQL; `BenchBindings10.kt:6` and `:7` invoke real certificate SAN extensions. Source files `api/openid4vp/inventory.json` and `bindings.json` serve as declaration manifests; the actual source used by the running UI remains the binding functions in `Catalog.all`.

This document provides static semantic evidence for this round and does not claim that device interaction, snapshot restoration, UI acceptance, or protocol logic acceptance has passed.
