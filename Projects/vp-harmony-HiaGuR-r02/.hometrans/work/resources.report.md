# 本轮资源转换报告

## 结果

实际资源转换已执行；SVG fidelity 和应用身份两个门禁均通过。规范工具生成的映射文档仍存在下述审计缺口，不将其表述为完整满足全部文档契约。未修改工具、Android 源码、Git 或其他工作器文件；未创建占位图；未复制上轮产物。

- android_project_dir：/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r02
- harmony_project_dir：/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02
- app_module：vpapp（调用方 :vpapp 规范化；build.gradle 使用 com.android.application）
- ui_module：products/vpworkbench（build-profile 登记的 HAP，架构由产品模块装配工作台，身份资源落入 HAP/AppScope）
- APK：/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r02/vpapp/build/outputs/apk/debug/vpapp-debug.apk
- resource_source：decoded_apk
- decoded_output_path：/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02/.hometrans/resource_convert/decoded
- resource_mapping_path：/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02/.hometrans/resource_mapping.md
- 规范转换报告：/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02/.hometrans/resource_convert/resource_conversion_report.md
- Android commit：不可用，输入副本无 .git/HEAD，且任务禁止运行 git；报告参数明确记作 unavailable-source-copy，非 commit hash。

## 执行与检查

1. a2h-resource 直接解码指定 APK，exit 0。解码器打印三条 res1 must be zero 警告和资源 ID 16844146/16844147 未知消息，但成功产出已解析 Manifest、4 个 res 项及真实 assets；不隐去这些消息，也没有因此改用别的 APK。
2. extract_project_resources.ts 以源项目+本次 APK res 计算闭包：5 项，4 resolved、1 unresolved；后者 @layout/key 来自 Types.kt:384 的错误消息字符串 KeyBinding-JWT algorithms cannot be empty，原文件该处不使用 ViewBinding/布局，属于扫描误识别。另有 @android:style/Theme.Material.Light.NoActionBar，目标主题应由页面转换按源平台外观处理，无生成资源残留该引用。
3. a2h_resource_convert.ts 使用闭包 --filter、--ui-module products/vpworkbench：2 values 条目、1 SVG、1 layered image、1 safe-zone layer、1 solid SVG layer；4 inventory 行、6 mappings；failed=0、unmappable=0、fallbacks=0、unresolvedPaint=0、collision=0。
4. app_identity.ts 已写真实 icon/label；--check exit 0，GATE PASS。App icon=$media:ic_bench_launcher_layered_image；App name=$string:app_name=EUDI openid4vp Bench；startWindowIcon=$media:ic_bench_launcher_foreground_layer；背景=$color:bench_launcher_background；AppScope 名称 locale=base。
5. code_vector_icons.ts 扫描本次 classes*.dex，0 references，exit 0；没有下载或生成额外图标。Hybrid-shell assets：none detected。按结构检查 assets 两份 JSON，均为公开 API inventory/bindings，不是 Lottie；本次没有 Lottie。
6. svg_fidelity_check.ts exit 0：vectors=1、pairs=1、errors=0、warnings=0。
7. docs-only 已用本次 records/icons/fidelity/app_identity 生成报告和中文映射；未手写/裁剪生成映射。
8. 只读自检 /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02/.hometrans/resource_convert/output_review.json：10 个 element JSON；字符串双引号残留=0、未解析 @android/$type 引用=0。4 个现存 scaffold .ets 引用的 page_text_font_size 均在各自模块的 float.json，未创建占位资源；尚无业务页面，因此不将此检查当作迁移 UI 运行验收。

## 真实产物与公开 API 目录

- /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02/.hometrans/resource_convert/decoded/assets/inventory.json：protocol/scope/callables/types。
- /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02/.hometrans/resource_convert/decoded/assets/bindings.json：protocol/inventory_count/bound_count/bindings。

上述 APK 目录资产保留原始字节；本资源 skill 不生成调用业务。后续工作器必须继续真实目录和公开 API 实现链，不能用元信息或固定成功值代替协议行为。

## 规范文档的审计缺口（交给宿主如实处理）

- 非 Lottie assets 两份 JSON 未被 canonical records/docs-only 列入 mapping 的 unmappable 行，尽管 step4-resource-types 要求此类资产有审计记录。本报告明确列出，未手改工具、records 或生成映射去掩盖。它们未被删除，也没有被错误迁为图片。
- canonical 将 res/drawable/ic_bench_launcher.xml 的 typeCategory 写成 mipmap；物理来源是 drawable，实际图形为 adaptive-icon。
- mapping 的 Quick Findings 使用“颜色背景已生成纯色 PNG”的固定文案，真实文件是 bench_launcher_background_bg.svg（108×108，与矢量前景匹配）。以 records/实际文件为准。
- 生成 mapping 无独立 generation timestamp 字段；本报告不补造时间。

这些缺口没有改变本次两个实际资源门禁的结果；同时也不能以门禁通过宣称映射全部字段与资源审计契约已完整。工具只读，未自行修复或绕过。
