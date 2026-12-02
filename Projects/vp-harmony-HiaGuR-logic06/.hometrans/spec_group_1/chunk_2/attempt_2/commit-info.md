commit-id: none
change-type: none

validation_failure; no commit. Do not use this field to bypass a failed group.

## HomeGraph evidence

- start | hmos | homegraph explore -p /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-logic06 "ApiCall ApiViewModel PublicRuntime" -> features/apiconsole/src/main/ets/model/ApiCall.ets:3, features/apiconsole/src/main/ets/viewmodel/ApiViewModel.ets:11.
- code | hmos | homegraph impact -p /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-logic06 -d 2 ApiCall -> 33 affected symbols, features/apiconsole/src/main/ets/model/Catalog.ets:30.
- Android source read at the SPEC anchors: vpapp/src/main/kotlin/Runtime.kt:53; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:80; internal/request/RequestAuthenticator.kt:435; internal/response/DefaultDispatcherOverHttp.kt:119.
- Shared indexes read-only; no init/sync/index/unlock, worktree index or archived failed code.
