state-docs: available

| value | scope | decorator | doc key |
|---|---|---|---|
| MainCatalogView.vm | component-local class instance | @Local | v2-local |
| MainViewModel.query | nested class / persisted string catalog.search_query | @ObservedV2 + @Trace | v2-observedv2-trace |
| MainViewModel.entries | nested class / replaced array | @ObservedV2 + @Trace | v2-observedv2-trace |
| MainViewModel.error | nested class string | @ObservedV2 + @Trace | v2-observedv2-trace |
| inputRevision, visible, restoreTimer, searchController | component internal control only; not rendered | plain private fields | v2-local |
| revision, initialization, store, writes | VM internal ordering and persistence only; not rendered | plain private fields | v2-observedv2-trace |

已通过本版 state_doc.mjs 读取 v2-local、v2-observedv2-trace。采用既有 V2，不引入 V1。文档原文：“被@Trace装饰器装饰的属性property变化时，仅会通知property关联的组件进行刷新。”

## Platform API lookups

api-docs: unavailable

| api | catalog | documentId or key | section | API level | returned fields | conclusion |
|---|---|---|---|---|---|---|
| TextInputController.caretPosition | harmonyos-references | ts-basic-components-textinput | caretPosition 2/2 | 8; phone12+ | void | 设置输入光标的位置。当取值小于0时，取0，大于文本长度时，显示在文本末尾。 |
| Preferences.get | harmonyos-references | api-preferences / js-apis-data-preferences | get 2/2 | 9; phone12+ | ValueType primitive, typeof string checked; SDK @returns read | 从缓存的Preferences实例中获取键对应的值，如果值为null或者非默认值类型，返回默认数据defValue，使用Promise异步回调。 |
| Preferences.flush | harmonyos-references | api-preferences | flush 2/2 | 9; phone12+ | Promise<void> | 将缓存的Preferences实例中的数据异步存储到用户首选项的持久化文件中，使用Promise异步回调。 |
| Preferences.put | harmonyos-references | api-preferences | put 2/2 | 9; phone12+ | Promise<void> | 当对应的键已经存在时，put()方法会覆盖其值。可以使用hasSync()方法检查是否存在对应键值对。 |
| preferences.getPreferences | harmonyos-references | api-preferences | getPreferences 4/5 | 10; phone12+ | Preferences methods only, no returned data fields accessed | 获取Preferences实例，通过Options进行参数设置，使用Promise异步回调。 |
| Preferences.has | SDK .d.ts / existing working call | @ohos.data.preferences.d.ts | existing has call; semantics unverified (budget) | existing API | boolean; no object field | unavailable: 5 distinct semantic API read budget exhausted; retained existing has('search_query') call shape. |

SDK TextInputController.caretPosition 参数为字符偏移，不是布局长度，不参与 px/vp 数学；SDK get 的返回为 ValueType，无条件对象字段。getPreferences 的 Options.name 固定 catalog。工程 API24 高于以上API。其余既有路由与滚动调用形态不变。没有新增网络调用。
