[Chinese original](wiring.md) · [English document index](../../../../../DOCUMENTS.en.md)

# Wiring task
image_read=true from fresh probe. PARADIGM=V2. STATE_DOCS=available.
You own wiring only; all group workers have returned. You are not alone; do not revert others' edits. Do not run git or spawn subagents. Tools and Android source are read only. Do not change tool files or documentation.
harmony_project_dir=/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02
android_project_dir=/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r02
ui_info_root=/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02/.hometrans/ui_info
ALL_MODULES=products/vpworkbench,features/apiworkbench,features/presentationprotocol,common/runtimeservices
ui_module=products/vpworkbench
DEVECO_HOME=/Applications/DevEco-Studio.app/Contents
conversion_set=/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02/.hometrans/ui_info/conversion_set.json
shell_contract=/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02/.hometrans/shell_contract.json
group reports=/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02/.hometrans/queue_logs/G001.report.md and /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02/.hometrans/queue_logs/G002.report.md
Write full report /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02/.hometrans/work/wiring.report.md; one row for EVERY ledger id, applied/rejected/deferred:<stage>:reason. Registry discrepancy pages/Api versus pages/ApiPage: use real directory handler pages/ApiPage and one HAP wrapper, do not retain duplicate unused feature @Entry wrappers if unneeded. Preserve actual 1210 API metadata, JSON state and true source navigation. Protocol executor implementation belongs subsequent native business stage; defer that request honestly without fixed successful results. No library metadata substitution for actual execution.
Shell ledger (verbatim structured content):
{
  "schema": "shell-requests/1",
  "requests": [
    {
      "id": "G001#1",
      "group": "G001",
      "text": "Create the pages/MainPage HAP @Entry wrapper in products/vpworkbench and instantiate MainCatalogView exported by features/apiworkbench; use loadContent('pages/MainPage') as the entry point and retain the window's default safe area."
    },
    {
      "id": "G001#2",
      "group": "G001",
      "text": "Create the pages/ApiPage wrapper in products/vpworkbench, read route params.api, and instantiate G002 ApiDetailView; preserve the real ID in params.api_id. The features/apiworkbench Index exports MainCatalogView and ApiCatalogModel (the catalog is reusable in the logic stage); wiring centrally handles dependencies and registration."
    },
    {
      "id": "G001#3",
      "group": "G001",
      "text": "In the protocol stage, install the real execution port G002 ApiExecutionBinding, covering all 1210 items in this catalog; do not substitute this catalog's metadata for the execution chain. Preserve the original inventory/bindings in this feature's rawfile."
    },
    {
      "id": "G002#1",
      "group": "G002",
      "text": "The product HAP registers a thin Entry wrapper for pages/Api and imports ApiDetailView({api}). router.params.api is an ApiDetailDescriptor containing a id/title/signature/source/parameters array of {name,type}; the catalog must carry real entries and must not default to the collected 144. The feature ApiPage supports the same parameter contract; wiring selects a single product entry point."
    },
    {
      "id": "G002#2",
      "group": "G002",
      "text": "In the business logic stage, implement ApiExecutionPort using a real public API call chain, and invoke ApiExecutionBinding.install(port) at startup. execute(apiId,jsonInput) performs parameter conversion, reference handling, networking, serializer round trips, and result rendering; cancel(apiId) handles leaving the page or a 30-second timeout. When unbound, it honestly displays an executor-not-connected error, with no fixed success value."
    }
  ],
  "unreadable": []
}

### Step 5.5 — Wiring (after all groups return, before Step 6, in one background sub-agent)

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


| id | request | verdict |
|---|---|---|
| G001#1 | Create a pages/MainPage HAP @Entry wrapper in products/vpworkbench and instantiate MainCatalogView exported by features/apiworkbench; use loadContent('pages/MainPage') as the entry point, keeping the window's default safe area. | |
| G001#2 | Create a pages/ApiPage wrapper in products/vpworkbench, read route params.api, and instantiate G002 ApiDetailView; retain the real ID in params.api_id. The features/apiworkbench Index exports MainCatalogView and ApiCatalogModel (the catalog is reusable in the logic phase); dependencies and registration are handled centrally by wiring. | |
| G001#3 | In the protocol phase, install the real execution port for G002 ApiExecutionBinding, fully covering all 1210 items in this catalog; do not substitute this catalog metadata for the execution chain. The original inventory/bindings are retained in this feature's rawfile. | |
| G002#1 | The product HAP registers a thin Entry wrapper at pages/Api and imports ApiDetailView({api}). router.params.api is an ApiDetailDescriptor containing a id/title/signature/source/parameters array of {name,type}; the catalog must carry real entries and must not use the captured 144 as the default. The feature ApiPage supports the same parameter contract; wiring selects the sole product entry point. | |
| G002#2 | In the business logic phase, implement ApiExecutionPort through a real public API call chain, and invoke ApiExecutionBinding.install(port) at startup. execute(apiId,jsonInput) handles parameter conversion, references, networking, serializer round trips, and result rendering; cancel(apiId) responds to leaving the page/a 30-second timeout. If unbound, it truthfully displays an executor-not-connected error, with no fixed successful value. | |
