[Chinese original](resource_mapping.md) · [English document index](../../../DOCUMENTS.en.md)

# Android resources ↔ HarmonyOS resource mapping

## I. Metadata
- Android project directory: /Volumes/AndroidDev/Projects/eudi-openid4vp-bench
- HarmonyOS project directory: /Volumes/AndroidDev/Projects/eudi-openid4vp-harmony-g4-tQBEei
- Resource source: decoded APK (complete merged resource set)
- Resource source path: /Volumes/AndroidDev/Projects/eudi-openid4vp-harmony-g4-tQBEei/.hometrans/work/resources/decoded/res
- APK：/Volumes/AndroidDev/Projects/eudi-openid4vp-bench/vpapp/build/outputs/apk/debug/vpapp-debug.apk
- Android final commit：de53cf7ea3c9333acf7da09b2c9c51472b7b3fbe
- Build result: (not run by this script)
- Conversion implementation: scripts/a2h_resource_convert.ts (canonical implementation; the agent no longer writes its own conversion scripts)
- Material Icons snapshot: 50f0603134ce7b70b2d71b686cc13e8b57ccb74c

### Record granularity
- `values/*.xml` is recorded **per entry**, with paths written as `file_path#tag/name`.
- File-based resources (drawable / mipmap / raw / font / xml) are recorded **per file**.
- For one-to-many conversions (such as an adaptive-icon producing layered-image JSON and a generated solid-color PNG), each target occupies a separate row.
- **No sampling or aggregation**: the table below lists every resource individually, with no omissions.

## II. Android Resource Inventory (Android Resource Inventory)

| Android Resource Path | Resource Name | Function | Screen(s) | Source Category | Type Category | Status | Notes |
|---|---|---|---|---|---|---|---|
| res/values/colors.xml#color/bench_launcher_background | bench_launcher_background | color value resource | Common | The application's own resources | values | converted |   |
| res/values/strings.xml#string/app_name | app_name | string value resource | Common | The application's own resources | values | converted |   |
| res/drawable/ic_bench_foreground.xml | ic_bench_foreground | vector drawable | Common | The application's own resources | drawable | converted |   |
| res/drawable/ic_bench_launcher.xml | ic_bench_launcher | Adaptive launcher icon | Launcher | The application's own resources | mipmap | converted |   |

## III. Android → HarmonyOS Mapping Details (Mapping Details)

| Android Resource Path | Android Screen(s) | Android Source Category | Android Type Category | HarmonyOS Target | Mapping Kind | Notes |
|---|---|---|---|---|---|---|
| res/values/colors.xml#color/bench_launcher_background | Common | The application's own resources | values | resources/base/element/color.json#bench_launcher_background | merged into json |   |
| res/values/strings.xml#string/app_name | Common | The application's own resources | values | resources/base/element/string.json#app_name | merged into json |   |
| res/drawable/ic_bench_foreground.xml | Common | The application's own resources | drawable | resources/base/media/ic_bench_foreground.svg | svg conversion |   |
| res/drawable/ic_bench_launcher.xml | Launcher | The application's own resources | mipmap | resources/base/media/ic_bench_launcher_layered_image.json | layered-image conversion |   |
| res/drawable/ic_bench_launcher.xml | Launcher | The application's own resources | mipmap | resources/base/media/bench_launcher_background_bg.svg | generated media | solid-color layer generated (SVG 108x108, matches the other layer) because layered-image accepts only $media references |
| res/drawable/ic_bench_launcher.xml | Launcher | The application's own resources | mipmap | resources/base/media/ic_bench_launcher_foreground_layer.svg | svg conversion | layer vector @drawable/ic_bench_foreground cropped to Android adaptive-icon 72/108 safe zone (HarmonyOS layered-image shows the full layer) |

## IV. Summary of Unmapped / Unmappable / System / Remote Resources

### 4.1 No direct HarmonyOS equivalent (by reason)
| Reason | Count |
|---|---|

### 4.2 Android system resources (resolved to concrete values; `@android:` references are not retained in the output)
| Reference | Resolved value | Occurrence location |
|---|---|---|

### 4.3 Fallback replacements (unresolvable references)
None.

### 4.4 Runtime remote resources
No runtime remote resources were detected in this conversion (no Lottie URLs or server-provided icons).


## V. Vector Icons Defined in Code (Compose Material Icons)
These icons are defined in code and are not included in `res/`, so the `res/` scan cannot detect them. The inventory comes from `classes*.dex`, and the graphics come from a pinned version of the Material Icons snapshot.

| Compose reference | Material name | Style | HarmonyOS target | Associated screen | Suggested page | Notes |
|---|---|---|---|---|---|---|

## VI. Quick Findings
- Launcher icons: 1 adaptive-icon resources detected and converted to layered-image JSON; HarmonyOS layered-image accepts only `$media:`, so solid-color PNGs were generated for color backgrounds.
- Nine-patch images: 0 `*.9.png` files renamed to `*_9.png`; stretching behavior was lost and must be reimplemented with stretchable Image components in ArkUI.
- Third-party library resources: 0 entries in the manifest are inferred to come from third-party libraries based on prefixes such as `abc_*` / `mtrl_*` / `m3_*`.
- Styles and themes: `<style>` / `<attr>` / `<declare-styleable>` have no HarmonyOS equivalents; all have been recorded as unmappable and must be rebuilt in ArkUI component code.

