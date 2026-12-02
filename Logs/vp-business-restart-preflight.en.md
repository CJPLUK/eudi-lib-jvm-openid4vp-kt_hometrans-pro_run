[Chinese original](vp-business-restart-preflight.md) · [English document index](../DOCUMENTS.en.md)

# Environment preflight checks (a2h-app-migrate)

### Path

| Check | Resolved Value | Status | Notes |
|--------|--------|------|------|
| ANDROID | `/Volumes/AndroidDev/Projects/eudi-openid4vp-bench` | ✅ | Gradle project root; applicationId=eu.eudi.bench.openid4vp; rootProject=eudi-openid4vp-bench |
| HMOS | `/Volumes/AndroidDev/Projects/eudi-openid4vp-bench-harmony` | ✅ | existing HarmonyOS project (AppScope/app.json5 + build-profile.json5); writable |
| WORK | `/Volumes/AndroidDev/Projects/eudi-openid4vp-bench-harmony/.hometrans/app-migrate` | ✅ | writable; holds UTG/REQ/SPEC pipeline outputs |
| PAGES_JSON | `/Volumes/AndroidDev/Projects/eudi-openid4vp-bench-harmony/.hometrans/ui_info/pages.json` | ⏳ | to be produced by ui.batch Step 3.3 (default ${UI_INFO_ROOT}/pages.json) |
| SPECS_JSON | `/Volumes/AndroidDev/Projects/eudi-openid4vp-bench-harmony/.hometrans/app-migrate/reqgen/run-20261123-135747/generation/pages/specs.json` | ✅ | valid specs.json (2 entries) |

### Toolchain and configuration

| Check | Resolved Value | Status | Notes |
|--------|--------|------|------|
| INTERACTION_MODE | `interactive` | ✅ | interactive: stop at review.arch,review.spec_gen,review.ui_batch |
| Node.js | `/opt/homebrew/bin/node` | ✅ | v24.19.0 |
| npm | `/opt/homebrew/bin/npm` | ✅ | 11.17.0 |
| git | `/opt/homebrew/bin/git` | ✅ | git version 2.54.0 |
| HMOS git repo root | `/Volumes/AndroidDev/Projects/eudi-openid4vp-bench-harmony` | ✅ | is a git repo root |
| devecocli | `/Volumes/AndroidDev/Tooling/global/bin/devecocli` | ✅ | 1.3.12 |
| homegraph | `/Volumes/AndroidDev/Tooling/global/bin/homegraph` | ✅ | 1.6.4 |
| homecheck (a2h-spec-design-pipeline static check ≥ 2.0.0-next.0) | `/Volumes/AndroidDev/Tooling/global/bin/homecheck` | ✅ | homecheck 2.0.0; rule sets @arkui-semantic-correctness / @correctness available |
| DEVECO_HOME | `/Applications/DevEco-Studio.app/Contents` | ✅ | DevEco directory layout OK (env:DEVECO_HOME) |
| hdc device | `/Applications/DevEco-Studio.app/Contents/sdk/default/openharmony/toolchains/hdc` | ✅ | 1 HarmonyOS emulator(s) |
| emulator network | `hdc -t 127.0.0.1:5555 shell ping` | ✅ | 127.0.0.1:5555 can reach the public network (223.5.5.5 replied) |
| SOURCE_KIND | `android` | ✅ | Android Gradle |
| APK_PATH | `/Volumes/AndroidDev/Projects/eudi-openid4vp-bench/vpapp/build/outputs/apk/debug/vpapp-debug.apk` | ✅ | APK readable (24.1 MB) |
| SKILLS_ROOT | `/Users/local-user/.codex/skills` | ✅ | contains the 10 leaf skills needed this round |
| adb device | `(skipped)` | ⏳ | UI chain does not run (reusing UI outputs) |

PREFLIGHT_VARS {"exit_code":0,"hmos_mode":"existing_project","serialize_discover":false,"defer_work_creation":false,"app_module":":vpapp","source_kind":"android","source_root":"/Volumes/AndroidDev/Projects/eudi-openid4vp-bench","deveco_home":"/Applications/DevEco-Studio.app/Contents","adb_path":"","adb_serial":"emulator-5556","profile":"full","engine_mode":"auto","wave_width":10,"max_scenarios_per_chunk":32,"spec_concurrency":8,"spec_engine":"page-specgen","interaction_mode":"interactive","interactive_gates":"review.arch,review.spec_gen,review.ui_batch"}
