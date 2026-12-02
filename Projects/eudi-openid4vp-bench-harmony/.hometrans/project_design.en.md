[Chinese original](project_design.md) · [English document index](../../../DOCUMENTS.en.md)

## Project structure

```text
products/
└── bench/  # HAP
    └── src/
        └── main/
            ├── ets/
            │   ├── applicationability/
            │   ├── entryability/
            │   └── pages/
            └── resources/
features/
├── apiworkbench/  # HAR
│   └── src/
│       └── main/
│           ├── ets/
│           │   ├── catalog/
│           │   ├── invocation/
│           │   ├── session/
│           │   ├── viewmodel/
│           │   └── components/
│           └── resources/
└── presentation/  # HAR
    └── src/
        └── main/
            ├── ets/
            │   ├── components/
            │   ├── authorization/
            │   ├── query/
            │   ├── response/
            │   └── model/
            └── resources/
common/
└── platform/  # HAR
    └── src/
        └── main/
            ├── ets/
            │   ├── components/
            │   ├── transport/
            │   ├── cryptography/
            │   └── encoding/
            └── resources/
```

## Module semantics

| Module path | Module functionality |
|---|---|
| products/bench/src/main/ets/entryability | Target responsibility: create the UIAbility and window at application startup, compose the API workbench and host catalog and details routing, and manage foreground/background and destruction lifecycle events. This directory currently contains no business source code; this remains a capability to be implemented. |
| products/bench/src/main/ets/pages | The intended page entry point hosts the API catalog and call details, including navigation using the selected API number; currently, only the template home page exists, displaying Hello World and changing it to Welcome when clicked, with no workbench pages yet. |
| features/apiworkbench/src/main/ets/catalog | Target responsibility: load the complete public API call catalog, filter by type, method, and number, return matching entries, signatures, parameters, and source information, and prepare the corresponding call after an entry is selected. This directory currently contains no business source code; this remains a capability to be implemented. |
| features/apiworkbench/src/main/ets/invocation | Target responsibility: receive JSON parameters and a receiver, decode constructors, enums, collections, object references, and callbacks according to the type registry, invoke actual protocol capabilities, perform serializer round trips, and output actual values or errors. This directory currently contains no business source code; this remains a capability to be implemented. |
| features/apiworkbench/src/main/ets/session | Target responsibility: allocate incrementing object references within the current application process and validate reference types, support reuse of objects, tuples, and list items in subsequent calls, and clear them when the process ends. This directory currently contains no business source code; this remains a capability to be implemented. |
| features/apiworkbench/src/main/ets/viewmodel | Target responsibility: use V2 observable state to maintain search text, the filtered count, the current API, JSON input, execution status, and output, and handle asynchronous timeouts, cancellation on exit, and button restoration. This directory currently contains no business source code; this remains a capability to be implemented. |
| features/apiworkbench/src/main/ets/components | The intended UI displays catalog buttons, parameter types, source locations, a JSON editor, a call button, and result text, and connects to workbench state through parameters and events; currently, only the template example component exists, displaying Welcome after Hello World is clicked. |
| features/presentation/src/main/ets/authorization | Target responsibility: receive a redirect URI or DC API request object, fetch requests according to wallet configuration, authenticate clients, validate signatures and origins, handle registration certificate policies, and return parsing results or specific authorization errors. This directory currently contains no business source code; this remains a capability to be implemented. |
| features/presentation/src/main/ets/query | Target responsibility: construct and validate digital credential queries, claim paths, credential sets, and trusted authority conditions, perform format, identifier, and reference consistency checks, and support JSON encoding and decoding. This directory currently contains no business source code; this remains a capability to be implemented. |
| features/presentation/src/main/ets/response | Target responsibility: receive user consent or rejection and credential presentation data, generate direct submission, query, fragment, or DC API responses according to the protocol mode, and handle encryption, error dispatch, and verifier acceptance or rejection results. This directory currently contains no business source code; this remains a capability to be implemented. |
| features/presentation/src/main/ets/model | Target responsibility: Define protocol data contracts for clients, transaction data, credential formats, wallet configuration, request parsing results, errors, and related types, preserving construction constraints, default parameters, constants, and serialization semantics. This directory currently contains no business source code and is retained for capabilities awaiting implementation. |
| common/platform/src/main/ets/transport | Target responsibility: Execute HTTP GET and POST operations as requested by callers, preserving the semantics of URLs, forms, headers, statuses, and response content; support explicitly injected local responses through the same interface, along with cancellation and timeouts. This directory currently contains no business source code and is retained for capabilities awaiting implementation. |
| common/platform/src/main/ets/cryptography | Target responsibility: Provide the signature verification, key parsing, certificate processing, digest, random number, encryption, and decryption primitives required by the protocol, using platform cryptographic capabilities and returning errors to callers. This directory currently contains no business source code and is retained for capabilities awaiting implementation. |
| common/platform/src/main/ets/encoding | Target responsibility: Provide JSON, Base64URL, URI, time, and binary conversions, preserving boundary validation and standard representations for reuse in request parsing, response generation, and workbench parameter processing. This directory currently contains no business source code and is retained for capabilities awaiting implementation. |
| . | Project root combining the product entry point, business capability static libraries, and shared platform static libraries, retaining the designed capability directories. |
| common | Groups shared platform capability modules; the current implementation remains a static library template. |
| common/platform | Preserves the module boundaries and directory responsibilities of the target architecture; the current source code consists of template exports and example components. |
| common/platform/src | Organizes the module's main source hierarchy. |
| common/platform/src/main | Organizes the Stage main directory for the module's main source code and resources. |
| common/platform/src/main/ets | Organizes the module's capability packages and current source code, retaining directories in the target architecture that have not yet been implemented. |
| common/platform/src/main/ets/components | Currently retains a static library template component displaying clickable example text; this is not treated as an implemented business capability. |
| features | Groups workbench and protocol business capability modules; the current implementation remains a static library template. |
| features/apiworkbench | Preserves the module boundaries and directory responsibilities of the target architecture; the current source code consists of template exports and example components. |
| features/apiworkbench/src | Organizes the module's main source hierarchy. |
| features/apiworkbench/src/main | Organizes the Stage main directory for the module's main source code and resources. |
| features/apiworkbench/src/main/ets | Organizes the module's capability packages and current source code, retaining directories in the target architecture that have not yet been implemented. |
| features/presentation | Preserves the module boundaries and directory responsibilities of the target architecture; the current source code consists of template exports and example components. |
| features/presentation/src | Organizes the module's main source hierarchy. |
| features/presentation/src/main | Organizes the Stage main directory for the module's main source code and resources. |
| features/presentation/src/main/ets | Organizes the module's capability packages and current source code, retaining directories in the target architecture that have not yet been implemented. |
| features/presentation/src/main/ets/components | Currently retains a static library template component displaying clickable example text; this is not treated as an implemented business capability. |
| products | Groups product application startup and page composition. |
| products/bench | Product application module; its lifecycle entry point currently loads the template home page, and workbench functionality has not yet been integrated. |
| products/bench/src | Organizes the module's main source hierarchy. |
| products/bench/src/main | Organizes the Stage main directory for the module's main source code and resources. |
| products/bench/src/main/ets | Organizes the module's capability packages and current source code, retaining directories in the target architecture that have not yet been implemented. |
| products/bench/src/main/ets/applicationability | Current application lifecycle entry point; loads the template home page when creating the window and logs lifecycle events and loading results. |
