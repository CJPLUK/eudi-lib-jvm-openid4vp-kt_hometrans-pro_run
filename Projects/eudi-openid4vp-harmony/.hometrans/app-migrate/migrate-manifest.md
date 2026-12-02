# OpenID4VP 迁移清单

## 启动配置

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

## 启动预检

### 路径

| Check | Resolved Value | Status | Notes |
|--------|--------|------|------|
| ANDROID | `/Volumes/AndroidDev/Projects/eudi-bench` | ✅ | Gradle project root; applicationId=eu.eudi.bench.openid4vci; rootProject=eudi-bench |
| HMOS | `/Volumes/AndroidDev/Projects/eudi-openid4vp-harmony` | ⚠️ | directory does not exist; discover.arch will scaffold it (new-project mode) |
| WORK | `/Volumes/AndroidDev/Projects/eudi-openid4vp-harmony/.hometrans/app-migrate` | ✅ | writable (probed at existing ancestor /Volumes/AndroidDev/Projects; target directory not created); ⚠ new-project mode: this directory is created after discover.arch creates the shell; holds UTG/REQ/SPEC pipeline outputs |
| PAGES_JSON | `/Volumes/AndroidDev/Projects/eudi-openid4vp-harmony/.hometrans/ui_info/pages.json` | ⏳ | to be produced by ui.batch Step 3.3 (default ${UI_INFO_ROOT}/pages.json) |
| SPECS_JSON | `` | ⏳ | to be produced by enrich.spec_gen (default ${SPEC_DIR}/specs.json) |

### 工具链与配置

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

## 架构完成记录

- 4 个打包模块、15 个能力包，架构及存储文档校验无错误、无警告。
- 工程壳编译成功；仅模拟器、未签名启动，Smoke: PASS。
- 六个源码责任分组已完成证据收集。HomeGraph 模糊查询与跨协议同名边已降级并用选定 VP 源码复核，不宣称完整调用图或协议合规测试。
- 按架构流程 G11 清理了分析中间产物，保留三份正式架构文档；不能再基于已删除的 inspection/HG 工件重新校验或增量再生成。
- 图片探测本轮通过，仅本轮有效，不作为后续运行的配置。
- 尚未开始界面或业务逻辑迁移。后续须依次完成页面关系和人工架构检查。

## 页面关系：停止

静态页面驱动器自动选择了 `eu.eudi.bench.openid4vci`，与当前 `:vpapp` / OpenID4VP APK 不一致。图中混入两个应用的四个页面，VP 源码跳转被归到 VCI 页面，VP 详情页缺失入边。未作答错误范围的提示清单，未执行 Phase B，未冻结快照，未进入架构人工确认、界面转换或功能清单生成。未修改 HomeTransPro 工具或手工修补页面图。

诊断：`utg-scope-audit.json`。建议前置准备两个独立安卓工程输入后重新运行原流程；当前工程与三份架构文档保留。
