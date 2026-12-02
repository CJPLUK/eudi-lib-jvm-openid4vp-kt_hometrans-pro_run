[Chinese original](state_docs_used.md) · [English document index](../../../../../../DOCUMENTS.en.md)

state-docs: available

| value | scope | decorator | doc key |
|---|---|---|---|
| MainPage.vm | component-local | @Local + MainViewModel @ObservedV2 | v2-local, v2-observedv2-trace |
| query | nested class property; persisted catalog/search_query | @Trace | v2-observedv2-trace |
| entries | nested array, whole-reference replacement | @Trace | v2-observedv2-trace |
| persistenceError | nested class property | @Trace | v2-observedv2-trace |
| countLabel | derived rendered count | @Computed | v2-computed |
| initialized/store/searchController | private lifecycle handles, not rendered | none | not-applicable |

V2 continues the existing paradigm. API 24 compatibleSdkVersion exceeds V2 API12. No state is passed through @Prop or V1 decorators. Each filter assigns new array; ApiCall fields are immutable on this chain.

## Platform API lookups

| api | catalog | documentId or key | section | API level | returned fields | conclusion |
|---|---|---|---|---|---|---|
| preferences.getPreferencesSync | harmonyos-references | api-preferences | getPreferencesSync | 10 | Preferences methods only, no data fields | Get a Preferences instance; this is a synchronous API. |
| Preferences.getSync | harmonyos-references | api-preferences | getSync | 10 | ValueType primitive string; SDK @returns default when key missing | Get the value corresponding to a key from the cached Preferences instance; if the value is null or differs from the default value's type, return the default data defValue; this is a synchronous API. |
| Preferences.putSync | harmonyos-references | api-preferences | putSync | 10 | void | Write data to the cached Preferences instance, which can be persisted through [flush](#flush); this is a synchronous API. |
| Preferences.flush | harmonyos-references | api-preferences | flush (both overloads) | 9 | Promise<void>, no data fields | Asynchronously store data from the cached Preferences instance in the persistent user preferences file, using a Promise-based asynchronous callback. |
| TextInputController.caretPosition | harmonyos-references | harmonyos-references/harmonyos-references/API参考/应用框架/ArkUI_方舟UI框架/ArkTS组件/文本与输入/TextInput/ts-basic-components-textinput (API reference → Application framework → ArkUI → ArkTS components → Text and input) | caretPosition (both occurrences) | 8 | void | Set the input cursor position. Values below 0 are treated as 0; values greater than the text length place the cursor at the end of the text. |
| Preferences.hasSync; retained router.pushUrl | SDK .d.ts / existing call sites | @ohos.data.preferences.d.ts; existing MainPage | - | 10 / existing | boolean primitive; route Promise unused | unverified (semantics budget: 5 APIs already read); existing call unchanged |

api-docs: unavailable
Reason: the five-API semantics budget was respected; existing hasSync and unchanged route semantics not re-read beyond budget. All five required new/changed API semantics above were read successfully. No API-returned layout numbers are used. Returned-type inspection: Preferences has no accessed data fields; getSync and hasSync return primitive values. Promise<void> and caretPosition return no data fields. No conditional returned fields.
