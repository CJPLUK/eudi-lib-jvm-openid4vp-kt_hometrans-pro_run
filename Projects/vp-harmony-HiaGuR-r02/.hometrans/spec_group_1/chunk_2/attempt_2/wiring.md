# 未完成 attempt 的接线需求，不应应用为成功交付

此attempt失败，尚无实际执行器安装行。以下只是未提交基础代码的依赖/导出需求；不得据此安装局部执行器或宣告场景完成。

| target-file | change-type | content | reason (spec so-id) |
|---|---|---|---|
| common/runtimeservices/Index.ets | export-symbol | export { Base64Url } from ./src/main/ets/cryptography/Base64Url | so-2 未完成基础 |
| features/presentationprotocol/Index.ets | export-symbol | export { ClaimPath, ClaimPathPart } from ./src/main/ets/queries/ClaimPath | so-2 未完成基础 |
| features/presentationprotocol/oh-package.json5 | add-dependency | runtimeservices: file:../../common/runtimeservices | so-2 未完成基础 |
| features/apiworkbench/oh-package.json5 | add-dependency | presentationprotocol: file:../presentationprotocol | so-2 未完成基础 |
