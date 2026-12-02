[Chinese original](g01-vpapp.attempt2.bound.md) · [English document index](../../../DOCUMENTS.en.md)

node scripts/dispatch.mjs /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02/.hometrans/app-migrate/reqgen/run-20261130-114939/generation/pages start g01-vpapp --token 6b66a3

# Task Group: g01-vpapp

## Specification Unit

- activity:MainActivity (page: activity:MainActivity, part 1/1, est: 4)
- activity:ApiActivity (page: activity:ApiActivity, part 1/1, est: 3)

## Page Information

- activity:ApiActivity: ApiActivity
- activity:MainActivity: MainActivity

## Evidence Paths

The evidence ledger for this group's pages is written by prepare and is read-only:
- activity:ApiActivity（ApiActivity）：
  - `evidence/activity%3AApiActivity/composition.json`
  - `evidence/activity%3AApiActivity/candidates.json`
  - `evidence/activity%3AApiActivity/assertions.json`
  - `evidence/activity%3AApiActivity/unknowns.json`
- activity:MainActivity（MainActivity）：
  - `evidence/activity%3AMainActivity/composition.json`
  - `evidence/activity%3AMainActivity/candidates.json`
  - `evidence/activity%3AMainActivity/assertions.json`
  - `evidence/activity%3AMainActivity/unknowns.json`
Do not modify any files under `evidence/`.
The global fact base is under `/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02/.hometrans/app-migrate/reqgen/run-20261130-114939/generation/pages/facts/`:
- symbols.json: {symbols: [...]}
- entities.json, endpoints.json, stores.json, strings.json, libs.json

Source root directory `/Volumes/AndroidDev/Projects/vp-android-HiaGuR-r02`—evidence slices are an index, not the sole source. Every value in the contract
must be traceable to a source in this tree: when a slice says "query parameters include…", retrieve every parameter name from the source code;
when a slice says "and other options", retrieve the complete enumeration of values from `res/values*/arrays.xml` or declarations at the same level.
The approach is platform-independent: for Android, read Kotlin/Java and res; for uni-app, read .js/.ts/.vue.

## Behavioral Evidence Verification Order

See `references/behavior-ledger.md` for the complete fields, unknowns, waivers, and linking protocol; read the protocol before writing audit artifacts.
Follow this order for every attempt:
1. Read interaction_scans and locate failed and truncated units: inspect every interaction_scans record for each SourceUnit. Units whose status is not ok or whose truncated is true must be reviewed first in this round.
2. Read each SourceUnit and any necessary related resources: first read the page evidence ledger (composition / candidates / assertions / unknowns) and source code, using the source code as authoritative to fill in values and branches. Read embedded content, collapsed overlays, and the same source code reused across pages. The same file may serve as both an embedded unit of a host page and the main body of an overlay page; assertions and reviews must still follow page ownership.
3. Add semantic assertions and candidate_ids[]: candidate_ids[] must retain all sources of merged candidates, rather than listing only one.
4. Write the SourceUnit conclusion + complete assertion_ids: conclusion must be either assertions-found or no-assertions-found, and assertion_ids must cover every assertion attributed to that SourceUnit.
5. Write explicit resolutions for fully reviewed truncated units and composition unknowns: after reviewing a truncated unit, an explicit resolved resolution must be written. Each unresolved item with scope composition in `unknowns.json` must also be assigned `resolved` or `no-user-observable` with current evidence. Omitting these items leaves composition unclosed and the page at partial.
6. Handle candidate dispositions and planned dispositions: candidates with terminal review results (supported / refuted / insufficient) must have terminal dispositions; promoted requires promotions records, and waived requires a valid reason and current evidence. Candidates that are pending or failed remain without dispositions, leaving the page at partial; do not write a disposition before the review is complete. Every assertion must have a terminal state.
7. Write this round's static findings to `behavior/attempt-2/g01-vpapp/discovery.json` page by page in page order, persisting each page's content before processing the next page; do not write `gen.mjs` or any unified generator.
8. Run the prerequisite audit: `node scripts/behavior-audit.mjs /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02/.hometrans/app-migrate/reqgen/run-20261130-114939/generation/pages pre g01-vpapp --attempt 2`; if it fails, correct discovery.json before rerunning.
9. After the prerequisite audit passes, write each specification draft to `drafts/attempt-2/<stem>.json` in the same page order (<stem> is derived from stemOf(spec_id)), persisting each draft before processing the next page.
10. After completing the draft, write `behavior/attempt-2/g01-vpapp/post-review.json`. drafts_digest can be calculated using `node scripts/behavior-audit.mjs /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02/.hometrans/app-migrate/reqgen/run-20261130-114939/generation/pages digest g01-vpapp --attempt 2`; do not infer it from failure messages.
11. Run the post-audit: `node scripts/behavior-audit.mjs /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02/.hometrans/app-migrate/reqgen/run-20261130-114939/generation/pages post g01-vpapp --attempt 2`; if the post-audit fails, correct the draft based on the failure reasons and rerun it.
12. Submit immediately after the post-audit completes; see the submission command below.
When drafting, align coverage with candidate dispositions: write promoted candidates to coverage.interactions, waived candidates to coverage.excluded, and keep unknown candidates partial. If a candidate-supported interaction signal is unknown or its review is incomplete, it does not need to be claimed or excluded in coverage; simply keep the page partial.
Submission and finalize reread the current source bytes: any change after review completion results in source-changed, and the page returns to partial. A recorded review cannot turn it back into complete.
The pre and post artifacts are both in the same `behavior/attempt-2/g01-vpapp/` directory; do not create a separate directory.

## Output paths

Write the draft for each specification to `drafts/attempt-2/<stem>.json`, where <stem> is derived from stemOf(spec_id).

## Body text rules

The Scenario body text (`summary` and `scenarios`) addresses both reviewers and downstream coders: describe both user-perceptible behavior
and the data facts needed to implement it.
- Do not write class or method names; copy data field names, key names, parameter names, and enum values exactly as spelled in the source.
- Do not write file:line references.
- Do not write framework type names (Activity, Fragment, ViewModel, etc.).
- Do not write dp/sp/px/dip dimensions (including unit names appearing on their own) or color values.
- Do not write assignment expressions; describe data values in declarative sentences such as "the code field is 1001."
Write the body text in Chinese. The summary must contain at least 60 Chinese characters, and each step must contain at least 8 Chinese characters.

The **fact worksheet** (`scenarios[].contracts`) is structured input to be incorporated into the text; it will not appear in the final document.
Write implementation details in the Scenario that directly uses them; do not abbreviate them with "etc." or other vague wording. Place each contract only in the Scenario that uses it; shared contracts may be repeated across multiple Scenarios. Do not write page-level `contracts`:
- `endpoints`: the method, full URL, all parameter names and types, whether each parameter is required, response fields, and timeout for each network endpoint
- `stores`: the key name, type, default value, and **complete enumeration of possible values** for every persistence key (without omissions)
- `entities`: the data structure name and each field's name, type, nullability, and unit; if it comes from a Room @Entity, also write the `operations` array (each item contains method and function fields, taken from the fields with the same names in entities.json)
- `rules`: conversion formulas, boundary values, rounding rules, and formatting rules, written as actionable declarative sentences

Take contracts from entities.json / endpoints.json / stores.json under `facts/` and the evidence excerpts; for the `scenarios[].contracts` field structure, see
`references/spec-template.md`. If a Scenario has nothing to include, omit its `contracts`; do not add an empty array merely to fill the slot.
Framework type names and file:line references are still prohibited in the worksheet—writing `Fragment` there will lead the coder to implement a Fragment accordingly.
Before drafting behavior, read entry candidates, operation_candidates, response_spans, and evidence assertions, then expand the actual behavior according to the Scenario and step assignments in operation_reviews.
contracts only supplement implementation facts; they do not replace triggers, state transitions, interface content, exception handling, or boundary behavior.
The semantic categories supported by evidence are not a fixed list of eight categories; each category must have operation_id, category, and claim_token written on its corresponding coverage.behaviors link, which must point to a step containing that behavior from the source text.
For actual response_spans, map callback, promise, complete, and response-interceptor to ui-result, ui-result, reset, and state-transition, respectively; when category/assertion_id is missing, bind using the exact locations of the response span and the assertion's evidence_refs. Record scoped unknown for unrecognized roles or explicit categories; an invalid category must not fall back to the actual-role mapping. Audit each response branch independently; when one assertion is bound to multiple branches, each specified link must carry a distinct, exact response_span/response_role and satisfy the corresponding evidence and scenario/steps assignments. Shared links that are actual duplicates or lack identity are still rejected. Semantic assignment for entry-only does not require fabricating an operation candidate.

## Final step: incorporate naturally

Before submitting the draft, naturally rewrite the facts in each Scenario's `contracts` into that Scenario's `steps`, so that the final SPEC conveys implementation facts through its steps alone:
- Place each fact in the step that consumes it: request facts belong in the step that initiates the request; key names, default values, and enum values belong in the steps that read or write persisted data;
  field names, types, and units belong in display or calculation steps; conversion and boundary rules belong in the steps that perform conversions or make decisions. Write complete sentences, not parameter lists.
- Do not change the number or order of existing steps: do not delete, merge, or reorder steps; only rewrite their text. If genuinely necessary, append steps only at the end of the Scenario, keeping existing step numbers unchanged.
- Copy data facts exactly as spelled in the source (URLs, parameter names, key names, enum values, and field names); do not write class or method names, file:line references, or assignment expressions,
  or dp/sp/px/dip and color values (including unit names appearing on their own); rewrite visual numeric values as business descriptions ("the size setting is large"). Field names, parameter names, and key names are required facts and do not count as source code symbols.
- Write shared facts in full in every Scenario that consumes them; do not use abbreviated references such as "same as above" or "as in Scenario one."
- After incorporation, `steps` must not contain subheadings or explanatory paragraphs such as "Implementation contracts" or "Network endpoints."
- Self-check: compare against `contracts` item by item to confirm that the URL, method, every parameter name, response field, key name, default value, all enum values, and every field name appear in this Scenario's steps; add anything missing.

## Rules for writing Scenarios and steps

### Writing principles

The final SPEC must comply with the following rules:

- Requirements must be decomposed into atomic Scenarios, which together constitute a requirement.
- Each atomic Scenario corresponds to only one normal use case or one boundary/exception use case.
- Atomic Scenarios must be comprehensive and nonredundant.
- The SPEC must include a semantic description of the requirement, semantic descriptions of the Scenarios, and descriptions of the Scenario flows.
- Each Scenario flow description must include the sequence of triggering operations and the logical execution steps for that Scenario.

The following sections explain how to apply these principles. The rules constrain only the final SPEC body text; retain source code symbols, paths, and `file:line` when collecting evidence.

### Expand based on evidence

Expand only branches actually implemented in the source that affect user-perceptible behavior. Every Scenario, step, and result must be traceable to source evidence. Do not fill gaps in the source with behavior typically found in similar products.

- Do not add timeout, permission, retry, or empty-state Scenarios without evidence merely because similar software typically has such behavior.
- Fixed text, sources of dynamic text, quantities, thresholds, formats, retention policies, and recovery behavior all require evidence. Do not invent fixed error messages or replace dynamic text with unsupported literal values.
- When the source uses dynamic error text, state its actual source, for example: "Display the error text returned by the server."
- Displaying no text prompt on failure is also valid behavior. Describe only the actual observable result, such as loading ending, old content being retained, or another actual result; for example: "After the request ends, stop loading and retain the old content without displaying an additional prompt."
- An internal failure with no user-perceptible result should not be written as an interface Scenario. Do not invent prompts, navigation, or state changes merely to cover a failure type.
- **Evidence of "what the interface displays" comes from rendering branches, not state assignments**. Assigning a value to a state in a ViewModel (such as `loadMoreState = PullToLoad` when the list is empty) only establishes that the value exists, not that it is rendered. Before writing steps such as "display / show / appear," first find the interface code actually rendered in that state (Compose `when (state)` / `if` branches, View `visibility` settings, or Adapter item types), and confirm that the branch reads the value and renders the corresponding element. If the branch does not read it, do not describe it as a visible element; if it needs to be recorded, describe it as a nonvisible state fact (for example, "the load-more state resets to its initial value"), without using "display." Example from the CoolMall order list: the `Empty` branch of `BaseNetWorkListView` renders only `EmptyData`, while the load-more footer appears only within the list content of `Success`; the SPEC described the `PullToLoad` assignment for an empty list as "the bottom of this tab displays the initial state for pulling up to load more." The review consequently rated it PARTIAL, and the fix added "上拉加载更多" ("Pull up to load more") at the bottom of the empty tab.

### Atomic Scenarios

Different user entry points, preconditions, source branches, observable results, or side effects should be split into separate Scenarios. Merge only when the interface or equivalent trigger methods, preconditions, source branches, observable results, and side effects are all identical.

An atomic Scenario is the smallest independently verifiable user-perceptible path:

- It corresponds to only one normal use case or one boundary/exception use case; it cannot contain both, nor can it contain two branches of the same decision;
- it has only one trigger sequence;
- it has only one observable result;
- it can be verified independently; referencing the same path is acceptable, but missing preconditions are not.

| Use case type | Meaning | Typical examples |
|---|---|---|
| Normal | A representative successful path with typical data | Entry and first frame, data readiness, primary interactions |
| Boundary/exception | The edges of the valid domain | Empty, minimum, maximum, duplicate, conflict, rejection, timeout, interruption |

Do not shorten the SPEC by compressing normal, empty-data, failure, timeout, or recovery paths into multiple "if" branches within one Scenario. Each path still requires source evidence. Consecutive display steps in the same data-ready state may remain in one Scenario.

- Keep only one Scenario for the same trigger and the same result.
- Do not split fields or items into multiple Scenarios when their source, format, visibility, and empty-state behavior are identical.
- Changes in nouns alone ("the first song" / "the second song") are data variations, not Scenarios.
- A Scenario that mixes success and failure or contains two unrelated results must be split.

### Source inspection dimensions for expanding Scenarios

Before drafting, inspect the actual behavior of the page source along each dimension below. These dimensions help discover implemented branches; they are not a fixed checklist of Scenarios required for every page. Expand only items implemented in the source that affect user-perceptible behavior.

| Dimension | Source inspection items |
|---|---|
| Input and submission | Empty input, whitespace-only input, leading and trailing whitespace, valid input, length boundaries, overlong input, invalid characters, clearing input, duplicate submission, rapid consecutive submissions |
| Data display | No cache, existing cache, loading, complete data, missing fields, empty fields, data source priority, fallback, conditional hiding, formatting boundaries |
| Network requests | No network, connection failure, connection or read timeout, service or business failure, empty response, malformed response, missing fields, retries implemented in the source, policy for existing content |
| Lists and pagination | Initial load, empty list, exactly one page, more than one page, append or replace, loading complete, pagination failure, relationship between refresh and pagination |
| Permissions and services | First request, grant, denial, permanent denial, service disabled, cache or default fallback, system settings and rechecking after return |
| Overlay flows | Opening, valid or invalid confirmation, cancellation, closing via Back, repeated opening, host state after closing |
| Local reads and writes | No records, read success or failure, corrupted data, default values, write success or failure, rereading after reentry |
| Lifecycle | Cold start, reentry, back navigation, page recreation, settings changes, saving on exit; see "Lifecycle and invalidation notification axis" for details |
| Repeated operations | Adding or canceling, toggling switches, repeated taps, retriggering while in progress, updates to related areas |

### Writing Scenario flows and steps

A Scenario flow description consists of a sequence of triggering operations and logical execution steps:

- The sequence of triggering operations identifies the pages, controls, gestures, dialog operations, or lifecycle events that lead to the use case.
- The logical execution steps describe the validation order, branch decisions, business-level data operations, state changes, feedback, and navigation.
- Each step describes only one action or one observed result.
- Preserve the validation order and short-circuit order; which prompt appears first is user-visible behavior.
- Copy prompt and dialog text exactly from the interface (except localizable resources; see "Localizable text and enums" below).
- Use only business terminology; rewrite class and method names according to `body-language.md`; copy data facts (URLs, parameter names, key names, field names, and enum values) exactly as spelled in the source.
- End with an observable result; do not append a summary or test conclusion.

"Preconditions → user or system trigger → validation or processing → in-progress state → observable result → completion" is only an optional inspection sequence, not a set of slots that every Scenario must fill. Organize steps around the phases the Scenario actually passes through; do not add unsupported content merely to complete the sequence.

- Each step must express one verifiable action, processing rule, or observable result; do not compress independent branches into a single step.
- State the actor, target, and result so reviewers can determine who did what to which object, under what state, and what was observed afterward.
- State fixed text supported by source evidence, the sources of dynamic text, quantities, thresholds, formats, units, and order. Do not provide values without evidence.
- For display-only Scenarios, state at least the entry conditions or data state, the data source or derivation method, and the specific display result.
- Dynamic error text and silent failures are both valid when consistent with the source code; not every error requires a fixed literal message.
- Do not replace necessary steps with abbreviated cross-Scenario references such as “same as above,” “follow Scenario one,” or “same as Scenario two.” Each Scenario must independently state its own trigger, processing, and result.
- Do not pad the text by repeating conclusions, mechanically splitting sentences, or piling up vague wording.
- Record interfaces, storage keys, and field names in the consuming Scenario’s `contracts` as a factual draft, and naturally integrate them into that Scenario’s steps before submission; repeat shared facts in full in every Scenario that consumes them. Do not add a page-level `contracts` field.
- Copy data values with their exact source-code spelling, but do not write assignment expressions: write “the code field is 1001,” not `code=1001`.

Do not introduce additional restrictions requiring at least two steps per Scenario or at least 12 Chinese characters per step. Retain the existing minimums for Chinese: each step must contain at least 8 Chinese characters, and each summary at least 60 Chinese characters. Complete, concise single-step Scenarios are valid.

#### Natural integration: incorporate contract facts into steps

Before submitting a draft, perform one integration pass: rewrite every fact in the Scenario’s `contracts` as a natural Chinese sentence within the step that consumes it. The drafting model performs this pass; it is not a mechanically appended appendix.

Develop the behavioral content first from entry candidates, `operation_candidates`, `response_spans`, and evidence assertions, and write it according to the Scenario and step ownership in `operation_reviews`. **contracts only supplement implementation facts; they do not replace triggers, state transitions, interface content, exception handling, or boundary behavior**. Semantic categories come only from evidence; do not force a fixed set of eight categories onto every page. For every category supported by evidence, write `operation_id`, `category`, and `claim_token` on the corresponding `coverage.behaviors` link, and point to the step containing that original behavior.
For actual `response_spans`, assign `callback`, `promise`, `complete`, and `response-interceptor` to `ui-result`, `ui-result`, `reset`, and `state-transition` respectively; when `category` / `assertion_id` are absent, match the exact locations of the response span and the assertion’s `evidence_refs`. Unrecognized roles or explicit categories must be recorded as scoped unknown; invalid categories must not fall back to the actual role mapping. Audit each response branch independently according to its scenario, steps, and response span; one branch of the same `operation_id` / `category` cannot satisfy the requirements for another branch. When the same assertion is bound to multiple branches, each specified link must carry distinct, exact `response_span` / `response_role` values; genuinely duplicate shared links or shared links lacking identity are still rejected. Entry-only semantic ownership does not require a fabricated operation candidate, but only an evidence-backed entry assertion can own that review. Valid unknown / waiver cases retain their original partial or waived delivery status and must no longer report `semantic-category-missing`.

- Place request facts in the step that initiates the request; key names, default values, and enum values in the steps that read or write persistent storage; field names, types, and units in display or calculation steps; and conversion and boundary rules in the steps that perform the conversion or evaluation.
- **Do not change the number or order of existing steps**: do not delete, merge, or reorder steps; only rewrite their text. When genuinely necessary, append steps only at the end of the Scenario, keeping existing step numbers unchanged (`coverage.behaviors[].steps` depends on this order).
- Copy data facts with their exact source-code spelling; do not write class or method names, `file:line`, assignment expressions, `dp`/`sp`/`px`/`dip` (including unit names appearing alone), or color values. Field names, parameter names, and key names that the contract requires to be copied verbatim are facts that must appear in the body and do not count as source-code symbols; rewrite visual numeric values as business descriptions (“the size setting is large”).
- Do not write these as subheadings or explanatory paragraphs, and do not use “same as above” or “follow Scenario one.”
- Self-check: compare against `contracts` item by item and confirm that the URL, method, every parameter name, response field, every key name, default value, all enum values, and every field name appear in this Scenario’s steps.

**Implementation facts that cross boundaries**: first record implementation facts such as methods or services and methods, URLs or service endpoints, request headers or metadata, field names, protocol commands, and key names in the consuming Scenario’s `contracts`, then integrate them into that same Scenario’s steps alongside the resulting observable behavior.

| Boundary | Facts that must be stated in full in the steps | Where to integrate them |
|---|---|---|
| HTTP / gRPC | HTTP method or gRPC service and method, URL or service endpoint, request headers or metadata, query/path/request-body or message fields, response fields, timeout | The step that initiates the request |
| Private protocol / socket / WebSocket | Direction, handshake and subprotocol, header/version/command/length, frame structure and field order, encoding, validation | The step that assembles, sends, or decodes the frame |
| Persistence | Keys, types, default values, all possible values, fields | The step that reads or writes persistent storage |
| Callback / observer / event | Registration, trigger conditions, payload fields, order and timing | The step that triggers the event and refreshes the display |

**Localizable text and enums**: when text or enum labels come from localizable resources (`strings.xml` / `plurals` / `string-array`, UniApp `i18n/*.js`, etc., and are not marked `translatable="false"`), the body must still provide assertable text: give the logical name and list the values for each language, for example, “display localized text `confirm_text` (zh: `确定` [Confirm] / en: `OK`).” The current interface language determines which value is displayed. Do not provide only `default` or a single language column, and do not merely write “display the corresponding text according to the current interface language” while omitting the values for each language. For enums, fix only the language-independent values, and likewise list labels by language. Write resource mappings into the Scenario’s steps, for example, “the logical name of the confirmation text is confirm_text, with zh set to 确定 (Confirm) and en set to OK; Android uses confirm_text from strings.xml, while HarmonyOS maps the same logical name to string.json; do not assume the resource name is the same as on Android.” Only resources marked `translatable="false"` may have their literal values copied verbatim; hardcoded literals that are not resources must still be copied verbatim.

**Flow antipatterns**:

| Antipattern | Rewrite |
|---|---|
| “Call the interface to retrieve data” | Integrate the method, URL, parameter names, and value sources into the step that initiates the request, and state the result in the next step |
| “Perform validation” | List each validation check and its failure result in order |
| “Update the interface” | State the area being updated and the format used |
| “Handle success and failure” | Split into two atomic Scenarios |
| “Display a message” | Copy the message text verbatim |
| A step without a trigger | Add the triggering action sequence as step 1 |
| Append a “Network interfaces / Local persistence” section at the end | Delete the section and rewrite its content into the steps that consume it |

### Scope of data changes

When a Scenario involves creating, deleting, updating, or querying data, state synchronization, or data synchronization, explicitly list every affected data item. Do not describe only the point that triggers the change, or use vague wording such as “related data is updated synchronously” or “other locations change accordingly.”

For example, “after the user taps Favorite, update the global state and synchronously refresh related pages” is insufficient. State explicitly: the detail page’s favorite indicator changes to favorited, the song is added to the favorites data source and placed at the top (appended if the list is already open), the favorites count increases by one, and the playback page’s favorite indicator is synchronized; reversing each change when the user removes the favorite. Favorite fields and cache keys are implementation facts: record them in `contracts.entities` / `contracts.stores` and integrate them into the corresponding steps; do not merely write “update related data.”

- When drafting, follow the source code to list all affected data: every item written, deleted, updated, recalculated, or synchronized by this operation, including persistent records and their aggregate values, caches, in-memory or global state, lists and counts, data displayed on associated pages or components, and data read back after writing.
- For each item, state which data item it is, in which step of which Scenario it appears, what triggers it, and what it changes from and to (added, deleted, modified, cleared, recalculated, or unchanged).
- Write user-visible changes into Scenario steps; first record persistent records, cache keys, and in-memory or global state fields in `contracts.entities` / `contracts.stores`, then integrate key names, field names, types, and default values into the steps—G2 will require these facts to appear in the steps.
- Every item in the impact list must have a corresponding location in the final SPEC’s Scenario steps; when one operation affects multiple visible data items, describe each separately instead of combining them into one sentence.
- For cross-page effects, describe only data-layer results (such as “the song is added to the favorites data source”); the target page’s own SPEC is responsible for its display. Implementing this SPEC must not modify other pages’ code.
- Base the impact scope on the source code: do not omit effects reflected in the source code or invent effects that it does not show.
- State when each change takes effect after the write operation completes: which UI surfaces refresh immediately, and which reread data only when the target page next becomes visible; do not write “refresh immediately” for pages that are not open.

### Lifecycle and invalidation notification axis

For each page, check the source code against each of the four trigger categories, answering three questions for each: what is reread, who is notified, and where is the evidence? Static discovery registers matching hooks as candidates whose `trigger.kind` is `lifecycle-signal`; candidates identify line numbers only and do not determine semantics. Hooks not found by the scan must still be self-checked according to this section.

| Trigger category | Questions to check |
|---|---|
| Entry | What is read on first entry; on reentry, what is reread from persistent storage, what is requested again, and what retains its previous value |
| Return navigation | Which areas reread data after returning from a child page or dialog; which retain their previous values |
| Tab switching | Which data is reread when a tab is reselected without being destroyed and recreated; whether a refresh signal is still emitted when the selection state remains unchanged |
| Write operation completion | Which UI surfaces refresh immediately after a write operation; which reread data only when next visible |

Android search clues (the corresponding semantics form the candidate claim_token vocabulary):

| Search clue | Corresponding semantics |
|---|---|
| Zero-argument overloads of `onResume` / `onStart` in pages or view models, and Compose’s `LifecycleResumeEffect` / `LifecycleEventEffect` | Reread when visible again |
| `LifecycleEventObserver` / `DefaultLifecycleObserver` / `addObserver` / `onStateChanged` | Lifecycle coordination |
| Call sites of `observeRefreshState`, construction of `RefreshResult`, and `is` checks | Refresh result notification |
| Registration and collection of `LiveData` / `StateFlow` / `SharedFlow`, and `collectAsStateWithLifecycle` / `WhileSubscribed` | Subscription while visible |
| Global mode setting calls | Global mode taking effect |

After reviewing each lifecycle-signal candidate, choose one of three dispositions: user-perceivable behavior exists → write an assertion (put observable results in outcomes) and link it to a Scenario, determining the trigger category from the navigation structure and source code; confirmed absent → grant a valid waiver (no-user-observable) with source evidence; insufficient evidence → record unknown and keep the page partial. Candidates without a disposition remain pending; do not deliver them without review.

Base timing wording on the source code: write “refresh immediately” when changes take effect at once; write “reread on return” or “reread on next entry” when data is reread only upon becoming visible again. Do not use these interchangeably. The trigger sequence for an axis Scenario must start with the corresponding timing event, and its final step must state an assertable, observable result.

### Request bodies and response structures for network requests

When a Scenario involves a network request, describe the request body down to individual keys in `contracts.endpoints`; do not merely write “call the interface” or provide only a URL. Describe return results down to individual keys wherever possible as well. The contract is a factual draft: integrate the request method, full URL, every parameter name, and every response field as natural sentences into the request step that consumes them (see `spec-template.md` 1.4).

- For every request-body key, state its name, type, whether it is required, default value (the value used when unspecified), nested structure, and value source (interface input, local storage, a previous response, or a fixed value); likewise list query parameters, path parameters, and request headers individually, and use `in` to indicate where each belongs.
- **State field by field whether it is sent over the wire**: mark each parameter as required or optional; for optional parameters, state the sending rule in their `note`—under what conditions they are omitted (not selected, empty, equal to the default value, switch off, etc.), or whether the field is always sent (using the default value). If the original platform’s serialization omits default values, empty strings, or empty arrays, write “this field is absent from the request body when it equals the default value.” Do not generalize this as “empty if absent” or “send an empty value by default,” and do not send a default value as an empty value—the receiver may treat any included field as a filter condition. If a field is indeed always sent, write “always sent (using the default value)”; do not invent omission conditions to satisfy the format. HarmonyOS must retain the same sending semantics.
- Use only the keys listed in `spec-template.md`: put default values and value sources in the parameter’s `default` and `source`, and express nested keys as paths (such as `data.list[].id`) in `name`; additional keys cannot be incorporated into the steps and will be rejected by G2.
- When the request body is an object or array, clearly describe the hierarchy and every child key; do not write “other fields,” “etc.,” or provide only one example value.
- Wherever possible, list response field paths individually in `response_fields` (such as `current_temperature` and `hourly.temperatures[]`), using only field names or paths. Record the outer wrapper (such as code/data/message), types, nullability, and handling of missing fields or default values in the interface’s `note` and integrate them into the steps. Do not put them inside elements of `response_fields`—G2 requires elements to match the steps verbatim.
- Base key names, default values, and fixed values on the source code: when the SPEC does not state them, read the source locations that construct requests and parse responses to fill them in. Do not guess or omit keys that have default values.

G2 checks methods, URLs, parameter names, parameter default values, value sources, and response fields verbatim: a fact included in the contract but absent from the steps causes an immediate failure. Outer wrappers, types, nullability, and missing-field handling are outside the validation scope but must still be written into the steps, rather than left only in `contracts`.

### Keep the body platform-neutral

This applies only to the final SPEC body. The criterion is that readers must be able to write HarmonyOS code from it without opening the source project; it must contain nothing that requires knowledge of the Android or UniApp implementation or would cause errors if copied directly into HarmonyOS.

Product semantics to retain in the main text: business concepts and rules, evaluation order, prompt text, quantities and thresholds, defaults, sorting rules, value formats and units, user-visible names, refresh timing, and the user-perceptible parts of event sequences.

Implementation facts to include in steps: HTTP/gRPC endpoints and fields, headers or metadata, persistence keys and their migration semantics, protocol commands/versions/transactions, frame structures, encoding, field order and byte order, callback payloads, and file roles. First record them in the `contracts` working draft, then integrate them into the steps of the same Scenario without creating a separate section.

Visual and layout values to discard: dimensions, `dp`/`sp`/`px`, coordinates, margins and padding, alignment, hierarchy, spacing, corner radii, fonts, colors, backgrounds, shadows, and icon resources. Do not repeat directional terms from the source code (“right,” “above,” “on the same line,” “stacked”); describe the result instead (“the entire row is no longer displayed,” rather than “the row height becomes 0”).

Animation duration is an exception: state the exact duration in neutral units (“0.35 seconds,” rather than “about half a second”), and specify the order of concurrent animations; omit displacement, curve names, resources, and property names. For spring or velocity-based animations, describe only the feel; do not invent durations.

| Android / UniApp content prohibited in the main text | Rewrite as |
|---|---|
| Exception class names (`SecurityException`, `IllegalStateException`) | User-visible consequences: a prompt, a dialog remaining open, or an action having no effect |
| Platform constants and resource IDs (`PERMISSION_GRANTED`, bundle key, `R.string.*`) | Resolved text or concrete values (for multilingual resources, specify the logical name and the value in each language) |
| Platform types (`Bundle`, `IBinder`, `Intent`, `Context`, `Cursor`, `LiveData`, `Parcelable`) | Delete, or rewrite as product concepts (playlist, song) |
| Framework components and APIs (`Activity`, `Fragment`, `RecyclerView`, `ViewModel`, `SharedPreferences`, `PackageManager`) | The interface users see (page, dialog, list, toggle, menu) or a platform-neutral capability |
| SQLite/Room/DAO, raw SQL, query builders | Persistent records and their product-level fields |
| Network client class names (OkHttp, Retrofit, Volley, gRPC stub) | Network capabilities and business protocols |
| File APIs and absolute paths (`/data/data/...`) | Logical file roles, naming rules, and read/write/move/delete behavior |
| UniApp/Vue API（`uni.navigateTo`、`onShow`、`ref`、`reactive`、`pages.json`、`.vue`） | User-visible navigation, lifecycle outcomes, state changes, pages, controls, or persistence behavior |
| Permission strings (`android.permission.*`) | Capability names (location permission) and when permission is requested |
| Log text and exception messages copied verbatim from source code | Delete; logs are not visible to users |
| AIDL/Binder mechanisms (`AIDL`, `Binder`, `oneway`, `Stub`, `linkToDeath`) | Behavioral terms (real-time refresh, asynchronous callback, cross-process call) |
| Binder transaction codes and field order in Parcel/Bundle/Intent extras | Delete; these are transport details, not business protocols |
| Version branches (`Build.VERSION.SDK_INT >= Q`) | Delete if irrelevant to users; otherwise, describe the differences as Scenarios |
| Thread/Handler/Looper/coroutine/thread pool mechanisms | Describe only observable ordering, concurrency, or timing requirements |
| Analytics API names | “Report event: <event name>, with field <field name> set to <value>”; use the names and values from the source code |

### Vague wording is prohibited

A SPEC is a contract for reimplementation: any statement that cannot be translated into code or a test assertion is a defect.

| Prohibited wording | Rewrite |
|---|---|
| Display an appropriate prompt / provide a prompt | Show the toast “已添加到歌单” (“Added to playlist”) (copy the UI text verbatim) |
| Notify the user when the name is too long | If the trimmed name exceeds 100 characters, show the toast “歌单名称过长” (“Playlist name is too long”) |
| Several / a certain number / relatively large / a long time | 100 characters / 500 milliseconds / at most 20 entries |
| Sort according to certain rules | Sort in descending order by the time each song was added to the playlist |
| Perform appropriate processing / perform the necessary validation | Validate in order: trim leading and trailing whitespace → check for an empty value → check that the length does not exceed 100 |
| Store locally | Write to persistent playlist storage so that the change remains in effect when the page is reopened |
| Use any suitable default | The toggle is off by default; each page contains at most 20 entries |
| Refresh the page | Refresh song counts in real time on the playlist list page, playlist details page, and playlist selection dialog |
| Call a cloud API / make a network request | `POST https://...`, with request body fields `...`; determine the next step from response field `code`. For gRPC, specify the service, method, and message fields; for private protocols, specify the command/version/payload fields |
| Send data | Direction, frame/message fields, command/version, length, payload, field order, encoding |
| Return data / return a result | Return structure, field types and semantics, branch conditions |
| Callback notification | Registration, trigger conditions, callback fields, whether callbacks repeat, ordering and timing, and behavior after unregistration |
| Encode according to the format | Source-code facts such as JSON / field order / UTF-8 / little-endian / checksum |
| Read and write files | Logical file roles, naming rules, operation timing, failure behavior |
| Delete cached files | Delete the cover cache file `<歌曲id>.jpg` (`<song ID>.jpg`) (in the app's local cache directory, named by entry ID) |
| Report an event / record analytics | “Report event: <event name>, <field>=<value>”, matching the source code |
| Record a log | “Record log: <tag>, <level>: <message>”, only when the source code actually records it |
| May / generally / usually / recommended | Definite behavior |
| Determined by the platform / implementation-dependent | Business definitions supported by source code; record a gap if evidence is unavailable |

Also prohibited:

- **Failure terminology**: return an error code / return -1 / throw an exception / API returns / input parameter / return value → user-visible outcomes or concrete transfer behavior; failures with no visible outcome must not be included in UI Scenarios.
- **Open-ended enumerations**: etc. / and the like / several / multiple → enumerate every value or specify the exact quantity.
- **Layout and visual values**; the animation durations described above are the only exception for timing values.
- **Invented precision**: any number, default, limit, or enumeration value absent from the evidence is fabricated; omit values that the source code does not fix.
- **Unsupported sentences**: every sentence (including headings) must be supported; qualifications in a heading must not contradict weaker wording in that Scenario's steps.

### Behavior assertions and coverage links

Static discovery produces behavior assertions and discovered unknowns. Each assertion must have exactly one disposition, with an explicit link in the draft's `coverage.behaviors` identifying the Scenario and steps that cover it.

- `specified` links must point to `scenario` and `steps` that exist in this draft and are numbered starting from 1; keywords alone or a list of assertions do not constitute coverage.
- When an assertion's precondition is a navigation gate, the linked Scenario's steps must describe the gate in user-perceptible terms: where the user goes when the condition is met, and what prompt they see or where they are taken when it is not met. If entering the page already requires the same state (`required_state` or an interceptor), the entry Scenario already provides coverage, and the action Scenario need not repeat it. The audit mechanically checks gate-axis terms, and any omission is a hard failure; semantic review still determines whether both the met and unmet branches are fully described.
- `unknown` links must reference unresolved unknowns directly related to the same assertion; they must not borrow unrelated unknowns from the page or use unknowns to avoid writing content when sufficient evidence already exists.
- `waived` is valid only with structured justification and evidence: `duplicate-assertion` must point to the reviewed canonical assertion selected by the plan; `no-user-observable` and `out-of-scope` require current evidence, the latter accepts only `external-surface` or `explicitly-excluded-source`, and the draft must exactly match the scope rules in planned.
- `refuted` is a final conclusion that “there is confirmed to be no user-perceptible outcome” and can support only `no-user-observable`; `insufficient` is a final conclusion that “the evidence is insufficient to determine the trigger, preconditions, outcome, or side effects” and can support only `unknown` with related unknowns. They are not interchangeable, and neither counts as a pass.
- Unread source code, changed source code, stale evidence, unsupported constructs, and incomplete reviews are all unresolved blind spots. Without new evidence, these unknowns must not be rewritten as `specified`; stale evidence requires rediscovery, and an incomplete review requires the result to remain a partial delivery.
- `coverage.behaviors` and `discovery_digest` are used only for behavior-evidence audits and are not rendered in the SPEC body. Partial delivery is a generation-side status and must not appear in Scenario text, `specs.json`, or downstream coder instructions.

### Pre-submission checklist

Confirm the following before submission:

- The relevant source-code branches for every UTG interaction have been checked, rather than documenting only the normal path.
- Each of the four trigger categories has been checked against the source code using the “lifecycle and invalidation notification axes,” and every lifecycle-signal candidate has a final disposition.
- Every discovered exceptional path has an explicit disposition: a separate Scenario, steps within the same path, or confirmation that it has no user-perceptible behavior.
- Empty and partial data have been checked for lists and complex display areas.
- Every “present / display / appear” step maps to the UI branch that actually renders it in that state (`file:line number`), rather than merely to a ViewModel state assignment; verify each such step especially carefully in empty, error, and loading states, where these branches often render only a placeholder component.
- The in-progress, success, and source-implemented failure states of asynchronous operations have been checked.
- The write results and read-back behavior of persistence operations have been checked.
- Scenarios involving create, read, update, or delete operations, state synchronization, or data synchronization explicitly list every affected piece of data and its changes, without broad wording such as “related data changes in sync.”
- For Scenarios involving network requests, `contracts.endpoints` fully specifies every request body key, its type, whether it is required or optional, its default, its value source, and its sending rules (when an optional field is omitted, or whether it is always sent with its default value), describes the response structure as clearly as possible, and integrates these facts into the request steps.
- Vague wording such as “handle all other errors uniformly” has not been used in place of specific branches.
- Each Scenario can be read independently, with no omissions that rely on references to other Scenarios and no unsupported text, branches, thresholds, or outcomes added to fill gaps.
- Each Scenario corresponds to only one normal use case or one boundary/exceptional use case, without combining success and failure.
- Each Scenario's flow begins with the triggering action sequence and ends with an observable outcome.
- The main text contains no remaining source-code symbols, framework types, resources, package names, paths, or transport details.
- There is no prohibited wording; quantities use digits; enumerations are complete; prompt text is copied verbatim (for localizable resources, specify the logical name and the value in each language; copy non-resource literals verbatim).
- Data transfers across boundaries are described using concrete steps.
- Validation and short-circuit ordering match the source code.

## Heartbeat command

Use `node scripts/dispatch.mjs /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02/.hometrans/app-migrate/reqgen/run-20261130-114939/generation/pages beat g01-vpapp --token 6b66a3` to report progress during work.

## Submission commands and lock contention

Submit immediately after the post-audit (Step 11) passes; do not wait or continue unrelated work. If any discovery / pre-audit / post-review document is missing, submit will reject the submission with `Audit incomplete`. Complete the missing documents, then resubmit using the same attempt:
`node scripts/submit.mjs /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02/.hometrans/app-migrate/reqgen/run-20261130-114939/generation/pages g01-vpapp --token 6b66a3 --draft <draft.json>`。
If start, beat, or submit encounters `ledger busy`, make at most three attempts (including the initial attempt), using bounded backoff delays of 50ms and 100ms.
`ledger busy` indicates temporary lock contention, not task failure; if it remains busy after three attempts, stop retrying and report it to the orchestrator. Do not record it as a task failure.


## Host constraints for this round
Use scripts relative to /Volumes/AndroidDev/Projects/HomeTransPro-vp-restore-AEmbyC/skills/a2h-page-specgen. Only own this group attempt discovery/drafts/post-review and native start/beat/submit paths. You are not alone; never revert others. Do not spawn subagents. Tools, Android source and frozen UTG snapshot are read only. Do not modify any tool or its instructions. Preserve actual VP-only app behavior and actual1210 public API catalog. MainActivity/ApiActivity actual code resides vpapp/src/main/kotlin/Activities.kt, not only manifest; follow Catalog/Runtime/BenchBindings into real openid4vp public implementation chain. API metadata is not execution. Include genuine serializer roundtrip, object references, network/config/request/response/DCQL behavior when source evidence associates it with tested API execution; do not silently reduce to metadata display or fixed responses. The new UI already has an uninstalled ApiExecutionPort and reports failure honestly; this is not evidence original source lacks business behavior. Acceptance artifacts from this run at .hometrans/work/verify.report.md document UI-only tests, not protocol success. G4 must restate source page, target page and trigger association in actual scenario links. Submit immediately through native CLI after audits; no hand-written specs.json or state. Return a compact native result and evidence paths.


## Native retry attempt 2
Prior failure_reason (verbatim):
G4: edge activity:MainActivity → activity:ApiActivity in scenario 6: step navigates to a different destination; G4: interaction "输入搜索" ("Enter search text") not found in page record; G2: scenario 39 contract facts were not incorporated into the steps: endpoints/source: actual encryption
Watchdog has natively appended retry and claim generated attempt2/token6b66a3. Run start with current token first; all discovery/pre/post/drafts/submit must belong to attempt2. Preserve attempt1 evidence; do not edit its artifacts, immutable evidence, plan or ledger manually. Reuse source understanding, but re-read current evidence and establish all required current-attempt audit artifacts honestly. Fix only demonstrated authoring defects; do not invent interaction tokens or page destinations to satisfy a gate. If a runtime fatal/lock/conflict/human blocker occurs, stop and report according to the skill.
