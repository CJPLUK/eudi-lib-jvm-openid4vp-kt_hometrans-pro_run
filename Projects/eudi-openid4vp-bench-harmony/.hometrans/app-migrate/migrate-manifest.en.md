[Chinese original](migrate-manifest.md) · [English document index](../../../../DOCUMENTS.en.md)

# Migration Manifest

- Android: /Volumes/AndroidDev/Projects/eudi-openid4vp-bench
- HarmonyOS: /Volumes/AndroidDev/Projects/eudi-openid4vp-bench-harmony
- APK: /Volumes/AndroidDev/Projects/eudi-openid4vp-bench/vpapp/build/outputs/apk/debug/vpapp-debug.apk
- app_module=:vpapp; adb_serial=emulator-5556
- profile=full; interaction_mode=auto; interactive_gates=
- reuse_all=false, all REUSE_* values are false; no explicit specs_json; SPEC_ENGINE=page-specgen
- engine_mode=auto; wave_width=10; max_scenarios_per_chunk=32; spec_concurrency=8
- The four external issuance operations remain paused; only the specified application is being processed.
- Authoritative workflow: /Users/local-user/.codex/skills/a2h-app-migrate/references/workflow.yaml

# Environment preflight checks (a2h-app-migrate)

### Path

| Check | Resolved Value | Status | Notes |
|--------|--------|------|------|
| ANDROID | `/Volumes/AndroidDev/Projects/eudi-openid4vp-bench` | ✅ | Gradle project root; applicationId=eu.eudi.bench.openid4vp; rootProject=eudi-openid4vp-bench |
| HMOS | `/Volumes/AndroidDev/Projects/eudi-openid4vp-bench-harmony` | ⚠️ | directory does not exist; discover.arch will scaffold it (new-project mode) |
| WORK | `/Volumes/AndroidDev/Projects/eudi-openid4vp-bench-harmony/.hometrans/app-migrate` | ✅ | writable (probed at existing ancestor /Volumes/AndroidDev/Projects; target directory not created); ⚠ new-project mode: this directory is created after discover.arch creates the shell; holds UTG/REQ/SPEC pipeline outputs |
| PAGES_JSON | `/Volumes/AndroidDev/Projects/eudi-openid4vp-bench-harmony/.hometrans/ui_info/pages.json` | ⏳ | to be produced by ui.batch Step 3.3 (default ${UI_INFO_ROOT}/pages.json) |
| SPECS_JSON | `/Volumes/AndroidDev/Projects/eudi-openid4vp-bench-harmony/.hometrans/app-migrate/reqgen/<run-id>/generation/pages/specs.json` | ⏳ | to be produced by enrich.spec_gen (default ${SPEC_DIR}/specs.json) |

### Toolchain and configuration

| Check | Resolved Value | Status | Notes |
|--------|--------|------|------|
| INTERACTION_MODE | `auto` | ✅ | auto: all gates auto-confirmed (INTERACTIVE_GATES forced empty) |
| Node.js | `/opt/homebrew/bin/node` | ✅ | v24.19.0 |
| npm | `/opt/homebrew/bin/npm` | ✅ | 11.17.0 |
| git | `/opt/homebrew/bin/git` | ✅ | git version 2.54.0 |
| HMOS git repo root | `/Volumes/AndroidDev/Projects/eudi-openid4vp-bench-harmony` | ⏳ | HMOS does not exist yet; discover.arch runs git init when it creates the shell |
| devecocli | `/Volumes/AndroidDev/Tooling/global/bin/devecocli` | ✅ | 1.3.12 |
| devecocli docs | `devecocli docs search` | ✅ | local doc index available |
| homegraph | `/Volumes/AndroidDev/Tooling/global/bin/homegraph` | ✅ | 1.6.4 |
| homecheck (a2h-spec-design-pipeline static check ≥ 2.0.0-next.0) | `/Volumes/AndroidDev/Tooling/global/bin/homecheck` | ✅ | homecheck 2.0.0; rule sets @arkui-semantic-correctness / @correctness available |
| DEVECO_HOME | `/Applications/DevEco-Studio.app/Contents` | ✅ | DevEco directory layout OK (env:DEVECO_HOME) |
| hdc device | `/Applications/DevEco-Studio.app/Contents/sdk/default/openharmony/toolchains/hdc` | ✅ | 1 HarmonyOS emulator(s) |
| emulator network | `hdc -t 127.0.0.1:5555 shell ping` | ✅ | 127.0.0.1:5555 can reach the public network (223.5.5.5 replied) |
| SOURCE_KIND | `android` | ✅ | Android Gradle |
| APP_MODULE | `:vpapp` | ✅ | specified by the user |
| APK_PATH | `/Volumes/AndroidDev/Projects/eudi-openid4vp-bench/vpapp/build/outputs/apk/debug/vpapp-debug.apk` | ✅ | APK readable (24.1 MB) |
| SKILLS_ROOT | `/Users/local-user/.codex/skills` | ✅ | contains the 12 leaf skills needed this round |
| adb device | `/Volumes/AndroidDev/SDK/platform-tools/adb` | ✅ | emulator-5556 (1 online; adb from PATH) |
| aapt | `/Volumes/AndroidDev/SDK/build-tools/36.0.0/aapt` | ✅ | ui.batch Step 3.2 reads the package name / launch Activity (dump badging) |

## Completed Nodes

bootstrap exit 0, PREFLIGHT_VARS parsed successfully: hmos_mode=scaffold_new, serialize_discover=true, defer_work_creation=true, app_module=:vpapp, source_kind=android, deveco_home=/Applications/DevEco-Studio.app/Contents, adb_path=/Volumes/AndroidDev/SDK/platform-tools/adb, adb_serial=emulator-5556, profile=full, engine_mode=auto, wave_width=10, max_scenarios_per_chunk=32, spec_concurrency=8, spec_engine=page-specgen, interaction_mode=auto, interactive_gates="".
Environment image-reading probe: a one-off native subagent identified 5955; verify returned image_read=true / code matched, and cleanup returned removed=true, left=null. The conclusion was not passed to the UI leaf.

discover.android_index native script: {"ok":true,"actions":["sync"],"state":"complete","files":98}; --check exit 0. The source index synchronized in this run was used here, rather than previous migration artifacts.

discover.arch created a new project shell using router=generate. All five groups of native evidence workers returned success; BenchCatalog / ProtocolFoundation documented the index's same-name edges and body truncation limitations, and supplemented them through read-only source inspection. HomeGraph artifact validation: 0 errors / 0 warnings; after the initial tree syntax validation of the architecture documents failed, corrections were made according to the contract, and final architecture and data validation both reported 0 errors / 0 warnings; scaffold exit 0, four-module structure validation passed.
G10 The initial devecocli run build reported BUILD SUCCESSFUL; installation failed with the original message code:9568267 / error: install entry already exist. Recovery used the native run --uninstall option as permitted, uninstalling only the specified bundle com.example.eudiopenid4vpbenchharmony and then reinstalling this run's HAP. devecocli run --skip-build --uninstall exited with 0; the original result was Smoke: PASS (5000ms). No old HAP on the device was reused.
G11 Cleanup followed the original script, deleting arch_generate intermediate artifacts and retaining the three official documents; check_arch_done exited with 0, done=true. After cleanup, the intermediate artifacts cannot be revalidated or checked for staleness after incremental changes; the scope/android_inspection evidence was deleted as specified by the original process.


## Page Relationships and UI Conversion

discover.utg_static: check exited with 0, phase=complete, llm_stages=applied; all 10 Phase B stages had no failures and no stale results, sanity=[]; 2 activity nodes and 1 startActivity-explicit edges; 2 view_interactions reviewed (navigation 1 / action 1), unresolved=0; 1 nl_hints passed hint_check. The 1 edges in the structural audit lacked literal on-screen labels and were supplemented with first-row natural-language hints backed by source evidence; no non-entry orphans. activity_widgets reported no_source=2, widgets=0; ui_elements reported gaps=2, display_texts=0. These are limitations of the original scan; complete visual/interaction coverage is not claimed. Static source analysis cannot verify runtime controls or continuous parameter combinations.

The review.arch auto checkpoint was written; discover.utg_snapshot assert-ready passed, ensure returned copied, and the contract digest is 29a2e1905fd41b0f48ea4e77b19b24a9ae84e2738f97775f3847872e91807937. The frozen directory is available only for spec reads.

ui.batch: failed (soft_continue). state_doc.mjs check exited with 1; 3 official state management documentation paths could not be resolved, with the original causes recorded in ../work/ui-env-failure.md. The official documentation mapping script was not modified, and no gate was bypassed. Accepting missing documentation paths in the original process requires an explicit user choice; auto has no safe default, so the leaf ended with ok:false under policy.leaf_questions. Resource conversion, page capture, page conversion, and this stage's build/acceptance checks were not run; no batch_report was fabricated. review.ui_batch wrote a ui_status=failed checkpoint using --upstream-failed --write-confirmed --confirmed-by auto, allowing the subsequent logic chain to continue.

enrich.spec_gen: new run /reqgen/run-20261126-182504; page-specgen prepare exited with 0, plan_version=p-b75daf04; rearm followed the entry contract; one group, g01-vpapp, was dispatched through claim→native background agent→confirm as attempt 1.

## Final Feature List Status and Business Logic Startup

page-specgen group g01-vpapp failed after 3 native attempts. Final original cause: G4: edge activity:ApiActivity: No Chinese claim token derivable for edge "activity:ApiActivity" (label: "activity:ApiActivity", stem: "Api"). Attempt 1 also had a worker interaction coverage format error, which was corrected in subsequent attempts; no gates, static nodes, or source code were modified to bypass the issue. Pre/post behavior audits were completed for all attempts; final submitted=0. After watchdog complete, a full event/invalid/error drain and an exact complete-stop check were performed; native finalize exited with 0 and published 2 SPECs with known gaps, completeness=incomplete-known, delivery_status=failed, incomplete={"failedShards":["g01-vpapp"],"unresolvedReasonCodes":["group-failed"]}. Under the workflow, enrich.spec_gen reached the done terminal state (successful publication does not mean the quality gate passed); review.spec_gen automatically acknowledged the gaps and continued downstream.

enrich.module_docs: the native scanner project-source selected 24 modules; target HomeGraph init/index succeeded, and only template source code currently exists. Current code semantics were generated file by file according to the scanner, retaining the target architecture tree, type markers, and unimplemented directories, and adding 3 current source directories. commit_module_state state_committed=true, check_module_docs_done done=true. No business code was implemented here.

All dependencies of barrier.l2_enrich reached terminal states. adopt.signing: check_signing configs=[], hdc showed only 127.0.0.1:5555, and the original auth status was Not logged in; failed was recorded under soft_continue with 「仅模拟器，不要求 devecocli auth login；签名未生成」 (“Emulator only; devecocli auth login is not required; signing was not generated”). No external issuance was performed. adopt.specs_json assert-ready succeeded, freezing this run's pages/specs.json for adoption.

logic.spec_pipeline: native plan_groups=1 group / 2 specs / 57 scenarios / 2 chunks (5, 52, with the latter atomic oversized); all resolve_wiring framework/abilities/database/routes were 0, retaining the original classification rules. I2 Both independent documentation probes succeeded, state_docs_mode=available, api_docs_mode=available; Homecheck, the rule set, and the SDK were available. I3 Native git_baseline committed the new shell baseline as b9d24f3a688e9d9d5898764cff3929f860b80cc7. Dependencies for wave 1 were ready; F0 was skipped natively because members<2; isolated worktree g1r0 was created, and index and design inputs were staged successfully. chunk:g1c1 was dispatched through claim→intent→native Agent→confirm, dispatch runId=r-12ef73. Wave records are located at .hometrans/wave_1/wave-log.md.

## Final Terminal Status

All orchestration nodes have recorded terminal states. UI and signing soft_failed; after three failures of native SPEC G4, publication proceeded with gaps under the contract. The business pipeline completed all recovery within budget, B3/B5, Homecheck, cold start, and Finalization, but the native check reported exit3: all 1 groups failed; no code landed (0/2 specs, 0/1 groups completed). The final root cleanup reran the fallback build under the original rules: SUCCESS / exit0 / 0 fixes / git clean, with only the template project present. There was no workflow-level hard_stop, no business code was merged, and no active dispatches or background wakers remained; all four external issuance operations remain paused.

Final report: logic-convert-report.md. Last build: final-build/build-fix-report.md; raw log: final-build/build_attempt_1.log; HAP: final-build/bench-default-unsigned.hap. Homecheck: ../homecheck/summary.json; cold start: pipeline-smoke-output.log; business acceptance: ../spec_pipeline_state.json and ../spec-pipeline-report.md. Detailed original failure causes and gaps are all included in the final report.
