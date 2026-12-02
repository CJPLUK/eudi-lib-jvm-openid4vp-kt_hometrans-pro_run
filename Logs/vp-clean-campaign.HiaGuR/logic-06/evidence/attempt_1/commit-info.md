commit-id: none
change-type: none

此attempt未通过全场景自检；不得提交不完整业务。安全部分仅在worktree保留，issues.md为失败依据。

## HomeGraph evidence

- start | hmos | homegraph explore -p /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-logic06 "InvocationViewModel InvocationRuntime OpenId4VpRuntime" → features/apiconsole/src/main/ets/model/ApiCall.ets:15，viewmodel/ApiViewModel.ets:31；主树只有旧拒绝器，实际worktree为真。
- code | hmos | homegraph impact -p /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-logic06 ApiExecutor -j → model/ApiCall.ets:15，pages/ApiPage.ets，products/apitest/src/main/ets/pages/ApiPage.ets:2。
- design | android | 已提供明确源码锚点，未为每个场景查询；直接读取 Runtime.kt:25–148、Activities.kt:75–147、dcql/DCQL.kt:28–605、dcql/ClaimPath.kt:42–246、Types.kt:35–66、TypeCatalog.kt:3。
- degraded: none
