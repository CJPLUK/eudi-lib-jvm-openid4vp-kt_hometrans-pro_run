[Chinese original](state_docs_used.md) · [English document index](../../../../../../../../DOCUMENTS.en.md)

state-docs: available

| value | scope | decorator | doc key |
|---|---|---|---|
| MainPage.vm | component-local | @Local + new MainViewModel | v2-local |
| MainViewModel.query | property of nested class object; persisted catalog/search_query | @Trace in @ObservedV2 | v2-observedv2-trace |
| MainViewModel.entries | property of nested class object; array reference replaced after filtering | @Trace in @ObservedV2 | v2-observedv2-trace |
| MainViewModel.persistenceError | property of nested class object | @Trace in @ObservedV2 | v2-observedv2-trace |
| MainViewModel.countLabel | derived from entries | @Computed getter | v2-computed |
| MainViewModel.initialized | lifecycle guard; not rendered | ordinary private boolean | v2-local; only rendered state needs observation |
| MainPage.searchController | stable imperative controller; not rendered data | ordinary private field | v2-local |

All three state-key reads through the native wrapper exited with 0; full original output is in doc-v2-*.log. Runtime assignments to query and entries notify the UI; no V1 state was introduced.

## Platform API lookups

api-docs: available

| api | catalog | documentId or key | section | API level | returned fields | conclusion |
|---|---|---|---|---|---|---|
| preferences.getPreferencesSync | harmonyos-references | api-preferences | getPreferencesSync | 10; phone 12 | Preferences instance; no returned fields are read, only member methods are called | Original text: Gets a Preferences instance. This is a synchronous interface. Uses the catalog namespace; an existing instance comes from the process cache. |
| Preferences.getSync | harmonyos-references | api-preferences | getSync | 10; phone 12 | Primitive ValueType value, with no object fields; SDK @returns and null/default comments have been read | Original text: Gets the value corresponding to a key from the cached Preferences instance. If the value is null or is not of the default value's type, returns the default data defValue. This is a synchronous interface. Reads search_query with an empty-string default, with additional narrowing using typeof. |
| Preferences.putSync | harmonyos-references | api-preferences | putSync | 10; phone 12 | void | Original text: Writes data to the cached Preferences instance, which can be persisted through [flush](#flush). This is a synchronous interface. Updates only the original search_query text. |
| Preferences.flushSync | harmonyos-references | api-preferences | flushSync | 14 | void | Original text: Stores the data in the cached Preferences instance in the persistent user preferences file. Works with putSync to perform a real save, with errors handled in the same try/catch. |
| TextInputController.caretPosition | harmonyos-references | harmonyos-references/harmonyos-references/API参考/应用框架/ArkUI_方舟UI框架/ArkTS组件/文本与输入/TextInput/ts-basic-components-textinput (API reference → Application framework → ArkUI → ArkTS components → Text and input) | Both caretPosition overloads have been read | 8; phone 12 | void | Original text: Sets the input cursor position. When the value is less than 0, uses 0; when it exceeds the text length, displays the cursor at the end of the text. Uses the saved text length to position the cursor at the end after the component first appears, without forcing a cursor change on every input. |

SDK shape verification: @ohos.data.preferences.d.ts:452, 1114, 1743; component/text_input.d.ts:886-939. The project's compatibleSdkVersion=6.1.1(24), and all interfaces above are available at that level. No numeric API return values are used in layout calculations; the controller parameter is a character count. Original documentation output is retained in doc-preferences-*.log and doc-caret.log, all with actual exit 0.
