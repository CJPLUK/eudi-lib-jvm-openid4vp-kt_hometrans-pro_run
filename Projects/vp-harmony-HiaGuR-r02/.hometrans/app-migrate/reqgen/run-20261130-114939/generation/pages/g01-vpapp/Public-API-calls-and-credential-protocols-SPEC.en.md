[Chinese original](%E5%85%AC%E5%BC%80API%E7%9C%9F%E5%AE%9E%E8%B0%83%E7%94%A8%E4%B8%8E%E5%87%AD%E8%AF%81%E5%8D%8F%E8%AE%AE-SPEC.md) · [English document index](../../../../../../../../../DOCUMENTS.en.md)

# Actual Public API Calls and Credential Protocol SPEC

The call details page receives the actual ID selected in the public API call catalog, displays the full signature, source location, and parameter types, and allows users to edit JSON and explicitly execute the corresponding public implementation. Execution preserves loading, button disabling, timeout, failure, and cancellation on destruction semantics. Actual object references are available for subsequent calls, and serialization samples must undergo actual round-trip conversion. Credential queries, transaction data, configuration, HTTP and digital credential request parsing, signature verification, response dispatch, encryption, and registration certificate policies must all produce actual results through the original public implementation chains; catalog metadata or fixed content cannot substitute for them.

## Scenario 1
### Scenario Overview
Open actual call details from a catalog click
### Scenario Logic Steps
- 1. Click the selected actual call button in the public API call catalog. The trigger passes the ID as api_id to the target call details page.
- 2. Uniquely locate the actual catalog entry by api_id and display its actual title, full signature, “源码：” (“Source:”) followed by the original source location, and “参数与类型：” (“Parameters and types:”) followed by parameter names and types.
- 3. Keep editable input and a run button in the details page. Do not execute the selected call on entry. Display the original help text for complex fields, $type, $ref, optional fields, and responses.

## Scenario 2
### Scenario Overview
Close the details page when the entry point lacks an ID
### Scenario Logic Steps
- 1. Reach the call details page through an entry point that does not carry api_id.
- 2. Close this page immediately after detecting that api_id is missing.
- 3. The user returns to the original page, and no newly created execution form appears.

## Scenario 3
### Scenario Overview
Generate an editable sample according to parameter types
### Scenario Logic Steps
- 1. Open the details of a real public API call with parameter definitions from the public API call catalog.
- 2. Generate formatted JSON from the parameter table: use {"$ref":"@1"} for _receiver and _extension, null for nullable values, an empty string for strings, false for booleans, 1 for integers, an empty array for lists or sets, and an empty object for all other values.
- 3. Display a JSON sample that supports line wrapping and editing, allowing users to modify parameters directly before running the call.

## Scenario 4
### Scenario Overview
Click Run to execute the real public implementation
### Scenario Logic Steps
- 1. Enter valid JSON object parameters in the call details, then click the “运行” (“Run”) button.
- 2. Immediately disable the Run button and display “运行中…” (“Running…”); bind the corresponding public implementation by its actual catalog number, pass in the converted parameters, and execute the actual logic.
- 3. On completion, display “调用完成” (“Call completed”) with the actual result text and object references, then re-enable the button; each of the 1210 entries retains its original binding, and metadata titles and fixed success text must not serve as execution results.

## Scenario 5
### Scenario Overview
Invalid input displays the actual parsing failure
### Scenario Logic Steps
- 1. Enter unparseable JSON text in the call details, then click Run.
- 2. First disable the Run button and display “运行中…” (“Running…”); after parsing fails, preserve the actual exception type and use the cause's message preferentially, or the exception's own message if there is no cause.
- 3. Display “调用失败：” (“Call failed:”) with the exception type, message, and up to eight stack frames, then re-enable the Run button.

## Scenario 6
### Scenario Overview
A blank format triggers actual library validation
### Scenario Logic Steps
- 1. Open the format constructor call details, set value to a string containing only whitespace, then click Run.
- 2. The actual constructor validation rejects the blank value and preserves the message “Format cannot be blank”.
- 3. The result area displays “调用失败：” (“Call failed:”) with the actual exception type, the message above, and up to eight stack frames; the Run button becomes clickable again.

## Scenario 7
### Scenario Overview
A call exceeding the time limit displays an execution failure
### Scenario Logic Steps
- 1. Click Run in the call details so that actual execution continues for more than 30000 milliseconds.
- 2. Cancel this execution after 30000 milliseconds and include the timeout in the failure handling that can be displayed.
- 3. Display “调用失败：” (“Call failed:”) with the actual type and message of this timeout exception; the Run button becomes clickable again.

## Scenario 8
### Scenario Overview
Destroying the details page cancels an ongoing call
### Scenario Logic Steps
- 1. Leave and destroy the call details page while it displays “运行中…” (“Running…”).
- 2. Cancel the ongoing task associated with this page, and continue propagating ordinary cancellation upward.
- 3. Do not display ordinary cancellation as “调用失败：” (“Call failed:”); cleanup still restores the Run button state.

## Scenario 9
### Scenario Overview
Result references are available for subsequent real calls
### Scenario Logic Steps
- 1. Run a call that produces a non-null actual object and wait for the details to display “调用完成” (“Call completed”).
- 2. Store the actual object in an in-process object table and assign an incrementing @ identifier; display the identifier, actual type, and object text, expand first and second for pair results, expand at most the first twenty items for list results, and display null for a null result.
- 3. Enter {"$ref":"前次编号"} (where “前次编号” means “previous identifier”) in _receiver or a parameter of a subsequent call to reuse the same actual object for the corresponding operation; the object table does not claim persistence across processes.

## Scenario 10
### Scenario Overview
A nonexistent object reference fails immediately
### Scenario Logic Steps
- 1. In the call details, set a parameter requiring an object to a nonexistent $ref identifier, then click Run.
- 2. Look up the identifier in the in-process object table before executing the public API call and detect that it does not exist.
- 3. Display “调用失败：” (“Call failed:”) with the actual message containing “Unknown object reference” and the identifier; the Run button becomes clickable again.

## Scenario 11
### Scenario Overview
An object reference with an incompatible type fails
### Scenario Logic Steps
- 1. After obtaining an actual object identifier, enter that $ref in a call parameter requiring a different, incompatible type.
- 2. Click Run, check whether the actual object matches the required type, and detect the type incompatibility.
- 3. Display “调用失败：” (“Call failed:”) with a message containing the actual type and required type; the Run button becomes clickable again.

## Scenario 12
### Scenario Overview
Recursive input fails at the depth limit
### Scenario Logic Steps
- 1. Provide an object parameter with a nesting depth of sixteen in the call details, then click Run.
- 2. At each level, first check that the depth is less than sixteen, then process references and type conversion; stop conversion when the limit is reached.
- 3. Display the actual failure message containing “Input nesting too deep” and a suggestion to use a previous object reference; the Run button becomes clickable again.

## Scenario 13
### Scenario Overview
Construction with concrete types and optional fields
### Scenario Logic Steps
- 1. In the call details, specify a compatible public concrete $type for a complex parameter, omit optional constructor fields, then click Run.
- 2. Select the type from the public type catalog and check compatibility; preserve actual singleton instances, select enum values by the input name and use the first entry if no match is found, and bind only required fields and explicitly provided optional fields during construction.
- 3. Display the actual construction result and object identifier; omitted fields retain the library's own default values.

## Scenario 14
### Scenario Overview
Basic parameters are converted according to the original rules
### Scenario Logic Steps
- 1. In the call details, use a real call that accepts default parameters and click Run with the JSON object generated by the UI.
- 2. Use null for nullable defaults, an empty string for text, a for characters, false for booleans, and 1 for numeric values; default addresses to https://issuer.example, times to the current time, durations to PT5M, and clocks to the current clock; parse explicit times from the input values, decode byte text using URL-safe Base64, default algorithms to ES256, ECDH-ES, and A256GCM, recursively convert each list item, and remove duplicate set items.
- 3. Execute the selected real call and display its actual result; the public parameter table retains the original field names, order, and types.

## Scenario 15
### Scenario Overview
Interface callbacks use the actual result type
### Scenario Logic Steps
- 1. In the details of a call requiring an interface callback, use an existing $ref or compatible $type, or provide callback input containing $return.
- 2. When executing the callback, convert $return to the required actual result type and directly reuse existing callback references; function parameters accept only existing callable object references.
- 3. Display the call result produced with the actual callback participating in the computation; preserve actual failure messages for missing references or type conversion issues.

## Scenario 16
### Scenario Overview
Use mock responses by full URL
### Scenario Logic Steps
- 1. Provide a responses object in the HTTP client parameter in the call details, configure mock responses by the full request URL, then click Run.
- 2. Match entries in responses exactly against the full request URL; body is a string defaulting to {}, status is an integer defaulting to 200, and the response content type is application/json; clients without responses use the actual network.
- 3. After a successful match, the selected public API call consumes the actual mock response and displays the actual result; this configuration does not use hardcoded protocol success as the execution result.

## Scenario 17
### Scenario Overview
A serialization factory returns a reusable reference
### Scenario Logic Steps
- 1. Open the call details page for the selected real serialization factory from the catalog.
- 2. View “填入 {"json": <样本>} 可查看编码结果和往返后的 JSON。输入 {} 返回序列化器引用。” (“Enter {"json": <sample>} to view the encoded result and the JSON after a round trip. Enter {} to return a serializer reference.”), leave the input as {}, then click Run.
- 3. Display “调用完成” (“Call completed”) with the actual serializer object's identifier and text, allowing it to be reused as an object reference.

## Scenario 18
### Scenario Overview
A nested query completes an actual serialization round trip
### Scenario Logic Steps
- 1. Open the serialization factory details for identifier openid4vp_947, enter a valid nested query in json, then click Run; the sample includes credentials, credential_sets, claims, claim_sets, and path, with strings, null, and non-negative integers in path retaining their respective semantics.
- 2. Actually decode json first, encode the resulting object, then decode the encoded data; credential entries retain id, format, and meta, with meta using vct_values for the dc+sd-jwt format and doctype_value for the mso_mdoc format, while credential sets use options and required.
- 3. Display “调用完成” (“Call completed”) and the formatted object, where encoded contains the encoded data and roundTrip contains the data re-encoded after decoding again; nested query relationships and claim paths retain their actual semantics.

## Scenario 19
### Scenario Overview
A nested query fails on an unknown credential reference
### Scenario Logic Steps
- 1. Open the details for identifier openid4vp_947, enter options in credential_sets within json whose references are absent from the ids in credentials, then click Run.
- 2. During actual decoding, check each reference in the credential sets and preserve the actual failure message containing “Unknown credential query ids” and the unknown identifiers.
- 3. Display “调用失败：” (“Call failed:”) with the original exception content, without displaying successful encoded or roundTrip data; the Run button becomes clickable again.

## Scenario 20
### Scenario Overview
Claim path operations retain their actual semantics
### Scenario Logic Steps
- 1. Use actual object references in the claim path public API call details and run the selected operation corresponding to identifier 633, 634, 635, 636, 637, 638, 639, 640, 641, 645, 654, or 655.
- 2. Actually execute path appending, containment comparison, array wildcard appending, non-negative index appending, claim name appending, parent path, first element, tail path, or branch callback according to the selected operation; an array wildcard can cover array indices but does not cover claim names, and the parent path and tail path of a single-element path are empty.
- 3. Display the actual value or object identifier for the selected operation; the callback executes only the branch corresponding to the current path element.

## Scenario 21
### Scenario Overview
Show the error returned for a negative claim path index
### Scenario Logic Steps
- 1. Open the array index constructor call details, set index to a negative number, then click Run.
- 2. Actual validation requires index to be a non-negative integer and preserves the message “Index should be non-negative”.
- 3. Display “调用失败：” (“Call failed:”) with this actual validation message; the Run button becomes clickable again.

## Scenario 22
### Scenario Overview
Digital credential queries retain default semantics
### Scenario Logic Steps
- 1. Open the credential query constructor details, enter valid id, format, and meta values, optionally enter multiple, trusted_authorities, require_cryptographic_holder_binding, claims, and claim_sets, then click Run.
- 2. id must be non-empty and contain only letters, digits, underscores, or hyphens; multiple defaults to false, require_cryptographic_holder_binding defaults to true, and required in credential_sets defaults to true; when using claims, retain id, path, values, and intent_to_retain, which applies only to mso_mdoc.
- 3. Display the actual query object's identifier and content, allowing the object to be used in subsequent credential parsing and response operations.

## Scenario 23
### Scenario Overview
Show the validation error for duplicate credential IDs
### Scenario Logic Steps
- 1. In the credential query constructor details, pass credentials containing two identical id values, then click Run.
- 2. The actual library checks identifier uniqueness and preserves the message “Within the Authorization Request, the same credential query id MUST NOT be present more than once”.
- 3. The result area displays “调用失败：” (“Call failed:”) with this actual message, without automatically removing duplicates; the Run button becomes clickable again.

## Scenario 24
### Scenario Overview
Encode and decode transaction data and link it to the referenced credentials
### Scenario Logic Steps
- 1. Run the transaction data call with identifier 43, 44, 45, 54, or 61, providing credential_ids that belong to the same format and exist in query, along with a valid type.
- 2. Actually decode or encode JSON using unpadded URL-safe Base64, retaining type, credential_ids, and custom fields; the SD-JWT transaction_data_hashes_alg defaults to sha-256, and explicit constructor parameters override type and credential_ids fields of the same names in the constructed content.
- 3. Display the actual transaction data object, encoded value, or field value, along with the object identifier; subsequent calls can use this object through $ref.

## Scenario 25
### Scenario Overview
A transaction fails when referencing an unknown credential
### Scenario Logic Steps
- 1. Open the details for identifier 43, provide transaction JSON encoded using unpadded URL-safe Base64 in value, with credential_ids containing an identifier absent from query, then click Run.
- 2. Actually decode the data and check it against the credential identifier set in query, preserving “Invalid Transaction Data” along with credential_ids and details of the unknown identifiers.
- 3. Display “调用失败：” (“Call failed:”) with the actual failure content; the Run button becomes clickable again.

## Scenario 26
### Scenario Overview
A transaction fails when mixing credential formats
### Scenario Logic Steps
- 1. Open the details for identifier 43, set credential_ids in value to reference both dc+sd-jwt and mso_mdoc credentials in query, then click Run.
- 2. Actually check the formats of the credentials linked to the transaction and preserve the message “Transaction Data must refer to Credentials that use the same Format”.
- 3. Display “调用失败：” (“Call failed:”) with the actual failure content; the Run button becomes clickable again.

## Scenario 27
### Scenario Overview
Encryption and signing configurations construct actual objects
### Scenario Logic Steps
- 1. In the configuration constructor details, enter valid, non-empty supportedAlgorithms, supportedMethods, and supportedClientIdPrefixes values, select actually supported algorithms and keys, then click Run.
- 2. Preserve the actual fields and defaults of the selected configuration: signing clockSkew defaults to fifteen seconds and must not exceed sixty seconds, random nonces must be at least thirty-two bytes long, and response encryption rejects deprecated RSA1_5 and RSA-OAEP; the encryption algorithm must match the recipientKey alg, and kid must be non-empty.
- 3. Display the actual configuration object's identifier and content; subsequent request parsing and response encryption reuse this configuration for execution.

## Scenario 28
### Scenario Overview
An empty encryption algorithm list triggers configuration failure
### Scenario Logic Steps
- 1. Open the details for identifier 303, set supportedAlgorithms to an empty array and provide non-empty supportedMethods, then click Run.
- 2. Actual construction checks the algorithm list and preserves the message “At least an encryption algorithm must be provided”.
- 3. Display “调用失败：” (“Call failed:”) with this message; the Run button becomes clickable again.

## Scenario 29
### Scenario Overview
Configuration fails when clock skew exceeds the limit
### Scenario Logic Steps
- 1. Open the details for identifier 353, set clockSkew to sixty-one seconds with an otherwise valid signing algorithm configuration, then click Run.
- 2. The actual configuration checks that the skew does not exceed sixty seconds and preserves the message “clockSkew must not exceed 60 seconds”.
- 3. Display “调用失败：” (“Call failed:”) with this message; the Run button becomes clickable again.

## Scenario 30
### Scenario Overview
Retrieve and parse a signed request
### Scenario Logic Steps
- 1. Open the details for item 244, set _receiver to a real HTTP handler, specify the client through client_id in uri, set request_uri to the full HTTPS address and request_uri_method to get, then click Run.
- 2. Send a GET request to the full address specified by request_uri, with the Accept header set to application/oauth-authz-req+jwt; after retrieving the signed request, validate alg, client_id, wallet_nonce where applicable, aud, client trust, and the signature in sequence, then validate response_type, nonce, response_mode, and dcql_query or a known scope, all within the per-run time limit of 30000 milliseconds.
- 3. Display “调用完成” (Call completed) and the actual parsed object, including the actual client, responseMode, state, nonce, query, transactionData, verifierInfo, and responseEncryptionSpecification, for subsequent consent and response dispatch.

## Scenario 31
### Scenario Overview
Submit wallet data to retrieve the signed request
### Scenario Logic Steps
- 1. Open the details for item 244, use a real HTTP handler that supports POST, set request_uri in uri to the full HTTPS address for this run and request_uri_method to post, then click Run.
- 2. Send a POST form to the address specified by request_uri, with Accept set to application/oauth-authz-req+jwt; wallet_nonce is a randomly generated string based on the configuration and is omitted when nonce is disabled; wallet_metadata is a JSON string generated from the configuration and is omitted when not enabled; the metadata includes issuer, vp_formats_supported, client_id_prefixes_supported, vp_token in response_types_supported, and direct_post and direct_post.jwt in response_modes_supported, and carries request_object_signing_alg_values_supported, jwks, request_object_encryption_alg_values_supported, request_object_encryption_enc_values_supported, authorization_encryption_alg_values_supported, and authorization_encryption_enc_values_supported according to the signing and encryption configuration.
- 3. Actually decrypt the signed request according to the configuration, then verify wallet_nonce, client_id, aud, and the signature, and display “调用完成” (Call completed) and the actual parsing result; the per-run time limit is 30000 milliseconds.

## Scenario 32
### Scenario Overview
Preserve the actual protocol rejection for an invalid signature
### Scenario Logic Steps
- 1. Open the details for item 244, populate request in uri with a request signed by an untrusted key, apply the OnlyAuthenticatedClients policy, then click Run.
- 2. Actually verify the signature and generate protocol rejection content containing “Invalid signature”; dispatchDetails is empty when identity verification fails.
- 3. Display “调用完成” (Call completed) and the actual protocol rejection object and its message; do not replace the protocol rejection with a successfully parsed object.

## Scenario 33
### Scenario Overview
Mutually exclusive request parameters prevent remote retrieval
### Scenario Logic Steps
- 1. Open the details for item 244, provide both non-empty request and request_uri values in uri, then click Run.
- 2. When parsing the parameters, first reject the simultaneous use of both request sources, without initiating a request_uri download.
- 3. Display the actual protocol rejection object, preserve the actual content describing the mutually exclusive sources, and make the Run button clickable again.

## Scenario 34
### Scenario Overview
Successfully parse digital credential request data
### Scenario Logic Steps
- 1. First obtain a real digital credential handler through item 421, then open the details for item 245, provide _receiver, protocol set to openid4vp-v1-unsigned, origin, and valid requestData, then click Run.
- 2. Check that the protocol matches the request structure, validate that response_type is vp_token, nonce is present, dcql_query is valid and its format is supported, and response_mode is dc_api, and actually use origin as the client origin.
- 3. Display “调用完成” (Call completed) and the actual parsed object, with nonce and query preserving the input semantics, state set to null, and the client origin retaining origin.

## Scenario 35
### Scenario Overview
Reject an unknown Digital Credentials API protocol
### Scenario Logic Steps
- 1. Open the details for item 245, provide valid origin and requestData values but set protocol to an unknown string, then click Run.
- 2. Actually check protocol, accepting only openid4vp-v1-unsigned, openid4vp-v1-signed, and openid4vp-v1-multisigned, without rewriting the unknown string.
- 3. Display “调用完成” (Call completed) and the actual protocol rejection object containing UnsupportedDcApiExchangeProtocol, with dispatchDetails set to null.

## Scenario 36
### Scenario Overview
Reject a query format the wallet does not support
### Scenario Logic Steps
- 1. Open the details for item 245, use a wallet configuration supporting only mso_mdoc for _receiver, request the dc+sd-jwt format in requestData, then click Run.
- 2. Actually parse dcql_query and check it against the credential formats in the configuration, without removing the original query or automatically expanding the wallet's capabilities.
- 3. Display “调用完成” (Call completed) and the actual protocol rejection object containing UnsupportedQueryFormats.

## Scenario 37
### Scenario Overview
Show the server’s acceptance of an unencrypted direct_post response
### Scenario Logic Steps
- 1. Open the details for item 439 or 440, set request to an actual parsed object whose responseMode is direct_post and consensus to an actual consent result, then click Run.
- 2. Send a POST request to the full URL in responseURI within request, with the request content type set to application/x-www-form-urlencoded; vp_token is a credential presentation JSON string organized by query identifier, and state is an optional string omitted when empty in the original request; the per-run time limit is 30000 milliseconds.
- 3. When the server actually returns 2xx, display “调用完成” (Call completed) and the acceptance result; parse a non-empty response body as JSON, and require the optional redirect_uri to be a valid URI string and display it with the result.

## Scenario 38
### Scenario Overview
Show the server’s rejection of a direct_post response
### Scenario Logic Steps
- 1. Open the details for item 439 or 440, enter a valid direct_post request and an actual consent result, then click Run.
- 2. Send a POST form to the full responseURI URL in request, with vp_token set to a credential presentation JSON string and state sent only when non-empty in the original request; the server actually returns a value other than 2xx.
- 3. Display “调用完成” (Call completed), the actual rejection result, and any optional valid redirect_uri in the response; do not rewrite a server rejection as acceptance.

## Scenario 39
### Scenario Overview
Preserve encryption when submitting a direct_post.jwt response
### Scenario Logic Steps
- 1. Open the details for item 439 or 440, use an actual direct_post.jwt parsed object, a consent result, and compatible encryptionParameters, then click Run.
- 2. Actually encrypt vp_token and optional state using alg, enc, and kid from the real encryption configuration; ECDH uses apu and encodes nonce as apv; send a POST request to the full responseURI URL, with the form containing only the string response and the content type set to application/x-www-form-urlencoded.
- 3. After the server actually accepts the submission, display “调用完成” (Call completed) and the actual acceptance result, and parse the optional redirect_uri in the response; the ciphertext in response must be decryptable with the corresponding key to recover the original presentation and state.

## Scenario 40
### Scenario Overview
Build the response URI in query and fragment modes
### Scenario Logic Steps
- 1. Open the details for item 441, select an actual query, query.jwt, fragment, or fragment.jwt request and a consent result, then click Run.
- 2. Write the response into the query string or fragment of the original target URI according to the selected mode; a plaintext response contains vp_token and optional state, while an encrypted response contains only response and performs actual encryption; keep the original target address unchanged and send no HTTP request.
- 3. Display “调用完成” (Call completed) and the actual fully encoded URI for the caller to handle as the response address.

## Scenario 41
### Scenario Overview
Error dispatch preserves the actual protocol payload
### Scenario Logic Steps
- 1. Open the details for item 409, 410, or 411, provide an actual MissingClientId object for error and actual return information matching the response mode for errorDispatchDetails, then click Run.
- 2. Submit or encode the error response according to the return mode, with error set to invalid_request, error_description set to MissingClientId, and state included only when non-empty in the original request; the payload in encrypted modes uses only response.
- 3. Display “调用完成” (Call completed) and the server's actual acceptance or rejection result, or the actual encoded address; the result follows the return mode selected for this run.

## Scenario 42
### Scenario Overview
Assemble a Digital Credentials API response
### Scenario Logic Steps
- 1. Open the details for item 442 and enter an actual digital credential request and consent result; alternatively, provide an actual protocol error for item 443, then run the selected operation.
- 2. dc_api assembles a vp_token object, while dc_api.jwt assembles an object containing only response after actual encryption; error assembly includes only error, with MissingClientId mapped to invalid_request and an unknown scope mapped to invalid_scope; no network request is sent.
- 3. Display “调用完成” (Call completed) and the actual JSON result of the selected operation; credential presentations retain their query identifiers and original string or object forms.

## Scenario 43
### Scenario Overview
Client metadata determines a shared encryption configuration
### Scenario Logic Steps
- 1. Run encrypted request parsing with valid client_metadata, with jwks providing compatible public keys that have unique kid and alg values.
- 2. Validate the encryption requirements and key fields; encrypted_response_enc_values_supported defaults to A128GCM; select a shared encryption method in wallet method order, then select an available key in supported algorithm order, while also confirming that vp_formats_supported satisfies dcql_query.
- 3. Display responseEncryptionSpecification and the shared credential formats in the actual parsed object, preserving the original keys and selection results.

## Scenario 44
### Scenario Overview
Preserve the authorization result returned by the registration certificate policy
### Scenario Logic Steps
- 1. Run public request parsing using a real wallet configuration with registrationCertificatePolicy, providing an applicable and valid registration certificate and a verified request.
- 2. Execute the registration certificate policy through the actual factory after parsing succeeds; for applicable clients, find exactly one registration_cert in verifierInfo, require credential_ids to be absent and data to be a string, and pass it to the actual policy for verification.
- 3. After the policy grants permission, display “调用完成” (Call completed), the original parsed object, and policyViolationWarnings; do not fabricate permission before parsing or after parsing fails.

## Android code reference
- vpapp/src/main/kotlin/Activities.kt:76
- vpapp/src/main/kotlin/Activities.kt:83
- vpapp/src/main/kotlin/Activities.kt:89
- vpapp/src/main/kotlin/Activities.kt:109
- vpapp/src/main/kotlin/Activities.kt:137
- vpapp/src/main/kotlin/Runtime.kt:27
- vpapp/src/main/kotlin/Runtime.kt:55
- vpapp/src/main/kotlin/Runtime.kt:84
- vpapp/src/main/kotlin/Runtime.kt:114
- vpapp/src/main/kotlin/Catalog.kt:2
- vpapp/src/main/kotlin/BenchBindings0.kt:18
- vpapp/src/main/kotlin/BenchBindings8.kt:19
- vpapp/src/main/kotlin/TypeCatalog.kt:1
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Format.kt:21
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:217
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:346
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:406
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:538
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:245
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:115
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:40
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:28
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:102
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt:31
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:36
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:107
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:31
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:40
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:50
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:37
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:52
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/WalletMetaData.kt:32
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt:32
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDCApiResponseBuilder.kt:28
