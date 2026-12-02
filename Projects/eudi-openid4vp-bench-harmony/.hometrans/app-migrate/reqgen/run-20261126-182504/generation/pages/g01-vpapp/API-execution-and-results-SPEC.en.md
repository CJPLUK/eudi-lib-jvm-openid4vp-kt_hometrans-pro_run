[Chinese original](%E5%85%AC%E5%BC%80%E8%B0%83%E7%94%A8%E5%8F%82%E6%95%B0%E6%89%A7%E8%A1%8C%E4%B8%8E%E7%9C%9F%E5%AE%9E%E7%BB%93%E6%9E%9C-SPEC.md) · [English document index](../../../../../../../../../DOCUMENTS.en.md)

# Public API Call Parameter Execution and Actual Results SPEC

The call details page receives the ID selected from the catalog, displays the signature, source, and parameter types of the real public API call, and generates editable initial input. Users submit basic values, complex constructor fields, simulated network responses, or references to previous results through JSON, execute actual public functionality, and view formatted results, object IDs, or dynamic error content. The page also supports serialization round-trip checks, prevents duplicate submissions while execution is in progress, and supports timeout recovery and cancellation on exit.

## Scenario 1
### Scenario Overview
Display parameters and initial input after a valid call entry is selected
### Scenario Logic Steps
- 1. The user selects a valid API ID from the catalog and enters the call details page.
- 2. Find the entry by exact api_id match and display the selected name, full signature, source text prefixed with “源码：” (“Source:”), and each parameter's name and type after “参数与类型：” (“Parameters and types:”).
- 3. Generate the initial JSON in parameter order: use objects with $ref set to @1 for _receiver and _extension, null for nullable parameters, empty text for text parameters, false for Boolean parameters, 1 for integer parameters, empty arrays for list and set parameters, and empty objects for all other parameters.
- 4. Display the formatted initial JSON in an editable input field, show a button labeled “运行 ” (“Run ”) followed by the current entry's name, and leave the result area initially empty.
- 5. Display the explanation “复杂参数可填构造器字段；接口可填 {"$type":"完整具体类型名", ...字段} 或现有对象引用。省略的可选构造参数使用库默认值。HTTP 客户端默认使用真实网络；填写 responses 可指定可复现的模拟响应。” (“For complex parameters, enter constructor fields; for interfaces, enter {"$type":"fully qualified concrete type name", ...fields} or an existing object reference. Omitted optional constructor parameters use library defaults. HTTP clients use the real network by default; specify responses to provide reproducible simulated responses.”).

## Scenario 2
### Scenario Overview
Close the call details page when opened without a call ID
### Scenario Logic Steps
- 1. The call details page opens without receiving api_id text.
- 2. Immediately close the current details page without displaying parameters or execution content.

## Scenario 3
### Scenario Overview
Prevent the call from being triggered again during execution after Run is clicked
### Scenario Logic Steps
- 1. The user enters a valid call details page and clicks the Run button.
- 2. Immediately disable the Run button and change the result area to “运行中…” (“Running…”).
- 3. Parse the input as a JSON object, convert it according to the current entry's parameter types, and execute the entry's bound real public API call; prevent further submissions through this button during execution.

## Scenario 4
### Scenario Overview
Display a parsing failure and re-enable Run when the input is not a valid object
### Scenario Logic Steps
- 1. The user enters content that cannot be parsed as a JSON object in the call details input field and clicks Run.
- 2. After parsing fails, display “调用失败：” (“Call failed:”) followed by the actual error type, then the error message, preferring the cause's message, and up to 8 stack trace entries.
- 3. Re-enable the Run button and retain the user's input.

## Scenario 5
### Scenario Overview
Display a null result without creating an object reference after a real call completes
### Scenario Logic Steps
- 1. The user submits a real public API call that can complete and produce a null result.
- 2. Display “调用完成” (“Call completed”) in the result area, followed by a line break and the text null; do not assign an object ID to this null result.
- 3. Re-enable the Run button.

## Scenario 6
### Scenario Overview
Save a non-null object and display its session reference after a real call completes
### Scenario Logic Steps
- 1. The user submits a real public API call that can produce a non-null object.
- 2. Assign an incrementing @ID and save the original object in the current application process's session.
- 3. Display “调用完成” (“Call completed”), followed by the object ID, actual type, and object text; use the actual type name if generating the object text fails.
- 4. Re-enable the Run button; subsequent calls can use $ref to reference this object.

## Scenario 7
### Scenario Overview
Display references for up to twenty items when a real call produces a list
### Scenario Logic Steps
- 1. The user submits a real public API call that can produce a list result.
- 2. First save and display the session object ID of the list itself.
- 3. In the original list order, apply the same result-saving procedure to the first 20 items and display each with a bracketed index starting at 0; display null for null items.
- 4. Display the list and expanded items in the results after “调用完成” (“Call completed”), and re-enable the Run button.

## Scenario 8
### Scenario Overview
Display references for both members when a real call produces a pair
### Scenario Logic Steps
- 1. The user submits a real public API call that can produce a pair.
- 2. First save the pair itself, then save the first and second members separately; display null for null members.
- 3. Display “调用完成” (“Call completed”) and the pair's ID, type, text, and expanded first and second content, then re-enable the Run button.

## Scenario 9
### Scenario Overview
Display the actual call error when a public API call ends in failure
### Scenario Logic Steps
- 1. The user submits a real public API call that produces a failure result or execution error.
- 2. First extract the actual result from its wrapper; stop saving results on failure.
- 3. In the result area, display “调用失败：” (“Call failed:”) followed by the actual error type, a message preferring the cause's message, and up to 8 stack trace entries.
- 4. Re-enable the Run button whether the failure occurs during parameter conversion, the public API call, or result saving.

## Scenario 10
### Scenario Overview
Return a reusable reference when a serializer entry has no sample
### Scenario Logic Steps
- 1. The user selects a serializer factory entry from the catalog and enters its details.
- 2. Display the hint “填入 {"json": <样本>} 可查看编码结果和往返后的 JSON。输入 {} 返回序列化器引用。” (“Enter {"json": <sample>} to view the encoded result and round-trip JSON. Enter {} to return a serializer reference.”).
- 3. After the user enters an empty JSON object and runs the entry, save the serializer object actually produced and display its session reference after “调用完成” (“Call completed”).

## Scenario 11
### Scenario Overview
Display encoding and round-trip results when a serializer entry has a sample
### Scenario Logic Steps
- 1. The user provides a json sample in the serializer entry's input and clicks Run.
- 2. Use the actual serializer to decode the sample, encode it as JSON, and decode the encoded result again.
- 3. Display a formatted JSON object containing encoded and roundTrip: encoded is the first encoding result, and roundTrip is the result of encoding again after the second decoding.
- 4. Start the result area with “调用完成” (“Call completed”) and re-enable the Run button.

## Scenario 12
### Scenario Overview
Display a failure when a serialization sample violates the target data constraints
### Scenario Logic Steps
- 1. The user enters a json sample that violates the data constraints in a serializer entry and runs it.
- 2. Stop round-trip processing if sample decoding or encoding fails.
- 3. Display “调用失败：” (“Call failed:”) followed by the actual error type, cause message, and up to 8 stack trace entries, then re-enable the Run button.

## Scenario 13
### Scenario Overview
Reuse the same session object when an existing object reference has a matching type
### Scenario Logic Steps
- 1. The user supplies $ref in the object for a current call parameter, with its value set to an @ID from a previous result, then clicks Run.
- 2. First look up the original object saved in the session and verify that it matches the type required by the parameter.
- 3. If the type matches, use the same object in the real public API call and, on completion, display the call completion content according to the actual result.

## Scenario 14
### Scenario Overview
Display an object reference lookup failure when the referenced ID does not exist
### Scenario Logic Steps
- 1. The user enters a $ref ID that does not exist in the session and clicks Run.
- 2. Do not execute the target public API call after the object lookup fails.
- 3. Display “调用失败：” (“Call failed:”) followed by the actual error type and a cause message containing Unknown object reference and the ID, then re-enable the Run button.

## Scenario 15
### Scenario Overview
Display the actual type validation failure when an object reference has a mismatched type
### Scenario Logic Steps
- 1. The user enters an existing object's $ref in an incompatible parameter position and clicks Run.
- 2. Stop parameter conversion after identifying that the object's actual type is incompatible with the target parameter.
- 3. Display “调用失败：” (“Call failed:”) followed by the actual error type and a dynamic cause message containing the ID, actual type, and expected type, then re-enable the Run button.

## Scenario 16
### Scenario Overview
Prompt the user to reuse object references when input nesting reaches the depth limit
### Scenario Logic Steps
- 1. The user submits nested input that requires recursive conversion and reaches a depth of 16.
- 2. Stop decoding upon reaching this conversion layer, and do not execute the target call for this attempt.
- 3. Display the actual error type after “调用失败：” (Call failed:), followed by a reason message that includes the location of the invalid parameter and advises using a previous object reference, then re-enable the Run button.

## Scenario 17
### Scenario Overview
Use the conversion defaults defined in the source code when basic parameters are omitted
### Scenario Logic Steps
- 1. The user submits a JSON object with missing basic parameter values in the call details.
- 2. Preserve null for nullable types when omitted or explicitly set to null; default text to an empty string, characters to a, booleans to false when parsing fails or the value is omitted, and integers and floating-point numbers to 1 when parsing fails or the value is omitted.
- 3. For omitted JSON value types, use the corresponding empty object, empty array, empty string, or null, then pass the actual conversion result to the current public API call.
- 4. After the call succeeds, display “调用完成” (Call completed) and the actual result in the result area, then re-enable the Run button.

## Scenario 18
### Scenario Overview
Convert collection, map, and pair parameters item by item according to their target types
### Scenario Logic Steps
- 1. The user enters JSON for collection, map, or pair parameters in the call details, then runs the call.
- 2. Recursively convert lists, sets, and iterables from arrays according to each element's target type; default omitted arrays to empty arrays, and remove duplicate elements from sets.
- 3. Convert each key and value of a map from a JSON object, defaulting an omitted object to an empty object; convert the values at array indices 0 and 1 to the respective target types for a pair.
- 4. After the call succeeds, display “调用完成” (Call completed) and the actual result in the result area, then re-enable the Run button.

## Scenario 19
### Scenario Overview
Convert time, address, binary, and algorithm parameters according to the agreed formats
### Scenario Logic Steps
- 1. The user enters time, address, binary, or algorithm parameters for the current entry and runs the call.
- 2. Default the address to https://issuer.example, the instant to the current instant, the duration to PT5M, and the clock to the current UTC clock; parse explicitly supplied time text according to its format.
- 3. Decode binary text using URL-safe Base64, defaulting it to an empty byte sequence; default the signature algorithm to ES256, the encryption algorithm to ECDH-ES, and the encryption method to A256GCM; parse keys from the user-provided JWK JSON.
- 4. Use the converted values in the real call, display the actual result, and re-enable the Run button.

## Scenario 20
### Scenario Overview
Perform real network operations according to the call input when no mock responses are provided
### Scenario Logic Steps
- 1. The user provides HTTP capability parameters for the current entry without a responses object, then clicks Run.
- 2. Create a real network capability, ignore unknown fields during JSON parsing, and do not automatically turn unsuccessful HTTP status codes into success or error messages at the client layer.
- 3. Access the address specified by the selected public API call only when that call actually requires a request; display the actual result upon completion and re-enable the Run button.

## Scenario 21
### Scenario Overview
Select a local response by the full request URL when mock responses are provided
### Scenario Logic Steps
- 1. The user enters a responses object in the HTTP capability parameters and runs the call.
- 2. Look up the responses entry using the full URL of the actual request, and construct a response using its body text and status number.
- 3. Default body to the text of an empty JSON object and status to 200; set the response content type to application/json, then let the real protocol logic parse the response.
- 4. Display the completion content produced by the actual public API call and re-enable the Run button.

## Scenario 22
### Scenario Overview
Display an explicit failure when the mock responses do not contain the actual request URL
### Scenario Logic Steps
- 1. The user provides a responses object but does not configure the full URL requested by the actual call.
- 2. Fail the mock response lookup without falling back to the real network.
- 3. Display the actual error type after “调用失败：” (Call failed:), followed by a reason message containing No mock response for and the actual URL, then re-enable the Run button.

## Scenario 23
### Scenario Overview
Construct the corresponding public object when a compatible concrete type is explicitly specified
### Scenario Logic Steps
- 1. The user provides $type in a complex parameter object, with its value set to the fully qualified name of a concrete type in the public type catalog.
- 2. After confirming that the type is assignable to the required parameter type, remove $type from the input and recursively construct the object according to that concrete type.
- 3. Pass the constructed object to the selected real public API call, display the actual completion result, and re-enable the Run button.

## Scenario 24
### Scenario Overview
Stop the call and display a failure when the concrete type is unknown or incompatible
### Scenario Logic Steps
- 1. The user provides an unknown $type or one incompatible with the target parameter in a parameter object, then clicks Run.
- 2. Stop constructing the object if the public type catalog lookup or type assignability check fails, and do not execute the target call.
- 3. Display “调用失败：” (Call failed:) and the actual dynamic type error reason in the result area, then re-enable the Run button.

## Scenario 25
### Scenario Overview
Return a fixed callback result supplied for an interface parameter according to the target type
### Scenario Logic Steps
- 1. The user provides an object containing $return for an interface parameter, then runs the call.
- 2. Create a callable implementation of the interface; when a business method is invoked, convert the contents of $return to that method's required result type and return the converted value.
- 3. Use the interface object in the current real public API call and display the actual completion result.

## Scenario 26
### Scenario Overview
Display input guidance when an interface parameter lacks callable content
### Scenario Logic Steps
- 1. The user provides an object for an interface parameter that has no valid reference, no concrete type, and no $return, then runs the call.
- 2. Stop constructing the interface object and display the actual error type after “调用失败：” (Call failed:).
- 3. The reason message explains that the parameter requires an existing $ref, a concrete $type, or callback content containing $return; re-enable the Run button.

## Scenario 27
### Scenario Overview
Construct ordinary complex parameters using public constructor parameters while preserving optional defaults
### Scenario Logic Steps
- 1. The user provides a JSON object containing constructor fields for an ordinary complex-type parameter, then runs the call.
- 2. Choose the public construction option with the fewest required parameters, and recursively convert only required fields and optional fields explicitly provided in the input.
- 3. Use the library's original defaults for omitted optional constructor fields, use the constructed object in the current real public API call, and display the result.

## Scenario 28
### Scenario Overview
Prompt for a factory object reference when no usable construction option is available
### Scenario Logic Steps
- 1. The user submits a complex parameter that cannot be created through a public construction option.
- 2. Stop creating the parameter and display the actual error type after “调用失败：” (Call failed:) in the result area, followed by a reason explaining that a reference to a factory result object or a concrete type is required.
- 3. Re-enable the Run button and preserve the user's original input for editing.

## Scenario 29
### Scenario Overview
Use values from the actual type catalog for singleton and enum parameters
### Scenario Logic Steps
- 1. The user submits singleton or enum parameters in the call details, then runs the call.
- 2. Use the singleton's sole object directly; match enum names against the input text, and use the enum's first entry if no match is found.
- 3. Pass this actual value to the current public API call and display the actual result.

## Scenario 30
### Scenario Overview
Display a timeout failure and allow retrying when a real call exceeds thirty seconds
### Scenario Logic Steps
- 1. After the user clicks Run, the real public API call does not complete within 30 seconds.
- 2. Stop waiting for this attempt and display the actual timeout type, reason, and up to 8 stack trace entries after “调用失败：” (Call failed:) in the result area.
- 3. Re-enable the Run button so the user can modify the input and submit it again.

## Scenario 31
### Scenario Overview
Cancel any running task when leaving the call page
### Scenario Logic Steps
- 1. The user leaves the call details page while a real public API call is still running.
- 2. Cancel the page's execution task and propagate cancellation upstream; do not record normal cancellation caused by leaving the page as call failure content.

## Scenario 32
### Scenario Overview
Reuse the real behavior of an existing callable object referenced by a callback parameter
### Scenario Logic Steps
- 1. The user enters an object containing $ref for a callback parameter and runs the call.
- 2. Retrieve the saved callable object from the session by that identifier, and use the object's real behavior for subsequent callbacks.
- 3. Display the actual completion content after the call succeeds.

## Scenario 33
### Scenario Overview
Display a lookup failure when the specified callback reference does not exist
### Scenario Logic Steps
- 1. The user enters a $ref that does not exist in the session for a callback parameter, then runs the call.
- 2. Stop retrieving the callback object and display the actual error type after “调用失败：” (Call failed:), followed by a dynamic message containing Unknown callback reference and the identifier.
- 3. Re-enable the Run button and preserve the original input.

## Scenario 34
### Scenario Overview
Retain the original certificate extraction behavior when the optional certificate name callback is omitted
### Scenario Logic Steps
- 1. The user selects the public API call that retrieves a client's legal name and supplies a client object without the optional legalName parameter.
- 2. Preregistered clients use their saved legal names; certificate clients use the first nonempty common name in the certificate subject; other clients have no legal name.
- 3. Display the actual name or empty result in the content following “调用完成” (Call completed).

## Scenario 35
### Scenario Overview
Preserve the original encoding and query association after successful transaction data parsing
### Scenario Logic Steps
- 1. The user invokes transaction data parsing and provides URL-safe, unpadded Base64 text and a credential query.
- 2. Decode the text as UTF-8 into a JSON object, read type and the credential_ids string array, and confirm that each identifier exists in the supplied credential query and that all refer to the same credential format.
- 3. Construct the corresponding transaction data for dc+sd-jwt or mso_mdoc, preserving the original value, decoded json, type, and credentialIds, then save and display it as the actual result.

## Scenario 36
### Scenario Overview
Display the actual validation failure when transaction data references an unknown query identifier
### Scenario Logic Steps
- 1. The user invokes transaction data parsing and provides valid encoded data whose credential_ids include an identifier not declared in the query.
- 2. Decode the data and read the identifiers first, then stop parsing the transaction data when an identifier is found to be absent from the supplied query.
- 3. Display the actual error type after “调用失败：” (Call failed:), followed by a dynamic reason identifying the invalid credential_ids and the unknown identifier, then re-enable the Run button.

## Scenario 37
### Scenario Overview
A valid nonempty format value can be constructed and reused as a session object in subsequent calls
### Scenario Logic Steps
- 1. The user enters a nonblank value for the public API call that constructs a credential format, then runs the call.
- 2. Preserve the user-provided format text without trimming or replacing its contents.
- 3. Save the actual format object created in the session, and display its reusable object identifier and actual text.

## Scenario 38
### Scenario Overview
Display the actual construction failure when the library rejects a blank format value
### Scenario Logic Steps
- 1. The user enters an empty or whitespace-only value for credential format construction, then runs the call.
- 2. Reject construction of the format object according to the actual library constraints.
- 3. Display the actual error type after “调用失败：” (Call failed:) in the result area, followed by the library-generated reason that the format must not be blank, then re-enable the Run button.

## Scenario 39
### Scenario Overview
Round-trip claim paths through encoding using names, wildcards, and array indices
### Scenario Logic Steps
- 1. The user invokes claim path operations using a nonempty path whose elements are claim names, nonnegative integer indices, or all array elements.
- 2. Preserve order when appending an element or another path; remove the last element to obtain the parent path and the first element to obtain the tail path; when only one element remains, both the parent and tail paths are empty.
- 3. Path containment requires the current path to be no longer than the target path and compares elements individually; an all-array-elements element can contain an array index or another all-array-elements element, while claim names and specific indices match only identical elements.
- 4. Serialize names as strings, array indices as integers, and all-array-elements elements as null; display the round-trip result in the call completion content.

## Scenario 40
### Scenario Overview
Display the actual construction failure when a claim path contains a negative array index
### Scenario Logic Steps
- 1. The user enters a negative index when constructing a claim path element, then runs the call.
- 2. Reject creation of the negative array index and stop subsequent public API calls.
- 3. Display the actual error type after “调用失败：” (Call failed:), followed by the reason that array indices must be nonnegative, then re-enable the Run button.

## Scenario 41
### Scenario Overview
Digital credential queries use valid unique identifiers and valid references
### Scenario Logic Steps
- 1. The user invokes digital credential query constructors and supplies nonempty credentials; each query id consists of letters, digits, underscores, or hyphens and is unique.
- 2. For credential queries, multiple defaults to false and require_cryptographic_holder_binding defaults to true; when credential_sets is provided, its options must be nonempty arrays of identifiers, required defaults to true, and all referenced identifiers must belong to credentials.
- 3. When claims is provided, the list must be nonempty and any specified id values must be unique; when claim_sets is provided, every claim must have an id, the collection and each identifier array must be nonempty and contain no duplicates, and references must belong to the existing claims.
- 4. Construct and serialize a valid query using the actual implementation to produce the corresponding JSON, and display the result in the call completion content.

## Scenario 42
### Scenario Overview
Display the actual validation error when a credential query contains an unknown set reference
### Scenario Logic Steps
- 1. The user constructs a digital credential query containing credential_sets whose options reference a query id absent from credentials.
- 2. Check each set and option for unknown identifiers, then reject the query.
- 3. Display the actual error type after “调用失败：” (Call failed:) in the result area, followed by the library-generated reason containing the set index, option index, and unknown identifier, then re-enable the Run button.

## Scenario 43
### Scenario Overview
Parse a valid authorization request from a redirect request and retain the request fields
### Scenario Logic Steps
- 1. The user selects the authorization request parsing call, enters the uri and a valid wallet configuration, and runs it.
- 2. Read client_id, request, request_uri, request_uri_method, or plaintext request fields from the uri; request and request_uri cannot both be provided, request_uri_method accepts only get or post, and the referenced request URL must use HTTPS.
- 3. After fetching the request according to the configuration, authenticate the client and validate the signature, validity period, and request fields; response_type must be vp_token, nonce must be provided, exactly one query source must be selected between dcql_query and scope after removing openid, and the required credential formats must be checked for wallet support.
- 4. A successfully parsed request retains client, responseMode, state, nonce, responseEncryptionSpecification, vpFormatsSupported, query, transactionData, and verifierInfo, and is displayed as an actual session object.

## Scenario 44
### Scenario Overview
Fetch a referenced request using the specified method and validate its authorization request content
### Scenario Logic Steps
- 1. The user runs an authorization parsing call that needs to fetch the content of request_uri.
- 2. Use GET when no method is specified or get is specified, requiring GET support in the configuration; use POST when post is specified and supported by the configuration, otherwise fall back to GET.
- 3. The request Accept header is application/oauth-authz-req+jwt; for POST, include the wallet_nonce and wallet_metadata form fields according to the configuration, omitting fields that are not enabled; when an encrypted request is required, decrypt it using the ephemeral key for this invocation.
- 4. Check that the actual signing algorithm is supported, client_id matches, wallet_nonce matches when a nonce is used, and aud contains exactly one value equal to the expected value when audience checking is enabled; on success, continue actual authorization parsing and display the result.

## Scenario 45
### Scenario Overview
Retain the protocol rejection result when the signature or client identity is invalid
### Scenario Logic Steps
- 1. The user runs authorization request parsing, but the supplied signature or proof of client identity fails actual verification.
- 2. Return a specific invalid authorization result according to the request channel, client prefix, and wallet configuration; HTTP fetch failure results contain no error dispatch content, authentication failures attempt to generate dispatch content only when the configuration permits dispatch for all clients, and failures after authentication retain any available dispatch content.
- 3. Save this protocol result as an actual object and display it after “调用完成” (“Call completed”); an invalid protocol result must not be presented as successful authorization.

## Scenario 46
### Scenario Overview
Parse valid request objects through the digital credential channel according to protocol and origin
### Scenario Logic Steps
- 1. The user runs digital credential channel parsing and enters protocol, origin, and requestData.
- 2. protocol accepts only openid4vp-v1-unsigned, openid4vp-v1-signed, and openid4vp-v1-multisigned; when request in the request is an object, process it as a multisignature request; when it is a primitive value, process it as a compact signed request; otherwise, process it as an unsigned request, and confirm that the selected protocol matches the form.
- 3. Unsigned requests use origin as the client origin; signed requests additionally require expected_origins to contain origin; after successful validation, retain the credential query and nonce, with state empty.
- 4. Save the successfully parsed object as a session reference and display the actual completion result.

## Scenario 47
### Scenario Overview
Display a rejection result when the digital credential channel uses an unsupported protocol
### Scenario Logic Steps
- 1. The user runs digital credential channel parsing with a protocol that is not among the supported protocol names.
- 2. Return an invalid parsing result indicating an unsupported exchange protocol, with empty error dispatch content.
- 3. Save this actual protocol rejection object and display it in the call completion content.

## Scenario 48
### Scenario Overview
Use the wallet's preference order to select a compatible key and a mutually supported method for response encryption
### Scenario Logic Steps
- 1. The user runs request parsing that requires an encrypted response and provides the wallet's encryption capabilities and verifier metadata.
- 2. Validate that jwks is nonempty and kid values are unique; when encryption is required, filter for keys that have both kid and alg, and use A128GCM when encrypted_response_enc_values_supported is not provided.
- 3. Following the wallet's supported method order, select the first method supported by the verifier; then, following the wallet's algorithm order, select the first key whose alg matches and whose key type is usable; the ECDH-ES algorithm family uses EC keys, and the RSA algorithm family uses RSA keys.
- 4. A successful negotiation result retains the encryption algorithm, method, and recipient key, and is displayed as part of the parsed object.

## Scenario 49
### Scenario Overview
Display the verifier's acceptance result after directly submitting a response
### Scenario Logic Steps
- 1. The user invokes direct response submission, providing a valid parsed request and holder consent content.
- 2. Send a POST to the response_uri specified in the request using a application/x-www-form-urlencoded form; a plaintext success response contains vp_token and state when present, while an encrypted response carries the encrypted content in response.
- 3. Parse the optional redirect_uri text in the verifier's response; a successful HTTP status produces an acceptance result that retains this redirect URL.
- 4. Save the actual acceptance result as a session object and display it in the call completion content.

## Scenario 50
### Scenario Overview
Retain the rejection result for a non-success status from the verifier after directly submitting a response
### Scenario Logic Steps
- 1. The user runs the direct response submission call, and the verifier returns a non-success HTTP status.
- 2. Still parse the optional redirect_uri from the actual response and produce a verifier rejection result; do not convert a non-success status into acceptance.
- 3. Save the actual rejection result as a session reference and display it in the call completion content.

## Scenario 51
### Scenario Overview
Encode the result URL for a redirect response according to query or fragment mode
### Scenario Logic Steps
- 1. The user runs the redirect response generation call, providing a valid request and holder consent content.
- 2. query and query.jwt modes add response fields to the query component of the target URL; fragment and fragment.jwt modes write response fields to the fragment component of the target URL.
- 3. When encryption is required, carry the encrypted content in the response field; otherwise, encode the actual protocol payload; return only the generated redirect URL without automatically opening an external page.
- 4. Save this actual URL result and display it in the call completion content.

## Scenario 52
### Scenario Overview
Use the default fixed response when a callback parameter does not reference an object
### Scenario Logic Steps
- 1. The user enters an object without $ref for a callback parameter and runs the call.
- 2. Use the default callback bound to the current public API call; when the callback is triggered, read the content from $return and generate a result of the required type.
- 3. After the call succeeds, display the actual completion content in the result area.

## Android code reference
- vpapp/src/main/kotlin/Activities.kt:63
- vpapp/src/main/kotlin/Catalog.kt:2
- vpapp/src/main/kotlin/Runtime.kt:25
- vpapp/src/main/kotlin/Activities.kt:90
- vpapp/src/main/kotlin/BenchBindings0.kt:19
- vpapp/src/main/kotlin/BenchBindings8.kt:14
- vpapp/src/main/kotlin/Activities.kt:92
- vpapp/src/main/kotlin/Activities.kt:99
- vpapp/src/main/kotlin/Runtime.kt:26
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Util.kt:20
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:24
- vpapp/src/main/kotlin/Activities.kt:85
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/JWSAlgorithmSerializer.kt:26
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/Json.kt:21
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/Json.kt:27
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt:136
- vpapp/src/main/kotlin/Runtime.kt:53
- vpapp/src/main/kotlin/Activities.kt:109
- vpapp/src/main/kotlin/Runtime.kt:55
- vpapp/src/main/kotlin/Runtime.kt:63
- vpapp/src/main/kotlin/Runtime.kt:100
- vpapp/src/main/kotlin/Runtime.kt:81
- vpapp/src/main/kotlin/Runtime.kt:88
- vpapp/src/main/kotlin/Activities.kt:89
- vpapp/src/main/kotlin/Runtime.kt:117
- vpapp/src/main/kotlin/TypeCatalog.kt:3
- vpapp/src/main/kotlin/Runtime.kt:121
- vpapp/src/main/kotlin/Runtime.kt:128
- vpapp/src/main/kotlin/Runtime.kt:43
- vpapp/src/main/kotlin/Runtime.kt:139
- vpapp/src/main/kotlin/Activities.kt:94
- vpapp/src/main/kotlin/Activities.kt:59
- vpapp/src/main/kotlin/BenchBindings0.kt:230
- vpapp/src/main/kotlin/BenchBindings8.kt:39
- vpapp/src/main/kotlin/BenchBindings0.kt:55
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:89
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:117
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/Base64.kt:18
- vpapp/src/main/kotlin/BenchBindings0.kt:61
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:146
