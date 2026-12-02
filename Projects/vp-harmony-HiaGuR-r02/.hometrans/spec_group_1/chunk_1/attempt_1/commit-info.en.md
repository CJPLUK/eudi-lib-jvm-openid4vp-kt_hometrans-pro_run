[Chinese original](commit-info.md) · [English document index](../../../../../../DOCUMENTS.en.md)

commit-id: 62575a0fa12f1f8ead1662184ec4ef59cb29c13c
change-type: code
unitId: chunk:g1c1

## Implementation

so-1 The seven Scenarios reuse this round's real catalog and existing pages, adding cursor restoration to the end of the search text, preservation of input during initialization, and protection against late reads. Only MainPage and MainViewModel are modified. TASK_BASE: 1c5e0878162f698291ef5b78c1312c93d33c09db.

## Validation

Design output validation exit0; MVVM/px-vp hook exit0; git diff --check exit0; catalog-check.json verified 1210 unique IDs, the complete order/titles/signatures/source code, and byte identity with this round's APK assets. Mechanical diff verdict: code. This worktree was not compiled or run on a device; self-check.md explicitly lists actual interactions as pending subsequent native acceptance testing. Platform has semantics reading exceeded the 5-item budget; api-docs: unavailable is recorded.

## HomeGraph evidence

- start | hmos | explore -p /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02 'MainViewModel MainCatalogView ApiCatalogModel' → features/apiworkbench/src/main/ets/pages/MainPage.ets:5, features/apiworkbench/src/main/ets/viewmodel/MainViewModel.ets:6, features/apiworkbench/src/main/ets/model/ApiCatalogModel.ets:4。
- Android already has explicit anchors; directly read vpapp/src/main/kotlin/Activities.kt:16, 29, 36, 49, 59, and 64, without repeating index queries by Scenario.
- index_ahead: none; extended in place after checking the actual files in the worktree.
- degraded: Android source-readonly reused current-run index; no init/sync/index/unlock was performed, and nothing was written to the source directory.
- This explore result was a Partial locator. The output was read in full, and worktree files were used to resolve uncertain relationships; the footer was not used as proof of freshness.

## Follow-up acceptance testing

This commit does not confirm a successful build or device test. After the unified build for B3, verify the restored search cursor, persistence during rapid input, actual catalog → detail triggering, and system edge changes; protocol execution is covered in the next chunk.
