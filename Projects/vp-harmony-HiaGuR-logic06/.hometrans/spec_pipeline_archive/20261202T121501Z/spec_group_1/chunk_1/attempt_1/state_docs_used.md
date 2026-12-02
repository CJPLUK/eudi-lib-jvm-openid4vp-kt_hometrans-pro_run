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

原生 wrapper 三个状态键读取均 exit 0，原始全文在 doc-v2-*.log。query 与 entries 的运行期赋值通知 UI，未引入 V1 状态。

## Platform API lookups

api-docs: available

| api | catalog | documentId or key | section | API level | returned fields | conclusion |
|---|---|---|---|---|---|---|
| preferences.getPreferencesSync | harmonyos-references | api-preferences | getPreferencesSync | 10; phone 12 | Preferences实例，无返回字段读取，仅调用成员方法 | 原文：获取Preferences实例，此为同步接口。使用 catalog 命名空间；已有实例来自进程缓存。 |
| Preferences.getSync | harmonyos-references | api-preferences | getSync | 10; phone 12 | ValueType 原始值，无对象字段；SDK @returns及null/default注释已读 | 原文：从缓存的Preferences实例中获取键对应的值，如果值为null或者非默认值类型，返回默认数据defValue，此为同步接口。读取 search_query 默认空串，另以 typeof 收窄。 |
| Preferences.putSync | harmonyos-references | api-preferences | putSync | 10; phone 12 | void | 原文：将数据写入缓存的Preferences实例中，可通过[flush](#flush)将Preferences实例持久化，此为同步接口。只更新 search_query 原文。 |
| Preferences.flushSync | harmonyos-references | api-preferences | flushSync | 14 | void | 原文：将缓存的Preferences实例中的数据存储到用户首选项的持久化文件中。配合 putSync 完成真实保存，错误在同一 try/catch 中处理。 |
| TextInputController.caretPosition | harmonyos-references | harmonyos-references/harmonyos-references/API参考/应用框架/ArkUI_方舟UI框架/ArkTS组件/文本与输入/TextInput/ts-basic-components-textinput | caretPosition 两个重载均已读 | 8; phone 12 | void | 原文：设置输入光标的位置。当取值小于0时，取0，大于文本长度时，显示在文本末尾。控件首次出现后用保存文本长度置末尾，不在每次输入时强制改变光标。 |

SDK形状核实：@ohos.data.preferences.d.ts:452、1114、1743；component/text_input.d.ts:886-939。工程 compatibleSdkVersion=6.1.1(24)，以上接口均在可用级别。没有把任何API返回数值用于布局计算，控制器参数是字符长度。原始文档输出保留于 doc-preferences-*.log、doc-caret.log，均实际 exit 0。
