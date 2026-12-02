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
| ./BuildProfile.ets | Export the library version, build mode, debug flag, and target name, and provide the same constants through a compatibility class. |
| ./Index.ets | Re-export the main sample component as the public entry point of this static library. |
