[Chinese original](project_design.md) · [English document index](../../../DOCUMENTS.en.md)

## Project structure

```text
products/
└── vpbench/  # HAP
    └── src/
        └── main/
            ├── ets/
            │   ├── entryability/
            │   └── pages/
            └── resources/
features/
├── apiexplorer/  # HAR
│   └── src/
│       └── main/
│           ├── ets/
│           │   ├── catalog/
│           │   ├── invocation/
│           │   └── viewmodels/
│           └── resources/
└── presentation/  # HAR
    └── src/
        └── main/
            ├── ets/
            │   ├── configuration/
            │   ├── request/
            │   ├── dcql/
            │   ├── response/
            │   └── models/
            └── resources/
common/
└── securetransport/  # HAR
    └── src/
        └── main/
            ├── ets/
            │   ├── network/
            │   ├── cryptography/
            │   └── serialization/
            └── resources/
```

## Module semantics

| Module path | Module functionality |
|---|---|
| products/vpbench/src/main/ets/entryability | Create the main window and load the test catalog when the application starts, coordinating foreground/background lifecycles and page back navigation so users enter an interactive public API testing application. |
| products/vpbench/src/main/ets/pages | Display a searchable API catalog and parameter details; clicking an entry passes the API identifier to open the details page, clicking Run submits JSON input and displays results, references, or errors, and navigating back restores the catalog. Use ArkUI V2 state bindings and Navigation to manage pages. |
| features/apiexplorer/src/main/ets/catalog | Load the public API call catalog, signatures, parameters, and type registry; filter by number or name, and provide selectable calls and their corresponding type descriptions. |
| features/apiexplorer/src/main/ets/invocation | Receive an API identifier and JSON parameters, decode parameters and restore object references and callbacks using explicit type registration and factory bindings, invoke actual protocol capabilities, perform serialization round trips, and return output; session object references reside only in memory, and tasks are canceled when a call times out or the page is destroyed. |
| features/apiexplorer/src/main/ets/viewmodels | Manage catalog filtering, parameter text, execution state, and call results with ObservedV2 and Trace; user actions trigger asynchronous calls, and completion or failure restores the button and updates observable state. |
| features/presentation/src/main/ets/configuration | The caller constructs wallet configuration, client identifier rules, supported formats, encryption requirements, request methods, and validation policies, establishing constraints for subsequent request parsing and response handling. |
| features/presentation/src/main/ets/request | Receive a redirect request URI or DC API request object, retrieve and parse the request, validate client identity, signatures, validity periods, origins, metadata, and certificate policies, and return a validated request or an explicit parsing error. |
| features/presentation/src/main/ets/dcql | Construct and parse credential queries, credential sets, and claim paths; validate identifiers, references, formats, trusted authorities, and query constraints; and output a valid query model or a validation failure. |
| features/presentation/src/main/ets/response | Generate response payloads based on user consent or refusal and the validated request, handle presentation tokens, transaction data, encryption, and errors, dispatch or assemble results using direct_post, query, fragment, or DC API methods, and return verifier acceptance, rejection, or redirect information. |
| features/presentation/src/main/ets/models | Maintain types and value constraints for requests, responses, formats, transactions, and verifier information for shared use by configuration, query, and protocol processing, ensuring consistent domain semantics for call inputs and outputs. |
| common/securetransport/src/main/ets/network | Provide higher layers with asynchronous HTTP retrieval and submission, response status handling, and response body handling; use NetworkKit and declare the INTERNET permission, support reproducible responses specified by call inputs, and initiate network requests only when the relevant calls execute. |
| common/securetransport/src/main/ets/cryptography | Provide keys, certificates, signature verification, digests, encryption, and decryption for request authentication and response protection, using CryptoArchitectureKit and returning byte results or failures through explicit algorithm adaptation boundaries. |
| common/securetransport/src/main/ets/serialization | Provide encoding and decoding for JSON, JOSE data structures, Base64URL, and time values, preserving structural constraints and error information for shared use by protocol models and call parameter handling. |
