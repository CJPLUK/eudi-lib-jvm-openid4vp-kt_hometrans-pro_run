[Chinese original](state_docs_used.md) · [English document index](../../../../../../DOCUMENTS.en.md)

state-docs: available
api-docs: not-applicable

| value | scope | decorator | doc key |
|---|---|---|---|
| CatalogViewModel.search | retained home state | @ObservedV2 + @Trace | v2-observedv2-trace |
| CatalogViewModel.entries | retained home state | @ObservedV2 + @Trace | v2-observedv2-trace |
| CatalogViewModel.selected | selected destination state | @ObservedV2 + @Trace | v2-observedv2-trace |
| CatalogViewModel.input | selected destination input | @ObservedV2 + @Trace | v2-observedv2-trace |

Read command: `node skills/a2h-arkts-logic-coder/scripts/state_doc.mjs read v2-observedv2-trace --project /Volumes/AndroidDev/Projects/wt/eudi-openid4vp-harmony-g4-tQBEei/g1r0` exited 0; document `arkts-new-observedv2-and-trace`, devecocli 1.3.12.
Official sentence: When a property decorated with the @Trace decorator changes, only the components associated with that property are notified to refresh.

## Platform API lookups

None. Safe partial changes introduce catalog data and state logic only; they do not call platform APIs. No returned-field or layout-unit arithmetic is introduced.
