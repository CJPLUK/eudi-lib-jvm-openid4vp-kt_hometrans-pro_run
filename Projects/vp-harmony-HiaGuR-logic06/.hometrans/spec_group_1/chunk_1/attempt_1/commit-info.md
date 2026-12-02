commit-id: 3504bfd5076b5f1222cd9b20068cecb81277e3fb
change-type: code
unitId: chunk:g1c1
specs: so-1

Implemented all 7 catalog/search scenarios by retaining real 1210-row metadata and Preferences, restoring caret on mount, protecting a retained VM from reload, handling asynchronous persistence failure, and routing the view through a VM projection.

## Verification

1 self-check round; 7 scenario code chains passed, source metadata parity 1210/1210 over all five fields, original MVVM/px-vp stop hook passed. No build/device test by coder; B3 owns compilation. No registry edits or wiring required. See self-check.md, catalog-verification.json and progress.md. API semantics cap preserved; unchanged hasSync/router API semantics unverified after 5 reads, recorded as unavailable.

## HomeGraph evidence

- start | hmos | `homegraph explore -p "/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-logic06" "ApiConsoleViewModel ApiCatalogRepository SavedRequestRepository"` → `features/apiconsole/src/main/ets/model/Catalog.ets:15`, `features/apiconsole/src/main/ets/model/Catalog0.ets:3`.
- code | hmos | `homegraph impact -p "/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-logic06" -d 2 MainViewModel` → `features/apiconsole/src/main/ets/viewmodel/MainViewModel.ets:6`, `features/apiconsole/src/main/ets/pages/MainPage.ets:8` (snapshot lines before edit).
- Android anchors read directly for uncertain caret/restoration and concatenation: `vpapp/src/main/kotlin/Activities.kt:37`, `vpapp/src/main/kotlin/Catalog.kt:2`, `vpapp/src/main/kotlin/BenchBindings0.kt:19`; metadata compared against all 12 bound fragments.
- index_ahead: none; worktree source verified.
- degraded: none.
