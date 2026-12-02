[Chinese original](module_design.md) · [English document index](../../../../../../../../../DOCUMENTS.en.md)

## Module Structure

```text
./
├── ApiPage.ets
└── MainPage.ets
```

## File Semantics

| File Path | File Function |
|---|---|
| ./ApiPage.ets | Extracts the API number from route parameters, resolves the entry in the canonical catalog, and mounts the detail view; returns for an unknown number. |
| ./MainPage.ets | Mounts the workbench catalog view and provides the product page entry point. |
