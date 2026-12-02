# 本轮资源转换报告

状态：规范工具链转换完成；资源完整性、矢量内容与应用身份门禁通过。下列报告元数据问题保留原产物并如实记录，未改写工具或映射行。

## 输入与目标

- android_project_dir：`/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r03`
- app_module：调用方 `:vpapp`，已规范化为 `vpapp`；其 `build.gradle:1` 明确应用 `com.android.application`。
- harmony_project_dir：`/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r03`
- ui_module：`products/workbench`。依据本轮 `build-profile.json5` 注册模块、`products/workbench/src/main/module.json5` 的 `module.type=entry` 与架构模块语义；未创建 `entry` 替代路径。
- APK：`/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r03/vpapp/build/outputs/apk/debug/vpapp-debug.apk`
- decoded_output_path：`/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r03/.hometrans/work/resources/decoded`
- resource_source：`decoded_apk`，未回退到源码 res。
- resource_mapping_path：`/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r03/.hometrans/resource_mapping.md`
- 规范转换报告：`.hometrans/work/resources/resource_conversion_report.md`
- Android 源码副本没有 `.git` 元数据，因此 `--android-commit` 如实记录为 `unknown-no-git-metadata`；未调用 git，未编造提交。

## 执行与真实产物

使用本版 `a2h-resource-convert/SKILL.md`，完整读取适用转换、XML drawable、限定词、依赖解析、映射及报告规则；仅调用规范脚本生成资源，未自行实现转换器或手改生成资源。

1. `a2h-resource <本轮 APK> -o <decoded_output_path>` exit 0。解码器输出 56 entries，2 文件、2 values 文件、1 预转换 SVG。解码期间原文警告/诊断：`[WARNING] res1 must be zero!`（3 次）；`[ERROR] 16844146 seems not appear in resourceIDs known`、`[ERROR] 16844147 seems not appear in resourceIDs known`。命令实际成功退出；以上没有被隐藏为“无诊断”。图标、名称与其引用已由后续身份门禁独立核实。没有假定这两个未知属性的含义。
2. `a2h_resource_convert.ts --res <decoded>/res --harmony <本轮 HMOS> --ui-module products/workbench --records .../records.json` exit 0。采用不带过滤的全量资源转换；所有本轮解码 res 资源均进入规范记录。
3. `app_identity.ts --manifest <decoded>/AndroidManifest.xml --res <decoded>/res --harmony <本轮 HMOS> --ui-module products/workbench --json .../app_identity.json` exit 0。
4. `code_vector_icons.ts --dex <decoded> --android-src <本轮 Android> --out <ui_module>/src/main/resources/base/media --fetch --json .../icons.json` exit 0：`no code-defined icon references found in classes*.dex`。未获取或生成代码图标；快照 SHA 是脚本配置值，不能解释为本轮下载了图形。
5. `svg_fidelity_check.ts --android-res <decoded>/res --harmony-media <ui_module>/src/main/resources/base/media --json .../fidelity.json` exit 0。
6. `app_identity.ts --check --json .../app_identity.json` exit 0，原文 `GATE: PASS`。
7. `a2h_resource_convert.ts --docs-only` 使用上述 records/icons/fidelity/app_identity 生成规范转换报告和完整映射文档，exit 0；未手写、删减或抽样映射清单。

转换计数：2 个 value 条目；1 个 XML vector→SVG；1 个 adaptive-icon→layered-image；额外 1 个 safe-zone 前景 SVG、1 个同尺寸纯色背景 SVG。4 条 inventory、6 条 mapping。failed=0、unmappable=0、skippedQualifierDirs=0、fallbacksApplied=0、unresolvedPaint=0、mediaTargetCollisions=0。资源均位于真实注册的 products/workbench 模块。

应用图标：`@drawable/ic_bench_launcher` → `$media:ic_bench_launcher_layered_image`；名称：`@string/app_name` → `$string:app_name` = `EUDI openid4vp Bench`。AppScope 已得到 3 个图标图层文件，名称限定词为 base；启动窗使用真实前景 `$media:ic_bench_launcher_foreground_layer` 和背景 `$color:bench_launcher_background`。

## Vector Fidelity Issues

1 个 Android vector，1 对实际 SVG 比较，unpaired=[]，findings=[]，errors=0，warnings=0。没有为过关而修改资源。证据：`.hometrans/work/resources/fidelity.json`。

## 依赖与补充校验

本轮规范记录中没有 unresolved、fallback、冲突或未转换条目。补充只读扫描所有当前三个模块 `.ets`：3 个资源引用，缺失 0；所有限定目录的 element JSON 中外层可见引号遗留 0、未解析 `@android:` 或值引用 0。未创建 placeholder。证据：`.hometrans/work/resources/host-verification.json`。

对 decoded `assets/`、`res/raw/` 的 JSON 按签名检查，没有 Lottie animation；故没有动画绑定任务。Hybrid-shell assets: none detected。Code-defined vector icons: none detected。

## 规范生成文档的已知不一致

- `records.json` 将真实源 `res/drawable/ic_bench_launcher.xml` 的 adaptive-icon 行标作 `typeCategory=mipmap`，这与源目录类型不一致；相同值进入规范报告和映射文档。实际资产转换、图标解析及身份门禁已通过，此问题属于审计类型元数据，未隐去、未手改 records 或映射来伪造一致。
- 规范映射 Quick Findings 用固定句式称“生成纯色 PNG”，但本轮实际生成的是 `bench_launcher_background_bg.svg`（108×108），records 与目标文件可核对；本轮没有该 PNG。
- 规范映射元数据没有输出生成时间戳。此为当前工具原生输出形态，未擅改工具或手工重写规范映射。
- 规范映射将 `app_name` 与启动前景的 screen attribution 写作 Common；身份用途中实际归属分别为 Global / Launcher。完整路径和身份 JSON 保留，未虚报归属精度。

本报告不代表页面视觉验收、协议逻辑验收或应用交互回归已通过；这些由后续规定节点完成。
