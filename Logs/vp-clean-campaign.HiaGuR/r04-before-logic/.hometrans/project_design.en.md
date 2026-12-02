[Chinese original](project_design.md) · [English document index](../../../../DOCUMENTS.en.md)

## Project structure

```text
products/
└── apitest/  # HAP
    └── src/
        └── main/
            ├── ets/
            │   ├── application/
            │   ├── applicationability/
            │   └── pages/
            └── resources/
features/
├── apiconsole/  # HAR
│   └── src/
│       └── main/
│           ├── ets/
│           │   ├── catalog/
│           │   ├── invocation/
│           │   ├── session/
│           │   ├── components/
│           │   ├── model/
│           │   ├── pages/
│           │   └── viewmodel/
│           └── resources/
└── presentation/  # HAR
    └── src/
        └── main/
            ├── ets/
            │   ├── request/
            │   ├── query/
            │   ├── response/
            │   ├── model/
            │   └── components/
            └── resources/
common/
└── platform/  # HAR
    └── src/
        └── main/
            ├── ets/
            │   ├── transport/
            │   ├── security/
            │   ├── preferences/
            │   └── components/
            └── resources/
```

## Module semantics

| Module path | Module functionality |
|---|---|
| products/apitest/src/main/ets/application | At app startup, UIAbility organizes the entry point for the API test product and loads the catalog and call details pages; ArkUI state management V2 displays asynchronous execution status, cancels tasks owned by the page when it is exited, and preserves catalog search criteria on return. |
| features/apiconsole/src/main/ets/catalog | On entering the catalog, display all publicly callable items with accurate identifiers, signatures, and source information; filter by type, method, and identifier, display the total and current counts, and pass api_id when an item is clicked to open its corresponding call details. |
| features/apiconsole/src/main/ets/invocation | After the run button is clicked, parse JSON and invoke the real public protocol API through the static type bindings registered in the catalog; support constructor parameter defaults, concrete types, callbacks, and existing object references, and display the return value or actual exception after asynchronous execution lasting at most 30 seconds; serializers support encoding and round-trip results. |
| features/apiconsole/src/main/ets/session | Allocate incrementing object references within the same process and store values of their actual types, validating subsequent references and interface types; display objects, lists, and tuple elements, and produce explicit errors for invalid references or excessive nesting, without persisting call objects. |
| features/presentation/src/main/ets/request | Receive redirect requests or DC API request objects through the public parsing entry point; retrieve requests according to configuration, validate parameters and queries, authenticate clients and signatures, verify origin and registration certificate policies, and return parsing results or structured errors; HTTP requests are triggered by calls. |
| features/presentation/src/main/ets/query | Construct and serialize DCQL credentials, claim paths, claim sets, and trusted authorities; validate identifiers, references, formats, and constraints, and provide reusable query objects consistent with public constructors, factories, and operations. |
| features/presentation/src/main/ets/response | Build success or denial responses based on the parsed request and user consent; perform redirect encoding, HTTP dispatch, and DC API assembly, handle JWT encryption and error dispatch according to configuration, and return server acceptance, rejection, or an explicit failure. |
| features/presentation/src/main/ets/model | Provide public types and invariants for protocol configuration, clients, formats, transaction data, verifier information, and response modes; preserve actual values, default parameters, and validation results when invoking constructors, properties, and serialization interfaces, for reuse by requests, queries, responses, and the call catalog. |
| common/platform/src/main/ets/transport | Accept network requests explicitly initiated by higher layers and complete HTTP transport through NetworkKit, providing status codes, headers, and response bodies; when responses is explicitly supplied, use the specified response table and report an error if no match exists, preserving the call contract for real networking and reproducible responses. |
| common/platform/src/main/ets/security | Provide protocol processing adapters for byte and Base64URL encoding and decoding, clocks and random numbers, JOSE signature verification and encryption, and JWK and certificate handling, using platform cryptographic capabilities to return actual computation results and failures. |
| common/platform/src/main/ets/preferences | Use Preferences to save the search_query string under the catalog namespace, writing an empty string when it is initially absent; write it back when the search changes, and read and restore it after the app restarts. |
| . | Defines project boundaries for the product entry point, feature modules, and shared platform modules. |
| common | Organizes platform capability modules for reuse by feature modules. |
| common/platform | Organizes the target responsibility directories for platform adaptation and the current shared-library scaffold. |
| common/platform/src | Organizes the target responsibility directories for platform adaptation and the current shared-library scaffold. |
| common/platform/src/main | Organizes the target responsibility directories for platform adaptation and the current shared-library scaffold. |
| common/platform/src/main/ets | Organizes the target responsibility directories for platform adaptation and the current shared-library scaffold. |
| common/platform/src/main/ets/components | Retains the corresponding module's scaffold display component, separate from product route pages. |
| features | Organizes the call console and credential presentation protocol feature modules. |
| features/apiconsole | Organizes source code, models, and UI for the public API call catalog and call details; protocol execution will be integrated through a subsequent business-logic implementation. |
| features/apiconsole/src | Organizes source code, models, and UI for the public API call catalog and call details; protocol execution will be integrated through a subsequent business-logic implementation. |
| features/apiconsole/src/main | Organizes source code, models, and UI for the public API call catalog and call details; protocol execution will be integrated through a subsequent business-logic implementation. |
| features/apiconsole/src/main/ets | Organizes source code, models, and UI for the public API call catalog and call details; protocol execution will be integrated through a subsequent business-logic implementation. |
| features/apiconsole/src/main/ets/components | Retains the corresponding module's scaffold display component, separate from product route pages. |
| features/apiconsole/src/main/ets/model | Stores complete call metadata and execution and cancellation interface definitions for catalog search and details assembly; the current deferred executor explicitly rejects calls, and the real public protocol implementation has not yet been integrated. |
| features/apiconsole/src/main/ets/pages | Organizes this module's page presentation, route parameters, and page lifecycle integration. |
| features/apiconsole/src/main/ets/viewmodel | Manages catalog filtering, preference persistence, and call-details input, status, timeouts, and result delivery. |
| features/presentation | Organizes the target responsibility directories and current scaffold source code for the credential presentation protocol. |
| features/presentation/src | Organizes the target responsibility directories and current scaffold source code for the credential presentation protocol. |
| features/presentation/src/main | Organizes the target responsibility directories and current scaffold source code for the credential presentation protocol. |
| features/presentation/src/main/ets | Organizes the target responsibility directories and current scaffold source code for the credential presentation protocol. |
| features/presentation/src/main/ets/components | Retains the corresponding module's scaffold display component, separate from product route pages. |
| products | Organizes the application entry point and page assembly for the API testing product. |
| products/apitest | Organizes the application entry point and page assembly for the API testing product. |
| products/apitest/src | Organizes the application entry point and page assembly for the API testing product. |
| products/apitest/src/main | Organizes the application entry point and page assembly for the API testing product. |
| products/apitest/src/main/ets | Organizes the application entry point and page assembly for the API testing product. |
| products/apitest/src/main/ets/applicationability | Handles the product application's window lifecycle and loads the home page. |
| products/apitest/src/main/ets/pages | Assembles the catalog home page and call details route, reads api_id, and provides a back callback; the details route currently injects the deferred executor, and real protocol calls have not yet been integrated. |
