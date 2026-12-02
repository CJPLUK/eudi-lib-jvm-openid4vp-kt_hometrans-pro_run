# OpenID4VP migration acceptance report for runs 1–4

[Chinese original](VP迁移验收记录.md) · [English document index](../../DOCUMENTS.en.md)

On November 30, 2026 (London time), HomeTransPro finished run 4 with status `completed_with_failures`. The final HarmonyOS application package (HAP) built successfully and passed the emulator cold-start check. The protocol task exhausted its retries, and the workflow merged 0 of 1 business logic groups. On the device, **0 button tests passed, 4 failed and 5 were blocked** because earlier calls did not return the required results. [HomeTransPro migration report](r04-before-logic/.hometrans/app-migrate/logic-convert-report.en.md) · [Final workflow state](attempt-04/vp-dag/dag-run-state.json) · [Device acceptance results](acceptance/device-r04/results.json)

## Four clean runs

| Run | Outcome and follow-up | Workflow tokens including cached input | Records |
|---|---|---:|---|
| 1 | The architecture check missed the search preference because the Android app used a constant for the key. The app now uses the literal key and defaults to an empty query on first read, matching the UI. The original checker passed on retest. | 7,946,407 | [Log](attempt-01/live.log) · [Usage](attempt-01/token-usage.json) |
| 2 | Snapshot, UI build and navigation checks passed. The protocol worker failed both attempts at self-check, so the group remained unmerged. The default permissions check missed the nested entry module. The inner workflow stopped and the outer workflow remained in `waiting_external`. | 159,471,116 | [Log](attempt-02/live.log) · [Usage](attempt-02/token-usage.json) |
| 3 | The host started UI capture before the local service passed its readiness check. The host was stopped and this run's evidence was excluded from acceptance. | 29,050,901 | [Log](attempt-03/live.log) · [Usage](attempt-03/token-usage.json) |
| 4 | The workflow restarted with a fresh device and output directory. Capture began after the service readiness check passed. The same permissions checker passed with `--entry` pointing to the project's registered entry module. The app still lacked a working protocol executor, and the workflow finished with failures. | 230,704,759 | [Log](attempt-04/live.log) · [Usage](attempt-04/token-usage.json) |

The four runs used **427,173,183 tokens**, comprising 419,454,464 cached input tokens, 7,059,941 uncached input tokens and 658,778 output tokens. Each run counts the migration host and its associated workers once per session. External diagnostics and independent device acceptance tests ran separately.

All four runs used the verified snapshot restoration fix and `DEVECO_HOME=/Applications/DevEco-Studio.app/Contents`. For run 4, the Android source was copied file by file from the corrected project. The new APK passed emulator regression tests before migration. The device was then wiped and cold-started, and a check confirmed that the package and its data were gone. [Tool version and APK digest](attempt-04/setup.json) · [Run 4 device reset verification](attempt-04/device-migration-ready.log)

## Android fixes and regression results

- The catalog search now reads and writes the explicit preference key `catalog/search_query`. It still writes the initial value, restores the search term and saves edits. [App source](../../Projects/eudi-openid4vp-bench/vpapp/src/main/kotlin/Activities.kt) · [Preference documentation recheck](attempt-02/compatibility-check/confirmed.json)
- For public API `#246`, reflection had turned a nonempty public key set into an empty one. The app now uses Nimbus to parse a standard `JWKSet`. Replaying the same input on the device returned a `PreregisteredClient` with the public key intact. The previous result was `JWKSet cannot be empty`. A new device test calls `#246`, `#256`, `#383`, `#421` and `#245` to configure a trusted client and submit requests. It checks the parsed result for a trusted signature and the rejection reason for an untrusted signature. [Parsing fix](../../Projects/eudi-openid4vp-bench/vpapp/src/main/kotlin/Runtime.kt) · [Device evidence by test](source-diagnosis/fixed-device-summary.json)
- After the fixes, the Android project passed **1,210/1,210** public API checks, **1,348/1,348** JVM tests and **6/6** device tests. Protocol library coverage reached 87.72% of lines and 69.16% of branches. [Full regression log](source-diagnosis/original-after-full-regression.log) · [Device regression results for the clean APK](attempt-04/device-regression.json)

## UI capture and G4 navigation check

Run 4 captured 2/2 Android pages and 1/1 navigation transitions. `fresh.tar` contained `shared_prefs/catalog.xml`. The clean device started with no app data, so both native `restore-initial` operations cleared the data to restore that empty state and passed. Capture stopped after 20 frames of the long catalog. The remaining entries came from the Android source. The UI report lists visual and scrolling checks still outstanding. Independent tests on the HarmonyOS emulator exercised search, navigation to the detail page, JSON editing and the Run button. [Capture report](r04-before-logic/.hometrans/utg_explore/report.md) · [Snapshot record](r04-before-logic/.hometrans/utg_explore/states.json) · [UI report](r04-before-logic/.hometrans/batch_report.en.md)

Run 4 published 2 specifications covering 7 catalog scenarios and 67 API invocation and protocol scenarios. In scenario 6, G4 verified the transition from `MainActivity` to `ApiActivity` and the click handler at `Activities.kt:59`. HomeTransPro included the G4 evidence and conclusion in its migration report. [Navigation audit](r04-before-logic/.hometrans/app-migrate/reqgen/run-20261130-140127/generation/pages/coverage-report.json) · [HomeTransPro report](r04-before-logic/.hometrans/app-migrate/logic-convert-report.en.md)

## Protocol acceptance

After two attempts, the HomeTransPro worker had generated 219 partial API bindings in the isolated workspace. The other 991 API IDs still lacked implementations. The worker passed 45 model or runtime assertions and 24 host-side key conversion assertions. The failure archive contains 10 partial source files. The entire business logic group remained unmerged, so the final HAP still used `DeferredApiExecutor`.

End-to-end implementations were incomplete for signed request authentication, response dispatch, JOSE encryption and decryption, and cancellation. The workflow recorded package signing as a separate failure and generated only an unsigned HAP for emulator testing. The local HAP path was `Logs/vp-clean-campaign.HiaGuR/r04-before-logic/.hometrans/final_build/apitest-default-unsigned.hap`. [Protocol self-check](r04-before-logic/.hometrans/spec_group_1/chunk_2/attempt_2/issues.en.md) · [Partial source archive](r04-before-logic/.hometrans/spec_group_1/chunk_2/attempt_2/partial-source.zip)

| Button test in the final HAP | Device observation | Outcome |
|---|---|---|
| `#947` valid nested DCQL query | The app reported that the public API implementation was unavailable. It returned neither the encoded query nor the round-trip result. | Failed |
| `#947` unknown credential reference | The app showed the same message and omitted the unknown credential ID. | Failed |
| `#947` invalid JSON | The app rejected the input with `Unexpected Text in JSON: Invalid Token`. The Android assertion expected `Unexpected JSON token`. | Failed |
| `#246` valid ES256 public key set | The app reported that the public API implementation was unavailable and returned no trusted client reference. | Failed |
| `#256`, `#383`, `#421` and both trusted and untrusted signatures in `#245` | Prerequisite calls failed to create the client, configuration and wallet. All five tests were blocked before submission. | Blocked |

The tests ran against this run's foreground app on the HarmonyOS emulator at `127.0.0.1:5555`. Each of the four submitted inputs was read back and checked character by character before the button was pressed. The archive includes commands, results and screenshots. The HAP SHA-256 digest was `70324a9b1f00026ba73ad46c7e27db3bb76d491ede9af296d493d5173c26ef79`. [Device commands](acceptance/device-r04/commands.jsonl) · [Four failed and five blocked tests](acceptance/device-r04/results.json) · [HAP verification](acceptance/device-r04/provenance.json)

All 1,210 numbered library calls in the original Android app have executable bindings. The remaining gaps are in the HarmonyOS executor and protocol implementation. Completing acceptance requires implementing and connecting the API calls and protocol behavior on HarmonyOS, or extending HomeTransPro's support for JVM protocol libraries. At the end of run 4, there was no further verified Android fix to include in a clean rerun with the same inputs. [Android bindings](../../Projects/eudi-openid4vp-bench/api/openid4vp/bindings.json) · [HarmonyOS implementation gaps](r04-before-logic/.hometrans/spec_group_1/chunk_2/attempt_2/closure-iteration-3.json)
