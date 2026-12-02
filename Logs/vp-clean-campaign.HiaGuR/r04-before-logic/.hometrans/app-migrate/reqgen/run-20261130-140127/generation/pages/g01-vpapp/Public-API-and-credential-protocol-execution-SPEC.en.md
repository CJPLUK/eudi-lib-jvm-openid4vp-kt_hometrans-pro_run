[Chinese original](%E7%9C%9F%E5%AE%9E%E5%85%AC%E5%BC%80%E8%B0%83%E7%94%A8%E4%B8%8E%E5%87%AD%E8%AF%81%E5%8D%8F%E8%AE%AE%E6%89%A7%E8%A1%8C-SPEC.md) · [English document index](../../../../../../../../../../DOCUMENTS.en.md)

# Real Public API Calls and Credential Protocol Execution SPEC

The call page displays the title, signature, source code, and parameter types of the real public capability identified by the unique ID selected in the catalog, and generates editable sample input. After running it, users can observe the actual running state, completed object, sequential references, or actual failure cause, and continue chaining subsequent public API calls through references. Serialization, request parsing, client authentication, digital credential queries, real networking, cryptographic verification, and response dispatch all follow the actual implementation. Unfinished tasks are canceled when the page is destroyed.

## Scenario 1
### Scenario Overview
Display the real public API call after selection
### Scenario Logic Steps
- 1. Click a real entry on the catalog page to open the call page; the selected api_id corresponds to a unique public API call in the complete catalog.
- 2. Display the actual title, full signature, source location, and each parameter's name and type for the same ID; maintain a one-to-one mapping for all 1210 entries across the 12 real binding groups. The run button text consists of “运行” (“Run”) and the actual title.
- 3. Generate sample input in parameter order; _receiver and _extension preferentially receive an object whose $ref is @1, nullable types receive null, text receives an empty string, booleans receive false, integers receive 1, lists and sets receive empty arrays, and other types receive empty objects.
- 4. The page explains that users can enter a concrete $type, existing references, and constructor fields, and that omitting optional fields uses the actual defaults; before any run, the result area is empty. HTTP clients use real networking by default, while responses allows explicit mock responses.

## Scenario 2
### Scenario Overview
Show the running state after submission and prevent duplicate submissions
### Scenario Logic Steps
- 1. The user edits the editable JSON and clicks the run button.
- 2. Immediately disable the run button and replace the previous result with “运行中…” (“Running…”), parse the current input as a JSON object, and execute the real public capability for the current ID. Repeated submissions are disabled while it is running.

## Scenario 3
### Scenario Overview
Save real references for non-null successful results
### Scenario Logic Steps
- 1. The user runs a public capability, and the actual successful result is a non-null ordinary object.
- 2. Store the actual object in the in-process object table and generate a reference using a sequentially increasing @ID. The result area displays “调用完成” (“Call completed”), the ID, the actual object type, and the object's text representation; if text conversion fails, use the actual type name instead.
- 3. A subsequent $ref retrieves the same actual object; leaving the call page does not clear in-process references. Re-enable the run button when processing ends.

## Scenario 4
### Scenario Overview
Do not allocate a new reference for a null successful result
### Scenario Logic Steps
- 1. The user runs a public capability, and actual execution completes successfully with a null result.
- 2. The page displays “调用完成” (“Call completed”) followed by null on a new line, without adding an object reference or incrementing the ID. Re-enable the run button when processing ends.

## Scenario 5
### Scenario Overview
Recursively expand real composite results
### Scenario Logic Steps
- 1. The user runs a public capability, and the actual successful result is a pair or list.
- 2. Save the actual parent object. For a pair, recursively save and display first and second; for a list, display the first 20 entries with indices starting at 0. Allocate a separate reference for each non-null child value; list elements that are not expanded remain in the actual parent object.
- 3. The page displays “调用完成” (“Call completed”), the actual parent type and text representation, and the child contents. Re-enable the run button when processing ends.

## Scenario 6
### Scenario Overview
Display the actual error cause for ordinary failures
### Scenario Logic Steps
- 1. After the user clicks run, input parsing, type conversion, or the real public capability fails with an ordinary error.
- 2. The result area displays “调用失败：” (“Call failed:”) and the actual error type, followed by the cause message. Prefer the cause's message when a cause exists; otherwise, use the current error's message. Also display the first 8 entries of the actual stack trace.
- 3. Preserve the original input text and re-enable the run button so the user can edit the input and run it again.

## Scenario 7
### Scenario Overview
Enforce an actual timeout when execution exceeds thirty seconds
### Scenario Logic Steps
- 1. After the user clicks run, actual execution exceeds this run's 30-second limit.
- 2. Terminate the timed-out task and display “调用失败：” (“Call failed:”), the actual type, the preferred cause, and the first 8 stack trace entries based on the actual timeout error. Re-enable the run button.

## Scenario 8
### Scenario Overview
Cancel actual tasks when the call page is destroyed
### Scenario Logic Steps
- 1. The user leaves and destroys the call page while actual execution is still in progress.
- 2. Cancel this page's unfinished actual tasks. Ordinary cancellation terminates directly without being displayed as a call failure; reopening the same entry generates fresh sample input and an empty result area.

## Scenario 9
### Scenario Overview
Perform a real serialization round trip on the sample
### Scenario Logic Steps
- 1. The user selects a real serializer factory, enters a valid sample in the json field, and clicks run.
- 2. Use the actual serializer obtained from the factory to decode, encode, decode again, and encode again. The result area displays “调用完成” (“Call completed”) and pretty-printed JSON, where encoded is the first actual encoding result and roundTrip is the second actual encoding result.
- 3. Actual field naming, required-field checks, omission of default fields, and custom encoding rules are determined by the selected public type. Echoing the sample unchanged cannot substitute for encoding and decoding.

## Scenario 10
### Scenario Overview
Restore an actual compatible object from an existing reference
### Scenario Logic Steps
- 1. The user enters a $ref in a required parameter, pointing to an existing, type-compatible object in the current process, and clicks run.
- 2. First look up the real reference and verify compatibility, then use the same actual object directly to run the public capability. The page displays the actual execution result; the object's text representation cannot be used as a substitute parameter.

## Scenario 11
### Scenario Overview
Stop actual parameter conversion for an unknown reference
### Scenario Logic Steps
- 1. The user clicks run with a parameter whose $ref points to an ID that does not exist in the current process.
- 2. The reference lookup actually fails. The result area displays the actual cause identifying the unknown object reference and its ID, and the run button is re-enabled. No fabricated object is generated.

## Scenario 12
### Scenario Overview
Preserve optional defaults when constructing a concrete type
### Scenario Logic Steps
- 1. The user specifies a registered, compatible $type and actual constructor fields for a complex parameter, then runs it.
- 2. Look up the public concrete type and check compatibility, then select the public construction entry point with the fewest required parameters. Pass required fields and optional fields actually present in the input object; omitted optional fields retain the actual library defaults. The constructed real object participates in the actual call.

## Scenario 13
### Scenario Overview
Use the actual specified results for interface callbacks
### Scenario Logic Steps
- 1. The user supplies $return for an interface parameter, a saved real callback $ref, or a registered concrete object $type, then runs it.
- 2. When the interface uses $return, convert the content to the result type required for each actual callback invocation; when it uses $ref, restore the actual callable object; when it uses $type, construct a compatible actual public object.
- 3. If a callback reference supplied to the binding does not exist, fail with an actual error. If no callback reference is specified, retain the binding's actual default callback; fixed success cannot substitute for the callback.

## Scenario 14
### Scenario Overview
Convert basic parameters according to their actual types
### Scenario Logic Steps
- 1. The user runs a public capability with basic values, keys, or container parameters that have no object references.
- 2. Missing nullable values or null remain null; text defaults to an empty string, characters to a, booleans to false, integers and floating-point values to 1, ordinary JSON to null, and objects and arrays to an empty object and an empty array, respectively.
- 3. Addresses default to https://issuer.example, instants to the current time, durations to PT5M, and clocks to the current UTC clock. If time text is specified, use a fixed UTC clock. Random capabilities use real secure random numbers; decode byte text using URL-safe Base64, or use an empty byte array if no text is provided.
- 4. The signature algorithm defaults to ES256, the encryption algorithm to ECDH-ES, and the encryption method to A256GCM; parse keys and key sets from actual JSON. Recursively convert lists and maps entry by entry, deduplicate sets, convert the first two array entries into a pair, and match enums by name, falling back to the first actually declared entry if there is no match.

## Scenario 15
### Scenario Overview
Use real networking when no mock responses are configured
### Scenario Logic Steps
- 1. The user runs a public capability that requires networking, with no responses object in the client parameters.
- 2. Create a real network client. JSON parsing ignores unknown fields, and ordinary responses are not automatically classified as successful based on status codes. The actual URL, request method, and payload are determined by the public logic selected for this run; the page displays the actual network processing result.

## Scenario 16
### Scenario Overview
Match explicit mock responses against exact URLs
### Scenario Logic Steps
- 1. The user runs a network-related public capability with responses configured for the full actual request URL.
- 2. Match the mock response against the full request URL exactly. body is the actual response text and defaults to {}; status is an integer and defaults to 200; the content type is application/json. Then continue with the selected capability's actual parsing, validation, and result display.

## Scenario 17
### Scenario Overview
Parse actual fields from an ordinary link request
### Scenario Logic Steps
- 1. The user runs ordinary link request parsing with a valid unsigned request and an actual compatible configuration.
- 2. Read the first value of each query parameter with the same name, parse response_type, dcql_query, scope, nonce, response_mode, client_metadata, client_id, response_uri, redirect_uri, state, transaction_data, and verifier_info, actually authenticate the client, and then produce the actual successful object according to the request validation order.
- 3. The actual HTTP validation order is response type, scope, state, nonce, response mode, query, transaction, verifier information, and client metadata. The trimmed response type must be vp_token, the nonce must be present, and only one query source is allowed between the scope remaining after removing openid and a non-empty credential query.
- 4. Ordinary response modes support direct_post, direct_post.jwt, query, query.jwt, fragment, and fragment.jwt, defaulting to fragment. Form modes prohibit an additional redirect URL; query and fragment modes prohibit an additional response form URL. The actual target must use HTTPS and comply with client identity constraints.

## Scenario 18
### Scenario Overview
Successfully verify a real inline signed request
### Scenario Logic Steps
- 1. The user runs link parsing with request set to a valid compact signed token and an actual compatible configuration.
- 2. First parse the signed object and check that the algorithm is supported, then compare the inner and outer client_id values. When audience checking is enabled, aud must contain only one expected value; for inline requests, the expected value is https://self-issued.me/v2. Use the actual client public key to verify the signature and time, then validate the actual request and display the successful object.
- 3. A valid inline signed request cannot also provide request_uri or request_uri_method.

## Scenario 19
### Scenario Overview
Remote read requests fetch real content
### Scenario Logic Steps
- 1. The user runs remote request parsing, provides an HTTPS request_uri with request_uri_method set to get or unspecified, and configures GET support.
- 2. Send a GET request to the actual complete request_uri with Accept set to application/oauth-authz-req+jwt, read the actual signed request text, then actually validate the algorithm, client, audience, signature, time, and request, and display the actual success object.
- 3. Always select GET when the method is unspecified. If post is specified but the configuration does not support POST, fall back to GET, then check whether GET is supported based on the actual configuration.

## Scenario 20
### Scenario Overview
Actual randomness and metadata in remote form requests
### Scenario Logic Steps
- 1. The user runs remote request parsing with request_uri_method set to post and POST allowed by the configuration.
- 2. Send a POST form to the complete request_uri with Accept set to application/oauth-authz-req+jwt; when nonce generation is enabled in the configuration, wallet_nonce uses unpadded URL-safe Base64 of actual cryptographically secure random bytes, with a default of at least 32 bytes, and is omitted when disabled; when metadata is enabled, wallet_metadata is the actual configuration JSON text, and is omitted when disabled.
- 3. The metadata includes issuer, vp_formats_supported, vp_token for client_id_prefixes_supported and response_types_supported, and direct_post and direct_post.jwt for response_modes_supported; only clients permitted to sign include request_object_signing_alg_values_supported.
- 4. Include jwks, request_object_encryption_alg_values_supported, and request_object_encryption_enc_values_supported when the request encryption requirements are valid and actual ephemeral keys are available; include authorization_encryption_alg_values_supported and authorization_encryption_enc_values_supported when response encryption is supported.
- 5. When request encryption is required, actually generate an ephemeral key on the configured curve, validate the JWT content type and supported algorithm and method in the received encryption header, then actually decrypt; check wallet_nonce, use the issuer from the sent metadata as aud, or https://self-issued.me/v2 otherwise, and display the success object after actual signature and request validation.

## Scenario 21
### Scenario Overview
Successful parsing through the unsigned digital credential channel
### Scenario Logic Steps
- 1. The user runs digital credential parsing with protocol set to openid4vp-v1-unsigned and origin and requestData carrying an actual valid unsigned request.
- 2. Use origin as the client identity and actually validate response_type, nonce, query, response_mode, client metadata, transaction data, and attestation information in sequence; state is empty in the success object, and the page displays the actual object without initiating an HTTP request.

## Scenario 22
### Scenario Overview
Successful verification through the signed digital credential channel
### Scenario Logic Steps
- 1. The user runs digital credential parsing with protocol set to openid4vp-v1-signed and the request text in requestData containing an actual valid compact signature.
- 2. Actually authenticate the client and verify the signature, time, and request; expected_origins in the signed request must contain the current origin, state is empty in the success object, and the page displays the actual successful result.

## Scenario 23
### Scenario Overview
Policy-based signature selection for digital credential multisignatures
### Scenario Logic Steps
- 1. The user runs digital credential parsing with protocol set to openid4vp-v1-multisigned, the expected prefix allowed by the configuration, and a matching valid signature available.
- 2. Read payload and signatures from the request object, select the first signature whose protected-header client_id matches an expected and supported prefix, verify the signature and time using the actual corresponding public key, continue validating the request and expected_origins, and display the actual success object on the page.
- 3. For multisignatures, verifier_info overrides the request's attestation information according to the actual header parameter extension rules; the resulting structure must still pass actual parsing and validation.

## Scenario 24
### Scenario Overview
Invalid signatures display an invalid parsing object
### Scenario Logic Steps
- 1. The user runs signed request parsing and provides a signature that cannot be verified using the actual authentication key.
- 2. Actual cryptographic verification rejects the request, while execution itself finishes normally and displays an invalid parsing object containing the actual signature failure reason; HTTP dispatch details depend on the actual error policy and whether the destination address can be verified, while digital credential dispatch details are empty.

## Scenario 25
### Scenario Overview
Digital credential origin mismatch is rejected
### Scenario Logic Steps
- 1. The user runs signed digital credential parsing with expected_origins present but not containing the current origin.
- 2. Reject the request at the origin inclusion check; the page displays the actual invalid parsing object indicating that the origin does not match expectations, and dispatch details are empty.

## Scenario 26
### Scenario Overview
Actual client identities are authenticated according to their prefixes
### Scenario Logic Steps
- 1. The user runs request parsing with a supported client prefix and valid attestation.
- 2. Preregistered identities use actual registration records, and signed requests require a registered algorithm and a nonempty public key set; redirect identities must be unsigned HTTPS client addresses; certificate identities undergo actual trust validation, DNS identities are checked against the leaf certificate name, and hash identities are checked against the unpadded URL-safe Base64 of the SHA-256 hash of the encoded leaf certificate.
- 3. Decentralized identities require the actual key identifier to belong to a subresource of the same client and the actual public key to be resolvable; verifier attestations are checked for actual signature trust, time, subject consistency, and a public asymmetric jwk in cnf, after which the actual key is used to continue validating the request and display the actual result.

## Scenario 27
### Scenario Overview
Query construction preserves actual fields and defaults
### Scenario Logic Steps
- 1. The user runs credential query construction or field reading with actual parameters that satisfy the constraints of the selected public type.
- 2. Actually create and save the query object, with nonempty credentials and unique id values; each credential preserves id, format, meta, multiple, trusted_authorities, require_cryptographic_holder_binding, claims, and claim_sets; when multiple is unspecified, the business default is false, and when the holder binding requirement is unspecified, the business default is true.
- 3. credential_sets preserves the actual identifier order in options, with a business default of true when required is unspecified; claims retain id, path, values, and intent_to_retain; dc+sd-jwt uses vct_values, mso_mdoc uses doctype_value, and actual property reads use fields from the same object.
- 4. During serialization, omit nullable fields whose default is null and retain fields explicitly assigned nondefault values; missing fields and explicit default values must not be arbitrarily normalized to sending null values.

## Scenario 28
### Scenario Overview
Actual claim path concatenation and containment checks
### Scenario Logic Steps
- 1. The user runs actual concatenation, first or last element reading, or containment comparison on nonempty claim paths, with nonnegative array indices.
- 2. Concatenation preserves the actual element order; the pattern path must be no longer than the path being compared and must match by containment at each position; a wildcard array element contains both wildcard elements and specific indices, while specific indices and names are compared using actual equality.
- 3. Reading the parent or tail of a single-element path returns null; other actual path results are saved and displayed according to the actual object rules.

## Scenario 29
### Scenario Overview
Actual serialization of claim path samples
### Scenario Logic Steps
- 1. The user runs the claim path serializer factory with json providing a valid nonempty path array.
- 2. Actual decoding preserves strings as claim names, nonnegative integers as indices, and null as the marker for all array elements; after an actual encoding round trip, display both actual JSON arrays, encoded and roundTrip.

## Scenario 30
### Scenario Overview
The actual service accepts response form dispatch
### Scenario Logic Steps
- 1. The user runs affirmative-consent response dispatch with request using direct_post and the actual service returning a successful response.
- 2. Send a POST request to the actual response_uri with content type application/x-www-form-urlencoded; vp_token is JSON text mapping query identifiers to actual presentation arrays, and state is sent only when nonempty.
- 3. When the response is nonempty, actually parse the nullable redirect_uri text from the JSON and check the address syntax; leave it empty when the response is empty or the field is missing, and display the actual acceptance object and actual nullable address on the page.

## Scenario 31
### Scenario Overview
The actual service rejects response form dispatch
### Scenario Logic Steps
- 1. The user runs response form dispatch with the actual service returning a non-success status and valid response content.
- 2. Actually parse the nullable redirect_uri and display the actual rejection object and that address on the page; the address is empty when the response is empty or the field is missing, and rejection must not be replaced with success.

## Scenario 32
### Scenario Overview
Negative-consent dispatch produces actual access denial
### Scenario Logic Steps
- 1. The user runs response dispatch or assembly, providing actual negative consent and a response mode matching the call.
- 2. The actual payload contains only error set to access_denied and state when nonempty; vp_token and error_description must not be added; when encryption is required, actually encrypt the same actual payload, and display the actual dispatch or assembly result on the page.

## Scenario 33
### Scenario Overview
Redirect responses actually encode the destination address
### Scenario Logic Steps
- 1. The user runs affirmative-consent redirect encoding, providing an actual query or fragment response mode and the required parameters.
- 2. Preserve the actual destination address; query and query.jwt append encoded parameters to the query component, while fragment and fragment.jwt replace the fragment; plain modes retain vp_token and nonempty state, while encrypted modes carry only the actual response, and the page displays the actual encoded address.

## Scenario 34
### Scenario Overview
Digital credential response assembly uses actual presentations
### Scenario Logic Steps
- 1. The user runs affirmative-consent digital credential assembly with request using dc_api.
- 2. Return the actual vp_token object, with each query identifier mapped to an actual presentation array; text presentations and object presentations retain their JSON types, omit the state field when empty, and display the actual assembly result on the page.

## Scenario 35
### Scenario Overview
Encrypted responses use actual key operations
### Scenario Logic Steps
- 1. The user runs encrypted response dispatch or assembly with compatible actual recipient public keys, algorithms, methods, and required parameters.
- 2. Actually generate a compact encrypted token; the ECDH family uses actual EC public keys, the RSA family uses actual RSA public keys, kid contains the actual recipient identifier, ECDH apu comes from the actual parameters, and apv comes from the URL-safe Base64 of the request nonce.
- 3. The payload uses the actual vp_token or corresponding error payload and includes state only when nonempty; form, redirect, or encrypted digital credential assembly results carry only the actual response token.

## Scenario 36
### Scenario Overview
Authorization errors preserve actual protocol mappings
### Scenario Logic Steps
- 1. The user runs authorization error dispatch or error assembly, providing an actual error and the dispatch details required for this call.
- 2. Digital credential error assembly produces only error; HTTP error responses carry the actual mapped error, actual error text in error_description, and nonempty state; when an encryption specification is present, actually encrypt the same payload, and display the actual result on the page.
- 3. Unknown scopes map to invalid_scope; client identifier or prefix errors map to invalid_client; request method text errors map to invalid_request_uri_method; remote request retrieval failures map to invalid_request_uri; signed request errors map to invalid_request_object; decentralized key resolution failures map to processing_error; transaction errors map to invalid_transaction_data; format negotiation failures map to vp_formats_not_supported; all other defined request and authorization policy errors map to invalid_request.

## Scenario 37
### Scenario Overview
Client metadata selection uses the actual compatible intersection
### Scenario Logic Steps
- 1. The user runs actual request parsing with client_metadata included and a wallet configuration compatible with the provided keys and formats.
- 2. Check that jwks is nonempty and kid values are unique; candidate encryption keys must have a nonempty kid and algorithm; follow wallet preferences to select an actual shared method and an algorithm with an available public key, and use A128GCM when encrypted_response_enc_values_supported is not declared.
- 3. Responses that do not require encryption must not declare encryption methods; vp_formats_supported must cover the query formats; for sd-jwt_alg_values, kb-jwt_alg_values, issuerauth_alg_values, and deviceauth_alg_values, use the nonempty actual intersection when both parties declare restrictions, or retain the declaring party's restrictions when only one party declares them, preserving the actual negotiation result.

## Scenario 38
### Scenario Overview
Transaction and attestation data are parsed according to their actual structures
### Scenario Logic Steps
- 1. The user runs request parsing containing transaction_data or verifier_info, with actual content satisfying the query and configuration.
- 2. Decode each transaction data item from unpadded URL-safe Base64 into JSON; type and credential_ids must be present and actually reference queries of the same format; in dc+sd-jwt, transaction_data_hashes_alg defaults to sha-256, and an explicit array must be nonempty and intersect with the hashes supported by the configuration; validate mso_mdoc according to the actually configured types.
- 3. verifier_info preserves format, data, and nullable credential_ids; format must be nonempty, data may only be text or an object, and referenced identifiers must belong to actual queries; the page displays a success object that preserves the actual transaction and attestation information.

## Scenario 39
### Scenario Overview
Configuration and public values preserve actual capabilities
### Scenario Logic Steps
- 1. The user runs operations on public configuration, constants, or basic values with valid actual input.
- 2. Actually construct the configuration and use its defaults: signature algorithms are ES256, ES384, and ES512; clock skew defaults to 15 seconds and must not exceed 60 seconds; audience checking is enabled; multisignatures are unsupported by default; request methods default to supporting both GET and POST; POST includes metadata and a nonce of at least 32 bytes by default.
- 3. Response encryption is unsupported by default, known query and transaction types are empty by default, the actual clock is used by default, error dispatch is permitted only for authenticated clients by default, and the registered certificate policy is empty by default; obsolete encryption algorithms RSA1_5 and RSA-OAEP are rejected; supported request encryption algorithms are ECDH-ES, ECDH-ES+A128KW, ECDH-ES+A192KW, and ECDH-ES+A256KW; supported ephemeral curves are P-256, P-384, and P-521.
- 4. Allowed request encryption methods are A128CBC-HS256, A192CBC-HS384, A256CBC-HS512, A128GCM, A192GCM, A256GCM, A128CBC+HS256, A256CBC+HS512, and XC20P; constant, enum, property, copy, equality, hash, text, decomposition, and scope operations execute the actual library capability under the same identifier and must not substitute fixed results.
- 5. Scopes are actually split on spaces, leading and trailing whitespace is trimmed on creation, and membership is checked by comparing complete items; client identifiers without a known prefix retain their original preregistered text, and all public capabilities preserve actual data behavior.

## Scenario 40
### Scenario Overview
Close immediately when no call identifier is supplied
### Scenario Logic Steps
- 1. The event that creates the call page does not include a call identifier.
- 2. Close the call page immediately, without displaying an input form or executing a public API call.

## Scenario 41
### Scenario Overview
Save the reference when the serializer factory receives an empty object
### Scenario Logic Steps
- 1. The user opens the actual serializer factory call, leaves the input as an empty object without sample fields, and runs it.
- 2. Save the serializer actually generated by the factory and display call completion, the actual reference, type, and text.

## Scenario 42
### Scenario Overview
Execution fails when the input is not an object
### Scenario Logic Steps
- 1. The user runs syntactically invalid text, or JSON containing an array or a primitive value.
- 2. Fail during actual input parsing or enforcement of the object requirement, display the actual error type, reason, and first 8 stack entries, re-enable the button, and retain the original input.

## Scenario 43
### Scenario Overview
Actual failure due to an incompatible reference type
### Scenario Logic Steps
- 1. The user supplies an existing reference that is incompatible with the required parameter type and runs the call.
- 2. The actual compatibility check fails; the page displays the actual reason corresponding to the actual object type and expected type, and re-enables the Run button.

## Scenario 44
### Scenario Overview
Conversion fails for an unknown concrete public type
### Scenario Logic Steps
- 1. The user specifies an unregistered concrete public type and runs the call.
- 2. The actual registry lookup fails; the page displays the actual reason for the unknown concrete public type without creating a substitute object.

## Scenario 45
### Scenario Overview
Conversion fails when actual nesting reaches the limit
### Scenario Logic Steps
- 1. The user runs a complex object whose recursive conversion depth reaches 16.
- 2. The actual depth check refuses to continue; the page displays the actual nesting location and explains why an existing object reference should be used, then re-enables the button.

## Scenario 46
### Scenario Overview
Conversion fails when no usable content is available for an interface
### Scenario Logic Steps
- 1. The user runs a public capability requiring an interface parameter, but supplies no reference, concrete type, or callback result.
- 2. Actual interface conversion fails at the content requirement, displays the actual reason, and re-enables the Run button.

## Scenario 47
### Scenario Overview
Mock response fails when the full URL is missing
### Scenario Logic Steps
- 1. The user configures mock responses, but the actual full request URL for this call has not been configured.
- 2. Actual mock matching fails; the page displays the actual reason that a response for this URL is missing, without falling back to the real network.

## Scenario 48
### Scenario Overview
Actual rejection of an unknown digital credential protocol
### Scenario Logic Steps
- 1. The user runs digital credential parsing and supplies text that does not belong to any of the three protocols actually supported.
- 2. The call completes and displays an invalid object indicating an unsupported exchange protocol, with empty dispatch details.

## Scenario 49
### Scenario Overview
Digital credential payload structure mismatch
### Scenario Logic Steps
- 1. The user runs digital credential parsing, and the actual payload signature structure differs from that of the selected supported protocol.
- 2. Reject the request at the actual structure consistency check and display an invalid object indicating the actual protocol mismatch, with empty dispatch details.

## Scenario 50
### Scenario Overview
The default multiple-signature policy rejects the request
### Scenario Logic Steps
- 1. The user runs parsing for a digital credential with multiple signatures, leaving the configuration at its default of not supporting multiple signatures.
- 2. The actual policy rejects multiple signatures and displays an invalid parse result object indicating lack of support, with empty dispatch details.

## Scenario 51
### Scenario Overview
A signed digital credential has no expected origins
### Scenario Logic Steps
- 1. The user runs a signed digital credential request, and the actual request has no list of expected origins.
- 2. Reject the request at the actual origin existence check and display an invalid object indicating missing expected origins.

## Scenario 52
### Scenario Overview
Actual construction failure due to duplicate credential identifiers
### Scenario Logic Steps
- 1. The user constructs a credential query list and supplies two queries with the same identifier.
- 2. The actual uniqueness check fails; the page displays the actual reason for the duplicate credential query identifier and re-enables the button.

## Scenario 53
### Scenario Overview
Actual construction failure due to an unknown query reference
### Scenario Logic Steps
- 1. The user constructs a query containing credential sets whose options reference an identifier absent from the credential list.
- 2. The actual reference check fails; the page displays the actual reason corresponding to the set position, option position, and unknown identifier.

## Scenario 54
### Scenario Overview
Construction fails for an empty credential query list
### Scenario Logic Steps
- 1. The user calls the credential query list constructor and passes an empty list.
- 2. The actual non-empty constraint rejects this construction; the page displays the actual reason concerning the empty list and re-enables the button.

## Scenario 55
### Scenario Overview
Failure due to an invalid query or claim identifier
### Scenario Logic Steps
- 1. The user constructs a query or claim identifier with input that is empty or contains characters other than letters, digits, underscores, and hyphens.
- 2. The actual identifier constraint rejects the input, displays the actual validation reason, and re-enables the Run button.

## Scenario 56
### Scenario Overview
Construction fails for a negative claim path index
### Scenario Logic Steps
- 1. The user calls the constructor for an array-index path element and supplies a negative index.
- 2. The actual non-negative constraint rejects this input; the page displays the actual reason concerning the index and re-enables the button.

## Scenario 57
### Scenario Overview
Construction fails due to an invalid claim matching value
### Scenario Logic Steps
- 1. The user constructs a claim query whose matching-value array contains null, an object, or an array.
- 2. The actual primitive-value constraint check fails, displays the actual reason identifying the invalid member's position, and re-enables the button.

## Scenario 58
### Scenario Overview
A request missing a nonce produces an invalid object
### Scenario Logic Steps
- 1. The user runs request parsing on a request without a nonce field.
- 2. Reject the request at the actual nonce existence check and display an invalid object indicating a missing nonce.

## Scenario 59
### Scenario Overview
A request with two query sources is rejected
### Scenario Logic Steps
- 1. The user runs request parsing with both a non-empty credential query and a query scope remaining after the identity scope is removed.
- 2. The actual query-source count check rejects the request; the page displays an invalid object indicating too many query sources.

## Scenario 60
### Scenario Overview
A request without a query source is rejected
### Scenario Logic Steps
- 1. The user runs request parsing with neither a non-empty credential query nor a usable query scope.
- 2. The actual query-source check rejects the request; the page displays an invalid object indicating a missing query source.

## Scenario 61
### Scenario Overview
The actual request format is not supported by the configuration
### Scenario Logic Steps
- 1. The user runs request parsing, and the credential query requests a format unsupported by the wallet.
- 2. The actual format capability check rejects the request and displays an invalid object indicating an unsupported query format.

## Scenario 62
### Scenario Overview
Invalid redirect content from the actual service
### Scenario Logic Steps
- 1. The user runs actual response form dispatch, and the redirect URL in the service's non-empty response is not text or has invalid URL syntax.
- 2. Actual response parsing fails; the page displays the actual reason concerning the service content and re-enables the button, without displaying an accepted or rejected object.

## Scenario 63
### Scenario Overview
A key-agreement response is missing actual parameters
### Scenario Logic Steps
- 1. The user runs an encrypted response using a key-agreement-family algorithm but does not supply the required key-agreement parameters.
- 2. The actual encryption header check rejects this execution; the page displays the actual reason concerning the missing parameters and re-enables the button.

## Scenario 64
### Scenario Overview
The registration certificate policy actually grants authorization
### Scenario Logic Steps
- 1. The user parses a request with a registration certificate policy configured; the certificate-hash client request is valid, and the actual policy grants authorization.
- 2. Extract the unique registration certificate text, prohibit the inclusion of credential identifiers, and pass the actual client certificate, registration certificate, and query to the policy; after the policy actually grants authorization, the success object retains the actual warnings and request.

## Scenario 65
### Scenario Overview
The registration certificate policy actually denies authorization
### Scenario Logic Steps
- 1. The user parses a request with a registration certificate policy configured; the certificate-hash client request is valid, but the actual policy denies authorization.
- 2. Pass the actual client certificate, unique registration certificate, and actual query to the policy, and display an invalid object containing the actual reason for authorization denial and dispatch details for the current request.

## Scenario 66
### Scenario Overview
A missing registration certificate produces an invalid object
### Scenario Logic Steps
- 1. The user parses a certificate-hash client request with a registration certificate policy configured, but the request has no registration certificate.
- 2. The actual registration certificate existence check rejects the request; the page displays an invalid object indicating a missing registration certificate.

## Scenario 67
### Scenario Overview
A failure result container must not become a success object
### Scenario Logic Steps
- 1. The user runs a real public capability, and its actual result container carries a failure.
- 2. First unwrap the real container and end this run according to the actual failure cause. The page displays the real failure, and the result is not saved as a success reference.

## Android code reference
- vpapp/src/main/kotlin/Catalog.kt:2
- vpapp/src/main/kotlin/Activities.kt:81
- vpapp/src/main/kotlin/Runtime.kt:53
- vpapp/src/main/kotlin/BenchBindings0.kt:265
- vpapp/src/main/kotlin/BenchBindings1.kt:13
- vpapp/src/main/kotlin/BenchBindings2.kt:5
- vpapp/src/main/kotlin/BenchBindings3.kt:5
- vpapp/src/main/kotlin/BenchBindings4.kt:6
- vpapp/src/main/kotlin/BenchBindings5.kt:5
- vpapp/src/main/kotlin/BenchBindings6.kt:5
- vpapp/src/main/kotlin/BenchBindings7.kt:13
- vpapp/src/main/kotlin/BenchBindings8.kt:14
- vpapp/src/main/kotlin/BenchBindings9.kt:13
- vpapp/src/main/kotlin/BenchBindings10.kt:6
- vpapp/src/main/kotlin/BenchBindings11.kt:12
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationRequestErrorCode.kt:104
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt:43
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/WalletMetaData.kt:39
- vpapp/src/main/kotlin/BenchBindings0.kt:13
- vpapp/src/main/kotlin/Activities.kt:108
- vpapp/src/main/kotlin/Runtime.kt:26
- vpapp/src/main/kotlin/Activities.kt:119
- vpapp/src/main/kotlin/Runtime.kt:29
- vpapp/src/main/kotlin/Activities.kt:111
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Util.kt:20
- vpapp/src/main/kotlin/Activities.kt:113
- vpapp/src/main/kotlin/Activities.kt:75
- vpapp/src/main/kotlin/Activities.kt:127
- vpapp/src/main/kotlin/Activities.kt:102
- vpapp/src/main/kotlin/Activities.kt:138
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/JWSAlgorithmSerializer.kt:26
- vpapp/src/main/kotlin/Runtime.kt:55
- vpapp/src/main/kotlin/Runtime.kt:113
- vpapp/src/main/kotlin/TypeCatalog.kt:1
- vpapp/src/main/kotlin/Runtime.kt:43
- vpapp/src/main/kotlin/Runtime.kt:123
- vpapp/src/main/kotlin/BenchBindings0.kt:251
- vpapp/src/main/kotlin/Runtime.kt:63
- vpapp/src/main/kotlin/Runtime.kt:87
- vpapp/src/main/kotlin/Activities.kt:106
