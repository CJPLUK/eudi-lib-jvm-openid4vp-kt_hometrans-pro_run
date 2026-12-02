[Chinese original](%E5%85%AC%E5%BC%80%20API%20%E7%94%A8%E4%BE%8B%E5%AE%A1%E8%AE%A1.md) · [English document index](../../DOCUMENTS.en.md)

# VP and VCI Public API Test Case Audit

Checked all 1210 VP items and 1931 VCI items individually. The scope covers tests executed through application API binding entry points in two separate Android projects. The current test source, compiled library types, and results from the last fully passing JUnit run have been examined. The 4 EUDI external issuance examples remain paused.

| Protocol | Public API | Type, existence, or descriptor only | Property or model contract | Independent behavioral assertions | P1 Priority improvements | P2 Additions | Item-by-item records |
|---|---:|---:|---:|---:|---:|---:|---|
| VP | 1210 | 28 | 1115 | 67 | 38 | 100 | [VP item-by-item records](openid4vp-per-API-audit.en.json) |
| VCI | 1931 | 67 | 1754 | 110 | 80 | 131 | VCI item-by-item records (local path `Logs/eudi-api-assertion-audit.OPsSpB/openid4vci-逐项审计.json`) |

The three categories are mutually exclusive, with each API counted once. **Type, existence, or descriptor only** still calls real methods, but assertions are limited to return types, non-null values, field existence, or serializer names. **Property or model contract** verifies values, object identity, or model consistency; many expected results come from direct calls to or reflection on the same library. **Independent behavioral assertions** verify observable behavior such as conversion results, branches, exceptions, callbacks, cryptographic results, or protocol requests.

The values of ordinary getters, constants, and enum lists usually constitute the public contract. When the same library generates both actual and expected values, model assertions can detect incorrect wiring, but the same implementation regression on both sides may still pass. This also explains why algorithm lists, defaults, and derived properties need independent expectations.

## Interfaces checked only for type, existence, or descriptor

| Library | Assertion scope | Count | Interface IDs or test evidence |
|---|---|---:|---|
| VP | For factory products, only the return type is asserted with invalid DC API requests | 2 | 245, 421, tests (local path `Projects/eudi-openid4vp-bench/vpapp/src/test/kotlin/bench/RequestResolutionBindingTest.kt:48`) |
| VP | Redirect errors are checked only for error=; DC API errors are checked only for field existence | 2 | 411, 443, tests (local path `Projects/eudi-openid4vp-bench/vpapp/src/test/kotlin/bench/PresentationOperationsTest.kt:190`) |
| VP | Serializers returned by factories are checked only for descriptor.serialName | 24 | 833, 867, 884, 886, 903, 906, 910, 911, 924, 925, 926, 930, 939, 942, 944, 945, 947, 961, 962, 963, 1079, 1117, 1154, 1207, tests (local path `Projects/eudi-openid4vp-bench/vpapp/src/test/kotlin/bench/PublicSurfaceTest.kt:114`) |
| VCI | No-argument exception constructors are checked only with isInstance | 43 | 607, 615, 616, 617, 618, 619, 620, 621, 622, 623, 625, 626, 627, 921, 922, 923, 924, 946, 947, 954, 955, 956, 957, 960, 981, 982, 983, 984, 985, 986, 987, 988, 989, 990, 991, 992, 993, 994, 995, 1010, 1011, 1012, 1013, tests (local path `Projects/eudi-openid4vci-bench/vciapp/src/test/kotlin/bench/PublicSurfaceTest.kt:90`) |
| VCI | The parameterized DPoPJwtFactory is checked only for the type of the new object | 1 | 806, tests (local path `Projects/eudi-openid4vci-bench/vciapp/src/test/kotlin/bench/FixtureContracts.kt:117`) |
| VCI | Serializers returned by factories are checked only for descriptor.serialName | 23 | 1448, 1461, 1519, 1527, 1531, 1547, 1573, 1575, 1618, 1653, 1655, 1669, 1674, 1686, 1696, 1703, 1744, 1761, 1826, 1879, 1890, 1898, 1899, tests (local path `Projects/eudi-openid4vci-bench/vciapp/src/test/kotlin/bench/PublicSurfaceTest.kt:114`) |

The numbers in the table are API ID suffixes for the corresponding library. VCI's 921 is an exception-constructor type check; separately, API 47 actually triggers InvalidAuthorizationState in an incorrect-state Scenario. Similar exceptions should be verified in protocol paths through their triggering conditions and exact errors.

## Priority improvements

| Library | Scenario | Current gaps and acceptance criteria |
|---|---|---|
| VP | Successful presentation, DC API, and encrypted responses | 245 needs a valid DC API request to verify success, along with an assertion of the exact error for an unsupported protocol. 409–411 and 439–443 need coverage for successful consent, exact error codes and the original state, a successful encrypted response that can be independently decrypted, and denial responses. |
| VP | Signed request objects, DCQL, and transaction data | 244 needs coverage for request_uri GET/POST, signature verification, and invalid requests. 674/723/759/760 currently proves only that valid input passes; invalid references and paths need to be constructed. 43/44/45/54/61 needs independent wire-format fixtures to check encoding, hashing, and format mismatches. |
| VCI | Issuance, authorization, and deferred retrieval | 914 currently uses deferred requests with NoProof/Bearer. Coverage through the bindings is needed for JWT proof and key attestation, immediate and batch issuance, authorization identifiers, JWE, and failure results. 46–48/855/856/1088/1109/1112 need coverage for PAR, identifier errors, failure responses, and refresh boundaries. |
| VCI | Signed metadata, proofs, and DPoP | 630/632/1005 needs local execution of the signed metadata policy and verification that bad signatures are rejected. 806 needs actual signing and signature verification using the object returned by this constructor. 807/809/1009 needs applicable error branches such as signature algorithm mismatches and not-before times that have not yet been reached. |

All P1 interfaces are listed below. APIs with identical acceptance criteria are grouped together. See the item-by-item records for each interface's current assertions and test line numbers.

### VP P1 (38 items)

| Interface ID suffixes | Results requiring stronger coverage |
|---|---|
| 43 | Add independent Base64URL wire-format fixtures, invalid encoding, unknown credential IDs, and format mismatches |
| 44, 45, 54, 61 | Independently assert the expected encoding and hash algorithm fields, and add coverage for reserved-field overrides and invalid parameters |
| 244 | Add request_uri GET and POST and signed request objects, and assert specific rejection reasons |
| 245 | Add valid DC API requests, and assert the specific error type and context for unsupported protocols |
| 303, 317, 585 | Use fixed expectations to check algorithms, encryption methods, and curve or key combinations; add empty lists, unsupported combinations, and their specific errors |
| 326, 327, 328 | Check the allowed Nimbus algorithms, encryption methods, and curves against fixed expected sets, then verify the restrictions using rejected entries |
| 330 | Assert rejection when request object encryption is enabled but wallet metadata is disabled, or when metadata is sent without an issuer |
| 353 | Assert the specific errors when the JAR signing algorithm list is empty and when clock skew exceeds 60 seconds |
| 383, 405, 406 | Add specific errors for an empty client_id prefix or an unsupported prefix specified in a multiple-signature configuration |
| 409, 410 | Assert exact error-code mappings, and add denial receipts and direct_post.jwt |
| 411 | Decode each item and assert its error code, state, and destination; add fragment and JWT error responses |
| 412 | Use its existing Android button entry point to cover rejection of blank formats, and check independent valid values |
| 421 | Use its product to successfully parse a valid request, and assert that the supplied configuration takes effect |
| 439, 440 | Add vp_token content and mappings for successful consent, and cover HTTP rejection or JWT encryption mode |
| 441 | Add successful Query, Fragment, and JWT cases, asserting complete parameters rather than substrings |
| 442 | Add valid vp_token values and encrypted responses, and verify decryptability and rejection of tampering |
| 443 | Check the exact error code and JSON shape for MissingClientId, and add another distinct error |
| 674 | Unknown IDs must fail, with the exact error asserted |
| 685, 698, 721, 728, 736, 745 | Pass invalid DCQL content to the corresponding constructors and assert that the actual constraints are triggered, such as duplicate IDs, unknown references, or incompatibility between formats and claim paths |
| 723 | Add unknown references, case mismatches, and specific errors |
| 759, 760 | Supply a reversed format, insufficient path segments, and invalid intentToRetain values, and assert domain errors |

### VCI P1 (80 items)

| Interface ID suffixes | Results requiring stronger coverage |
|---|---|
| 46 | Add PAR network requests and failure handling |
| 47 | Add authorization server issuer validation, token error responses, and parsing errors |
| 48 | Add incorrect or missing transaction codes, service rejection, and expired codes |
| 120 | Construct cases with an incorrect typ, missing iss/jti/iat, multiple aud values, or a MAC JWT, and assert the specific PoP validation errors |
| 122, 123 | Use independently constructed PoP JWTs to assert the exact claims, including client id, iss, aud, jti, and iat |
| 175, 203 | Assert rejection of a registration proof policy combined with a metadata policy other than RequireSigned, and check the applicable overloads' requirements for authorization code callback URIs |
| 239, 251, 253, 255, 262, 263, 270 | Use fixed allowed algorithms, key sizes, curves, or encryption methods as expectations, and add unsupported inputs and rejection results |
| 527, 535, 615, 616, 617, 618, 619, 620, 621, 622, 623 | Actually trigger empty key sets, private keys, missing kid values, incorrect key types, or unsupported algorithms through negotiation or metadata paths, and assert the specific errors |
| 607, 625, 626, 627 | Trigger missing signature/credential configurations or invalid encryption relationships/batch sizes through actual parsing paths, and assert specific errors |
| 630, 632 | Execute RequireSigned/PreferSigned signature verification through the bindings, and add bad signatures, issuer mismatches, and key selection |
| 806 | Generate DPoP using the factory actually returned by the constructor and independently verify its signature; separately assert that the clock, signer, and JTI parameters take effect, then check rejection when the JTI length is zero |
| 807 | Add output without token/nonce, and propagation of bad algorithms or signing failures |
| 809 | Add rejection when DPoPCtx and signer algorithms differ |
| 855, 856 | Add service failures, incomplete results, automatic token refresh, and transaction ID mismatches |
| 914 | Add JWT proof and key attestation through the application bindings, covering immediate issuance, batches, JWE, authorization identifiers, and service rejection |
| 915, 918 | Verify that actual VCI request/response processing also uses these negotiated parameters, and add key and algorithm mismatches |
| 922, 923, 924 | Trigger exact authorization errors using a different issuer, a missing issuer, or parameters unsupported by the authorization endpoint, and confirm that no token request is sent |
| 946, 947, 954, 955, 956, 957, 960 | Trigger invalid tokens, transaction IDs, unknown configurations, or unsupported capabilities through the corresponding credential request or deferred query entry points, then assert the exact errors |
| 981, 982, 983 | Trigger unsupported proof types, algorithms, or duplicate binding keys through real request paths, and assert that invalid requests are not sent to the service |
| 984, 985, 986, 987, 988, 989, 990, 991, 992, 993, 994, 995 | Trigger this encryption error through a real negotiation or request entry point, and assert its specific type and the conditions under which requests are sent |
| 1005 | Add signed metadata policies, mismatched issuers, and unavailable authorization servers |
| 1009 | Add nbf values whose validity period has not yet begun and mismatches between attestation and PoP signing algorithms |
| 1010, 1011, 1012, 1013 | Use locally signed metadata to construct issuer configurations with missing or duplicate proofs, and assert the corresponding authorization policy errors through the negotiation entry point |
| 1028, 1279, 1283, 1285, 1293, 1294 | Use different JWKs or certificates to check derived algorithms, usage, and bindings, covering rejection cases relevant to this interface involving private keys, empty lists, duplicate bindings, algorithm mismatches, or missing request encryption |
| 1088 | Add notification failures, invalid IDs, event-type branches, and DPoP nonce refresh |
| 1109 | Add unknown transaction IDs, transaction ID changes in responses, failure responses, or fallback paths |
| 1112 | Add missing refresh tokens, responses that do not return a new refresh token, 401, and DPoP nonce |

## Other improvements and review criteria

- The P2 entries are listed individually in the JSON. Add independent wire-format encoding or decoding samples for the 47 serializer factories that currently verify only descriptors. The remaining P2 involve construction with explicit input constraints, computed properties, positive and negative examples, and error assertions. Several dedicated encoding and decoding APIs are already exercised in application tests.
- P3 are candidates for strengthening general model tests, mainly equals/hashCode for independent instances with equal values, copy with one field changed, and unknown enum values. Prioritize models with protocol fields, state reads and writes, or collection-key semantics. Assertions against input values are usually sufficient for simple properties.
- The upstream VCI library already includes some protocol test cases with proofs, authorization identifiers, and DPoP. The Scenarios listed above require additional verification through the Android binding entry points. New protocol test cases can reuse local mock endpoints while keeping the external issuance examples paused. Upstream issuance test cases (local path `Projects/eudi-openid4vci-bench/openid4vci/src/test/kotlin/eu/europa/ec/eudi/openid4vci/IssuanceSingleRequestTest.kt:364`)
- Public API IDs correspond individually to the source inventory and passing JUnit test cases. Parameterized tests are classified by their specific assertion branches; inputs and outputs of handwritten tests are examined individually. Additionally, the VP QueryId, Format, and VCI Nonce tests without ID labels have been associated with specific interfaces.
- The classifications record assertions observable in the current application tests. Protocol login, device interactions, and interoperability with external services still require corresponding integration tests.
