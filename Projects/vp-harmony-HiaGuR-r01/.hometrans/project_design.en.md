[Chinese original](project_design.md) · [English document index](../../../DOCUMENTS.en.md)

## Project structure

```text
products/
└── workbench/  # HAP
    └── src/
        └── main/
            ├── ets/
            │   ├── entryability/
            │   └── pages/
            └── resources/
features/
├── ApiWorkbench/  # HAR
│   └── src/
│       └── main/
│           ├── ets/
│           │   ├── catalog/
│           │   └── invocation/
│           └── resources/
└── PresentationProtocol/  # HAR
    └── src/
        └── main/
            ├── ets/
            │   ├── requests/
            │   ├── responses/
            │   └── queries/
            └── resources/
common/
└── PlatformServices/  # HAR
    └── src/
        └── main/
            ├── ets/
            │   ├── transport/
            │   ├── cryptography/
            │   └── preferences/
            └── resources/
```

## Module semantics

| Module path | Module functionality |
|---|---|
| products/workbench/src/main/ets/entryability | Create the window and wire up public API testing capabilities when the application starts; cancel execution tasks when the window closes. |
| products/workbench/src/main/ets/pages | Display the API catalog and details, filter buttons after searching by type, method, or ID, pass the API ID to the details page when a button is clicked, and display the actual call result or failure after JSON input is entered and run. |
| features/ApiWorkbench/src/main/ets/catalog | Provide actual public API metadata and ID mappings, keep titles, signatures, parameters, and source paths consistent, and persist and restore the catalog search text. |
| features/ApiWorkbench/src/main/ets/invocation | Parse JSON, object references, and concrete type arguments, call the corresponding public API, manage in-process object references, and provide serialization round-trip results, timeouts, and exceptions. |
| features/PresentationProtocol/src/main/ets/requests | Implement OpenID4VP public request parsing, wallet configuration, client authentication, signature validation, and certificate policy validation, supporting redirects and DC API and returning parsed objects or accurate protocol errors. |
| features/PresentationProtocol/src/main/ets/responses | Assemble, encrypt, and dispatch actual protocol responses according to user consensus and response mode, preserving the results and error behavior of direct submission, redirects, and DC API. |
| features/PresentationProtocol/src/main/ets/queries | Implement DCQL credential and claim query models, path operations, reference validation, and JSON encoding and decoding, producing valid models or validation errors. |
| common/PlatformServices/src/main/ets/transport | Execute click-triggered requests through HarmonyOS HTTP capabilities, support injection of reproducible responses, and release connections. |
| common/PlatformServices/src/main/ets/cryptography | Provide signature, digest, key, and certificate validation through HarmonyOS cryptographic and certificate capabilities for request authentication and response encryption. |
| common/PlatformServices/src/main/ets/preferences | Use HarmonyOS Preferences to save the search_query string in the catalog namespace, initialize it to an empty string on first run, and restore the search text on the next launch. |
