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
| preferences.getPreferencesSync | harmonyos-references | api-preferences | getPreferencesSync | 10 | Preferences methods only, no data fields | 获取Preferences实例，此为同步接口。 |
| Preferences.getSync | harmonyos-references | api-preferences | getSync | 10 | ValueType primitive string; SDK @returns default when key missing | 从缓存的Preferences实例中获取键对应的值，如果值为null或者非默认值类型，返回默认数据defValue，此为同步接口。 |
| Preferences.putSync | harmonyos-references | api-preferences | putSync | 10 | void | 将数据写入缓存的Preferences实例中，可通过[flush](#flush)将Preferences实例持久化，此为同步接口。 |
| Preferences.flush | harmonyos-references | api-preferences | flush (both overloads) | 9 | Promise<void>, no data fields | 将缓存的Preferences实例中的数据异步存储到用户首选项的持久化文件中，使用Promise异步回调。 |
| TextInputController.caretPosition | harmonyos-references | harmonyos-references/harmonyos-references/API参考/应用框架/ArkUI_方舟UI框架/ArkTS组件/文本与输入/TextInput/ts-basic-components-textinput | caretPosition (both occurrences) | 8 | void | 设置输入光标的位置。当取值小于0时，取0，大于文本长度时，显示在文本末尾。 |
| Preferences.hasSync; retained router.pushUrl | SDK .d.ts / existing call sites | @ohos.data.preferences.d.ts; existing MainPage | - | 10 / existing | boolean primitive; route Promise unused | unverified (semantics budget: 5 APIs already read); existing call unchanged |

api-docs: unavailable
Reason: the five-API semantics budget was respected; existing hasSync and unchanged route semantics not re-read beyond budget. All five required new/changed API semantics above were read successfully. No API-returned layout numbers are used. Returned-type inspection: Preferences has no accessed data fields; getSync and hasSync return primitive values. Promise<void> and caretPosition return no data fields. No conditional returned fields.
