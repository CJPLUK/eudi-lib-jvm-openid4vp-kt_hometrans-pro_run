[Chinese original](issues.md) · [English document index](../../../../../../DOCUMENTS.en.md)

# chunk:g1c1 native content retry failed

type: validation_failure
unitId: chunk:g1c1
attempt: 2
TASK_BASE: f27d335125e00325aa867f7e954e322947a3f394

No commit was created. This is a failed content retry, not a successful catalog migration. Attempt 1 and its ledger verdict were preserved. The two inherited untracked files were preserved without edits. No Runner/dispatch state, source, SPEC, design, registry, lock file or shared index was written. No build, signing, installation, device probe or network request was performed.

## Required chain and concrete failure

The worktree has metadata and a search/sample ViewModel, but no callable implementation. `ApiCatalog.ets:3` describes calls; it does not contain executable public bindings. `CatalogViewModel.ets:12` manages search/selection/input but does not execute a library API. `products/bench/src/main/ets/pages/Index.ets:1` remains the greeting entry. The presentation and securetransport MainPage files are greeting shells. Catalog completeness and successful static hooks therefore prove none of the required real protocol execution paths.

Source inspection confirms a real implementation is necessary: `vpapp/src/main/kotlin/Activities.kt:99` invokes `api.run(Inputs(args))` inside a 30-second timeout, `Runtime.kt:53` recursively creates typed native objects, `Runtime.kt:88` configures Ktor network engines, and `Runtime.kt:121` resolves registered concrete classes. `BenchBindings0.kt:19` directly constructs `Client.Preregistered`, while `TypeCatalog.kt:3` registers actual Kotlin classes, not JSON records. Copying catalog metadata, returning JSON objects named after these classes, or a dispatcher that fails for every ID would not implement this chain. No such substitute was introduced.

The retry did not implement the required native protocol providers, executable bindings, type construction/compatibility, serialization, session storage, execution cancellation/deadline, or HTTP lifecycle. This is an unresolved implementation failure, not a claimed platform capability gap, an approved deferral, or a source/design exception. All 24 end-to-end scenarios remain incomplete; no partial code is submitted as successful.

## Scenario self-check

|Scenario|Whether the self-check passed|Reason for failure|
|---|---|---|
|so-1 Scenario 1|No|Startup still renders products/bench Index greeting; catalog is not bound.|
|so-1 Scenario 2|No|Untrimmed filtering exists in CatalogViewModel, but no search input is bound.|
|so-1 Scenario 3|No|Zero-hit filtering exists in CatalogViewModel, but no list/count is bound.|
|so-1 Scenario 4|No|Empty search restores the model entries, but no rendered list is bound.|
|so-1 Scenario 5|No|Selection metadata exists; there is no real invocation destination.|
|so-1 Scenario 6|No|Model close preserves search, but no invocation navigation/lifecycle is wired.|
|so-2 Scenario 1|No|Sample generation exists; invocation page metadata and controls are not bound.|
|so-2 Scenario 2|No|Model rejects missing IDs; no invocation destination exists to close.|
|so-2 Scenario 3|No|No real public-call dispatcher, cancellable execution task, running state or timeout.|
|so-2 Scenario 4|No|No native result unwrapping or session-object storage.|
|so-2 Scenario 5|No|No real dispatcher returns null for rendering.|
|so-2 Scenario 6|No|No real result storage/list traversal.|
|so-2 Scenario 7|No|No real Pair result/storage/recursive children.|
|so-2 Scenario 8|No|No native serializer implementation or decode/encode round trip.|
|so-2 Scenario 9|No|No native serializer instance to store or reuse.|
|so-2 Scenario 10|No|No invocation task/input parser/error display chain.|
|so-2 Scenario 11|No|No real public call/codec failure chain or dynamic error rendering.|
|so-2 Scenario 12|No|No cancellable execution/30-second deadline.|
|so-2 Scenario 13|No|No native object reference registry or compatible-type check.|
|so-2 Scenario 14|No|No native object registry/type failure path.|
|so-2 Scenario 15|No|No native registered-type construction, compatibility metadata or recursive conversion.|
|so-2 Scenario 16|No|No invocation destination task to cancel on destruction.|
|so-2 Scenario 17|No|No native HTTP client provider/full-URL configured-response path.|
|so-2 Scenario 18|No|No native protocol network/response-decode chain.|

|Mocks involved|Whether they have been removed and replaced|Actual implementation|
|---|---|---|
|none in inspected worktree scenario files|not-applicable|No fixture or simulated protocol result was introduced. User-configured responses in Runtime.kt are a required input capability.|

## Verification

- Re-read immutable SPEC, exact design, prior issues and state evidence, snapshot coder SKILL, code-generation, ISSUES and HomeGraph guide.
- Three self-check dimensions agree: entry-to-binding trace fails; public binding-to-native-provider trace fails; runtime result/lifecycle trace fails. Static gates cannot close these content failures.
- `git diff --check`: exit 0.
- Snapshot `stop_check_hook.ts --harmony-project-dir <assigned-worktree>`: exit 0, MVVM and px/vp checks passed; no scenario completion inferred.
- No added platform API or layout arithmetic; API/unit gates not applicable to changes (there are no new code changes).
- network-evidence: unavailable (no implemented callable network chain or concrete user-supplied request fixture). No side-effecting exchange was replayed.
- HEAD remains TASK_BASE; no commit, change-type none. Do not merge or mark completed.

## HomeGraph evidence

- start | hmos | `homegraph explore -p /Volumes/AndroidDev/Projects/eudi-openid4vp-harmony-g4-tQBEei 'Catalog Runtime CatalogViewModel MainPage'` → `features/apiexercise/src/main/ets/components/MainPage.ets:1`, `common/securetransport/src/main/ets/components/MainPage.ets:1`, `products/bench/src/main/ets/pages/Index.ets:1`.
- design | android | `homegraph explore -p /Volumes/AndroidDev/Projects/eudi-openid4vp-bench 'BenchBindings0 TypeCatalog Runtime'` (cross-file real binding/type mechanism) → `vpapp/src/main/kotlin/BenchBindings0.kt:19`, `vpapp/src/main/kotlin/Runtime.kt:53`, `vpapp/src/main/kotlin/TypeCatalog.kt:3`; partial locator supplemented with anchored direct reads of Activities.kt, Runtime.kt, TypeCatalog.kt and BenchBindings11.kt.
- fallback: current dirty worktree is authoritative for ApiCatalog and CatalogViewModel; main index has no matching implementation for these classes.
- index_ahead: none imported or copied.
