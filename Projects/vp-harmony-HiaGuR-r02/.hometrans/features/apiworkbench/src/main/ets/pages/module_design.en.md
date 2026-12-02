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
| ./ApiPage.ets | Displays actual API descriptions, parameters, a JSON editor, a Run button, and results; connects to the detail state model and cancels the call on exit. |
| ./MainPage.ets | Displays the catalog, search box, count, and API buttons; filters and resets scrolling as the user types, and passes the original API number to open details when tapped. |
