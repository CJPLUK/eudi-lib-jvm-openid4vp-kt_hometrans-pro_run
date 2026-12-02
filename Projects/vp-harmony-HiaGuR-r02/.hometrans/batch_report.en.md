[Chinese original](batch_report.md) · [English document index](../../../DOCUMENTS.en.md)

# VP UI Conversion Report (This Run)

run_id for this run: run-1796037375847-8e060b71-8721-4232-ac30-83e6b23f651d. VP only, with a newly created project; no artifacts from the previous run were copied.
Android: /Volumes/AndroidDev/Projects/vp-android-HiaGuR-r02
Harmony: /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02
APK: /Volumes/AndroidDev/Projects/vp-android-HiaGuR-r02/vpapp/build/outputs/apk/debug/vpapp-debug.apk

## Overall coverage table

{
  "static_nodes": 2,
  "pages_captured": 2,
  "pages_tree_only": 0,
  "pages_capture_rejected": 0,
  "pages_capture_unverified": 0,
  "pages_scroll_gap": 0,
  "pages_scroll_degraded": 1,
  "pages_source_only": 0,
  "attached": 0,
  "skipped": 0,
  "page_dirs_total": 2,
  "stale_source_only_removed": 0,
  "placement": "complete",
  "groups": 2,
  "entry_node": "activity:MainActivity",
  "groups_by_class": {
    "host-chain": 1,
    "serial": 0,
    "self-contained": 1
  },
  "groups_by_stage": {
    "0": 1,
    "1": 1,
    "2": 0
  },
  "group_warnings": 0
}

Static nodes 2 correspond individually to the following two rows; skip rows 0, subordinate nodes 0. Entry activity:MainActivity; no warning groups, no group splitting required, and no after dependency chain. Both groups are placed in features/apiworkbench according to the architecture, and the product HAP handles the Ability and routing. captured2, pixel acceptance 2, rejected0, tree-only0; capture_audit exit0 but DEGRADED: 20 MainActivity scrolling frames were truncated; complete scrolling coverage is not claimed.

## Per-page results

| group | Static page | Catalog | tier | status | output | summary |
|---|---|---|---|---|---|---|
| G001 | activity:MainActivity | page_0001_MainActivity | captured | done | ["features/apiworkbench/src/main/ets/model/ApiCatalogModel.ets","features/apiworkbench/src/main/ets/pages/MainPage.ets","features/apiworkbench/src/main/ets/viewmodel/MainViewModel.ets"] | phase5 blocking 0 |
| G002 | activity:ApiActivity | page_0002_ApiActivity | captured | done | ["features/apiworkbench/src/main/ets/pages/ApiPage.ets","features/apiworkbench/src/main/ets/viewmodel/ApiViewModel.ets"] | phase5 blocking 0 |

Group evidence: /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02/.hometrans/queue_logs/G001.report.md, G002.report.md. Both groups completed two actual rounds of Phase5; round 2 required zero changes. The parent mechanically rechecked group_pass blocking0 and committed 0adabe54 and 5724bcd5 respectively. The parent read the reports and code and checked source lines and formulas; there is no parent-reconstructed evidence. Wiring commit a3ee11c; build root-container fix 9b6aaca.

## Build status

- Project-wide static check: 8 ETS/4 modules, final GATE0, CANDIDATES0, orphan-component0; the parent reran it with the same results.
- Actual build SUCCESS: the 10905210 root-container error on attempt 1 was located and fixed, and attempt 2 passed; the unsigned HAP was installed only on HarmonyOS emulator 127.0.0.1:5555.
- Cold-start Smoke PASS, 5000ms, 1 rounds; see /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02/.hometrans/work/verify-smoke.log. A successful build does not mean protocol implementation acceptance has passed.
- The parent checked all modified/untracked ETS files since wiring (27 files): phase5_check blocking0; MainPage, modified since verify, was checked again: blocking0. The fullsize-container candidate is the root interactive Column of MainCatalogView, with no Stack overlay; the report already contains interaction evidence. The batch-level hit from the local scan was rechecked using project-wide static orphan0; the local output was not concealed.
- The build WARN about duplicate app_name/page_text_font_size/page_show resource names remains in verify-build-2.log and was not hidden.

## Actual interactions and state restoration in this round

Android this round /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02/.hometrans/utg_explore/report.md: 2/2 static pages and 1/1 static edges confirmed; tasks 1, atomic actions24, observations25. The actual source/target/action_chain for catalog→click API entry→ApiActivity is in events.jsonl edge_mapping; no external explorer was used. cycle finished=true, round2, skipped=[r2:A-D: later rounds run direct launch only], failed_phases=[].

The initial Android state was unlaunched with empty data, initial.empty=true, archive=null; fresh.tar is the actual first-launch snapshot from this round. The states.json timeline contains two restore-initial (empty: cleared) events, ultimately restoring the initial empty data; no claim is made that a nonexistent initial.tar was restored. Snapshot and restoration evidence is in /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02/.hometrans/utg_explore/states.json, snapshots/, cycle_progress.jsonl, and /Volumes/AndroidDev/Logs/vp-clean-campaign.HiaGuR/attempt-02/vp-capture-evidence.json.

Actual HarmonyOS interactions in this round: MainPage with empty search 1210/1210→enter openid4vp_144→1 matching entries→tap id=openid4vp_144→ApiPage with the same title, signature, source:488, {}→actually edit JSON→tap Run→actual missing-executor error→Back to the filtered catalog→clear search to restore 1210/1210. The detailed table and every screenshot/component tree/action log are in /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02/.hometrans/work/verify.report.md; the parent opened verify-run-visible.png and confirmed that it actually displays the call failure and the not-integrated error.

This is not the gate conclusion for subsequent SPEC G4; this node did not run G4. Actual protocol implementation and acceptance await the native business node; completion cannot be inferred from the UI, build, or Smoke.

## Manual Follow-up TODOs

1. Visuals were not calibrated: the target detail page's long title occupies 2 lines versus 3 lines in the source, and the run button visually displays “运行 …” (“Run …”); body text wrapping/line height, shadows, and IME appearance have not been determined to match completely. Only the 144 detail page was actually operated; the 1210 items were not checked individually. See verify.report.md, verify-detail.png, and verify-run-visible.png.
2. MainActivity source scrolling was truncated at 20 frames (capture_audit.scroll_degraded1, hard-gap0): the captured frames are genuine; subsequent entries were converted using the complete 1210 catalog and source row template. No claim is made of pixel-by-pixel verification of the entire catalog.
3. Wiring for the subsequent native business node: G001#3, G002#2 deferred:logic.spec_pipeline. ApiExecutionPort is not yet installed; the observed error was “公开 API 执行器尚未接入” (“The public API executor has not yet been integrated”). Serializer round trips, object references, real networking, protocol success/failure, and the 30-second timeout have not passed acceptance; catalog metadata or fixed success values must never substitute for the actual implementation chain.
4. Resource documentation audit gaps: non-image inventory/bindings assets are missing from the mapping audit rows, drawable icons are classified as mipmap, the fixed PNG wording does not match the actual SVG, and the generation timestamp is missing. Actual assets remain unchanged, and the SVG fidelity and identity gates passed; the documentation contract is not claimed to be fully complete. See /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02/.hometrans/work/resources.report.md.
5. Static layout extraction limitations: the widget count for the code-built UI is 0, and group_pack did not automatically locate member files; the worker actually read source files including Activities.kt/Catalog.kt/Runtime.kt and cited real evidence, without modifying the tools to fill the gaps.

deferred_human.json items=[]; dynamic_only0, foreign_tree_captures0; no pages blocked by tree screenshots, no blank pages, and no unwired UI entry points. The draw_coverage degraded output is preserved verbatim: (none).

## Host and cleanup

PARADIGM=V2, STATE_DOCS check succeeded for 29keys. This UI node independently probed image_read again and obtained true from code matched, without reusing bootstrap; the worker read the screenshots frame by frame. host_env reported unknown/enable; auto mode did not restart or modify the host configuration. Continuation used this session’s native subtasks, ledger, and completion files, with no shell worker masquerading as a skill.

Following the Step7 order, first stopped run_cycle (exited), then stopped fixture_server (stopped), released port 62928 (the emulator had no adb reverse), and then wrote this report. No background fixture service remains.
