[Chinese original](issues.md) · [English document index](../../../../../../DOCUMENTS.en.md)

# chunk:g1c2

type: validation_failure
unitId: chunk:g1c2

The complete Scenario chain self-check for 44 failed. Design output validation passed, but no complete implementation that could honestly be committed was produced. There is no new commit, no commit-id, and no claim of successful build/device/gate checks.

## Specific unresolved items

- The runtime bindings and public type conversion catalog for the actual 1210 APIs remain incomplete; ApiExecutionBinding.execute still throws “公开 API 执行器尚未接入” (“The public API executor has not yet been integrated”) at ApiViewModel.ets:29; metadata dispatch or fixed success text cannot be used to fill the gap.
- The Runtime.kt object table, $ref/$type compatibility checks, depth limit, optional field construction, and complete conversion of collections/Map/Pair and callbacks remain incomplete; serialization factory instances and process object identity have not been integrated.
- Query/ClaimPath already have a partial, safe underlying implementation from this attempt, but it is not triggered by the call chains for the actual numbers 633–655, 947, and others.
- Transaction data 43/44/45/54/61, configuration validation 303/353, HTTP244/digital credentials 245/factories 421, responses 439–443/errors 409–411, JWS trust, genuinely decryptable JWE, common metadata algorithms, and registration certificate policies do not yet form a complete implementation.
- Interaction acceptance testing in this attempt remains incomplete for details with a missing number, error cause, normal cancellation, and actual cancellation after 30 seconds; see self-check.md for the status of all 44 Scenarios, which must not be skipped or marked as passed.

## Safe portion

The two new, uncommitted files are located at features/presentationprotocol/src/main/ets/queries/{ClaimPath,Dcql}.ets in this worktree. Three self-check revision rounds were completed (nullable/strict serializer, array aliasing), and the static MVVM/unit hook passed; no build or deployment was performed. No tools, Android source, Runner/dispatch ledgers, or wiring surfaces were modified; no new run was started.

## HomeGraph evidence

- start | hmos | homegraph explore -p /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02 'ApiViewModel ApiExecutionBinding ApiDetailView' → features/apiworkbench/src/main/ets/viewmodel/ApiViewModel.ets:21, features/apiworkbench/src/main/ets/pages/ApiPage.ets:21; the Partial locator output was read in full and verified against worktree code.
- The design anchors provide source files and line numbers; vpapp/src/main/kotlin/Runtime.kt:55, Activities.kt:109, openid4vp/.../dcql/ClaimPath.kt:40, DCQL.kt:28, internal/request/RequestObjectValidator.kt:31, and internal/response/ResponseEncryption.kt:37 were read directly.
- degraded: Android source-readonly reused current-run index; no init/sync/index/unlock was performed.
