[Chinese original](migrate-manifest.md) · [English document index](../../../../DOCUMENTS.en.md)

# a2h-app-migrate manifest

- run_id: run-1795789187365-035c1300-0482-48f9-a7ee-f05f823e3640
- profile: full
- started_at: 2026-11-27T14:25:44.052Z

## Environment preflight

# Environment preflight checks (a2h-app-migrate)

### Path

| Check | Resolved Value | Status | Notes |
|--------|--------|------|------|
| ANDROID | `/Volumes/AndroidDev/Projects/eudi-openid4vp-bench` | ✅ | Gradle project root; applicationId=eu.eudi.bench.openid4vp; rootProject=eudi-openid4vp-bench |
| HMOS | `/Volumes/AndroidDev/Projects/eudi-openid4vp-harmony-g4-tQBEei` | ⚠️ | directory does not exist; discover.arch will scaffold it (new-project mode) |
| WORK | `/Volumes/AndroidDev/Projects/eudi-openid4vp-harmony-g4-tQBEei/.hometrans/app-migrate` | ✅ | writable (probed at existing ancestor /Volumes/AndroidDev/Projects; target directory not created); ⚠ new-project mode: this directory is created after discover.arch creates the shell; holds UTG/REQ/SPEC pipeline outputs |
| PAGES_JSON | `/Volumes/AndroidDev/Projects/eudi-openid4vp-harmony-g4-tQBEei/.hometrans/ui_info/pages.json` | ⏳ | to be produced by ui.batch Step 3.3 (default ${UI_INFO_ROOT}/pages.json) |
| SPECS_JSON | `` | ⏳ | to be produced by enrich.spec_gen (default ${SPEC_DIR}/specs.json) |

### Toolchain and configuration

| Check | Resolved Value | Status | Notes |
|--------|--------|------|------|
| INTERACTION_MODE | `auto` | ✅ | auto: all gates auto-confirmed (INTERACTIVE_GATES forced empty) |
| Node.js | `/opt/homebrew/bin/node` | ✅ | v24.19.0 |
| npm | `/opt/homebrew/bin/npm` | ✅ | 11.17.0 |
| git | `/opt/homebrew/bin/git` | ✅ | git version 2.54.0 |
| HMOS git repo root | `/Volumes/AndroidDev/Projects/eudi-openid4vp-harmony-g4-tQBEei` | ⏳ | HMOS does not exist yet; discover.arch runs git init when it creates the shell |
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
| SKILLS_ROOT | `/Volumes/AndroidDev/Logs/eudi-hometrans-g4-rerun.tQBEei/tool/skills` | ✅ | contains the 12 leaf skills needed this round |
| adb device | `/Volumes/AndroidDev/SDK/platform-tools/adb` | ✅ | emulator-5556 (1 online; adb from PATH) |
| aapt | `/Volumes/AndroidDev/SDK/build-tools/36.0.0/aapt` | ✅ | ui.batch Step 3.2 reads the package name / launch Activity (dump badging) |


