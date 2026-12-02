state-docs: available

| value | scope | evidence | decision |
|---|---|---|---|
| api/input/running/output | nested ViewModel properties | v2-observedv2-trace (API 12): 被@Trace装饰器装饰的属性property变化时，仅会通知property关联的组件进行刷新。 | 保持 @ObservedV2 + @Trace；不跨范式 |
| vm | component-local object | v2-local (API 12): 当被@Local装饰的变量变化时，会刷新使用该变量的组件。 | 既有 @Local vm 保持；其字段由 @Trace 观察 |

## Platform API lookups

api-docs: not-applicable
当前阶段不新增平台调用；纯类型、JSON与内存对象表。若后续引入平台调用再更新本记录。
