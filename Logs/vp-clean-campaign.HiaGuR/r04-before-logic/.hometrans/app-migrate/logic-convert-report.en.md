[Chinese original](logic-convert-report.md) · [English document index](../../../../../DOCUMENTS.en.md)

# VP Migration Report for This Round

Run for this round: run-1796043915641-abc0ac7e-4432-44b5-b3f8-638ca71be99a. Only VP was processed, using the project newly created in this round and device evidence from this round. This report is a stage record, not a Runner completion certificate.

## Build conclusion

The build passed. The report node ran devecocli build on the clean main project according to the original process, with actual exit 0, BUILD SUCCESSFUL, and 0 fixes; artifact: `/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/products/apitest/build/default/outputs/default/apitest-default-unsigned.hap`. build-profile.json5 was unchanged, no commits were added, and the workspace was clean. Log: /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/.hometrans/app-migrate/finalize-build.log.

Business logic was not merged into the main project, which still injects DeferredApiExecutor. Passing the main-project build, Homecheck, and cold-start checks does not demonstrate that real public APIs or in-app protocol interactions passed.

## Business Logic

This run covered 2 specifications, 1 group and 74 scenarios. Of the groups, 0 completed and merged, and 1 failed. Of the specifications, 0 completed and 2 failed. The native completion check returned exit code 3 and reported “all 1 groups failed; no code landed”. All coding chunks were closed and all groups had reached a terminal state.

| Group | Specification | Design | Result |
|---|---|---|---|
| G1 g01-vpapp | so-1 Catalog and search; so-2 Real calls and protocols | SPEC_DESIGN_G1_c1.md；SPEC_DESIGN_G1_c2.md | failed, not merged |

The catalog chunk itself was committed as af54788ce9af2a8d35db8d1a3efbf19ef0e9eb26, but the protocol chunk in the same group returned validation_failure twice. After native content-exhausted, the entire group failed, and the catalog chunk did not land either. Issue records for the two rounds are at /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/.hometrans/spec_group_1/chunk_2/attempt_1/issues.md and attempt_2/issues.md, respectively; self-checks for each Scenario, all actual logs, and exit codes are preserved. The current partial set of 219 Query bindings does not cover the remaining 991 numbered items; request authentication, response dispatch, complete JOSE encryption/decryption, and the main execution and cancellation chain remain incomplete.

The 45 model/Runtime assertions and 24 host key-conversion assertions from this run provide only partial validation and cannot replace an ArkTS build or in-app protocol acceptance testing. The source code that was not wired in is saved at attempt_2/partial-source.zip (10 files, integrity verification passed); failed-group commits are archived at /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/.hometrans/wave_1/failed-G1-commits.bundle. Native failure cleanup removed the worktrees and branches; there was no second run or substitute execution.

Native design validation passed; design mapping check exit 0. Actual write-set audit: audited 0, no landed groups, report /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/.hometrans/wave_1/claim_audit.json; the set of merged groups for B4 was empty, so there is no conclusion that the business review passed. B5 refreshed 0 blocks based on native worker results, total 27, /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/.hometrans/wave_1/docs_refresh.json. Detailed pipeline report: /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/.hometrans/spec_pipeline_report.md.

Original exit 2 from the B2 default permission check: no module.json5 found under the project root. products/apitest was located using this round's build-profile registration, and module.type=entry was verified. The same check_permissions.ts then performed full verification on the same project and wave 1 using the public --entry option, with exit 0; required 0, added 0, missing 0, held 0. The original and recheck logs and exit records are at /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/.hometrans/wave_1/permissions-default.log, permissions-entry.log, and the corresponding exit.json files. No substitute entry point was created, and the scope was not narrowed.

## UI Conversion

This round generated 2 pages: catalog and call details, with 0 failures. The native confirmation records ui_status=ok and manual_follow_ups=11; see /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/.hometrans/app-migrate/checkpoints/ui-batch-reviewed.ok and /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/.hometrans/batch_report.md. This indicates the status of UI-stage artifacts, not that protocol logic has been implemented.

Actual capture in this round covered 2/2 pages and 1/1 transitions. The catalog retains 20 scroll frames, and native capture_audit is DEGRADED(scroll_truncated); no claim is made that scrolling reached the bottom. Call details were verified against actual page screenshots from this run and the source code. Sources: /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/.hometrans/ui_info and /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/.hometrans/utg_explore.

Snapshot restoration: this round's initial state was empty, so native restore-initial cleared application data according to the rules; fresh.tar is a real, restorable snapshot from this round. The stage-end restore-initial operations in round 1 and round 2 both recorded ok; see /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/.hometrans/utg_explore/states.json, cycle_progress.jsonl, and /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/.hometrans/work/capture-parent-review.json.

Capture prerequisites were executed as three independent calls: native detach started fixture_server and returned; a separate d_prereqs check with the same configuration explicitly returned exit 0; then a new call performed the first run_cycle. Service and check logs are preserved; check log: /Volumes/AndroidDev/Logs/vp-clean-campaign.HiaGuR/attempt-04/fixture-check-01.log. After completion, the service was stopped and device reverse mappings were released in the native order.

Static UI checks, the actual build, and cold-start checks passed; 1210 catalog metadata items were verified field by field against their real Android bindings. There is no conclusion that real API execution, network protocols, cryptography, or cancellation behavior passed in-app acceptance testing. The 11 manual follow-up items, original static errors, and records of fixes and reruns are all in the UI report; unverified items were not counted as passed.

## Feature List

The feature lists have been generated: 2 in total, with manifest /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/.hometrans/app-migrate/reqgen/run-20261130-140127/generation/pages/specs.json. This round, G4 was checked against the source page, target page, and triggering action; 1 Scenario associations passed: activity:MainActivity → activity:ApiActivity, triggered by onClick@vpapp/src/main/kotlin/Activities.kt:59, Scenario 6. Report: /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/.hometrans/app-migrate/reqgen/run-20261130-140127/generation/pages/coverage-report.json; this record reflects only the navigation evidence check.

## Module overview

The native scan generated and validated 27 module introduction blocks, preserving all 11 semantic lines in the architecture baseline; commit_module_state succeeded, and design_drift is empty. The business wave's B5 review updated 0 blocks, for a total of 27 blocks. Architectural objectives and actual code completion were recorded separately; planned responsibilities were not treated as evidence of implementation.

## Static and runtime checks

Homecheck passed this native scan using the full rule set: errors 0→0, migration-rule warnings 0→0, with no code changes; 4 original Invalid requestPermissions diagnostics were retained. Report: /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/.hometrans/homecheck/summary.json; the runId matches this campaign.

On emulator 127.0.0.1:5555, com.example.vpharmonyhiagurr04/ApplicationAbility was installed and launched this round, followed by a wait of 5000 ms; Smoke PASS, exit 0, log /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/.hometrans/post-smoke-round1.log. This cold start verifies only that the app remains alive and does not show a blank screen; it does not include real API interactions. The failed protocol groups were not wired, deployed, or accepted.

## Failed steps

- Signing is not configured yet: emulator only, with no requirement for devecocli auth login; signing has not been generated.
- The business logic is not fully implemented: all 1 groups failed; no code landed. The portions already written into the project remain. The unfinished G1 are listed above.

The above comes from the native failure ledger after the last run_start in this round. There are no blocked_acks; no retries of blocked nodes were requested or executed.

The ledger records 2 pages in total.
