# 本轮 VP 资源转换报告

- 结果：完成规范资源工具链；没有 Runner 状态或台账写入。
- 已实际加载本快照 a2h-resource-convert/SKILL.md 及强制适用引用：conversion-rules、resource-mapping-rules、xml-drawable-to-svg-rules、step3_5-dependency-filter、step4-resource-types、step4-qualifiers-and-values、step5-reference-resolution、dependency-analysis-rules、step7-report-template。
- Android application module：`vpapp`（调用输入 `:vpapp` 规范化；build.gradle 明确应用 com.android.application）。
- Harmony UI module：`products/vpbench`（build-profile.json5 注册的唯一 Entry HAP，与架构页面责任一致）。
- Android 工程：`/Volumes/AndroidDev/Projects/eudi-openid4vp-bench`。
- APK：`/Volumes/AndroidDev/Projects/eudi-openid4vp-bench/vpapp/build/outputs/apk/debug/vpapp-debug.apk`。
- 资源来源：本轮成功解码 APK 的 merged res，没有改用源 res，也没有改源码或索引。
- 依赖闭包：5 个候选，4 个已解析；`@layout/key` 未解析，来源是 Types.kt 的 KeyBinding 词法推断。该源文件第 384 行为 `KeyBinding-JWT algorithms cannot be empty` 的协议校验消息，源与 APK 无相应 layout，不是实际页面资源缺失。此项保留在 resource_deps.json 原记录中。
- 解码器 exit 0，但输出三次 `[WARNING] res1 must be zero!` 和 `[ERROR] 16844146 seems not appear in resourceIDs known`、`[ERROR] 16844147 seems not appear in resourceIDs known`；未改写、修补或重试解码器。后续 icon/name 解析和门禁均通过，完整解码目录保留。
- 转换统计：2 个 values 条目、1 个 XML vector→SVG、1 个 adaptive icon→layered-image、1 个前景 safe-zone SVG、1 个同尺寸背景 SVG；4 条 inventory、6 条 mapping。转换 failed=0，fallback=0，target collisions=0。
- Vector fidelity：1 个 vector、1 对比较，errors=0、warnings=0，exit 0。
- App identity：`GATE: PASS`，桌面名 EUDI openid4vp Bench；桌面图标为 `$media:ic_bench_launcher_layered_image`；启动窗图标为前景 `$media:ic_bench_launcher_foreground_layer`，背景为 `$color:bench_launcher_background`。
- Code-defined vector icons：本轮 dex helper 检出 0 个。未下载图形。
- Hybrid-shell assets：none detected；assets 仅 inventory.json/bindings.json，均不符合 Lottie 结构签名，未生成 Lottie 绑定表。
- 元素自检：引号包裹字符串残留 0；未解析元素引用 0；未生成占位资源。
- Android commit：未提供；本工作器按要求没有运行 git，因此不猜测散列。
- 所有转换均使用本快照规范脚本；没有手改生成资源或工具。

## 产物

- 资源映射：`/Volumes/AndroidDev/Projects/eudi-openid4vp-harmony-QUlWPY/.hometrans/resource_mapping.md`（规范脚本生成，未手写或裁剪）。
- 规范报告：`.hometrans/work/resource-convert/resource_conversion_report.md`。
- 机器证据：`.hometrans/work/resource-convert/{resource_deps,records,icons,fidelity,app_identity}.json`。
- 目标资源：`products/vpbench/src/main/resources/` 和 AppScope 资源及身份字段。

## 规范工具原始汇总报告

# Android to HarmonyOS Resource Conversion Report

## Resource Source
- APK: /Volumes/AndroidDev/Projects/eudi-openid4vp-bench/vpapp/build/outputs/apk/debug/vpapp-debug.apk
- Decode result: Success
- Resource source: decoded APK (complete merged resource set)
- Resource source path: /Volumes/AndroidDev/Projects/eudi-openid4vp-harmony-QUlWPY/.hometrans/work/resource-convert/decoded/res
- Application module: vpapp
- Android final commit: (not provided)
- Converter: scripts/a2h_resource_convert.ts (canonical implementation)

## Summary
- Values entries converted: 2
- Media files copied: 0 (nine-patch renamed: 0)
- XML drawables converted to SVG: 1
- Adaptive icons converted to layered-image JSON: 1
- Adaptive-icon layer SVGs (safe-zone crop / size match): 1; solid-color layers generated: 1
- Raw / font / profile files: 0 / 0 / 0
- Unmappable (no HarmonyOS equivalent): 0
- Directories skipped (unsupported qualifier): 0
- References resolved: 0 (system resources: 0)
- Fallback values applied: 0
- SVG paint colors that could not be resolved: 0
- HarmonyOS target collisions resolved: 0
- Failed: 0
- Code-defined icon references found (dex): 0
- Code-defined icons resolved / unresolved: 0 / 0
- Code-defined icon media files written: 0
- Code-defined icons screen-attributed / Unknown: 0 / 0
- Material Icons snapshot ref: 50f0603134ce7b70b2d71b686cc13e8b57ccb74c
- App icon: @drawable/ic_bench_launcher → $media:ic_bench_launcher_layered_image
- App name: @string/app_name → $string:app_name = "EUDI openid4vp Bench"
- App name locales written to AppScope: base
- App identity gate: PASS

## Conversion Details

### Converted Resources by Type
| Android Type | Mapping Kind | Count |
|---|---|---|
| values | merged into json | 2 |
| drawable | svg conversion | 1 |
| mipmap | layered-image conversion | 1 |
| mipmap | generated media | 1 |
| mipmap | svg conversion | 1 |

### Qualifier Mappings Applied
| Android Qualifier Dir | HarmonyOS Target Dir | Files |
|---|---|---|
| values | base/element | 2 |
| drawable | base/media | 2 |

### Resource Reference Resolution
References resolved to concrete values. HarmonyOS has no Android system resources, so `@android:` references must never survive into the output.

| Resource File | Name | Reference | Resolved Value | Chain | Kind |
|---|---|---|---|---|---|

### Unmappable Resources (by reason)
| Reason | Count |
|---|---|

### Vector Fidelity Issues
`scripts/svg_fidelity_check.ts` reported no findings.

### Code-Defined Vector Icons
Artwork source: `50f0603134ce7b70b2d71b686cc13e8b57ccb74c`

| Compose Reference | Material Name | Style | HarmonyOS Target | Host Screen(s) | Notes |
|---|---|---|---|---|---|

### Warnings
None.

### Verification Results
- All resources accounted for: Yes (4 inventory rows)
- Unresolved references remaining in output: 0 (fallbacks applied: 0, all recorded above)
- Name conflicts (last definition wins): 0
- Vector fidelity errors: 0 (warnings: 0)

