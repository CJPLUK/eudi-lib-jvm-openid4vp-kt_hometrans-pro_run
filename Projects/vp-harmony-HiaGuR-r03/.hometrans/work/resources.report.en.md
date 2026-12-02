[Chinese original](resources.report.md) · [English document index](../../../../DOCUMENTS.en.md)

# Resource Conversion Report for This Round

Status: Conversion through the prescribed toolchain is complete; resource integrity, vector content and application identity gates passed. The report metadata issues below retain the original artifacts and are recorded truthfully; neither tools nor mapping rows were rewritten.

## Inputs and targets

- android_project_dir：`/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r03`
- app_module: The caller supplied `:vpapp`, normalized to `vpapp`; its `build.gradle:1` explicitly specifies application `com.android.application`.
- harmony_project_dir：`/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r03`
- ui_module: `products/workbench`. Based on the modules registered in this round's `build-profile.json5`, the `module.type=entry` in `products/workbench/src/main/module.json5`, and architecture module semantics; no alternative `entry` path was created.
- APK：`/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r03/vpapp/build/outputs/apk/debug/vpapp-debug.apk`
- decoded_output_path：`/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r03/.hometrans/work/resources/decoded`
- resource_source: `decoded_apk`; no fallback to source res.
- resource_mapping_path：`/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r03/.hometrans/resource_mapping.md`
- Canonical conversion report — `.hometrans/work/resources/resource_conversion_report.md`
- The Android source copy has no `.git` metadata, so `--android-commit` is truthfully recorded as `unknown-no-git-metadata`; git was not invoked, and no commit was fabricated.

## Execution and actual artifacts

Used this version of `a2h-resource-convert/SKILL.md` and fully read the applicable conversion, XML drawable, qualifier, dependency resolution, mapping and reporting rules; resources were generated only by invoking the prescribed scripts, without implementing a custom converter or manually editing generated resources.

1. `a2h-resource <APK from this round> -o <decoded_output_path>` exit 0. The decoder output 56 entries, 2 files, 2 values files and 1 preconverted SVGs. Original warnings/diagnostics during decoding: `[WARNING] res1 must be zero!` (3 occurrences); `[ERROR] 16844146 seems not appear in resourceIDs known`, `[ERROR] 16844147 seems not appear in resourceIDs known`. The command actually exited successfully; the above were not hidden by claiming “无诊断” (“no diagnostics”). Icons, names and their references were independently verified by the subsequent identity gate. No assumptions were made about the meanings of these two unknown attributes.
2. `a2h_resource_convert.ts --res <decoded>/res --harmony <本轮 HMOS> --ui-module products/workbench --records .../records.json` exit 0. Full resource conversion was performed without filtering; all res resources decoded in this round were included in the prescribed records.
3. `app_identity.ts --manifest <decoded>/AndroidManifest.xml --res <decoded>/res --harmony <本轮 HMOS> --ui-module products/workbench --json .../app_identity.json` exit 0。
4. `code_vector_icons.ts --dex <decoded> --android-src <本轮 Android> --out <ui_module>/src/main/resources/base/media --fetch --json .../icons.json` exit 0: `no code-defined icon references found in classes*.dex`. No code icons were retrieved or generated; the snapshot SHA is a script configuration value and cannot be interpreted as evidence that graphics were downloaded in this round.
5. `svg_fidelity_check.ts --android-res <decoded>/res --harmony-media <ui_module>/src/main/resources/base/media --json .../fidelity.json` exit 0。
6. `app_identity.ts --check --json .../app_identity.json` exit 0, original text `GATE: PASS`.
7. `a2h_resource_convert.ts --docs-only` used the above records/icons/fidelity/app_identity to generate the prescribed conversion report and complete mapping document, exit 0; the mapping list was not handwritten, truncated or sampled.

Conversion counts: 2 value entries; 1 XML vector→SVG; 1 adaptive-icon→layered-image; an additional 1 safe-zone foreground SVGs and 1 solid-color background SVGs of matching dimensions. 4 inventory entries, 6 mapping entries. failed=0, unmappable=0, skippedQualifierDirs=0, fallbacksApplied=0, unresolvedPaint=0, mediaTargetCollisions=0. All resources reside in the actually registered products/workbench module.

Application icon: `@drawable/ic_bench_launcher` → `$media:ic_bench_launcher_layered_image`; name: `@string/app_name` → `$string:app_name` = `EUDI openid4vp Bench`. AppScope has received 3 icon layer files, and the name qualifier is base; the launch window uses the real foreground `$media:ic_bench_launcher_foreground_layer` and background `$color:bench_launcher_background`.

## Vector Fidelity Issues

1 Android vectors, 1 pairs of actual SVG comparisons, unpaired=[], findings=[], errors=0, warnings=0. Resources were not modified merely to pass the gate. Evidence: `.hometrans/work/resources/fidelity.json`.

## Dependencies and supplementary validation

This round's prescribed records contain no unresolved items, fallbacks, conflicts or unconverted entries. A supplementary read-only scan of `.ets` across all three current modules found 3 resource references, with 0 missing; in element JSON across all qualifier directories, 0 leftover externally visible quotation marks, `@android:` unresolved items or 0 value references. No placeholder was created. Evidence: `.hometrans/work/resources/host-verification.json`.

Signature checks of JSON in decoded `assets/` and `res/raw/` found no Lottie animation; therefore, there is no animation binding task. Hybrid-shell assets: none detected. Code-defined vector icons: none detected.

## Known inconsistencies in the prescribed generated documents

- `records.json` labels the adaptive-icon row for the actual source `res/drawable/ic_bench_launcher.xml` as `typeCategory=mipmap`, which is inconsistent with the source directory type; the same value appears in the canonical report and mapping document. Actual asset conversion, icon resolution and identity gates passed. This issue concerns audit type metadata; it was not hidden, and records or mappings were not manually edited to fabricate consistency.
- The prescribed mapping's Quick Findings uses fixed wording stating “生成纯色 PNG” (“generate a solid-color PNG”), but this round actually generated `bench_launcher_background_bg.svg` (108×108), as can be verified against the records and target file; that PNG does not exist in this round.
- The canonical resource mapping metadata lacks a generation timestamp. This reflects the tool’s current output. The tool and its generated mapping were left as supplied.
- The specification mapping records the screen attribution for `app_name` and the launch foreground as Common; their actual attributions for identity purposes are Global / Launcher, respectively. The full paths and identity JSON are retained, and attribution precision has not been overstated.

This report does not indicate that page visual acceptance, protocol logic acceptance, or application interaction regression testing has passed; these will be completed at the subsequent designated stages.
