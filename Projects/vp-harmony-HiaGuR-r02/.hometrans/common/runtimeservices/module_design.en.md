[Chinese original](module_design.md) · [English document index](../../../../../DOCUMENTS.en.md)

## Module Structure

```text
./
├── BuildProfile.ets
├── Index.ets
└── src/
```

## File Semantics

| File Path | File Function |
|---|---|
| ./BuildProfile.ets | Exports build constants such as HAR version, build mode, debug flag, and target name. |
| ./Index.ets | Retains the module entry point; no runtime services or protocol implementations are currently exported. |
