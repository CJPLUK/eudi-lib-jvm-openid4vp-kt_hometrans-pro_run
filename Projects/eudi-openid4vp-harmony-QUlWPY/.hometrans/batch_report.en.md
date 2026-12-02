[Chinese original](batch_report.md) · [English document index](../../../DOCUMENTS.en.md)

# VP UI Conversion Report for This Run

Result: FAILED. Resource conversion completed; the device capture cycle exited with a nonzero code during the fresh snapshot phase and did not proceed to page conversion, the unified build, or the UI cold-start gate. No retries were made, tools modified, or completion markers fabricated.

## Overall coverage table

The static graph for this run contains 2 activities and 1 startActivity-explicit transitions. The device report.md confirms 2/2 pages, 1/1 transitions, 25 observations, and 24 actions; these statistics reflect capture evidence only and do not indicate that UI conversion is complete. The cycle has no finished:true; no capture completion marker was written.

## Per-page results

| Page | Status | Output |
|---|---|---|
| activity:MainActivity | Not converted | None |
| activity:ApiActivity | Not converted | None |

## Build status

Page building and cold-start checks were not performed at this UI node. The earlier architecture shell's Smoke: PASS belongs to this run's project architecture phase and is not a result of this UI node.

## Manual Follow-up TODOs

- The tool failure in which fresh snapshot has no app data remains pending; existing capture evidence was preserved, and scripts were not patched or cycle state rewritten.
- host_env identified unknown/background_ready=false/action=enable; under the auto invocation convention, proceeding without a restart was accepted, using the current host subsession. image_read was independently probed by this UI node and returned true (code matched); STATE_DOCS check resolved=29,failed=[]; PARADIGM=V2.
- Resource app identity GATE: PASS, vector fidelity errors=0; see work/resources.report.md for decoder warnings and resource dependency lexical false positives.
- run_cycle has exited, fixture_server has been stopped as required, and adb reverse has been released.

## Original error

```text
stage failed: d_prereqs.mjs snapshot --config /Volumes/AndroidDev/Projects/eudi-openid4vp-harmony-QUlWPY/.hometrans/utg_explore/config.json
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

## Evidence Paths

- /Volumes/AndroidDev/Projects/eudi-openid4vp-harmony-QUlWPY/.hometrans/jobs/run_cycle.log
- /Volumes/AndroidDev/Projects/eudi-openid4vp-harmony-QUlWPY/.hometrans/utg_explore/cycle_progress.jsonl
- /Volumes/AndroidDev/Projects/eudi-openid4vp-harmony-QUlWPY/.hometrans/utg_explore/report.md
- /Volumes/AndroidDev/Projects/eudi-openid4vp-harmony-QUlWPY/.hometrans/utg_explore/audit.json
- /Volumes/AndroidDev/Projects/eudi-openid4vp-harmony-QUlWPY/.hometrans/work/resources.report.md
