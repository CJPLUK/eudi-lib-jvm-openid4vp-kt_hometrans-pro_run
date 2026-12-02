[Chinese original](resources.report.md) · [English document index](../../../../DOCUMENTS.en.md)

# Step 2 Complete Resource Conversion Report

## Result
Resource conversion and all blocking validations passed. A full conversion was performed using the supplied APK without dependency filtering, and no Android source code, tool snapshots, or Runner state were modified.

- Android app_module: `:vpapp`, normalized directory `vpapp`; `vpapp/build.gradle` application `com.android.application`.
- HarmonyOS ui_module: `products/bench`; `bench.srcPath` from root `build-profile.json5`.
- android_project_dir：`/Volumes/AndroidDev/Projects/eudi-openid4vp-bench`
- harmony_project_dir：`/Volumes/AndroidDev/Projects/eudi-openid4vp-harmony-g4-tQBEei`
- apk_path：`/Volumes/AndroidDev/Projects/eudi-openid4vp-bench/vpapp/build/outputs/apk/debug/vpapp-debug.apk`
- resource_source：`decoded_apk`。
- decoded_output_path：`/Volumes/AndroidDev/Projects/eudi-openid4vp-harmony-g4-tQBEei/.hometrans/work/resources/decoded`
- resource_mapping_path：`/Volumes/AndroidDev/Projects/eudi-openid4vp-harmony-g4-tQBEei/.hometrans/resource_mapping.md`
- Android commit：`de53cf7ea3c9333acf7da09b2c9c51472b7b3fbe`。
- Resource destination: `products/bench/src/main/resources/`.

## Raw APK Decoding Output
The decoding command exited with code 0 and generated Manifest, res, and dex; the following diagnostics are preserved in full. The two framework attribute ERROR messages did not cause decoding to fail and did not trigger the source-res fallback.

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

## Validation and Findings
- The standard converter exited with code 0. It produced 2 values entries, 1 vector SVG, 1 layered-image resource, 1 safe-area SVG and 1 solid-color SVG. The inventory contains 4 entries and the mapping contains 6. Failures, unmapped resources, fallbacks and conflicts each totaled 0.
- Vector Fidelity Issues: found 1 vectors, compared 1 pairs, errors=0, warnings=0; no issue rows.
- App identity: `GATE: PASS`; icon `$media:ic_bench_launcher_layered_image`, application name `$string:app_name` = `EUDI openid4vp Bench`; AppScope locale is base. The launch window uses `$media:ic_bench_launcher_foreground_layer` and `$color:bench_launcher_background`.
- Code-defined vector icons: none detected. Ran the dex + Android source helper, exit 0, with 0 dex icon references; no graphics needed to be downloaded.
- Hybrid-shell assets: none detected. No UNI www, assets/www/index.html, or DCloud manifest components.
- Lottie: recursively checked decoded assets and raw JSON structure signatures; no matches, so no host binding was required.
- ArkTS cross-validation: scanned the project's existing source code; all 4 references to media/string/color/float exist; no placeholders were created.
- Element checks: string.json files for all qualifiers contain no leftover paired outer quotation marks; no `@android:` or unresolved `$type:` values.
- There are no layout/menu resources and therefore no dependencies of these types.
- Metadata defects in the standard documentation generator: `res/drawable/ic_bench_launcher.xml` actually comes from drawable but is labeled mipmap; app_name and the launcher foreground are conservatively labeled Common. Quick Findings states solid-color PNGs, but the actual outputs are SVGs. The mapping lacks a generation timestamp and an explicit Decode result field. These are tool reporting accuracy issues; no tools, records, or generated mappings were modified to bypass them.
- The default conversion scope did not copy APK assets that are neither Lottie nor hybrid assets (API fixtures); copying them for business use is the responsibility of other migration work. The generated mapping does not record these passthrough assets individually, which is an identified coverage limitation of the standard tool.

## Project Files Written/Edited by This Agent
- `products/bench/src/main/resources/base/element/color.json`
- `products/bench/src/main/resources/base/element/string.json`
- `products/bench/src/main/resources/base/media/ic_bench_foreground.svg`
- `products/bench/src/main/resources/base/media/ic_bench_launcher_layered_image.json`
- `products/bench/src/main/resources/base/media/bench_launcher_background_bg.svg`
- `products/bench/src/main/resources/base/media/ic_bench_launcher_foreground_layer.svg`
- `products/bench/src/main/module.json5`（ability icon、label、startWindowIcon、startWindowBackground）
- `AppScope/app.json5` (icon; label was already correct)
- `AppScope/resources/base/element/string.json` (synchronize app_name)
- `AppScope/resources/base/media/ic_bench_launcher_layered_image.json`
- `AppScope/resources/base/media/bench_launcher_background_bg.svg`
- `AppScope/resources/base/media/ic_bench_launcher_foreground_layer.svg`
- `.hometrans/resource_mapping.md`
- `.hometrans/work/resources/decoded/**` (decoded output)
- `.hometrans/work/resources/records.json`
- `.hometrans/work/resources/app_identity.json`
- `.hometrans/work/resources/icons.json`
- `.hometrans/work/resources/fidelity.json`
- `.hometrans/work/resources/resource_conversion_report.md`
- `.hometrans/work/resources.report.md` (this report, temporary file + atomic rename)

## Complete Conversion Report Generated by the Standard Tool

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

