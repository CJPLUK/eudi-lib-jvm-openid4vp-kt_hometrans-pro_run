[Chinese original](module_design.md) · [English document index](../../../../../../../../../../DOCUMENTS.en.md)

## Module Structure

```text
./
├── ApiPage.ets
└── MainPage.ets
```

## File Semantics

| File Path | File Function |
|---|---|
| ./ApiPage.ets | Displays the call title, signature, source, parameters, sample input, and run button, binds execution status and output, and releases the associated call when the page exits. |
| ./MainPage.ets | Displays the catalog title, description, search, total count, and filtered results; clicking an entry carries its ID to the call details page. |
