[Chinese original](state_docs_used.md) · [English document index](../../../../../../DOCUMENTS.en.md)

state-docs: available

| value | scope | decorator | doc key |
|---|---|---|---|
| MainCatalogView.vm | component-local class instance | @Local | v2-local |
| MainViewModel.query | nested class / persisted string catalog.search_query | @ObservedV2 + @Trace | v2-observedv2-trace |
| MainViewModel.entries | nested class / replaced array | @ObservedV2 + @Trace | v2-observedv2-trace |
| MainViewModel.error | nested class string | @ObservedV2 + @Trace | v2-observedv2-trace |
| inputRevision, visible, restoreTimer, searchController | component internal control only; not rendered | plain private fields | v2-local |
| revision, initialization, store, writes | VM internal ordering and persistence only; not rendered | plain private fields | v2-observedv2-trace |

This version of state_doc.mjs was used to read v2-local and v2-observedv2-trace. The existing V2 is used, without introducing V1. Original documentation: “When a property decorated with the @Trace decorator changes, only the components associated with that property are notified to refresh.”

## Platform API lookups

api-docs: unavailable

| api | catalog | documentId or key | section | API level | returned fields | conclusion |
|---|---|---|---|---|---|---|
| TextInputController.caretPosition | harmonyos-references | ts-basic-components-textinput | caretPosition 2/2 | 8; phone12+ | void | Set the input cursor position. Values below 0 are treated as 0; values greater than the text length place the cursor at the end of the text. |
| Preferences.get | harmonyos-references | api-preferences / js-apis-data-preferences | get 2/2 | 9; phone12+ | ValueType primitive, typeof string checked; SDK @returns read | Retrieves the value corresponding to a key from the cached Preferences instance. If the value is null or is not of the default value's type, returns the default data defValue, using a Promise for asynchronous callbacks. |
| Preferences.flush | harmonyos-references | api-preferences | flush 2/2 | 9; phone12+ | Promise<void> | Asynchronously store data from the cached Preferences instance in the persistent user preferences file, using a Promise-based asynchronous callback. |
| Preferences.put | harmonyos-references | api-preferences | put 2/2 | 9; phone12+ | Promise<void> | When the corresponding key already exists, put() overwrites its value. hasSync() can be used to check whether the corresponding key-value pair exists. |
| preferences.getPreferences | harmonyos-references | api-preferences | getPreferences 4/5 | 10; phone12+ | Preferences methods only, no returned data fields accessed | Obtains a Preferences instance with parameters configured through Options, using a Promise for asynchronous callbacks. |
| Preferences.has | SDK .d.ts / existing working call | @ohos.data.preferences.d.ts | existing has call; semantics unverified (budget) | existing API | boolean; no object field | unavailable: 5 distinct semantic API read budget exhausted; retained existing has('search_query') call shape. |

The SDK TextInputController.caretPosition parameter is a character offset, not a layout length, and does not participate in px/vp calculations; SDK get returns ValueType, with no unconditional access to object fields. Options.name for getPreferences is fixed to catalog. The project's API24 is higher than required by the APIs above. All other existing routing and scrolling call forms remain unchanged. No network calls were added.
