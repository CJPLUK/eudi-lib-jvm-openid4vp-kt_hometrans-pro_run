[Chinese original](self_check_round_3.md) · [English document index](../../../../../../DOCUMENTS.en.md)

# Round 3: all 67 scenarios (final, no fourth iteration)

|scenario|verdict|reason|
|---|---|---|
|1|FAIL|The 1210 numbered directory mapping exists, but the implementation of all public behavior/constants/special factories has not been fully verified|
|2|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|3|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|4|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|5|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|6|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|7|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|8|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|9|FAIL|Custom/inline/default serialization rules for some public types are not fully covered yet|
|10|FAIL|Compatibility and actual object reconstruction for all public objects/interfaces/cryptographic types are not fully covered|
|11|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|12|FAIL|96 data-carrier classes are registered; not all public constructor overloads, factories, and inheritance relationships are fully connected|
|13|FAIL|Source callbackOr defaults and some interfaces are implemented; certificate/key return types and all callbacks are not fully connected|
|14|FAIL|Basic time/secure randomness/JWK/container support has been added; X509/PublicKey and full 64-bit Long semantics are missing|
|15|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|16|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|17|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|18|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|19|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|20|FAIL|POST forms/metadata/secure randomness are available; ephemeral keys and the JWE decryption chain are not implemented|
|21|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|22|FAIL|The signing chain is complete only for preregistered identities; authentication for other valid prefixes is not implemented|
|23|FAIL|Multisignature policy selection is available; trust for all identities and header extension rules are incomplete|
|24|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|25|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|26|FAIL|X509 chain/SAN/leaf certificate hash, DID resolution, and VerifierAttestation trust are missing|
|27|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|28|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|29|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|30|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|31|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|32|FAIL|Ordinary negative consent payloads pass; encrypted consent is incomplete|
|33|FAIL|Ordinary query/fragment modes are implemented; JWT modes still lack JWE|
|34|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|35|FAIL|ECDH/RSA JWE response encryption is not implemented|
|36|FAIL|Encryption error handling remains incomplete; InvalidClientIdPrefix follows the source mapping to invalid_request, which conflicts with this SPEC's explicit requirement to map prefix errors to invalid_client|
|37|FAIL|Filtering by format/method/algorithm and structured public keys is implemented; full public key usability checks and the JWE chain are missing|
|38|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|39|FAIL|Configuration/defaults and some constraints are implemented; behavior for all public values, exact hashing, and overloads remain incomplete|
|40|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|41|FAIL|The implemented factory can retain a serializer reference; coverage of all public serialization factories remains incomplete|
|42|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|43|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|44|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|45|FAIL|The two-level increments in typed construct and convert may occur before the source's 16 layer boundary; full consistency has not yet been demonstrated|
|46|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|47|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|48|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|49|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|50|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|51|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|52|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|53|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|54|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|55|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|56|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|57|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|58|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|59|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|60|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|61|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|62|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|63|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|64|FAIL|The registered-certificate policy and actual client authentication using certificate hashes are missing|
|65|FAIL|Authorization denial for registered certificates and the dispatch details chain are missing|
|66|FAIL|Existence/uniqueness checks for registered certificates and the actual certificate identity chain are missing|
|67|FAIL|The failure container throws before store, but not all public Result return paths are fully connected|

|mock inventory|replacement|evidence|
|---|---|---|
|Old blanket Deferred executor|Real runtime now connected; unsupported branches still fail and block this chunk|PublicRuntime/PublicHttp/PublicProtocol/PublicJose|
|Explicit responses|Kept as SPEC input; exact full URL, no network fallback on miss|PublicHttp|
|Host SDK adapters|Test-only in this attempt; not production or native device proof|Node crypto and explicit responses|

50 host logic checks passed, including ES256/ES384/ES512 real host cryptographic positive/negative vectors, preregistered HTTP/DC signatures, origin rejection, ordinary resolution and unencrypted responses. Native MVVM/px-vp hook passed. No build, installation or device verification.

Original failures preserved: round_1_host.stderr (test used failure as type rather than kind), round_2_host.stderr (DC test reused HTTP payload and omitted dc_api mode). Test corrections do not resolve the substantive missing scenarios above.

Network evidence per request: GET JAR unavailable (runtime input endpoint absent), 0/3; POST JAR unavailable (side-effecting), 0/3; response POST unavailable (side-effecting), 0/3. No real business request was sent.

No layout-number computations or px/vp candidates. UI remains V2 @Trace. URI validation retains the original literal URL. Official API semantics reads 5/5, no extra reads.
