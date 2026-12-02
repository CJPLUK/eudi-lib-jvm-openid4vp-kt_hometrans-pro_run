[Chinese original](state_docs_used.md) · [English document index](../../../../../../DOCUMENTS.en.md)

state-docs: available

| value | scope | evidence | decision |
|---|---|---|---|
| api/input/running/output | nested ViewModel properties | v2-observedv2-trace (API 12): When a property decorated with @Trace changes, only components associated with that property are notified to refresh. | Retain @ObservedV2 + @Trace; do not cross paradigms |
| vm | component-local object | v2-local (API 12): When a variable decorated with @Local changes, components that use that variable refresh. | Retain the existing @Local vm; its fields are observed through @Trace |

## Platform API lookups

api-docs: not-applicable
No platform calls are added at this stage; only types, JSON, and an in-memory object table are used. Update this record if platform calls are introduced later.
