[Chinese original](module_design.md) · [English document index](../../../../../../../../../../DOCUMENTS.en.md)

## Module Structure

```text
./
├── ApiViewModel.ets
└── MainViewModel.ets
```

## File Semantics

| File Path | File Function |
|---|---|
| ./ApiViewModel.ets | Loads call metadata by ID and generates parameter samples; manages input, running status, output, failures, and the 30-second timeout; cancels the injected executor when leaving the page and prevents stale results from being written back. |
| ./MainViewModel.ets | Reads search_query from the catalog preferences namespace, filters the catalog by title or ID without regard to case, updates the count, and saves the search criteria. |
