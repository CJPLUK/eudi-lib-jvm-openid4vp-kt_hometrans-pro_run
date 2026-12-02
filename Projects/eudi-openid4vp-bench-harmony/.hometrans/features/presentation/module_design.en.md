[Chinese original](module_design.md) · [English document index](../../../../../DOCUMENTS.en.md)

## Module Structure

```text
./
├── BuildProfile.ets
├── Index.ets
└── src/
    └── main/
        └── ets/
            └── components/
```

## File Semantics

| File Path | File Function |
|---|---|
| ./BuildProfile.ets | Export constants for the current debug build's version, mode, debug flag, and target name, and provide the same read-only values through a compatibility class. |
| ./Index.ets | Export this module's example main component as the static library's public export entry point; there are no protocol or workbench business exports yet. |
