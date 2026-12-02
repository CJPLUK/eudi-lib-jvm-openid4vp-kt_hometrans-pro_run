# 迁移 Manifest

- Android: /Volumes/AndroidDev/Projects/eudi-openid4vp-bench
- HarmonyOS: /Volumes/AndroidDev/Projects/eudi-openid4vp-bench-harmony
- APK: /Volumes/AndroidDev/Projects/eudi-openid4vp-bench/vpapp/build/outputs/apk/debug/vpapp-debug.apk
- app_module=:vpapp; adb_serial=emulator-5556
- profile=full; interaction_mode=auto; interactive_gates=
- reuse_all=false，全部 REUSE_* 为 false；无显式 specs_json；SPEC_ENGINE=page-specgen
- engine_mode=auto; wave_width=10; max_scenarios_per_chunk=32; spec_concurrency=8
- 四项外部签发保持暂停；只处理指定应用。
- 权威工作流：/Users/local-user/.codex/skills/a2h-app-migrate/references/workflow.yaml

# 环境预检（a2h-app-migrate）

### 路径

| Check | Resolved Value | Status | Notes |
|--------|--------|------|------|
| ANDROID | `/Volumes/AndroidDev/Projects/eudi-openid4vp-bench` | ✅ | Gradle project root; applicationId=eu.eudi.bench.openid4vp; rootProject=eudi-openid4vp-bench |
| HMOS | `/Volumes/AndroidDev/Projects/eudi-openid4vp-bench-harmony` | ⚠️ | directory does not exist; discover.arch will scaffold it (new-project mode) |
| WORK | `/Volumes/AndroidDev/Projects/eudi-openid4vp-bench-harmony/.hometrans/app-migrate` | ✅ | writable (probed at existing ancestor /Volumes/AndroidDev/Projects; target directory not created); ⚠ new-project mode: this directory is created after discover.arch creates the shell; holds UTG/REQ/SPEC pipeline outputs |
| PAGES_JSON | `/Volumes/AndroidDev/Projects/eudi-openid4vp-bench-harmony/.hometrans/ui_info/pages.json` | ⏳ | to be produced by ui.batch Step 3.3 (default ${UI_INFO_ROOT}/pages.json) |
| SPECS_JSON | `/Volumes/AndroidDev/Projects/eudi-openid4vp-bench-harmony/.hometrans/app-migrate/reqgen/<run-id>/generation/pages/specs.json` | ⏳ | to be produced by enrich.spec_gen (default ${SPEC_DIR}/specs.json) |

### 工具链与配置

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

## 已完成节点

bootstrap exit 0，PREFLIGHT_VARS 成功解析：hmos_mode=scaffold_new, serialize_discover=true, defer_work_creation=true, app_module=:vpapp, source_kind=android, deveco_home=/Applications/DevEco-Studio.app/Contents, adb_path=/Volumes/AndroidDev/SDK/platform-tools/adb, adb_serial=emulator-5556, profile=full, engine_mode=auto, wave_width=10, max_scenarios_per_chunk=32, spec_concurrency=8, spec_engine=page-specgen, interaction_mode=auto, interactive_gates=""。
环境读图探测：一次性原生子代理识别 5955，verify 返回 image_read=true / code matched，cleanup removed=true、left=null。结论不传给 UI 叶子。

discover.android_index 原生脚本：{"ok":true,"actions":["sync"],"state":"complete","files":98}；--check exit 0。此处使用的是本轮同步的源码索引，不是旧迁移产物。

discover.arch 按 router=generate 创建全新工程壳。五组原生证据 worker 返回成功；BenchCatalog / ProtocolFoundation 记录索引同名边与正文裁剪限制，并用只读源码补足。HomeGraph 产物验证 0 errors / 0 warnings；架构文档初次树语法校验失败后按契约纠正，最终架构与数据验证均 0 errors / 0 warnings；scaffold exit 0，四模块结构校验通过。
G10 初次 devecocli run 构建 BUILD SUCCESSFUL，安装失败原文 code:9568267 / error: install entry already exist. 按原生 run --uninstall 选项合法恢复，仅卸载指定 bundle com.example.eudiopenid4vpbenchharmony 后重装本轮 HAP，devecocli run --skip-build --uninstall exit 0，原文 Smoke: PASS（5000ms）。未复用设备旧 HAP。
G11 按原脚本 cleanup，删除 arch_generate 中间件，保留三份正式文档；check_arch_done exit 0，done=true。清理后不能重新验证中间件、不能检查其增量过期状态；scope/android_inspection 证据已按原流程删除。


## 页面关系与界面转换

discover.utg_static: check exit 0，phase=complete，llm_stages=applied，10 个 Phase B 阶段无失败、无 stale、sanity=[]；2 activity 节点，1 startActivity-explicit 边；view_interactions 审核 2 项（navigation 1 / action 1）、unresolved=0，nl_hints 1 项通过 hint_check。结构 audit 的 1 条边无屏幕字面标签，已由源码证据 first-row 自然语言提示补足；无 non-entry orphan。activity_widgets 报 no_source=2、widgets=0；ui_elements 报 gaps=2、display_texts=0；这些是原扫描限制，不宣称完整视觉/交互覆盖。静态源码不能验证运行态控件或连续参数组合。

review.arch auto checkpoint 已写；discover.utg_snapshot assert-ready 通过，ensure 返回 copied，契约摘要 29a2e1905fd41b0f48ea4e77b19b24a9ae84e2738f97775f3847872e91807937。冻结目录只给 spec 读取。

ui.batch: failed (soft_continue)。state_doc.mjs check exit 1，3 项官方状态管理文档路径未解析，原始原因记录于 ../work/ui-env-failure.md。未修改官方文档映射脚本或绕过门禁。原流程的接受无文档路径需要用户明确选择，auto 没有安全默认，按 policy.leaf_questions 结束叶子为 ok:false。未运行资源转换、页面抓取、页面转换和该阶段的构建/验收，未伪造 batch_report。review.ui_batch 按 --upstream-failed --write-confirmed --confirmed-by auto 写出 ui_status=failed checkpoint，未停后续逻辑链。

enrich.spec_gen: 新 run /reqgen/run-20261126-182504，page-specgen prepare exit 0，plan_version=p-b75daf04；rearm 按入口契约执行；一组 g01-vpapp 通过 claim→原生后台代理→confirm 派发 attempt 1。

## 功能清单终态与业务逻辑启动

page-specgen 的 g01-vpapp 在 3 次原生 attempt 后失败，最终原始原因：G4: edge activity:ApiActivity: No Chinese claim token derivable for edge "activity:ApiActivity" (label: "activity:ApiActivity", stem: "Api")。第 1 次还有 worker 交互覆盖格式错误，后续 attempt 已改正；没有修改门禁、静态节点或源码去绕过。所有尝试 pre/post 行为审计完成；最终 submitted=0。watchdog complete 后经完整 event/invalid/error drain 与精确 complete-stop 检查，原生 finalize exit 0 带洞发布 2 份 SPEC，completeness=incomplete-known，delivery_status=failed，incomplete={"failedShards":["g01-vpapp"],"unresolvedReasonCodes":["group-failed"]}。按工作流，enrich.spec_gen 终态 done（发布成功不代表质量门通过），review.spec_gen 自动确认缺口，继续下游。

enrich.module_docs：原生 scanner project-source 选中 24 个模块；目标 HomeGraph init/index 成功，当前只有模板源码；按扫描器逐文件生成当前代码语义，保留架构目标树、类型标记及未实现目录，增补 3 个当前源码目录。commit_module_state state_committed=true，check_module_docs_done done=true。此处没有实现业务代码。

barrier.l2_enrich 依赖均已终态。adopt.signing：check_signing configs=[]，hdc 仅 127.0.0.1:5555，auth status 原文 Not logged in；按 soft_continue 记 failed「仅模拟器，不要求 devecocli auth login；签名未生成」，没有执行外部签发。adopt.specs_json assert-ready 成功，冻结采用本 run pages/specs.json。

logic.spec_pipeline：原生 plan_groups=1 group / 2 specs / 57 scenarios / 2 chunks（5、52，后者 atomic oversized），resolve_wiring framework/abilities/database/routes 均为 0，保留原分类规则。I2 两个独立文档探测成功，state_docs_mode=available、api_docs_mode=available；Homecheck、规则集及 SDK 可用。I3 原生 git_baseline 以 b9d24f3a688e9d9d5898764cff3929f860b80cc7 提交新壳基线。wave 1 依赖 ready，F0 因 members<2 原生跳过，创建隔离 worktree g1r0，索引与设计输入暂存成功，chunk:g1c1 按 claim→intent→原生 Agent→confirm 派发，dispatch runId=r-12ef73。wave 记录位于 .hometrans/wave_1/wave-log.md。

## 最终终态

所有编排节点已记终态。UI 与签名 soft_failed；SPEC 原生 G4 三次失败后按契约带洞发布；业务流水线完成全部预算内恢复、B3/B5、Homecheck、冷启动与 Finalization，但原生检查 exit3：all 1 groups failed; no code landed（0/2 specs、0/1 groups 完成）。最终根收尾按原规则再跑兜底构建，SUCCESS / exit0 / 0 fixes / git clean，仅模板工程。没有工作流级 hard_stop，没有业务代码合并，没有活动派发或后台 waker，四项外部签发保持暂停。

最终报告：logic-convert-report.md。最后构建：final-build/build-fix-report.md；原始日志：final-build/build_attempt_1.log；HAP：final-build/bench-default-unsigned.hap。Homecheck：../homecheck/summary.json；冷启动：pipeline-smoke-output.log；业务验收：../spec_pipeline_state.json 与 ../spec-pipeline-report.md。详细原始失败原因及缺口均已列入最终报告。
