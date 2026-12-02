[Chinese original](module_design.md) · [English document index](../../../../../../../../../../DOCUMENTS.en.md)

## Module Structure

```text
./
├── ApiPage.ets
└── Index.ets
```

## File Semantics

| File Path | File Function |
|---|---|
| ./ApiPage.ets | Reads api_id from the product route and assembles the shared-library call details page and back callback; the deferred executor is currently injected, and real business logic awaits integration in a subsequent stage. |
| ./Index.ets | Hosts the catalog page as the application's home-page entry point. |
