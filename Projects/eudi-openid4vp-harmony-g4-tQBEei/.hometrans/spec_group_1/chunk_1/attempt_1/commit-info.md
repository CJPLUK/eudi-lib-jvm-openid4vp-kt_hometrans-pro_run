commit-id: none
change-type: none
unitId: chunk:g1c1

No commit: scenario self-check is incomplete; see issues.md. Safe partial source files remain uncommitted in the assigned worktree. No completed so-id is claimed.

## HomeGraph evidence

- start | hmos | `homegraph explore -p /Volumes/AndroidDev/Projects/eudi-openid4vp-harmony-g4-tQBEei 'Catalog Runtime InvocationViewModel HomeViewModel'` → miss; fallback verified `features/apiexercise/src/main/ets/components/MainPage.ets:1`, `products/bench/src/main/ets/pages/Index.ets:1`.
- design | android | `homegraph explore -p /Volumes/AndroidDev/Projects/eudi-openid4vp-bench 'Catalog BenchBindings0 TypeCatalog'` → `vpapp/src/main/kotlin/Catalog.kt:2`, `vpapp/src/main/kotlin/BenchBindings0.kt:19`, `vpapp/src/main/kotlin/Runtime.kt:53`.
- code | hmos | `homegraph explore -p /Volumes/AndroidDev/Projects/eudi-openid4vp-harmony-g4-tQBEei 'ApiDescriptor CatalogViewModel'` → generated dummy symbols only; trust worktree `features/apiexercise/src/main/ets/catalog/ApiCatalog.ets:3`, `features/apiexercise/src/main/ets/viewmodel/CatalogViewModel.ets:13`.
- fallback: new uncommitted worktree symbols are absent from shared main index; no index writes.
