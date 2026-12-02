[Chinese original](module_placement.worklist.md) · [English document index](../../../../DOCUMENTS.en.md)

# Module placement worklist

design: /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02/.hometrans/project_design.md
ui_module: products/vpworkbench

## Design modules

| module | semantics |
|---|---|
| products/vpworkbench | entryability: Create the main window and assemble the API workbench at application startup; release session tasks on exit. Use UIAbility and ArkUI pages to host the product lifecycle. |
| features/apiworkbench | pages: Provide a public API catalog, case-insensitive search, and call details; after an API is selected, display its signature, source code, parameters, JSON input, and real execution results. viewmodel: Manage query text, the current API, running state, and observable results; use state management V2 to convert user actions into execution calls and restore the button's enabled state on completion. execution: Convert JSON parameters, optional constructor parameters, concrete types, callbacks, and object references into protocol objects, and dispatch to real public APIs; maintain numbered references within the process and output errors and serialization round-trip results. |
| features/presentationprotocol | requests: Accept a redirect URI or digital credential request, read configuration and fetch the request object, validate the client, signature, metadata, nonce, query format, transaction data, and registration certificate policy, and produce a parsed request or a specific protocol error. responses: Assemble a response based on user consent or refusal and the parsed request, apply the required signing and encryption, and output the response through redirection, HTTP submission, or a digital credential channel; support error dispatch. queries: Represent DCQL credential queries, credential sets, claim paths, and trusted issuer constraints, validate identifiers and structure, and provide parsing and serialization capabilities. |
| common/runtimeservices | transport: Provide HTTP communication triggered by explicit API calls and reproducible responses matched by request URL, preserving status codes, response bodies, and network failures. cryptography: Provide secure randomness, Base64URL, JWK, signature verification, certificate parsing, and response encryption for the protocol. preferences: Store the search_query string in the catalog namespace of HarmonyOS Preferences, default it to empty on first use, and restore the search criteria after the application restarts. |

## Groups

- G001 anchor `activity:MainActivity`: `activity:MainActivity` (anchor)
- G002 anchor `activity:ApiActivity`: `activity:ApiActivity` (anchor)

Rules: the entry Ability, route registration and the shell stay in the UI module; a page or component goes to the module whose semantics describe it; a member described by another module goes under `members`.
