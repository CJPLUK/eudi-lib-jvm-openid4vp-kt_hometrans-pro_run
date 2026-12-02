# OpenID4VP business logic rerun and failure analysis

[Chinese original](VP业务重跑记录.md) · [English document index](../../../DOCUMENTS.en.md)

On December 2, 2026, HomeTransPro resumed at `logic.spec_pipeline` and reused the architecture, UI, specifications and module descriptions verified by the standard workflow. It used the corrected snapshot restoration code and DevEco Studio at `/Applications/DevEco-Studio.app/Contents`. A full backup preserved the run 4 project. Business logic development took place in an isolated workspace. An external monitor tracked file changes with read-only access. OpenID4VCI and external issuance were outside the scope of this run. All times below are London time.

## Why the protocol coding task failed

The worker completed the 7 catalog scenarios in the isolated workspace and created commit `3504bfd`. The protocol task covered all 67 scenarios in a single specification. **On both attempts, the worker began the three-round self-check with major protocol features still missing.** The second attempt added substantial functionality, but the last two rounds mainly corrected individual behaviors and test inputs. JWE, the full set of client trust checks and certificate policies remained incomplete. The counts below refer to scenarios. A single scenario can cover multiple APIs.

| Attempt | Start times for self-check rounds 1 / 2 / 3 | Unresolved scenarios by round | What changed |
|---|---|---|---|
| First | 12:29:57 / 12:32:23 / 12:34:18 | 47 / 47 / 47 | The worker began self-checks after implementing construction and encoding for 19 query and path types, along with object references. In round 3, scenario 27 passed the code check and scenario 67 changed to a failure. |
| Retry | 13:39:19 / 13:45:05 / 13:48:22 | 22 / 22 / 22 | The worker added 96 data types, HTTP, cancellation, signature verification for preregistered clients and unencrypted responses. In round 3, scenario 62 passed the code check and scenario 45 changed to a failure. |

The retry ended at 13:51:35. **50 host-side assertions passed.** For 45 scenarios, the worker found no gaps when checking the code paths. Device verification of those paths was still outstanding. The other 22 scenarios are listed below.

The worker reported `validation_failure`. The scheduler closed the protocol task with reason `content-exhausted`. The catalog and protocol changes had to merge as one group, so 0 of 1 business logic groups reached the main project.

In the isolated workspace, the worker kept the old executor class name and routed calls by operation name through `PublicRuntime`. Neither the count of static API IDs nor the number of references to the old class name can establish API coverage. This run produced no verifiable pass rate for individual API calls.

| Scenario IDs | Unresolved issues at the final check |
|---|---|
| 1, 9, 10, 12, 13, 14, 39, 41, 45, 67 | Incomplete implementation or verification of public API behavior, serialization, overloads, callbacks, 64-bit values, nesting limits and error propagation |
| 20, 32, 33, 35, 36, 37 | Request decryption, ephemeral keys, encryption of responses and errors, and public key usability |
| 22, 23, 26, 64, 65, 66 | Multiple signatures, client trust checks, X.509, DID, verifier attestation and registration certificate policies |

Scenario 36 maps all client ID prefix errors to `invalid_client` in the specification. Android returns `invalid_request` for `InvalidClientIdPrefix` and `invalid_client` for `UnsupportedClientIdPrefix` and `InvalidClientId`. The scenario also lacks encrypted error handling. [Specification](evidence/chunk_2_spec.en.md) · [Android source](../../../Projects/vp-android-HiaGuR-r04/openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationRequestErrorCode.kt)

[All 67 scenarios by round](scenario-review.en.csv) · [First attempt](evidence/attempt_1/progress.en.md) · [Retry](evidence/attempt_2/progress.en.md) · [Reasons for each of the 22 failures](evidence/attempt_2/issues.en.md) · [15 unmerged source files](protocol-before-final-review.zip)

## Incidents during the rerun

- In run 5, the default directory path contained a placeholder, so specification preflight check 3 failed. The same checker passed when given the original run directory explicitly. [Preflight record](../logic-05/precheck-01/vp-runner-start.json)
- The run 5 host mistakenly added `--new-run` when initializing task dispatch. This archived the newly created progress file. Reading it from the original path returned `ENOENT`. Coding had yet to begin. The host was stopped and the workflow remained in `waiting_external`. Run 6 used an independent copy of the run 4 backup, set `FROM_NODE` and `RUN_DIR` explicitly and used plain `init` for dispatch. [Incident record](../logic-05/host-incident.json)
- In run 6, the connection to the model repeatedly dropped starting at 12:52. At 13:32, the scheduler found that the task's heartbeat had expired. The host reported that it had missed a heartbeat before reconciling task status. The worker continued, and the workflow accepted its late failure report. The scheduler closed the task because it had exhausted its implementation attempts.
- The first attempt misinterpreted how Android handles `Any`. During the retry, the worker constructed a failure result incorrectly, then reused an HTTP request to test the DC API and omitted the `dc_api` response mode. The host-side assertions passed after the test inputs were corrected. A character encoding error interrupted report generation. The worker rewrote the report and preserved the original error.
- The default permissions check missed the nested entry module. The same checker passed when its `--entry` argument pointed to the module registered in the project. Only an emulator was available and HAP signing was unconfigured. The workflow recorded the signing node as failed and continued.

[Live log](live.log) · [File changes sampled every 3 seconds](timeline.jsonl) · [Raw task events](workflow.jsonl) · [Host events](host-events.jsonl)

## Acceptance tests on the final application

HomeTransPro finished at 14:00:37 with status `completed_with_failures`. The main project remained at baseline `12e0fc0` and passed Homecheck, compilation and the HarmonyOS emulator cold-start check. After the workflow ended, the existing button tests ran against the package installed for this run. The test driver clicked the buttons in the foreground app and saved the inputs, outputs and screenshots.

| Test | Observed result |
|---|---|
| `#947` valid DCQL query and unknown credential ID, `#246` valid ES256 public key set | All three calls reached the placeholder executor and failed at line 23 of `ApiCall.ets` in the main project. |
| `#947` invalid JSON | The app rejected the input, but the error message differed from the one required by the Android assertion. |
| `#256`, `#383`, `#421` and the valid and invalid signature tests for `#245` | `#246` returned no object reference, blocking all five tests. |

[HomeTransPro report](evidence/native-report.en.md) · [Cold-start log](evidence/smoke.log) · [Final workflow state](vp-dag/dag-run-state.json) · [Device results](device-results/results.json) · [HAP fingerprint](device-results/provenance.json)

## Workflow token usage

Each host and child session counts once. Cached tokens are part of the input. The totals exclude external analysis and button acceptance tests. The initial path preflight ran without a model session.

| Run | Uncached input | Cached input | Output | Total |
|---|---:|---:|---:|---:|
| [Run 5](../logic-05/token-usage.json) | 137,577 | 2,302,336 | 8,971 | 2,448,884 |
| [Run 6](token-usage.json) | 828,971 | 80,694,656 | 156,216 | 81,679,843 |
| Total | 966,548 | 82,996,992 | 165,187 | 84,128,727 |
