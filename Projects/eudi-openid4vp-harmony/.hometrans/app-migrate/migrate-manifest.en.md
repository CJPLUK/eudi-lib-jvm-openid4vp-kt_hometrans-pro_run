[Chinese original](migrate-manifest.md) · [English document index](../../../../DOCUMENTS.en.md)

# OpenID4VP Migration Inventory

## Launch Configuration

- ANDROID: `/Volumes/AndroidDev/Projects/eudi-bench`
- HMOS: `/Volumes/AndroidDev/Projects/eudi-openid4vp-harmony`
- WORK: `/Volumes/AndroidDev/Projects/eudi-openid4vp-harmony/.hometrans/app-migrate`
- APK_PATH: `/Volumes/AndroidDev/Projects/eudi-bench/vpapp/build/outputs/apk/debug/vpapp-debug.apk`
- APP_MODULE: `:vpapp`
- PROFILE: `full`
- FROM_NODE: `bootstrap`
- SKILLS_ROOT: `/Users/local-user/.codex/skills`
- DEVECO_HOME: `/Applications/DevEco-Studio.app/Contents`
- ADB_PATH: `/Volumes/AndroidDev/SDK/platform-tools/adb`
- ADB_SERIAL: `emulator-5556`
- HMOS_MODE: `scaffold_new`
- SERIALIZE_DISCOVER: `True`
- ENGINE_MODE: `auto`
- WAVE_WIDTH: `10`
- MAX_SCENARIOS_PER_CHUNK: `32`
- SPEC_CONCURRENCY: `8`
- SPEC_ENGINE: `page-specgen`
- INTERACTION_MODE: `interactive`
- INTERACTIVE_GATES: `review.arch,review.spec_gen,review.ui_batch`
- RUN_DIR: ``
- SPEC_DIR: ``
- SPECS_JSON: ``
- SPECS_JSON_IS_DEFAULT: `True`
- SKIP_LOGIC: `False`
- SKIP_SPEC_GENERATE: `False`
- SKIP_DISCOVER_ARCH: `False`
- SKIP_MODULE_DOCS: `False`
- SKIP_LOGIC_PIPELINE: `False`
- REUSE_DISCOVER_ARCH: `False`
- REUSE_DISCOVER_UTG: `False`
- REUSE_SPEC_GENERATE: `False`
- REUSE_UI_BATCH: `False`
- REUSE_MODULE_DOCS: `False`
- REUSE_LOGIC_PIPELINE: `False`

## Launch Preflight Checks

### Path

| Check | Resolved Value | Status | Notes |
|--------|--------|------|------|
| ANDROID | `/Volumes/AndroidDev/Projects/eudi-bench` | ✅ | Gradle project root; applicationId=eu.eudi.bench.openid4vci; rootProject=eudi-bench |
| HMOS | `/Volumes/AndroidDev/Projects/eudi-openid4vp-harmony` | ⚠️ | directory does not exist; discover.arch will scaffold it (new-project mode) |
| WORK | `/Volumes/AndroidDev/Projects/eudi-openid4vp-harmony/.hometrans/app-migrate` | ✅ | writable (probed at existing ancestor /Volumes/AndroidDev/Projects; target directory not created); ⚠ new-project mode: this directory is created after discover.arch creates the shell; holds UTG/REQ/SPEC pipeline outputs |
| PAGES_JSON | `/Volumes/AndroidDev/Projects/eudi-openid4vp-harmony/.hometrans/ui_info/pages.json` | ⏳ | to be produced by ui.batch Step 3.3 (default ${UI_INFO_ROOT}/pages.json) |
| SPECS_JSON | `` | ⏳ | to be produced by enrich.spec_gen (default ${SPEC_DIR}/specs.json) |

### Toolchain and configuration

| Check | Resolved Value | Status | Notes |
|--------|--------|------|------|
| INTERACTION_MODE | `interactive` | ✅ | interactive: stop at review.arch,review.spec_gen,review.ui_batch |
| Node.js | `/opt/homebrew/bin/node` | ✅ | v24.19.0 |
| npm | `/opt/homebrew/bin/npm` | ✅ | 11.17.0 |
| git | `/opt/homebrew/bin/git` | ✅ | git version 2.54.0 |
| HMOS git repo root | `/Volumes/AndroidDev/Projects/eudi-openid4vp-harmony` | ⏳ | HMOS does not exist yet; discover.arch runs git init when it creates the shell |
| devecocli | `/Volumes/AndroidDev/Tooling/global/bin/devecocli` | ✅ | 1.3.12 |
| devecocli docs | `devecocli docs search` | ✅ | local doc index available |
| homegraph | `/Volumes/AndroidDev/Tooling/global/bin/homegraph` | ✅ | 1.6.4 |
| homecheck (a2h-spec-design-pipeline static check ≥ 2.0.0-next.0) | `/Volumes/AndroidDev/Tooling/global/bin/homecheck` | ✅ | homecheck 2.0.0; rule sets @arkui-semantic-correctness / @correctness available |
| DEVECO_HOME | `/Applications/DevEco-Studio.app/Contents` | ✅ | DevEco directory layout OK (env:DEVECO_HOME) |
| hdc device | `/Applications/DevEco-Studio.app/Contents/sdk/default/openharmony/toolchains/hdc` | ✅ | 1 HarmonyOS emulator(s) |
| emulator network | `hdc -t 127.0.0.1:5555 shell ping` | ✅ | 127.0.0.1:5555 can reach the public network (223.5.5.5 replied) |
| SOURCE_KIND | `android` | ✅ | Android Gradle |
| APP_MODULE | `:vpapp` | ✅ | specified by the user |
| APK_PATH | `/Volumes/AndroidDev/Projects/eudi-bench/vpapp/build/outputs/apk/debug/vpapp-debug.apk` | ✅ | APK readable (25.3 MB) |
| SKILLS_ROOT | `/Users/local-user/.codex/skills` | ✅ | contains the 12 leaf skills needed this round |
| adb device | `/Volumes/AndroidDev/SDK/platform-tools/adb` | ✅ | emulator-5556 (1 online; adb from PATH) |
| aapt | `/Volumes/AndroidDev/SDK/build-tools/36.0.0/aapt` | ✅ | ui.batch Step 3.2 reads the package name / launch Activity (dump badging) |

## Architecture Completion Record

- 4 packaged modules and 15 capability packages; architecture and storage documentation validation produced no errors or warnings.
- The project shell compiled successfully; launched unsigned on an emulator only, Smoke: PASS.
- Evidence collection is complete for six source responsibility groups. HomeGraph fuzzy queries and same-name edges across protocols were treated as lower-confidence evidence and cross-checked against the selected VP source code; no claim is made of a complete call graph or protocol conformance testing.
- Analysis intermediates were cleaned up according to architecture workflow G11, retaining the three formal architecture documents; revalidation or incremental regeneration using the deleted inspection/HG artifacts is no longer possible.
- Image detection passed in this run; this result is valid only for this run and does not serve as configuration for subsequent runs.
- UI and business logic migration have not yet begun. Page relationships and manual architecture checks must be completed next, in that order.

## Page Relationships: Stopped

The static page driver automatically selected `eu.eudi.bench.openid4vci`, which does not match the current `:vpapp` / OpenID4VP APK. The graph mixes four pages from two applications, assigns VP source navigation to VCI pages, and lacks incoming edges to the VP detail page. The prompt checklist for the incorrect scope was not answered, Phase B was not executed, no snapshot was frozen, and manual architecture confirmation, UI conversion, and feature inventory generation were not started. HomeTransPro tools were not modified, and the page graph was not manually patched.

Diagnostics: `utg-scope-audit.json`. Prepare two independent Android project inputs as a prerequisite, then rerun the original workflow; the current project and three architecture documents are retained.
