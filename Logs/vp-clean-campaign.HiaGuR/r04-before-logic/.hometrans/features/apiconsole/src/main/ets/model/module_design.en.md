[Chinese original](module_design.md) · [English document index](../../../../../../../../../../DOCUMENTS.en.md)

## Module Structure

```text
./
├── ApiCall.ets
├── Catalog.ets
├── Catalog0.ets
├── Catalog1.ets
├── Catalog10.ets
├── Catalog11.ets
├── Catalog2.ets
├── Catalog3.ets
├── Catalog4.ets
├── Catalog5.ets
├── Catalog6.ets
├── Catalog7.ets
├── Catalog8.ets
└── Catalog9.ets
```

## File Semantics

| File Path | File Function |
|---|---|
| ./ApiCall.ets | Defines call IDs, titles, signatures, sources, parameters and type metadata, and execution and cancellation interfaces; the current deferred executor explicitly rejects calls, and real protocol business logic has not yet been integrated. |
| ./Catalog.ets | Merges metadata for all 1210 calls in the original shard order and looks up individual calls by ID; this file does not execute the protocol. |
| ./Catalog0.ets | Stores call metadata extracted from the corresponding source binding shard in this round, preserving entry order, IDs, signatures, sources, and parameter types for merging into the complete catalog. |
| ./Catalog1.ets | Stores call metadata extracted from the corresponding source binding shard in this round, preserving entry order, IDs, signatures, sources, and parameter types for merging into the complete catalog. |
| ./Catalog10.ets | Stores call metadata extracted from the corresponding source binding shard in this round, preserving entry order, IDs, signatures, sources, and parameter types for merging into the complete catalog. |
| ./Catalog11.ets | Stores call metadata extracted from the corresponding source binding shard in this round, preserving entry order, IDs, signatures, sources, and parameter types for merging into the complete catalog. |
| ./Catalog2.ets | Stores call metadata extracted from the corresponding source binding shard in this round, preserving entry order, IDs, signatures, sources, and parameter types for merging into the complete catalog. |
| ./Catalog3.ets | Stores call metadata extracted from the corresponding source binding shard in this round, preserving entry order, IDs, signatures, sources, and parameter types for merging into the complete catalog. |
| ./Catalog4.ets | Stores call metadata extracted from the corresponding source binding shard in this round, preserving entry order, IDs, signatures, sources, and parameter types for merging into the complete catalog. |
| ./Catalog5.ets | Stores call metadata extracted from the corresponding source binding shard in this round, preserving entry order, IDs, signatures, sources, and parameter types for merging into the complete catalog. |
| ./Catalog6.ets | Stores call metadata extracted from the corresponding source binding shard in this round, preserving entry order, IDs, signatures, sources, and parameter types for merging into the complete catalog. |
| ./Catalog7.ets | Stores call metadata extracted from the corresponding source binding shard in this round, preserving entry order, IDs, signatures, sources, and parameter types for merging into the complete catalog. |
| ./Catalog8.ets | Stores call metadata extracted from the corresponding source binding shard in this round, preserving entry order, IDs, signatures, sources, and parameter types for merging into the complete catalog. |
| ./Catalog9.ets | Stores call metadata extracted from the corresponding source binding shard in this round, preserving entry order, IDs, signatures, sources, and parameter types for merging into the complete catalog. |
