[Chinese original](module_design.md) · [English document index](../../../../../../DOCUMENTS.en.md)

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
| ./BuildProfile.ets | Provides the current shared-library version, debug flag, build mode, and target name, and exposes the same constants through a compatibility class. |
| ./Index.ets | Exports the current shared library's scaffold example page. |
