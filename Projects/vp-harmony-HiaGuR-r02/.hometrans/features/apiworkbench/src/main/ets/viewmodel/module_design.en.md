[Chinese original](module_design.md) · [English document index](../../../../../../../../../DOCUMENTS.en.md)

## Module Structure

```text
./
├── ApiViewModel.ets
└── MainViewModel.ets
```

## File Semantics

| File Path | File Function |
|---|---|
| ./ApiViewModel.ets | Defines detail descriptions and the execution port, generates initial JSON values, and manages execution state, a thirty-second timeout, cancellation, and errors; reports an explicit error when the executor is not installed. |
| ./MainViewModel.ets | Filters titles and API numbers case-insensitively, and serially saves and restores search_query in catalog Preferences. |
