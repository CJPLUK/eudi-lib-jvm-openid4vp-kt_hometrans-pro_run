[Chinese original](resources.report.md) · [English document index](../../../../../DOCUMENTS.en.md)

# Resource Conversion Report for This Round

Status: Resource conversion and the required resource gates passed. This report covers resources only and does not indicate acceptance of the UI, protocol logic, or device interactions.

- Android project: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r04`
- APK：`/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r04/vpapp/build/outputs/apk/debug/vpapp-debug.apk`
- app_module: `vpapp` (normalized by caller `:vpapp`; Gradle explicitly applies `com.android.application`)
- harmony_project_dir：`/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04`
- ui_module: `products/apitest` (registered in the root build-profile.json5; module.type in the actual module.json5 is `entry`; the product entry point matches the architecture documentation)
- resource_mapping_path：`/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/.hometrans/resource_mapping.md`
- resource_source: `decoded_apk`; no source fallback was used.
- The tool implementation was read-only; Android source code, indexes, and metadata were not modified; git was not run, and no subagents were dispatched.

## Actual Executions and Exit Codes

All executions used the public scripts from this repository's restored `skills/a2h-resource-convert`. The working directory was `.hometrans/work/resource_convert/`, and all logs below are located in that directory.

| Step | Actual invocation | Exit code | Evidence |
|---|---|---|---|
| APK decoding | `a2h-resource <APK for this round> -o <work>/decoded` | 0 | decode.log |
| Source and APK dependency analysis | `extract_project_resources.ts --project <本轮 Android> --apk-res <work>/decoded/res --out <work>/resource_deps.json` | 0 | dependencies.log、resource_deps.json |
| Full resource conversion | `a2h_resource_convert.ts --res <work>/decoded/res --harmony <本轮 Harmony> --ui-module products/apitest --records <work>/records.json` | 0 | convert.log、records.json |
| Application identity writing | `app_identity.ts --manifest <work>/decoded/AndroidManifest.xml --res <work>/decoded/res --harmony <本轮 Harmony> --ui-module products/apitest --json <work>/app_identity.json` | 0 | app-identity.log、app_identity.json |
| DEX code icon analysis | `code_vector_icons.ts --dex <work>/decoded --android-src <本轮 Android> --out <ui_module>/src/main/resources/base/media --attributed-only --fetch --json <work>/icons.json` | 0 | icons.log, icons.json; no icons were detected, so no graphics needed to be retrieved |
| SVG fidelity | `svg_fidelity_check.ts --android-res <work>/decoded/res --harmony-media <ui_module>/src/main/resources/base/media --json <work>/fidelity.json` | 0 | fidelity.log, fidelity.json; compared 1 vector pairs, error 0, warning 0 |
| Application identity check | `app_identity.ts --check --json <work>/app_identity.json` | 0 | app-identity-check.log，`GATE: PASS` |
| Documentation generation | `a2h_resource_convert.ts --docs-only`, using records/icons/fidelity/app_identity from the same round and the original APK, original Android, and original Harmony parameters | 0 | docs.log、resource_conversion_report.md、resource_mapping.md |

Dependency analysis was actually run. Because this APK contains only 4 resource records, this round's full conversion did not use `--filter`. Dependency analysis visited 5 items: 4 resolved and 1 unresolved; the unresolved item was the Android framework theme `@android:style/Theme.Material.Light.NoActionBar`, which concerns UI theme behavior and was not written into Harmony element JSON as a residual reference.

## Results and Integrity Review

- 4 resource inventory records and 6 mapping records; 2 values entries, 1 VectorDrawable SVGs, 1 adaptive layered-image JSON files, 1 foreground safe-zone SVGs, and 1 background SVGs with matching dimensions.
- Conversion failures 0, unmappable 0, fallback 0, unresolved SVG paint 0, target conflicts 0.
- Checked every file referenced by all mappings; missing 0. Unresolved `@android:` or `$color/$float/$string/$integer/$boolean` references in element JSON: 0; leftover visible quotation marks at the beginning or end of strings: 0.
- Code-defined vector icons: none detected. The source has no material-icons dependency or related imports, and the native helper's icon analysis of this APK's classes*.dex also returned 0.
- Hybrid-shell assets: none detected. APK assets contain only inventory.json and bindings.json, with no www web bundle; no DCloud components are present.
- Assets and raw JSON were checked against the `v/fr/ip/op/w/h/layers` structural signature; Lottie 0, so no host binding or Lottie installation was required.
- Launcher icon: `@drawable/ic_bench_launcher` → `$media:ic_bench_launcher_layered_image`; the launch window uses `$media:ic_bench_launcher_foreground_layer`, with background `$color:bench_launcher_background`.
- Application name: `@string/app_name` → `$string:app_name` = `EUDI openid4vp Bench`; the AppScope locale is base.

## Raw Diagnostics and Pending Items

- Although the APK decoder exited with 0, decode.log preserves 3 instances of `[WARNING] res1 must be zero!`, as well as `[ERROR] 16844146 seems not appear in resourceIDs known` and `[ERROR] 16844147 seems not appear in resourceIDs known`, verbatim. Diagnostics were not rewritten or hidden; the actual Manifest icon/label were decoded correctly, and the subsequent native app identity check returned PASS.
- The natively generated resource mapping marks the Type Category of `res/drawable/ic_bench_launcher.xml` as `mipmap`, although the source file is indeed located in drawable; Quick Findings also collectively refers to the actual SVG backgrounds as PNGs. These are classification/wording differences in the generated documentation; the actual outputs and references are SVGs. Neither the generated documentation nor the tools were manually modified.
- The source copy has no `.git`; a read-only check of `.git` returned ENOENT (exit 1), so the Android commit in the documentation is explicitly recorded as `unavailable-source-copy-has-no-git`; no commit was fabricated.
- Probing `code_vector_icons.ts --help` returned the script's native missing --dex (exit 2); the icon analysis subsequently executed with the complete public parameters exited with 0. No tools were modified, and no alternative converter was used.
- UI layout, runtime behavior, protocol results, and interactions across the full catalog were not tested for acceptance; these remain for subsequent stages of the main workflow.

## Product Files Written by This Worker

- `products/apitest/src/main/resources/base/element/color.json`
- `products/apitest/src/main/resources/base/element/string.json`
- `products/apitest/src/main/resources/base/media/ic_bench_foreground.svg`
- `products/apitest/src/main/resources/base/media/ic_bench_launcher_layered_image.json`
- `products/apitest/src/main/resources/base/media/bench_launcher_background_bg.svg`
- `products/apitest/src/main/resources/base/media/ic_bench_launcher_foreground_layer.svg`
- `products/apitest/src/main/module.json5` (the native identity script updates Ability icon/label/startWindowIcon/startWindowBackground)
- `AppScope/app.json5`
- `AppScope/resources/base/element/string.json`
- `AppScope/resources/base/media/ic_bench_launcher_layered_image.json`
- `AppScope/resources/base/media/bench_launcher_background_bg.svg`
- `AppScope/resources/base/media/ic_bench_launcher_foreground_layer.svg`

Also wrote `.hometrans/resource_mapping.md`, this report, and this round's decoded artifacts, records, check JSON files, and logs under `.hometrans/work/resource_convert/`. The final machine verification record is `worker-verification.json`.
