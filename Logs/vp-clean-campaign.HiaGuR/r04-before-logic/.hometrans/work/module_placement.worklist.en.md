[Chinese original](module_placement.worklist.md) · [English document index](../../../../../DOCUMENTS.en.md)

# Module placement worklist

design: /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/.hometrans/project_design.md
ui_module: (unknown)

## Design modules

| module | semantics |
|---|---|
| products/apitest | application: At application startup, UIAbility organizes the API test product's entry points and loads the catalog page and call detail page; ArkUI state management V2 displays asynchronous execution status, cancels tasks belonging to a page when it is exited, and retains catalog search criteria when returning. |
| features/apiconsole | catalog: On entry, display all publicly callable items with their exact numbers, signatures, and source information; filter by type, method, and number, display the total count and current count, and pass api_id when an item is clicked to open its call details. invocation: After Run is clicked, parse JSON and bind the call to the real public protocol API using the static types registered in the catalog; support default constructor arguments, concrete types, callbacks, and existing object references, and display the return value or actual exception after up to 30 seconds of asynchronous execution; serializers support encoding and round-trip results. session: Allocate incrementing object references within the same process and retain values of their actual types, validating subsequent references and interface types; display objects, lists, and tuple elements, produce explicit errors for invalid references and excessive nesting, and do not persist invocation objects. |
| features/presentation | request: Receive redirect requests or DC API request objects through the public parsing entry point; retrieve requests according to configuration, validate parameters and queries, authenticate clients and signatures, validate origins and registration certificate policies, and return parsing results or structured errors; HTTP requests are triggered by calls. query: Construct and serialize DCQL credentials, claim paths, claim sets, and trusted authorities; validate identifiers, references, formats, and constraints; and provide reusable query objects consistent with public constructors, factories, and operations. response: Build successful or rejection responses based on the parsed request and user consent; perform redirect encoding, HTTP dispatch, and DC API assembly; handle JWT encryption and error dispatch according to configuration; and return server acceptance, rejection, or an explicit failure. model: Provide public types and invariants for protocol configuration, clients, formats, transaction data, verifier information, and response modes; preserve actual values, default parameters, and validation results when invoking constructors, properties, and serialization interfaces, for reuse by requests, queries, responses, and the call catalog. |
| common/platform | transport: Accept network requests explicitly initiated by upper layers and perform HTTP transport through NetworkKit, providing status codes, headers, and response bodies; when responses is explicitly supplied, use the specified response table and report an error if no matching entry exists, preserving the call contract for both real networking and reproducible responses. security: Provide adapters for byte and Base64URL encoding/decoding, clocks and random numbers, JOSE signature verification and encryption, and JWK and certificate handling for protocol processing, using platform cryptographic capabilities to return actual computation results and failures. preferences: Use Preferences to save the search_query string under the catalog namespace, writing an empty string when it is initially absent; write back search changes, then read and restore the value after the application restarts. |

## Groups

- G001 anchor `activity:MainActivity`: `activity:MainActivity` (anchor)
- G002 anchor `activity:ApiActivity`: `activity:ApiActivity` (anchor)

Rules: the entry Ability, route registration and the shell stay in the UI module; a page or component goes to the module whose semantics describe it; a member described by another module goes under `members`.
