[Chinese original](verify.report.md) · [English document index](../../../../../DOCUMENTS.en.md)

# UI Step 6 verification report

Steps 6.1–6.3 were actually executed in this round. Static checks passed, the initial compilation passed, and the initial actual emulator cold start returned `Smoke: PASS`. This report proves only those checks; it does not equate a cold start with UI pixel fidelity, actual public API calls, or protocol logic acceptance.

## Inputs and Environment

- Project: `/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04`
- Android evidence source: `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r04` (read-only)
- Entry module: `products/apitest` / `apitest` as actually registered in the root build-profile; no alternative entry path was created.
- DevEco：`/Applications/DevEco-Studio.app/Contents`；SDK `sdk/default`。
- CLI: The actual `devecocli --version` is `1.3.12`.
- Harmony device: The actual `hdc list targets` contains only `127.0.0.1:5555`; the CLI identifies it as a Mate 80 Pro emulator.
- `image_read=true` was determined by this round's parent-process probe; this worker did not reuse conclusions from other runs.
- Fully read this repository's restored `a2h-fix-build-errors/SKILL.md`, `a2h-coldstart-smoke-gate/SKILL.md`, and UI Step 6. Git was not run, no subagents were dispatched, and tools, Android source code, and indexes were not modified.

## Step 6.1 Project-wide Static Checks

Used all `--ets` and `--resources` from all four original layouts (entry, features/*, common/*, products/*), passing the original Android root and current SDK. Actually scanned **24 ETS files and 4 modules**: features/apiconsole, features/presentation, common/platform, products/apitest.

| Round | exit | GATE | CANDIDATES | Disposition |
|---|---:|---:|---:|---|
| 1 | 0 | 0 | 3 | No unambiguous defects; the following candidates were retained after checking source responsibilities and actual exports/routes |

Raw stdout/stderr/exit codes and complete argv: `verify_logs/static.round1.stdout.log`, `static.round1.stderr.log`, `static.round1.exit.json`.

| Candidate | Specific reason for leaving unchanged |
|---|---|
| features/apiconsole/src/main/ets/components/MainPage.ets:14 — container-align-unset | This is an old example component from the generated shell. The current HAR Index exports `pages/MainPage`, and the product Index instantiates that actual catalog page; components/MainPage is outside the product's routes/exports. This round does not treat unused scaffold candidates as Android page layout defects. |
| features/presentation/src/main/ets/components/MainPage.ets:14 — container-align-unset | Original scaffold of the protocol HAR. Although Index exports the example component, the two product pages import only the actual MainPage/ApiPage from apiconsole and do not instantiate this example. There is no corresponding Android page that requires changes based on this candidate. |
| common/platform/src/main/ets/components/MainPage.ets:14 — container-align-unset | Original scaffold of the common HAR. It is likewise not instantiated in either of the product's two routes and has no corresponding Android page in this round; no unrelated style changes were made. |

This worker did not modify `.ets` or `module.json5`, so the condition for “rerunning static checks after compilation fixes” (“编译修复后重跑静态检查”) was not triggered; the parent must still perform one review as originally required.

## Step 6.2 Native Compilation and Fixes

Explicitly supplied the project and DevEco paths according to the build skill, verified the project root, SDK, and node/hvigor/ohpm tool layout, and created the previously missing `local.properties` as required:

`hwsdk.dir=/Applications/DevEco-Studio.app/Contents/sdk`

Actual build-profile read: `app.signingConfigs=[]`. Although the product retains a signingConfig=default reference, no usable configuration exists, so it was identified as **unsigned**; `--signed` was not passed. `build-profile.json5` was never edited, and no signing backup/removal/restoration branch was taken.

| Round | Command | exit | Native result | Fix |
|---|---|---:|---|---|
| 1 | Executed `devecocli build` from the project root | 0 | `BUILD SUCCESSFUL in 1 s 854 ms` | Compilation errors 0, code fixes 0 |

HAP actually produced and confirmed to exist:

`/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/products/apitest/build/default/outputs/default/apitest-default-unsigned.hap`

Build status: **SUCCESS**; build invocations 1; error fixes 0; build type **Unsigned HAP**; build-profile **untouched**.

Original records: `verify_logs/build.round1.stdout.log`, `build.round1.stderr.log`, `build.round1.exit.json`. The native resource name collision warnings (app_name, page_text_font_size, page_show), router API deprecation warnings, and warning that signing was skipped because signingConfigs was absent are all retained in stderr. Warnings were not treated as compilation errors, and unrelated code was not changed to eliminate them. The CLI indicated that a newer version was available; no upgrade was performed.

## Step 6.3 Actual cold start

Prechecks: CLI 1.3.12 ≥ 1.3.3; the target is an emulator, and an unsigned HAP newly built in this round is available. Under the original emulator exception, login is not checked and no signature is generated.

| Round | Command | Wait | exit | Actual Result |
|---|---|---:|---:|---|
| 1 | `DEVECO_CLI_SMOKE_WAIT_MS=5000 devecocli run --skip-build` | 5000 ms | 0 | `Smoke: PASS` |

The CLI actually selected module `apitest` and device `127.0.0.1:5555` automatically, launched **`com.example.vpharmonyhiagurr04/ApplicationAbility`** after installation, and reported start ability successfully. The actual HarmonyOS bundle is recorded here; it is not incorrectly recorded as the Android package name.

verdict: **PASS**; rounds: 1; smoke fixes: 0; no FAIL_*, SKIPPED_*, or DEPLOY_ERROR occurred. No crash evidence was read or modified, and no unnecessary rerun was performed after PASS.

Evidence: `verify_logs/smoke.round1.stdout.log`, `smoke.round1.stderr.log`, `smoke.round1.exit.json`; preliminary observation summary `smoke.preconditions.json`; machine-readable summary `result.json`.

## Actual changes made by this worker

| File | Changes |
|---|---|
| local.properties | Created the local hwsdk.dir path according to build skill Step 0.3; this file belongs to the build environment and is not protocol or UI business code. |

This worker did not modify `.ets`, resources, module.json5, build-profile.json5, or dependency files. The build itself generated build/, .hvigor/, and other artifacts normally; git was not run, and no commits were fabricated for these generated files.

## Limits of the acceptance checks

- This is a compilation and actual cold-start health check; it did not test all page interactions in this round, complete pixel alignment, or the 1210 public APIs.
- The product detail page still explicitly injects `DeferredApiExecutor`. Actual protocol execution, object references, serialization round trips, network/explicit responses, and actual cancel behavior will be implemented and accepted in the subsequent native business logic phase; this worker did not substitute fixed success results or fake protocol responses.
- Acceptance of the G4 source page, target page, and trigger action is not replaced by whether this Step6 passes; the parent workflow should continue following the Runner nodes.
