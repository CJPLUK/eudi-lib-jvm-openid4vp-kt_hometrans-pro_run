# UI batch report

Status: FAILED during capture, before conversion.

## Scope and per-page results

Static graph: 2 activities, 1 explicit Activity transition. No page group converted; capture campaign did not reach a native finished result and was not retried. Resource conversion completed for products/bench (see work/resources.report.md).

## Build status

Step 6 static check/build/smoke not run because capture failed. Earlier architecture-shell G10 Smoke: PASS is recorded separately in smoke-g10.log and does not constitute UI conversion verification.

## Failure (verbatim)

```text
stage failed: d_prereqs.mjs snapshot --config /Volumes/AndroidDev/Projects/eudi-openid4vp-harmony-g4-tQBEei/.hometrans/utg_explore/config.json
pshot_app_data failed: ${pkg} has ${Array.isArray(given) ? 'none of ' + wanted.join(', ') : 'no app data'}`); }
                                ^

AdapterError: snapshot_app_data failed: eu.eudi.bench.openid4vp has no app data
    at DeviceAdapter.act (file:///Volumes/AndroidDev/Logs/eudi-hometrans-g4-rerun.tQBEei/tool/skills/a2h-utg-explorer/scripts/utg_explorer/adapters.mjs:1424:33)
    at takeSnapshot (file:///Volumes/AndroidDev/Logs/eudi-hometrans-g4-rerun.tQBEei/tool/skills/a2h-utg-explorer/scripts/d_prereqs.mjs:174:10)
    at file:///Volumes/AndroidDev/Logs/eudi-hometrans-g4-rerun.tQBEei/tool/skills/a2h-utg-explorer/scripts/d_prereqs.mjs:140:20
    at deviceLock (file:///Volumes/AndroidDev/Logs/eudi-hometrans-g4-rerun.tQBEei/tool/skills/a2h-utg-explorer/scripts/utg_explorer/task_runner.mjs:157:16)
    at snapshot (file:///Volumes/AndroidDev/Logs/eudi-hometrans-g4-rerun.tQBEei/tool/skills/a2h-utg-explorer/scripts/d_prereqs.mjs:135:12)
    at main (file:///Volumes/AndroidDev/Logs/eudi-hometrans-g4-rerun.tQBEei/tool/skills/a2h-utg-explorer/scripts/d_prereqs.mjs:788:50)
    at runMain (file:///Volumes/AndroidDev/Logs/eudi-hometrans-g4-rerun.tQBEei/tool/skills/a2h-utg-explorer/scripts/utg_explorer/_py.mjs:2036:9)
    at file:///Volumes/AndroidDev/Logs/eudi-hometrans-g4-rerun.tQBEei/tool/skills/a2h-utg-explorer/scripts/d_prereqs.mjs:802:97
    at ModuleJob.run (node:internal/modules/esm/module_job:439:25)
    at async node:internal/modules/esm/loader:643:26

Node.js v24.19.0

```

## Manual Follow-up TODOs

- Resolve the native snapshot_app_data failure through an authorized tool release or environment decision; no tool/source patch was attempted. Capture evidence, cycle progress and logs remain in utg_explore/ and jobs/.
- Resume capture and convert both activities before claiming UI completion.
- Smoke gate not run for converted UI: capture failed before Step 6.
- Host environment check reported unknown/background_ready=false; auto invoke pre-answered restart as declined, so blocking-wave fallback was selected. No host restart or configuration modification was performed.
- Resource tool metadata and API fixture asset coverage limitations remain recorded in work/resources.report.md.
