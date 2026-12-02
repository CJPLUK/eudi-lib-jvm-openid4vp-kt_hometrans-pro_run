[Chinese original](wiring.md) · [English document index](../../../../../../DOCUMENTS.en.md)

# Wiring requirements for an incomplete attempt; this must not be applied as a successful delivery

This attempt failed, and there is no actual executor installation line yet. The following are only dependency/export requirements for uncommitted foundational code; they must not be used to install a partial executor or declare Scenarios complete.

| target-file | change-type | content | reason (spec so-id) |
|---|---|---|---|
| common/runtimeservices/Index.ets | export-symbol | export { Base64Url } from ./src/main/ets/cryptography/Base64Url | so-2 incomplete foundation |
| features/presentationprotocol/Index.ets | export-symbol | export { ClaimPath, ClaimPathPart } from ./src/main/ets/queries/ClaimPath | so-2 incomplete foundation |
| features/presentationprotocol/oh-package.json5 | add-dependency | runtimeservices: file:../../common/runtimeservices | so-2 incomplete foundation |
| features/apiworkbench/oh-package.json5 | add-dependency | presentationprotocol: file:../presentationprotocol | so-2 incomplete foundation |
