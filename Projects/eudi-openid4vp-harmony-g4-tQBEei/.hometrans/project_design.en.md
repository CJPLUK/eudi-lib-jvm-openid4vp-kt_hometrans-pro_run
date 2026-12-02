[Chinese original](project_design.md) · [English document index](../../../DOCUMENTS.en.md)

## Project structure

```text
products/
└── bench/  # HAP
    └── src/
        └── main/
            ├── ets/
            │   ├── entryability/
            │   ├── applicationability/
            │   └── pages/
            └── resources/
features/
├── apiexercise/  # HAR
│   └── src/
│       └── main/
│           ├── ets/
│           │   ├── catalog/
│           │   ├── invocation/
│           │   ├── pages/
│           │   ├── viewmodel/
│           │   └── components/
│           └── resources/
└── presentation/  # HAR
    └── src/
        └── main/
            ├── ets/
            │   ├── authorization/
            │   ├── response/
            │   ├── query/
            │   ├── configuration/
            │   └── components/
            └── resources/
common/
└── securetransport/  # HAR
    └── src/
        └── main/
            ├── ets/
            │   ├── network/
            │   ├── cryptography/
            │   └── components/
            └── resources/
```

## Module semantics

| Module path | Module functionality |
|---|---|
| products/bench/src/main/ets/entryability | At application startup, UIAbility creates the window and assembles the interface testing functionality. Navigation hosts the catalog and parameter execution pages, and running tasks are released when the window is destroyed. |
| features/apiexercise/src/main/ets/catalog | When the interface catalog is opened or a search term is entered, callable items are filtered by public type, method name, and API ID, with total and match counts displayed. Selecting an item opens the execution page with its interface identifier. |
| features/apiexercise/src/main/ets/invocation | When an interface is run, JSON parameters, concrete types, object references, and callback results are parsed, default values for omitted optional parameters are preserved, and real protocol capabilities are executed through explicit factories and a call registry; a 30-second timeout, an exception, or success all restore the executable state, and results remain in an in-process reference table for subsequent calls. |
| features/apiexercise/src/main/ets/pages | ArkUI displays the catalog, signatures, parameter types, JSON editing area, and execution results; the serializer provides encoding and JSON round trips, and unfinished tasks are canceled when the page is exited. |
| features/apiexercise/src/main/ets/viewmodel | State management V2 manages search, the selected interface, input, execution state, and results, delegates UI events to the execution capability, and maps success, timeouts, and errors to observable state. |
| features/presentation/src/main/ets/authorization | When an HTTP redirect URI or a Digital Credentials API request object is received, retrieve and validate the request, identity, signature, origin, validity period, nonce, query format, and registration certificate policy, then output the parsed request and warnings or an error carrying response dispatch information. |
| features/presentation/src/main/ets/response | After authorization consent, rejection, or a parsing failure, construct a presentation response, encode, encrypt, and dispatch it using query, fragment, direct_post and their JWT variants or Digital Credentials API mode, and return the sending result, rejection, or redirect URL. |
| features/presentation/src/main/ets/query | When constructing and parsing credential queries, maintain credentials, claim paths, sets, trusted authorities, and format metadata; validate identifier uniqueness, reference relationships, paths, and set constraints; and provide JSON serialization round trips. |
| features/presentation/src/main/ets/configuration | When constructing wallet and verifier configurations, maintain client identifier prefixes, response modes, algorithms, encryption requirements, request methods, transaction data, and proof information, and enforce constraints during request parsing and response processing. |
| common/securetransport/src/main/ets/network | When retrieving requests, sending responses, or executing interface network calls, use Network Kit to initiate real HTTP requests; use reproducible mock transport when response mappings are explicitly provided, and release network resources and canceled tasks. |
| common/securetransport/src/main/ets/cryptography | When verifying request signatures and encrypting responses, use CryptoArchitectureKit and certificate capabilities to process JWK, JWS, JWE, hashes, random numbers, and X509/DID trust inputs, returning validation results or explicit failures. |
| . | An application project divided into product entry, interface testing, credential presentation, and shared transport; the current source code consists of module shells at each layer. |
| common | Organize modules for shared transport and foundational security capabilities. |
| common/securetransport | Organize this module's current build configuration exports, sample components, and capability directories. |
| common/securetransport/src | Collect the current module's main source code structure. |
| common/securetransport/src/main | Organize the current module's main runtime source code and its subdirectories. |
| common/securetransport/src/main/ets | Organize this module's declarative components, lifecycle directories, or reserved capability directories to maintain the internal source code structure. |
| common/securetransport/src/main/ets/components | Store the sample component exported by the current module, which displays greeting text and updates it after a click. |
| features | Organize the interface testing and credential presentation feature modules. |
| features/apiexercise | Organize this module's current build configuration exports, sample components, and capability directories. |
| features/apiexercise/src | Collect the current module's main source code structure. |
| features/apiexercise/src/main | Organize the current module's main runtime source code and its subdirectories. |
| features/apiexercise/src/main/ets | Organize this module's declarative components, lifecycle directories, or reserved capability directories to maintain the internal source code structure. |
| features/apiexercise/src/main/ets/components | Store the sample component exported by the current module, which displays greeting text and updates it after a click. |
| features/presentation | Organize this module's current build configuration exports, sample components, and capability directories. |
| features/presentation/src | Collect the current module's main source code structure. |
| features/presentation/src/main | Organize the current module's main runtime source code and its subdirectories. |
| features/presentation/src/main/ets | Organize this module's declarative components, lifecycle directories, or reserved capability directories to maintain the internal source code structure. |
| features/presentation/src/main/ets/components | Store the sample component exported by the current module, which displays greeting text and updates it after a click. |
| products | Organize the application entry product module. |
| products/bench | Organize this module's current build configuration exports, sample components, and capability directories. |
| products/bench/src | Collect the current module's main source code structure. |
| products/bench/src/main | Organize the current module's main runtime source code and its subdirectories. |
| products/bench/src/main/ets | Organize this module's declarative components, lifecycle directories, or reserved capability directories to maintain the internal source code structure. |
| products/bench/src/main/ets/applicationability | Host the application lifecycle, load the entry page when the window is created, and log foreground, background, window, and destruction events. |
| products/bench/src/main/ets/pages | The current entry sample page displays greeting text in the center and changes it to welcome text after a click. |
