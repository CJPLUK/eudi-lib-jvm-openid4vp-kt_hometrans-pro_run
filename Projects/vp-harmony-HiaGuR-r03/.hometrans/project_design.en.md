[Chinese original](project_design.md) · [English document index](../../../DOCUMENTS.en.md)

## Project structure

```text
products/
└── workbench/  # HAP
    └── src/
        └── main/
            ├── ets/
            │   ├── entryability/
            │   ├── pages/
            │   ├── viewmodel/
            │   ├── catalog/
            │   └── invocation/
            └── resources/
features/
└── presentation/  # HAR
    └── src/
        └── main/
            ├── ets/
            │   ├── models/
            │   ├── resolution/
            │   ├── queries/
            │   └── response/
            └── resources/
common/
└── platform/  # HAR
    └── src/
        └── main/
            ├── ets/
            │   ├── network/
            │   ├── cryptography/
            │   └── preferences/
            └── resources/
```

## Module semantics

| Module path | Module functionality |
|---|---|
| products/workbench/src/main/ets/entryability | Creates the test workbench window and loads the initial catalog screen on application startup, and manages foreground, background and destruction lifecycle events; the catalog and details navigate within the same UIAbility, and unfinished calls are canceled when exiting details. |
| products/workbench/src/main/ets/pages | Displays all publicly callable items and their count, with search by type, method and number; clicking an API opens its details, showing its signature, source location, parameters and JSON input. After execution, it displays the real result or error; returning to the catalog preserves the filter. |
| products/workbench/src/main/ets/viewmodel | Uses @ObservedV2 and @Trace to manage the filter text, catalog count, selected API, input, running state and result state; receives @ComponentV2 view events, asynchronously calls the execution service and synchronizes results to the view. |
| products/workbench/src/main/ets/catalog | Loads the complete public API list and strongly typed call bindings, retaining the one-to-one correspondence between numbers, titles, signatures, source locations and parameter schemas; catalog entries must connect to actual public protocol implementations. |
| products/workbench/src/main/ets/invocation | The run button triggers JSON parameter decoding, concrete type construction, optional parameter defaults and explicit callback adaptation, supporting type-checked object references and in-memory sessions, nested objects and collections; it calls real public interfaces, and the serializer supports encode/decode round trips. After a 30-second timeout, it outputs an error and restores the run button. |
| features/presentation/src/main/ets/models | Public constructor or factory calls trigger construction of configuration, client, format, transaction data, verifier information, request, consensus, response and error models; validate invalid inputs, algorithms and configuration combinations, preserving actual defaults and observable failures. |
| features/presentation/src/main/ets/resolution | HTTP URI or DC API request entry points trigger request retrieval, request object decoding, client authentication, signature verification, and validation of nonce, origin, query source, format and registration certificate policies; return real success objects, warnings or structured errors, and provide error dispatch information according to policy. |
| features/presentation/src/main/ets/queries | Public DCQL and claim path calls trigger construction, composition and serialization of credential queries, credential sets, claim sets, trusted issuers and claim paths; validate identifier uniqueness, known references, format compatibility and claim values, preserving string, array index and wildcard path semantics. |
| features/presentation/src/main/ets/response | Successful consensus, rejected consensus or request errors trigger response construction and dispatch; support query, fragment, direct_post and JWT variants, as well as DC API responses, negotiate encryption parameters and perform actual encryption, and preserve state, nonce, vp_token and error fields, along with recipient acceptance or rejection results. |
| common/platform/src/main/ets/network | Explicit network calls create NetworkKit HTTP requests and return status, headers and body, handling connection resource release; real networking is the default, and reproducible response mappings are used only when responses is explicitly supplied in the call parameters. Both GET and POST preserve actual request data. |
| common/platform/src/main/ets/cryptography | Upper-level protocol calls trigger Base64URL, JOSE/JWK, hashing, signature verification, certificate and DID processing, and response encryption; platform mechanisms such as CryptoArchitectureKit perform real operations and return verifiable results or errors. |
| common/platform/src/main/ets/preferences | On catalog startup, reads search_query from the catalog store through Preferences, defaulting to an empty string; writes and persists the filter text when it changes, restoring the query on subsequent startups. |
