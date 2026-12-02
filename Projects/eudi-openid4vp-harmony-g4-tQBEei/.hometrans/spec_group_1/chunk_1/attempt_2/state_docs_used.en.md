[Chinese original](state_docs_used.md) · [English document index](../../../../../../DOCUMENTS.en.md)

state-docs: available
api-docs: not-applicable

No new state variable or decorator was introduced in attempt 2. The inherited partial implementation remains unmodified. Its state path was rechecked against the official V2 page.

| value | scope | decorator | doc key |
|---|---|---|---|
| CatalogViewModel.search | retained home destination | @ObservedV2 + @Trace | v2-observedv2-trace |
| CatalogViewModel.entries | retained home destination | @ObservedV2 + @Trace | v2-observedv2-trace |
| CatalogViewModel.selected | selected destination | @ObservedV2 + @Trace | v2-observedv2-trace |
| CatalogViewModel.input | selected destination input | @ObservedV2 + @Trace | v2-observedv2-trace |

Read: snapshot `scripts/state_doc.mjs read v2-observedv2-trace --project /Volumes/AndroidDev/Projects/wt/eudi-openid4vp-harmony-g4-tQBEei/g1r0`, exit 0, key v2-observedv2-trace, document arkts-new-observedv2-and-trace, devecocli 1.3.12.
Official sentence: When a property decorated with the @Trace decorator changes, only the components associated with that property are notified to refresh.

## Platform API lookups

None: no code changes and no new platform calls. This verdict does not validate any missing execution, networking or lifecycle implementation.
