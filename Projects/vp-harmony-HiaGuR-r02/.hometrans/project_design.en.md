[Chinese original](project_design.md) · [English document index](../../../DOCUMENTS.en.md)

## Project structure

```text
products/
└── vpworkbench/  # HAP
    └── src/
        └── main/
            ├── ets/
            │   ├── applicationability/
            │   ├── pages/
            │   └── entryability/
            └── resources/
features/
├── apiworkbench/  # HAR
│   └── src/
│       └── main/
│           ├── ets/
│           │   ├── components/
│           │   ├── model/
│           │   ├── pages/
│           │   ├── viewmodel/
│           │   └── execution/
│           └── resources/
└── presentationprotocol/  # HAR
    └── src/
        └── main/
            ├── ets/
            │   ├── components/
            │   ├── requests/
            │   ├── responses/
            │   └── queries/
            └── resources/
common/
└── runtimeservices/  # HAR
    └── src/
        └── main/
            ├── ets/
            │   ├── components/
            │   ├── transport/
            │   ├── cryptography/
            │   └── preferences/
            └── resources/
```

## Module semantics

| Module path | Module functionality |
|---|---|
| products/vpworkbench/src/main/ets/entryability | Create the main window and assemble the API workbench when the application starts, and release session tasks on exit; use UIAbility and ArkUI pages to host the product lifecycle. |
| features/apiworkbench/src/main/ets/pages | Provide a public API catalog, case-insensitive search, and call details; after an API is selected, display its signature, source code, parameters, JSON input, and actual execution result. |
| features/apiworkbench/src/main/ets/viewmodel | Manage the query text, current API, running state, and observable results; use state management V2 to convert user actions into execution calls, and restore the button's enabled state when execution ends. |
| features/apiworkbench/src/main/ets/execution | Convert JSON parameters, optional constructor parameters, concrete types, callbacks, and object references into protocol objects, and dispatch them to actual public APIs; maintain numbered references within the process and output errors and serialization round-trip results. |
| features/presentationprotocol/src/main/ets/requests | Accept redirect URIs or digital credential requests, read the configuration and retrieve request objects, validate clients, signatures, metadata, nonce, query formats, transaction data, and registration certificate policies, and produce parsed requests or specific protocol errors. |
| features/presentationprotocol/src/main/ets/responses | Assemble responses based on user consent or rejection and the parsed request, perform the required signing and encryption, and output responses through redirects, HTTP submission, or the digital credential channel; support error dispatch. |
| features/presentationprotocol/src/main/ets/queries | Represent DCQL credential queries, credential sets, claim paths, and trusted issuer constraints, validate identifiers and structures, and provide parsing and serialization capabilities. |
| common/runtimeservices/src/main/ets/transport | Provide HTTP communication triggered by explicit API calls and reproducible responses matched by request URL, preserving status codes, response bodies, and network failures. |
| common/runtimeservices/src/main/ets/cryptography | Provide the protocol with secure randomness, Base64URL, JWK, signature verification, certificate parsing, and response encryption capabilities. |
| common/runtimeservices/src/main/ets/preferences | Use the catalog namespace in HarmonyOS Preferences to store the search_query string, defaulting to empty on first use, and restore the search criteria after the application restarts. |
| . | Organizes the VP workbench product, business features, and shared runtime services. |
| common | Centralizes shared runtime service modules. |
| common/runtimeservices | Provides the HAR module boundary for platform runtime services; the current entry point does not yet export services. |
| common/runtimeservices/src | Organizes this module’s source hierarchy. |
| common/runtimeservices/src/main | Organizes this module’s main runtime source code. |
| common/runtimeservices/src/main/ets | Organizes this module’s ArkTS source code and capability-layer directories. |
| common/runtimeservices/src/main/ets/components | Reserves a directory for this module’s reusable UI components. |
| features | Organizes the API workbench and credential presentation protocol features. |
| features/apiworkbench | Encapsulates the public API catalog, call details, and state management, and exports pages and an execution port to the product. |
| features/apiworkbench/src | Organizes this module’s source hierarchy. |
| features/apiworkbench/src/main | Organizes this module’s main runtime source code. |
| features/apiworkbench/src/main/ets | Organizes this module’s ArkTS source code and capability-layer directories. |
| features/apiworkbench/src/main/ets/components | Reserves a directory for this module’s reusable UI components. |
| features/apiworkbench/src/main/ets/model | Stores 1210 public API descriptions generated from this round’s APK catalog and binding manifest. |
| features/presentationprotocol | Hosts the HAR module boundary for the credential presentation protocol; the current entry point does not yet export the protocol. |
| features/presentationprotocol/src | Organizes this module’s source hierarchy. |
| features/presentationprotocol/src/main | Organizes this module’s main runtime source code. |
| features/presentationprotocol/src/main/ets | Organizes this module’s ArkTS source code and capability-layer directories. |
| features/presentationprotocol/src/main/ets/components | Reserves a directory for this module’s reusable UI components. |
| products | Organizes installable product applications. |
| products/vpworkbench | Hosts the VP workbench HAP and assembles the application lifecycle and page routes. |
| products/vpworkbench/src | Organizes this module’s source hierarchy. |
| products/vpworkbench/src/main | Organizes this module’s main runtime source code. |
| products/vpworkbench/src/main/ets | Organizes this module’s ArkTS source code and capability-layer directories. |
| products/vpworkbench/src/main/ets/applicationability | Creates the main window, loads the catalog page, and records the application lifecycle. |
| products/vpworkbench/src/main/ets/pages | Hosts the product entry page and detail route, resolves catalog entries by their original API numbers, and mounts feature views. |
