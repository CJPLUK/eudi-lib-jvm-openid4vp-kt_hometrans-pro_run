[Chinese original](module_design.md) · [English document index](../../../../../DOCUMENTS.en.md)

## Module Structure

```text
./
├── BuildProfile.ets
├── Index.ets
└── src/
    └── main/
        └── ets/
            ├── model/
            ├── pages/
            └── viewmodel/
```

## File Semantics

| File Path | File Function |
|---|---|
| ./BuildProfile.ets | Exports build constants such as HAR version, build mode, debug flag, and target name. |
| ./Index.ets | Exports catalog and detail views, the catalog model, parameter descriptions, and execution-port bindings. |
