# 本轮资源转换报告

状态：资源转换及规定的资源门禁通过。此报告仅覆盖资源，不代表 UI、协议逻辑或设备交互验收通过。

- Android 工程：`/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r04`
- APK：`/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r04/vpapp/build/outputs/apk/debug/vpapp-debug.apk`
- app_module：`vpapp`（调用方 `:vpapp` 规范化，Gradle 明确应用 `com.android.application`）
- harmony_project_dir：`/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04`
- ui_module：`products/apitest`（根 build-profile.json5 注册，实际 module.json5 的 module.type 为 `entry`；产品入口与架构说明一致）
- resource_mapping_path：`/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/.hometrans/resource_mapping.md`
- resource_source：`decoded_apk`，未使用源码 fallback。
- 工具实现只读；Android 源码、索引与元数据未修改；未执行 git，未派发子代理。

## 实际执行与退出码

全部使用本仓恢复版 `skills/a2h-resource-convert` 的公开脚本。工作目录为 `.hometrans/work/resource_convert/`，下列日志均位于该目录。

| 步骤 | 实际调用 | 退出码 | 证据 |
|---|---|---|---|
| APK 解码 | `a2h-resource <本轮 APK> -o <work>/decoded` | 0 | decode.log |
| 源码及 APK 依赖分析 | `extract_project_resources.ts --project <本轮 Android> --apk-res <work>/decoded/res --out <work>/resource_deps.json` | 0 | dependencies.log、resource_deps.json |
| 全量资源转换 | `a2h_resource_convert.ts --res <work>/decoded/res --harmony <本轮 Harmony> --ui-module products/apitest --records <work>/records.json` | 0 | convert.log、records.json |
| 应用身份写入 | `app_identity.ts --manifest <work>/decoded/AndroidManifest.xml --res <work>/decoded/res --harmony <本轮 Harmony> --ui-module products/apitest --json <work>/app_identity.json` | 0 | app-identity.log、app_identity.json |
| DEX 代码图标分析 | `code_vector_icons.ts --dex <work>/decoded --android-src <本轮 Android> --out <ui_module>/src/main/resources/base/media --attributed-only --fetch --json <work>/icons.json` | 0 | icons.log、icons.json；未检出图标，不需要获取任何图形 |
| SVG fidelity | `svg_fidelity_check.ts --android-res <work>/decoded/res --harmony-media <ui_module>/src/main/resources/base/media --json <work>/fidelity.json` | 0 | fidelity.log、fidelity.json；比较 1 对矢量，error 0、warning 0 |
| 应用身份检查 | `app_identity.ts --check --json <work>/app_identity.json` | 0 | app-identity-check.log，`GATE: PASS` |
| 文档生成 | `a2h_resource_convert.ts --docs-only`，使用同轮 records/icons/fidelity/app_identity 与原 APK、原 Android、原 Harmony 参数 | 0 | docs.log、resource_conversion_report.md、resource_mapping.md |

依赖分析已实际运行，因本 APK 只有 4 条资源记录，本轮全量转换未使用 `--filter`。依赖分析访问 5 项，4 resolved、1 unresolved；未解析项为 Android framework 主题 `@android:style/Theme.Material.Light.NoActionBar`，属于 UI 主题行为，未作为残留引用写入 Harmony element JSON。

## 结果与完整性复核

- 4 条资源 inventory、6 条 mapping；2 个 values 条目、1 个 VectorDrawable SVG、1 个 adaptive layered-image JSON、1 个前景安全区 SVG、1 个匹配尺寸的背景 SVG。
- 转换失败 0、unmappable 0、fallback 0、未解析 SVG paint 0、目标冲突 0。
- 逐条检查所有 mapping 指向的文件，缺失 0。element JSON 中 `@android:` 或 `$color/$float/$string/$integer/$boolean` 未解析引用 0；字符串首尾可见引号遗留 0。
- Code-defined vector icons: none detected。源码没有 material-icons 依赖或相关 import，原生 helper 对本 APK classes*.dex 的图标分析也为 0。
- Hybrid-shell assets: none detected。APK assets 仅 inventory.json、bindings.json，没有 www web bundle；无 DCloud 组件。
- assets 与 raw JSON 按 `v/fr/ip/op/w/h/layers` 结构签名核查，Lottie 0，无需执行 host binding 或安装 Lottie。
- 启动图标：`@drawable/ic_bench_launcher` → `$media:ic_bench_launcher_layered_image`；启动窗口使用 `$media:ic_bench_launcher_foreground_layer`，背景 `$color:bench_launcher_background`。
- 应用名：`@string/app_name` → `$string:app_name` = `EUDI openid4vp Bench`；AppScope locale 为 base。

## 原始诊断及待处理事项

- APK decoder 虽 exit 0，decode.log 原样保留了 3 条 `[WARNING] res1 must be zero!`，以及 `[ERROR] 16844146 seems not appear in resourceIDs known`、`[ERROR] 16844147 seems not appear in resourceIDs known`。未改写或隐藏诊断；实际 Manifest 的 icon/label 已正确解码，后续原生 app identity 检查 PASS。
- 原生生成的资源映射将 `res/drawable/ic_bench_launcher.xml` 的 Type Category 标为 `mipmap`，而源文件确实位于 drawable；Quick Findings 还将实际 SVG 背景统称为 PNG。这是生成文档的分类/措辞差异，真实输出和引用为 SVG，未手改生成文档或工具。
- 源码副本没有 `.git`；只读检查 `.git` 得到 ENOENT（exit 1），故文档的 Android commit 明确记为 `unavailable-source-copy-has-no-git`，未捏造 commit。
- 探测 `code_vector_icons.ts --help` 得到脚本原生 missing --dex（exit 2），之后按完整公开参数实际执行的图标分析 exit 0。无工具改动或替代转换器。
- 未进行 UI 布局、运行行为、协议结果或全目录交互验收，这些仍由主流程后续阶段处理。

## 本 worker 写入的产品文件

- `products/apitest/src/main/resources/base/element/color.json`
- `products/apitest/src/main/resources/base/element/string.json`
- `products/apitest/src/main/resources/base/media/ic_bench_foreground.svg`
- `products/apitest/src/main/resources/base/media/ic_bench_launcher_layered_image.json`
- `products/apitest/src/main/resources/base/media/bench_launcher_background_bg.svg`
- `products/apitest/src/main/resources/base/media/ic_bench_launcher_foreground_layer.svg`
- `products/apitest/src/main/module.json5`（原生身份脚本更新能力 icon/label/startWindowIcon/startWindowBackground）
- `AppScope/app.json5`
- `AppScope/resources/base/element/string.json`
- `AppScope/resources/base/media/ic_bench_launcher_layered_image.json`
- `AppScope/resources/base/media/bench_launcher_background_bg.svg`
- `AppScope/resources/base/media/ic_bench_launcher_foreground_layer.svg`

另写 `.hometrans/resource_mapping.md`、本报告与 `.hometrans/work/resource_convert/` 下的本轮解码产物、记录、检查 JSON 和日志。最终机器复核记录为 `worker-verification.json`。
