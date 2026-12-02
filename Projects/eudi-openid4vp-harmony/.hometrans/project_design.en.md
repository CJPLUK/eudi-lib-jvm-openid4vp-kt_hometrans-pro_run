[Chinese original](project_design.md) · [English document index](../../../DOCUMENTS.en.md)

## Project structure

```text
products/
└── entry/  # HAP
    └── src/
        └── main/
            ├── ets/
            │   ├── entryability/
            │   └── pages/
            └── resources/
features/
├── apibench/  # HAR
│   └── src/
│       └── main/
│           ├── ets/
│           │   ├── catalog/
│           │   ├── arguments/
│           │   ├── invocation/
│           │   ├── objectpool/
│           │   └── viewmodel/
│           └── resources/
└── openidpresentation/  # HAR
    └── src/
        └── main/
            ├── ets/
            │   ├── configuration/
            │   ├── requests/
            │   ├── responses/
            │   └── dcql/
            └── resources/
common/
└── platform/  # HAR
    └── src/
        └── main/
            ├── ets/
            │   ├── http/
            │   ├── crypto/
            │   ├── json/
            │   └── time/
            └── resources/
```

## Module semantics

| Module path | Module functionality |
|---|---|
| products/entry/src/main/ets/entryability | At application startup, create UIAbility, assemble the test services, and load the entry page; handle safe areas, page restoration, and exit cleanup as window and page lifecycles change so that the test application can launch independently. |
| products/entry/src/main/ets/pages | Display two pages: the public API catalog and call details. Receive search, selection, JSON editing, Run, and Back actions, pass user input to the view model, and present item counts, source signatures, and real call results or errors. |
| features/apibench/src/main/ets/catalog | Provide the complete catalog of OpenID4VP test entries, preserving stable IDs, parameter descriptions, and direct call bindings for 1210 public constructors, methods, properties, and object access entries; searching or selecting by ID returns the corresponding entry, maintaining a one-to-one correspondence between the catalog and callable entries. |
| features/apibench/src/main/ets/arguments | Before running an entry, convert JSON, collections, optional constructor arguments, concrete type selections, and callback return fixtures into protocol parameters according to public type descriptions and the explicit type factory table; validate object references and type compatibility, and produce explicit failures for invalid input. |
| features/apibench/src/main/ets/invocation | After the user runs an entry, asynchronously invoke the corresponding real protocol operation, managing the running state, the 30-second timeout, cancellation when leaving the page, and success or exception results; deliver results only after the actual call completes, without substituting metadata display for execution. |
| features/apibench/src/main/ets/objectpool | Assign unique object IDs to non-null actual results within the application process, retain objects for reference by subsequent calls, and expand tuple members and up to 20 list items; object references become invalid when the process ends and are not written to persistent storage. |
| features/apibench/src/main/ets/viewmodel | Use ArkUI V2 observable state to manage catalog filtering, the selected entry, parameter text, execution status, and output; translate page events into catalog and call service operations, and notify the UI of result changes. |
| features/openidpresentation/src/main/ets/configuration | Provide callers with public models and factories for wallet configuration, client identifiers, credential formats, transaction data, response modes, and algorithm identifiers; validate cross-field constraints when constructing or modifying configurations, and output valid values or the corresponding validation errors. |
| features/openidpresentation/src/main/ets/requests | Accept HTTP request URIs or caller-provided DC API protocols, origins, and request data through public entry points; complete request retrieval, signed payload verification, client identity and certificate policy validation, and transaction data and request parameter validation; return parsing results, warnings, or errors, attaching dispatch context only when the conditions are met. |
| features/openidpresentation/src/main/ets/responses | Accept parsed requests, holder consent results, and presentation data; assemble success or rejection responses; encode redirect URIs, send forms, or construct DC API JSON according to the response mode; and encrypt responses when required; deliver acceptance, rejection, encoding results, or errors. |
| features/openidpresentation/src/main/ets/dcql | Accept DCQL, credential query collections, and claim path models; validate identifier uniqueness, collection references, format constraints, and path elements; provide claim path composition, containment checks, and JSON serialization, outputting valid query descriptions or validation errors. |
| common/platform/src/main/ets/http | Provide injectable asynchronous HTTP transport for protocol requests and test calls, using Network Kit to perform actual network requests; when response fixtures are selected, return configured content by full URL and explicitly fail for unregistered URLs; real and mock transports are mutually exclusive, and timeout and cancellation are supported. |
| common/platform/src/main/ets/crypto | Provide JOSE, JWK, certificate, digest, random number, and key operation adapters required for request signature verification and response encryption, using HarmonyOS cryptographic and certificate capabilities for underlying operations while preserving caller-injected trust, key lookup, and algorithm selection policies; return validation or algorithm failures as errors. |
| common/platform/src/main/ets/json | Provide foundational JSON value, string, byte, Base64url, URI, and serialization capabilities for protocol and test parameters; preserve field, numeric, and encoding constraints through caller-registered type descriptions and codecs, without relying on JVM runtime class loading. |
| common/platform/src/main/ets/time | Provide injectable foundational capabilities for current time, instants, durations, and timeout timing for evaluating protocol validity periods, clock skew, and call timeouts; preserve UTC and time precision semantics, delivering deterministic comparison results or conversion errors. |
