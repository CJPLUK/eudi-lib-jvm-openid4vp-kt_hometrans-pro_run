# Step 2 资源转换完整报告

## 结果
资源转换及全部阻断性校验通过。使用 supplied APK 全量转换，未使用依赖过滤，未修改 Android 源码、工具快照或 Runner 状态。

- Android app_module：`:vpapp`，标准化目录 `vpapp`；`vpapp/build.gradle` 应用 `com.android.application`。
- HarmonyOS ui_module：`products/bench`；来自根 `build-profile.json5` 的 `bench.srcPath`。
- android_project_dir：`/Volumes/AndroidDev/Projects/eudi-openid4vp-bench`
- harmony_project_dir：`/Volumes/AndroidDev/Projects/eudi-openid4vp-harmony-g4-tQBEei`
- apk_path：`/Volumes/AndroidDev/Projects/eudi-openid4vp-bench/vpapp/build/outputs/apk/debug/vpapp-debug.apk`
- resource_source：`decoded_apk`。
- decoded_output_path：`/Volumes/AndroidDev/Projects/eudi-openid4vp-harmony-g4-tQBEei/.hometrans/work/resources/decoded`
- resource_mapping_path：`/Volumes/AndroidDev/Projects/eudi-openid4vp-harmony-g4-tQBEei/.hometrans/resource_mapping.md`
- Android commit：`de53cf7ea3c9333acf7da09b2c9c51472b7b3fbe`。
- 资源目标：`products/bench/src/main/resources/`。

## APK 解码原始输出
解码命令 exit code 为 0，生成 Manifest、res 和 dex；以下诊断完整保留。两条 framework attribute ERROR 未使解码失败，未触发 source-res 回退。

```text
read vpapp-debug.apk ...
  56 entries
[WARNING] res1 must be zero!
[WARNING] res1 must be zero!
[WARNING] res1 must be zero!
decode AndroidManifest.xml ...
[ERROR] 16844146 seems not appear in resourceIDs known
[ERROR] 16844147 seems not appear in resourceIDs known
reconstruct res/ file tree ...
  2 files, 1 qualifier dirs, 2 XML decoded, 0 9-patches restored
generate res/values ...
  2 value files: {"color":1,"string":1}
convert VectorDrawables to SVG ...
  1 SVGs, 0 shrunk <x/> stubs skipped

Done in 74 ms -> /Volumes/AndroidDev/Projects/eudi-openid4vp-harmony-g4-tQBEei/.hometrans/work/resources/decoded/
  package : eu.eudi.bench.openid4vp
  res     : 2 files in 1 dirs (2 xml, 0 9-patch)
  values  : 2 files {"color":1,"string":1}
  svg     : 1
```

## 校验及发现
- 规范 converter：exit 0；2 个 values 条目、1 个 vector SVG、1 个 layered-image、1 个安全区域 SVG、1 个纯色 SVG。4 条清单、6 条映射，失败/未映射/兜底/冲突均为 0。
- Vector Fidelity Issues：发现 1 个 vector，比较 1 对，errors=0，warnings=0；无问题行。
- App identity：`GATE: PASS`；图标 `$media:ic_bench_launcher_layered_image`，应用名 `$string:app_name` = `EUDI openid4vp Bench`；AppScope locale 为 base。启动窗口使用 `$media:ic_bench_launcher_foreground_layer` 和 `$color:bench_launcher_background`。
- Code-defined vector icons: none detected。执行 dex + Android source helper，exit 0，dex 图标引用为 0；无需下载图形。
- Hybrid-shell assets: none detected。无 UNI www、assets/www/index.html 或 DCloud manifest components。
- Lottie：递归检查 decoded assets 和 raw JSON 结构签名，无匹配；无需 host binding。
- ArkTS 交叉验证：扫描项目现有源码，4 个 media/string/color/float 引用全部存在；未创建 placeholder。
- Element 检查：所有 qualifier 的 string.json 无成对外引号残留；无 `@android:` 或未解析 `$type:` 值。
- 无 layout/menu 资源，故无这类依赖。
- 规范文档生成器的元数据缺陷：`res/drawable/ic_bench_launcher.xml` 实际来自 drawable，但被标为 mipmap；app_name 与 launcher foreground 被保守标为 Common。Quick Findings 写纯色 PNG，实际产物为 SVG。映射缺少生成时间和显式 Decode result 字段。此为工具报告精度问题，未更改工具、记录或生成映射以绕过。
- 默认转换范围未复制非 Lottie、非 hybrid 的 APK assets（API fixtures）；其业务复制由其他迁移工作负责。generated mapping 未逐行记录这些 passthrough assets，属于规范工具的已发现覆盖限制。

## 本 agent 写入/编辑的项目文件
- `products/bench/src/main/resources/base/element/color.json`
- `products/bench/src/main/resources/base/element/string.json`
- `products/bench/src/main/resources/base/media/ic_bench_foreground.svg`
- `products/bench/src/main/resources/base/media/ic_bench_launcher_layered_image.json`
- `products/bench/src/main/resources/base/media/bench_launcher_background_bg.svg`
- `products/bench/src/main/resources/base/media/ic_bench_launcher_foreground_layer.svg`
- `products/bench/src/main/module.json5`（ability icon、label、startWindowIcon、startWindowBackground）
- `AppScope/app.json5`（icon；label 已正确）
- `AppScope/resources/base/element/string.json`（同步 app_name）
- `AppScope/resources/base/media/ic_bench_launcher_layered_image.json`
- `AppScope/resources/base/media/bench_launcher_background_bg.svg`
- `AppScope/resources/base/media/ic_bench_launcher_foreground_layer.svg`
- `.hometrans/resource_mapping.md`
- `.hometrans/work/resources/decoded/**`（解码产物）
- `.hometrans/work/resources/records.json`
- `.hometrans/work/resources/app_identity.json`
- `.hometrans/work/resources/icons.json`
- `.hometrans/work/resources/fidelity.json`
- `.hometrans/work/resources/resource_conversion_report.md`
- `.hometrans/work/resources.report.md`（本报告，临时文件 + atomic rename）

## 规范工具生成的完整转换报告

# Android to HarmonyOS Resource Conversion Report

## Resource Source
- APK: /Volumes/AndroidDev/Projects/eudi-openid4vp-bench/vpapp/build/outputs/apk/debug/vpapp-debug.apk
- Decode result: Success
- Resource source: decoded APK (complete merged resource set)
- Resource source path: /Volumes/AndroidDev/Projects/eudi-openid4vp-harmony-g4-tQBEei/.hometrans/work/resources/decoded/res
- Application module: vpapp
- Android final commit: de53cf7ea3c9333acf7da09b2c9c51472b7b3fbe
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

