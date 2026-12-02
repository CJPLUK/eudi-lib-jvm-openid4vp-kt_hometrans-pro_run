[Chinese original](selected-scenarios.md) · [English document index](../../../DOCUMENTS.en.md)

## so-1 Scenario 6 (spec line 46)
### Scenario 6
#### Scenario Overview
Returning from the parameter page preserves the original catalog filter
#### Scenario Logic Steps
- 1. Open a capability’s parameter page from the catalog page with search text already entered.
- 2. Use the back action to close the parameter page and see the original catalog page again, with its existing search text and matching buttons.

### Android code reference
- vpapp/src/main/kotlin/Activities.kt:58
- vpapp/src/main/kotlin/Catalog.kt:1

## so-2 Scenario 7 (spec line 108)
### Scenario 7
#### Scenario Overview
Display a timeout failure when a call exceeds thirty seconds
#### Scenario Logic Steps
- 1. From the public API catalog, open the parameter page for a capability whose execution lasts longer than 30 seconds.
- 2. After Run is clicked, limit public capability execution and result storage to 30000 milliseconds, and terminate this task when the limit expires.
- 3. The result displays “调用失败：” (Call failed:) followed by the actual timeout error details, and the Run button is re-enabled.

## so-2 Scenario 8 (spec line 116)
### Scenario 8
#### Scenario Overview
Closing the parameter page cancels an unfinished call
#### Scenario Logic Steps
- 1. Click Run on the parameter page and wait while the actual call is still executing.
- 2. When the parameter page closes, cancel its task; ordinary cancellation is not converted into a call failure.
- 3. The details page closes, and the canceled task does not continue updating results on that details page.

## so-2 Scenario 19 (spec line 204)
### Scenario 19
#### Scenario Overview
Parse time, URL, and binary input according to the conventions
#### Scenario Logic Steps
- 1. From the public API catalog, open the parameter page for a capability with time, URL, or binary parameters.
- 2. After Run is clicked, URLs default to https://issuer.example, instants default to the current time, durations default to PT5M, clocks default to the UTC system clock or are fixed to the input time, and byte input is decoded using URL-safe Base64.
- 3. The capability receives the parsed values; invalid formats display the actual parsing failure message.

## so-2 Scenario 20 (spec line 212)
### Scenario 20
#### Scenario Overview
Parse cryptographic parameters by name and key content
#### Scenario Logic Steps
- 1. From the public API catalog, open the parameter page for a capability with cryptographic algorithm or key parameters.
- 2. After Run is clicked, the signature algorithm defaults to ES256, the key management algorithm defaults to ECDH-ES, the content encryption method defaults to A256GCM, and keys are parsed from input text or JSON content.
- 3. The capability executes using the actual cryptographic parameters; if the key content cannot be parsed, display the actual failure details.

## so-2 Scenario 29 (spec line 284)
### Scenario 29
#### Scenario Overview
Use the real network when no mock responses are configured
#### Scenario Logic Steps
- 1. From the public API catalog, open the parameter page for a capability whose HTTP client parameter does not specify responses.
- 2. After Run is clicked, create a real network client, ignore unknown fields during JSON decoding, and do not automatically treat unsuccessful HTTP status codes as exceptions.
- 3. Perform actual network interactions only after the relevant capability is clicked, and display the actual execution result.

## so-2 Scenario 37 (spec line 348)
### Scenario 37
#### Scenario Overview
Read the verifier's legal name from the corresponding source
#### Scenario Logic Steps
- 1. From the public API catalog, open the parameter page for the verifier legal name capability.
- 2. After Run is clicked, use the registered name for a preregistered verifier and the first nonblank common name in the certificate subject for a certificate verifier; redirect, decentralized, attestation, and origin verifiers have no name.
- 3. The result displays the name used or null, without generating a missing name.

## so-2 Scenario 116 (spec line 980)
### Scenario 116
#### Scenario Overview
Use the GET method to fetch referenced requests by default
#### Scenario Logic Steps
- 1. Open the parameter page for the capability whose request_uri_method is omitted or is get from the public API catalog.
- 2. After clicking Run, confirm that the wallet supports get, then send a GET request to the complete HTTPS address specified by request_uri, with the Accept request header set to application/oauth-authz-req+jwt, and read the response body directly as the signed request. Accept uses the fixed accepted type application/oauth-authz-req+jwt.
- 3. Continue validating the fetched request content and display the actual parsing result.

## so-2 Scenario 118 (spec line 996)
### Scenario 118
#### Scenario Overview
Fall back to GET when an explicitly selected POST method lacks support
#### Scenario Logic Steps
- 1. Open the parameter page for a referenced request that selects post when there is no post configuration and get is supported from the public API catalog.
- 2. After clicking Run, fall back to GET according to the original fetching rules, send a GET request to the complete HTTPS address specified by request_uri, and declare acceptance of application/oauth-authz-req+jwt. Accept uses the fixed accepted type application/oauth-authz-req+jwt.
- 3. Display the actual parsing result for the content obtained through the GET fallback.

## so-2 Scenario 119 (spec line 1004)
### Scenario 119
#### Scenario Overview
Send wallet metadata and a nonce using POST
#### Scenario Logic Steps
- 1. Open the parameter page for a referenced request that selects post and has support configured from the public API catalog.
- 2. After clicking Run, generate wallet_nonce according to the configuration and send a POST form to the complete HTTPS address specified by request_uri, with the Accept request header set to application/oauth-authz-req+jwt. The form includes only wallet_nonce text and wallet_metadata JSON text, according to which fields are enabled. Accept uses the fixed accepted type application/oauth-authz-req+jwt.
- 3. After reading the response body, validate the audience against the issuer in the metadata sent or the default https://self-issued.me/v2.

## so-2 Scenario 120 (spec line 1012)
### Scenario 120
#### Scenario Overview
Publish an ephemeral public key and decrypt content in request encryption mode
#### Scenario Logic Steps
- 1. Open the parameter page for a referenced request that selects post and requires request encryption from the public API catalog.
- 2. After clicking Run, generate an ephemeral elliptic curve key for encryption using the configured curve. Send only the public key in wallet_metadata's jwks, require the received content to have cty set to JWT and both alg and enc in their configured sets, and perform actual decryption using the ephemeral private key.
- 3. Continue validating the signed request obtained through decryption, and display the actual parsing outcome in the results area.

## so-2 Scenario 122 (spec line 1028)
### Scenario 122
#### Scenario Overview
Fail upon receiving content that cannot be decrypted using the current ephemeral private key
#### Scenario Logic Steps
- 1. Open the parameter page for the encrypted request fetching capability whose response uses the wrong key from the public API catalog.
- 2. After clicking Run, perform actual decryption using the current ephemeral private key, and abort subsequent validation if cryptographic verification fails.
- 3. The results area shows “调用失败：” (“Call failed:”) and the actual cryptographic processing failure details.

## so-2 Scenario 131 (spec line 1100)
### Scenario 131
#### Scenario Overview
Authenticate preregistered clients using their registration information
#### Scenario Logic Steps
- 1. Open the parameter page for the request parsing capability that uses a preregistered identifier from the public API catalog.
- 2. After clicking Run, look for an exactly matching client registration in the trust configuration. A signed request also requires a signature configuration in that registration; then validate the request using the registered algorithm and public key set.
- 3. After validation passes, retain the registered client ID and legal name, and continue content validation.

## so-2 Scenario 135 (spec line 1132)
### Scenario 135
#### Scenario Overview
Check the trust chain and domain name for a client identified by a certificate DNS name
#### Scenario Logic Steps
- 1. From the public API catalog, open the parameter page for resolving requests from clients identified by a certificate DNS name.
- 2. After the user taps Run, require a signed request and a nonempty x5c. Parse the certificate chain and invoke the configured trust callback. Check that the original client domain name appears in the leaf certificate’s DNS subject alternative names.
- 3. After the checks pass, validate the request signature using the leaf certificate's public key, and retain the client domain name and leaf certificate.

## so-2 Scenario 138 (spec line 1156)
### Scenario 138
#### Scenario Overview
Check the leaf certificate digest for certificate hash clients
#### Scenario Logic Steps
- 1. Open the parameter page for the request parsing capability for certificate hash clients from the public API catalog.
- 2. After clicking Run, require a signed request and a trusted certificate chain, hash the leaf certificate's DER bytes using SHA-256, encode the result using URL-safe unpadded Base64, and compare it character for character with the original client identifier.
- 3. After the checks pass, retain the leaf certificate and validate the request signature using its public key.

## so-2 Scenario 140 (spec line 1172)
### Scenario 140
#### Scenario Overview
For a client identified by a DID, check the key subresource and retrieve its public key
#### Scenario Logic Steps
- 1. From the public API catalog, open the parameter page for resolving requests from clients identified by a DID.
- 2. After the user taps Run, require a signed request and a valid decentralized identifier (DID). The kid must be an absolute URL for a subresource of that DID. Obtain the public key through the configured key lookup callback.
- 3. After finding the public key, use it to validate the signature and retain the client identifier.

## so-2 Scenario 143 (spec line 1196)
### Scenario 143
#### Scenario Overview
Check the signature, time, subject, and public key of the verifier attestation
#### Scenario Logic Steps
- 1. Open the parameter page for verifier attestation client request parsing from the public API catalog.
- 2. After clicking Run, require a signed request, read the jwt text from the header, require the attestation typ to be verifier-attestation+jwt, perform the configured actual signature verification and time validation, require iss, sub, exp, and cnf.jwk to be present, require cnf.jwk to be an asymmetric public key, and require sub to match the original client identifier.
- 3. Authentication retains the public key, redirect_uris, and response_uris from the attestation; the public key is subsequently used to verify the request signature.

## so-2 Scenario 145 (spec line 1212)
### Scenario 145
#### Scenario Overview
Request signature checks cover type, signature, and validity period
#### Scenario Logic Steps
- 1. Open the parameter page for request parsing for any supported signed client from the public API catalog.
- 2. After clicking Run, require the request type to be oauth-authz-req+jwt, perform actual signature verification using the public key obtained through client authentication, and validate any provided exp and nbf against the wallet clock and clock skew in whole seconds.
- 3. On success, obtain the authenticated request content without requiring time fields that the source code does not mandate.

## so-2 Scenario 151 (spec line 1260)
### Scenario 151
#### Scenario Overview
Multi-signature requests select the first signature matching an expected prefix
#### Scenario Logic Steps
- 1. Open the parameter page for a digital credential request with the multi-signature policy enabled from the public API catalog.
- 2. After clicking Run, read client_id from the protected headers in the original signature order, select the first supported signature matching a prefix expected by the policy, authenticate the corresponding client, and perform actual signature verification.
- 3. Continue content validation using the selected signature's payload, and process the verifier attestation information in that signature's header according to the implementation.

## so-2 Scenario 185 (spec line 1532)
### Scenario 185
#### Scenario Overview
Retain the verifier's acceptance outcome after submitting a form response
#### Scenario Logic Steps
- 1. Open the parameter page for the dispatch capability with the direct_post response mode from the public API catalog.
- 2. After clicking Run, send a POST to the full response_uri address in the request, with content type application/x-www-form-urlencoded and the form encoded as US-ASCII bytes; on consent, include vp_token JSON text and nullable state; on denial, include error text access_denied and nullable state.
- 3. Display an accepted result when the verifier's response status is in the success range; otherwise, display a rejected result, including a parseable redirect_uri.

## so-2 Scenario 186 (spec line 1540)
### Scenario 186
#### Scenario Overview
Do not generate a redirect address from an empty verifier response body
#### Scenario Logic Steps
- 1. Open the parameter page for the response sending capability with a blank verifier response body from the public API catalog.
- 2. After clicking Run, read the complete response body; do not parse a blank body as JSON.
- 3. The result displays acceptance or rejection based on the actual HTTP status, with a null redirect address.

## so-2 Scenario 187 (spec line 1548)
### Scenario 187
#### Scenario Overview
Parse the optional redirect address when a verifier response body is present
#### Scenario Logic Steps
- 1. Open the parameter page for the response sending capability whose verifier response body is a valid object from the public API catalog.
- 2. After clicking Run, read the optional redirect_uri; if supplied, require it to be text that parses as a valid URI; no additional HTTPS restriction is required for this subsequent URI.
- 3. The result displays acceptance or rejection and the address actually parsed, or null.

## so-2 Scenario 191 (spec line 1580)
### Scenario 191
#### Scenario Overview
Generate ciphertext for encrypted responses using actual key agreement
#### Scenario Logic Steps
- 1. Open the parameter page for the response dispatch or assembly capability that requires encryption from the public API catalog.
- 2. After clicking Run, generate the encryption header using the selected alg, enc, and kid; ECDH algorithms must provide Diffie-Hellman data, using apu as the sender data and the encoded nonce as apv; the payload contains a vp_token object or error and error_description, with state included when present.
- 3. Perform actual public key encryption and output compact encrypted text; fixed text must not substitute for the encryption result.

## so-2 Scenario 193 (spec line 1596)
### Scenario 193
#### Scenario Overview
Send only the encrypted response field in an encrypted form response
#### Scenario Logic Steps
- 1. Open the parameter page for the direct_post.jwt response dispatch capability from the public API catalog.
- 2. After clicking Run, actually encrypt the response payload using the negotiated key, then send a POST form to response_uri with content type application/x-www-form-urlencoded, transmitting the encrypted text only through the response field.
- 3. The result displays acceptance or rejection as determined by the actual status and optional redirect_uri.

## so-2 Scenario 194 (spec line 1604)
### Scenario 194
#### Scenario Overview
Place ciphertext in the response field for an encrypted redirect response
#### Scenario Logic Steps
- 1. Open the parameter page for the query.jwt or fragment.jwt address encoding capability from the public API catalog.
- 2. After clicking Run, actually encrypt the payload using the negotiated parameters, and use only response to represent the encrypted text in the corresponding query or fragment.
- 3. The result displays the complete address containing the encrypted response field without initiating a redirect.

## so-2 Scenario 196 (spec line 1620)
### Scenario 196
#### Scenario Overview
Assemble an encrypted digital credential response as a ciphertext field
#### Scenario Logic Steps
- 1. Open the parameter page for the dc_api.jwt channel response assembly capability from the public API catalog.
- 2. After clicking Run, actually encrypt the consent or denial payload according to the encryption description in the request, using the response field to carry the compact ciphertext.
- 3. The result area displays a structured response containing only the corresponding ciphertext field, without initiating an HTTP request.
