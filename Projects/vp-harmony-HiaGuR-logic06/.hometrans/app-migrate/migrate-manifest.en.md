[Chinese original](migrate-manifest.md) · [English document index](../../../../DOCUMENTS.en.md)

# a2h-app-migrate manifest

- run_id: run-1796213643249-1f5dc9d7-21de-4802-a593-1e9a6e2c720b
- profile: full
- started_at: 2026-12-02T12:14:06.702Z

## Environment preflight

# Environment preflight checks (a2h-app-migrate)

### Path

| Check | Resolved Value | Status | Notes |
|--------|--------|------|------|
| ANDROID | `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r04` | ✅ | Gradle project root; applicationId=eu.eudi.bench.openid4vp; rootProject=eudi-openid4vp-bench |
| HMOS | `/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-logic06` | ✅ | existing HarmonyOS project (AppScope/app.json5 + build-profile.json5); writable |
| WORK | `/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-logic06/.hometrans/app-migrate` | ✅ | writable; holds UTG/REQ/SPEC pipeline outputs |
| PAGES_JSON | `/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-logic06/.hometrans/ui_info/pages.json` | ⏳ | to be produced by ui.batch Step 3.3 (default ${UI_INFO_ROOT}/pages.json) |
| SPECS_JSON | `/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-logic06/.hometrans/app-migrate/reqgen/run-20261130-140127/generation/pages/specs.json` | ✅ | valid specs.json (2 entries) |

### Toolchain and configuration

| Check | Resolved Value | Status | Notes |
|--------|--------|------|------|
| INTERACTION_MODE | `auto` | ✅ | auto: all gates auto-confirmed (INTERACTIVE_GATES forced empty) |
| Node.js | `/opt/homebrew/bin/node` | ✅ | v24.19.0 |
| npm | `/opt/homebrew/bin/npm` | ✅ | 11.17.0 |
| git | `/opt/homebrew/bin/git` | ✅ | git version 2.54.0 |
| HMOS git repo root | `/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-logic06` | ✅ | is a git repo root |
| devecocli | `/Volumes/AndroidDev/Tooling/global/bin/devecocli` | ✅ | 1.3.12 |
| homegraph | `/Volumes/AndroidDev/Tooling/global/bin/homegraph` | ✅ | 1.6.4 |
| homecheck (a2h-spec-design-pipeline static check ≥ 2.0.0-next.0) | `/Volumes/AndroidDev/Tooling/global/bin/homecheck` | ✅ | homecheck 2.0.0; rule sets @arkui-semantic-correctness / @correctness available |
| DEVECO_HOME | `/Applications/DevEco-Studio.app/Contents` | ✅ | DevEco directory layout OK (env:DEVECO_HOME) |
| hdc device | `/Applications/DevEco-Studio.app/Contents/sdk/default/openharmony/toolchains/hdc` | ✅ | 1 HarmonyOS emulator(s) |
| emulator network | `hdc -t 127.0.0.1:5555 shell ping` | ✅ | 127.0.0.1:5555 can reach the public network (223.5.5.5 replied) |
| SOURCE_KIND | `android` | ✅ | Android Gradle |
| APK_PATH | `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r04/vpapp/build/outputs/apk/debug/vpapp-debug.apk` | ✅ | APK readable (24.1 MB) |
| SKILLS_ROOT | `/Volumes/AndroidDev/Projects/HomeTransPro-vp-restore-AEmbyC/skills` | ✅ | contains the 10 leaf skills needed this round |
| adb device | `(skipped)` | ⏳ | UI chain does not run (reusing UI outputs) |


