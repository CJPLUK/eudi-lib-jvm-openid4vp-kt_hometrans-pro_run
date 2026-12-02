按恢复版 UI Step5.5 认真完成实际接线，完整遵守下方原文。只负责本轮接线及所发现的已确认缺陷，不改源码或工具，不派子代理，不运行git。你不是独自在代码库，不撤销他人的代码。所有组已原生verified并提交，当前无组在跑。
harmony_project_dir=/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04
android_project_dir=/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r04
ui_info_root=/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/.hometrans/ui_info
ALL_MODULES=products/apitest,features/apiconsole,features/presentation,common/platform
ui_module=products/apitest
PARADIGM=V2，STATE_DOCS=available，image_read=true（本轮UI probe matched）
DEVECO_HOME=/Applications/DevEco-Studio.app/Contents；SDK=/Applications/DevEco-Studio.app/Contents/sdk/default
conversion_set=/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/.hometrans/ui_info/conversion_set.json
shell_contract=/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/.hometrans/shell_contract.json
reports=/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/.hometrans/queue_logs/G001.report.md, /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/.hometrans/queue_logs/G002.report.md
源码UI事实仍以 /Volumes/AndroidDev/Projects/vp-android-HiaGuR-r04/vpapp/src/main/kotlin/Activities.kt 为准。实际注册 Entry HAP 是 products/apitest（build-profile），实际Ability是 products/apitest/src/main/ets/applicationability/ApplicationAbility.ets，module.type=entry；shell_contract硬编码entry的路径不能当作真实注册入口，不创建entry目录或替代路径。
G001已创建完整1210真实目录；G002详情组件在features/apiconsole，仅产品Entry承载路由。创建并注册真实pages/ApiPage，取router参数api_id为string|undefined，缺失必须保留undefined，不能归一为空串；存在但未知id按源single查找失败抛明确错误。
业务公开API实现由后续Runner业务节点负责。本步不得用固定成功、伪造引用或假协议返回填充。shell requests中的deferred:logic真实实现工作应明确保留；UI可见接入部分在本步完成，销毁/超时取消若需接口应把取消调用入口接通并记录真实底层cancel仍由协议实现提供，不能把令牌失效当作底层取消。每项各自给出applied/deferred:logic:原因，不能用别项代答。
所有首轮及后续检查原始stdout/stderr和退出码保存 /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/.hometrans/work/wiring_logs/，本报告只在工作和实际门禁检查结束后原子发布。不得更改检查器、伪造证据或隐藏失败；原生blocked/needs human必须报告原文。
报告路径=/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/.hometrans/work/wiring.report.md，列每个改动文件、每条request的实际处置、未完成项；任何删除ets按原契约给来源与去向，禁止丢行为。完成只回复DONE wiring。

## Shell request ledger（原生 collect）
| id | request | verdict |
|---|---|---|
| G001#1 | {"kind":"route","route":"pages/ApiPage","module":"products/apitest","component":"features/apiconsole ApiPage","params":{"api_id":"string"},"reason":"Activities.kt:58-59; G002建立目标组件，Entry仅承载容器"} | |
| G001#2 | {"kind":"deferred:logic","interface":"ApiExecutor.execute(api: ApiCall, input: string): Promise<string>","implementation":"DeferredApiExecutor throws explicit deferred:logic; inject real migrated public API implementation in native logic stage","source":"Runtime.kt:25; Activities.kt:119-140"} | |
| G002#1 | products/apitest/src/main/ets/pages/ApiPage.ets创建@Entry容器，从router参数api_id取string \| undefined传features/apiconsole ApiPage.apiId（缺失保留undefined，不归一为空串）；HAR Index导出ApiPage，不反向依赖产品。 | |
| G002#2 | deferred:logic — 为ApiPage.executor注入真实ApiExecutor，保持全部1210公开API实现链、对象引用库、参数解码、serializer json样本编码往返与真实网络/显式responses。默认DeferredApiExecutor只显示真实失败，不能视为协议完成。 | |
| G002#3 | deferred:logic — ApiExecutor扩展真实cancel能力；销毁和30秒超时取消底层任务。目前令牌只阻止UI更新，不宣称底层取消。 | |

## 原版 Step5.5
 (after all groups return, before Step 6, in one background sub-agent)

The parent dispatches this section as one background sub-agent (SKILL.md Step 0.1), the way Step 2 is dispatched. The prompt file `${harmony_project_dir}/.hometrans/work/prompts/wiring.md` carries this section verbatim plus its inputs: `harmony_project_dir`, `android_project_dir`, `ui_info_root`, `ALL_MODULES`, `PARADIGM`, the paths of `conversion_set.json`, `shell_contract.json` and every group report (their `registry_requests` and `shell requests`). It forbids `git` and dispatching sub-agents. The agent writes `${harmony_project_dir}/.hometrans/work/wiring.report.md` with every file it edited, every request applied or rejected as a conflict, and every `TODO` route left with its `skip` reason, one line each (a table per kind). A defect it found and fixed gets its cause, evidence `file:line` and fix in a few lines, not a narrative (a long report costs a long turn). Every group has been released by now, so Scheduling rule 7 no longer reserves the registry surface for the parent and the agent edits it directly. "The parent" in the rest of this section means this agent. After the join, the parent re-runs the gate at the end of this section on every file `git status --porcelain` shows as modified or untracked (not only the files the report lists), then commits.

First confirm every group's `registry_requests` was applied (Scheduling rule 7); re-apply any a crash left half-done, since the merge is idempotent. Then:

Self-contained groups write only their own component files (Scheduling rule 3), so wiring them into hosts is the parent's job. For each component:
- import it in the host page and instantiate it;
- add a `@Local` show flag;
- bind the trigger (button / icon / menu entry) to toggle the flag. Navigation triggers get `router.pushUrl`. A trigger that still calls a placeholder ViewModel method is unwired.

**Shell hosts (only when `shell_contract.json` has `shell_hosts`).** Mount the `shell-content` groups in the entry page's shell before wiring navigation:
- the entry page owns the chrome once, and a content container that shows one destination at a time. Pick the container from the host's `chrome` facts and keep the chrome outside it: a bottom bar or tab strip over a switching content area; `SideBarContainer` for a drawer; `Swiper`/`Tabs` for a pager. `Navigation` goes outermost when the shell also needs a back stack for pushed children, because a `Navigation` inside `TabContent` cannot cover the `TabBar` (HarmonyOS FAQ faqs-arkui-1148);
- each `shell-content` page becomes a component instantiated in that container. Pass it the callback it takes for jumps to its sibling fragments, and bind that callback to the shell's own switch or stack push;
- the chrome's selected item follows the shown destination, and its taps call the same switch. No chrome item may be left as a `TODO: navigate`;
- apply the host's `transitions` to the container: declared animations as the mapping reference says, none declared means animation off.
Pages in a shell-content group that still declare `@Entry` are fixed here (drop the decorator and the `main_pages.json` row), unless the group's `skip`/`warning` reason says otherwise.

**No `shell_hosts`, but one chrome component already sits in several destination pages.** Before writing any copy, check whether the launcher Activity is a missed shell host: the UTG has ≥ 2 `fragment-transaction` or `view-swap` edges from it, and its source adds the chrome once (a layout XML widget, or `addView(<XxxNavigationBar>(…), LayoutParams(…, Gravity.BOTTOM))` in code). If so, build the shell as above and report the miss so `shell_contract.mjs` can be fixed. This overrides the per-page convention the groups already used and this prompt's `router.pushUrl` rule for the host's own destinations: the destination pages become shell content (their `@Entry` and bar copies go), and only edges to another Activity keep `router.pushUrl`. Do not give each destination its own `@Entry` page with its own bar and switch tabs with `router.pushUrl`. That stacks a page per tap, which Android never does. It also loses the indicator animation, and every copy re-creates the placement. If copies are truly unavoidable, copy the placement together with the bar: the host `Stack`'s `alignContent`, the margins, and the layer order. A bar copied without its parent's `alignContent` lands in a `Stack()` that defaults to Center. Inside the bar, a selection surface (indicator) is declared before the items: a `Stack` paints later children on top, so an opaque indicator written after them hides the selected icon and label, and `hitTestBehavior(None)` only lets taps through. 

Then wire navigation to real pages:
- walk `conversion_set.json`'s `page` rows and each page's `navigates_to`;
- an edge with `host_effects` (in `navigates_to` / `reached_from`, a captured page's `overlay_effects`, and `conversion_set.json` `overlay_effects`) also changes the host when the overlay opens or dismisses. When you move an overlay's mounting into its page, or write its trigger / onDismiss here, carry every effect with it: implement it from its `resolved` statements in the code that opens / dismisses the overlay and keep (or add) `// EFFECT: <id>` on or up to 3 lines above the implementing statement, or `// EFFECT-OMIT: <id> — <basis>`. The gate's `phase5_check --files` run checks every converted page's effects (`overlay-effect-uncovered`, `effect-marker-detached`);
- an `// UNWIRED: <android file:line> — <reason>` handler whose target is now converted gets its real body here, and the marker goes. Every one still left is listed in the report and carried into Step 7's Manual Follow-up TODOs;
- every edge whose target is a converted page gets a real `router.pushUrl` or component toggle;
- register each target in `main_pages.json`.

A remaining `TODO` route is legitimate only when its target is a `skip` row; cite the reason in the report. Also apply the `shell requests` the groups reported. **They come as a ledger**: the parent runs `node scripts/shell_requests.mjs collect --hp ${harmony_project_dir}` before dispatching this step and pastes its table into the prompt. The report answers every id `<GID>#<n>` on its own row with `applied`, `rejected: <reason>` or `deferred:<stage>: <reason>`. A row answered by a different request ("via unification (below)") is not an answer: say what this request asked and what now does it. `deferred` is for work another stage owns (persistence, a data-layer call); the UI-visible half is still applied here. Example: G003 asked for a runtime theme colour, the row was ticked by another group's store merge, and four tab pages kept the static colour. A request that sets shell or shared **structure** state (chrome visibility, badge, drawer, selected tab, AppStorage flag) is applied with the **Android source's initial state**, never a group's mock data-state. Example: a player bar that a source-only group mocked as visible, set as the shell default, appears on a captured home page whose reference has none. A request that mocks **content data** on a shared VM/Model (list items, forecast entries) is applied when every captured page that reads the field shows it populated in its reference, and rejected otherwise. "Pages that read the field" come from the Android source: every observer / collector / binding of that field, mapped to its UTG page, not only the pages of the group that asked. Several groups may request the same field; apply it once, in the VM/Model file, with values that reproduce every reader's reference. Either way, check it against every captured host page's reference screenshot first.

**Merging duplicate implementations.** When two groups wrote the same component (same Android source, different file names), the kept file is the **union** of both, never one side taken as a whole: list each side's exported members and behaviour branches (decode, loading state, error path, parameters) and keep the working one of each. Deleting the other file needs one report line `deleted <file> → merged into <file>: <what each side had, what was kept>`. Example: G029 had fixed the captcha decode in its copy, G033's copy still passed a Uint8Array, and this step kept G033's copy whole because it was "calibrated to capture" and deleted the fix.

**Theme closure.** When the contract's `theme.mode` is not `static`, wiring is where the theme takes effect, so it is done here, not left half-wired. Close each of these and list it in the report's `runtime_risks` table (`item | file:line | done / deferred:<stage>: <reason>`):
- every write of the theme mode (settings page, startup read) reaches `getApplicationContext().setColorMode(ConfigurationConstant.ColorMode.COLOR_MODE_DARK / _LIGHT / _NOT_SET)`;
- the entry ability reads the stored mode on launch and applies it again (`setColorMode` is not persisted);
- every runtime slot in `theme.runtime_slots` is read from `theme.state_module` on every page that shows it.
A choice that only lives in this agent's reasoning ("dark mode is handled by resource qualifiers") is not a decision: GATE `theme-mode-closure` fires when a mode is stored and nothing calls `setColorMode`.

**Global state contract.** For every `AppStorageV2` / `PersistenceV2` key shared across modules, write one row in the report: `key | class | owning module | connect sites`. The class and its connect (with a default creator) live once, in a shared HAR under `common/*` that every user imports. A feature module does not declare its own copy of the class to avoid importing the entry HAP: a same-named class in another file is a different type for the same key, and leaving the key uncreated to dodge that makes the first connect without a creator crash. GATE `appstoragev2-connect-creator` covers both shapes.

**Gate:** run `scripts/arkts_static_check.ts` (Step 6.1 command). `orphan-component` must be **zero** before Step 6. An exported struct that no file imports or instantiates can never render: every file is legal and the build is green, but every trigger is dead. Also, **every GATE in a file this step edited must be zero**. Wiring is new code that no group's Phase 5 ever saw. 
