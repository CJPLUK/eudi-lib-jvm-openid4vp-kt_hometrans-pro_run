[Chinese original](verify.md) · [English document index](../../../../../DOCUMENTS.en.md)

# UI verify
Use restored local skills exactly. Tools and Android source read only; no git, no subagents. You own verification fixes only, not alone, do not revert others.
harmony_project_dir=/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02
android_project_dir=/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r02
ui_module=products/vpworkbench
ALL_MODULES=products/vpworkbench,features/apiworkbench,features/presentationprotocol,common/runtimeservices
DEVECO_HOME=/Applications/DevEco-Studio.app/Contents
ADB_SERIAL=emulator-5680
ADB_PATH=/Volumes/AndroidDev/Logs/vp-clean-campaign.HiaGuR/attempt-02/device-bin/adb
ui_info_root=/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02/.hometrans/ui_info
image_read=true fresh campaign probe. PARADIGM=V2 STATE_DOCS=available.
Write report /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02/.hometrans/work/verify.report.md with true GATE/static/build/smoke/evidence and edited files. Read a2h-fix-build-errors/SKILL.md and a2h-coldstart-smoke-gate/SKILL.md from /Volumes/AndroidDev/Projects/HomeTransPro-vp-restore-AEmbyC/skills. Do not edit those tools.
User acceptance requires actual interactions: after install/coldstart, verify real Harmony UI search, select an actual API row, check matching id/title/parameters and JSON editing, navigate back; record actual target screenshots/logs and compare Android references. Use documented CLI/device controls; no source-data fake evidence. A missing protocol execution binding at this UI phase is an explicit pending business-stage request, never protocol success. No tests claiming actual API works before implementation. If interaction tooling cannot verify something, clearly record unverified. Preserve VP only.
## Step 6 — Static Check, Build, Smoke Gate

**Steps 6.1–6.3 run in one background sub-agent (Step 0.1), dispatched after the Step 5.5 gate passes and the wiring is committed.** The parent writes `${harmony_project_dir}/.hometrans/work/prompts/verify.md` with this whole Step 6 section, `harmony_project_dir`, `android_project_dir`, `ui_module`, `ALL_MODULES`, `DEVECO_HOME`, `ADB_SERIAL` / `ADB_PATH` and `ui_info_root`, and dispatches it the way Step 2 is dispatched: "Read `<that file>` and follow it fully. When done, write your full report to `${harmony_project_dir}/.hometrans/work/verify.report.md` and reply with one line `DONE verify`." The agent itself runs the `a2h-fix-build-errors` and `a2h-coldstart-smoke-gate` skills (neither dispatches sub-agents). It never asks the user. A login in the smoke gate comes back as its `DEPLOY_ERROR` with the instruction. Where `a2h-fix-build-errors` would ask (no DevEco path resolves, `devecocli` is not on PATH), the agent stops, writes `BLOCKED: <the human step>` at the top of the report and ends; the parent relays that step to the user and resumes the agent once it is done. The prompt forbids `git` and dispatching sub-agents. The report carries, for Step 7: the 6.1 `[GATE]` count of the last run and every `[CANDIDATES]` item reviewed but deliberately not fixed, with the reason; the 6.2 outcome; the 6.3 verdict with evidence path; and every file edited.

**Join** on the report file, as in Step 2. Then the parent re-runs the 6.1 command once (it takes under a second); a non-zero `[GATE]` means the agent's report is wrong, so resume the agent in its own session with that output. The parent also runs `phase5_check.mjs --files` on every file `git status --porcelain` shows since the wiring commit (`blocking` 0), for the same reason as in 5.5. The parent commits the agent's fixes and writes Step 7 from the report.

### Step 6.1 — Static check (no device, no build, under a second)

```
node ./scripts/arkts_static_check.ts \
    --ets "<harmony_project_dir>/entry/src/main/ets" \
    --ets "<harmony_project_dir>/features/*/src/main/ets" \
    --ets "<harmony_project_dir>/common/*/src/main/ets" \
    --ets "<harmony_project_dir>/products/*/src/main/ets" \
    --resources "<harmony_project_dir>/entry/src/main/resources" \
    --resources "<harmony_project_dir>/features/*/src/main/resources" \
    --resources "<harmony_project_dir>/common/*/src/main/resources" \
    --resources "<harmony_project_dir>/products/*/src/main/resources" \
    --android <android_project_dir> \
    --sdk "<DevEco SDK dir, e.g. E:/DevEco Studio/sdk>"
```

- **`--sdk`** (or `DEVECO_SDK_HOME`) enables `request-permission-schema`: every `module.json5` `requestPermissions` entry must name a permission in the SDK's own `PermissionDefinitions.json`, and a `user_grant` one must carry `reason` and `usedScene`. A miss fails PreBuild with `00303218 Configuration Error`, which does not name the permission. Grant modes come from the SDK, never from memory; without an SDK the rule is skipped.
- **Re-run 6.1 after every Step 6.2 fix round that edits `.ets` or `module.json5`.** Build fixes reintroduce GATE defects the compiler accepts (orphaned components, shadowed attributes); the build passing is not the static check passing.
- **Wildcards.** `--ets` / `--resources` are repeatable and accept a `*` segment. The checker expands wildcards itself and skips paths that do not exist, so passing all four layouts is correct even in a single-module project.
- **Quote every pattern containing `*`.** PowerShell does not glob for native commands. An unquoted pattern scans one module and still prints `[GATE] 0 条` (“[GATE] 0 items”). Read the first output line (`扫描 N 个 .ets 文件(4 个模块: …)` (“Scanning N .ets files (4 modules: …)”)); it is the only sign of a wildcard that matched nothing.
- **Never capture output with PowerShell `>`.** Windows PowerShell 5.1 writes it as UTF-16LE: the file reads `[ G A T E ]`, and a grep for `[GATE]` finds 0 . Use `cmd /c "<command> > <log> 2>&1"`, and take the result from the exit code. The same applies to build logs; see `a2h-fix-build-errors` §1.3.
- **Pages.** A file is a page only if it declares `@Entry`; `shell-content` components may live under `pages/`.
- **Union of roots.** Cross-module facts are resolved over the union of the roots passed: `orphan-component`'s import surface, `entry-route-not-converted`'s `loadContent` target, and resource lookups. Pass every participating module.
- **`--android`** enables the immersive cross-check. It greps for `enableEdgeToEdge` / `setDecorFitsSystemWindows` and, when no HarmonyOS component extends into the bars (`ignoresLayoutSafeAreaEdges` / `expandSafeArea`), lists the call sites under `[CANDIDATES]`. This defect is invisible on the HarmonyOS side alone, because an edge-to-edge page looks the same shape as a bar-avoiding one. It also enables the GATE `framework-picker-appearance`: an Android `TimePicker` / `DatePicker` (or their dialogs) in its default clock / calendar mode, converted to the ArkUI wheel of the same name (conversion-procedure.md Phase 4.3 “Appearance Substitution”). Omitted, both checks are skipped silently. Independent of `--android`, `window-fullscreen-layout` and `system-bar-height-read` are GATEs: a window-level full-screen layout, or any read of a bar height, breaks the `system_bars` policy.
- **`--resources`** enables three GATE rules that read the *content* of referenced SVGs, because a resource that exists can still render as a black, white or grey box (icon tiering: conversion-procedure.md Phase 4.3). Omitted, they are skipped silently.
- **`--baseline`** (incremental mode): pass `--baseline ${harmony_project_dir}/.hometrans/work/static_baseline.<scope_id>.json` (Step 2). Findings the project had before this run are printed under `[BASELINE]` and do not count; every other finding gates as usual. Matching ignores line numbers, so edits above an old finding do not turn it into a new one. `phase5_check.mjs` applies the same file by itself when `batch_progress.json` says `mode: incremental`, picking it by that file's `scope_id`. Full mode never passes it.

Output has two sections, and the exit code is `1` only when the first is non-empty:

- **`[GATE]`** — zero-ambiguity defects. **Fix every one before building.** Two of them:
  - `entry-route-not-converted`: `loadContent()` in the `UIAbility` does not point at a converted page, so the app launches the scaffold's Hello World. It fires only once converted pages exist.
  - `orphan-component`: see Step 5.5.
  - Every other rule (layout placement, shell rules, resource content, SDK, a11y …): what it detects, how to fix it and its downgrade marker are in references/checker-rules.md (`references/checker-rules.md`), one `### <rule-id>` section per rule. Look up only the ids that fired (`grep -n "### <id>"`). Shell rules are active only when the plan has `presentation: shell-content` groups (the checker reads `<harmony_project_dir>/.hometrans`; pass `--hometrans <dir>` when the layout differs).
- **`[CANDIDATES]`** — not defects, but a narrowed worklist whose correctness depends on Android-side intent. Feed each into the matching Phase 5 item (position anchor evidence / interaction reachability evidence / window mode evidence) with its source. Do not "fix" a candidate just because it is listed; a full-size container is usually legitimate.

### Step 6.2 — Build

Once Step 6.1 has zero `[GATE]`, call the `a2h-fix-build-errors` skill with `harmony_project_dir` to make the whole project compile.

### Step 6.3 — Cold-Start Smoke Gate

Run the `a2h-coldstart-smoke-gate` skill with `harmony_project_dir` and `image_read` (Step 1), then record:
- the verdict, always, in Step 7's Build status;
- **every verdict other than `PASS`** in Manual Follow-up TODOs as well, never only in Build status:
  - `FAIL_*`: the verdict + evidence path; a human takes over;
  - `SKIPPED_*`: "smoke gate not run — <reason>";
  - `DEPLOY_ERROR` (signing / install / build / device failed, or login needed): "smoke gate could not deploy — <the gate's message>", including any instruction it carries (e.g. run `devecocli auth login`, then re-run the gate).


