[Chinese original](self_check_round_2.md) · [English document index](../../../../../../DOCUMENTS.en.md)

# Full-Scenario self-check round 2

|Scenario|Whether the self-check passed|Reason for failure|
|---|---|---|
|1|Failed|Complete 1210 bindings are not yet fully implemented|
|2|Code chain passed (not verified on a device)|No known code gaps in this round; see host checks and source anchors|
|3|Code chain passed (not verified on a device)|No known code gaps in this round; see host checks and source anchors|
|4|Code chain passed (not verified on a device)|No known code gaps in this round; see host checks and source anchors|
|5|Code chain passed (not verified on a device)|No known code gaps in this round; see host checks and source anchors|
|6|Code chain passed (not verified on a device)|No known code gaps in this round; see host checks and source anchors|
|7|Code chain passed (not verified on a device)|No known code gaps in this round; see host checks and source anchors|
|8|Code chain passed (not verified on a device)|No known code gaps in this round; see host checks and source anchors|
|9|Failed|Only implemented types support round trips; not all public serializers are complete|
|10|Failed|Compatibility relationships among all public types are not fully covered|
|11|Code chain passed (not verified on a device)|No known code gaps in this round; see host checks and source anchors|
|12|Failed|Not all public concrete types/constructor overloads are covered yet|
|13|Failed|Only some interface callbacks are executable; bound default callbacks are not fully covered|
|14|Failed|Bounds have been added for primitive types; platform types such as X509/PublicKey are still incomplete|
|15|Code chain passed (not verified on a device)|No known code gaps in this round; see host checks and source anchors|
|16|Code chain passed (not verified on a device)|No known code gaps in this round; see host checks and source anchors|
|17|Code chain passed (not verified on a device)|No known code gaps in this round; see host checks and source anchors|
|18|Code chain passed (not verified on a device)|No known code gaps in this round; see host checks and source anchors|
|19|Code chain passed (not verified on a device)|No known code gaps in this round; see host checks and source anchors|
|20|Failed|JWE request decryption/ephemeral keys are missing|
|21|Code chain passed (not verified on a device)|No known code gaps in this round; see host checks and source anchors|
|22|Failed|Only preregistered signing identities are supported; not all trust prefixes are complete|
|23|Failed|Multisignature selection is implemented; trust chains for all identities are incomplete|
|24|Code chain passed (not verified on a device)|No known code gaps in this round; see host checks and source anchors|
|25|Code chain passed (not verified on a device)|No known code gaps in this round; see host checks and source anchors|
|26|Failed|Actual X509/DID/VerifierAttestation authentication is still missing|
|27|Code chain passed (not verified on a device)|No known code gaps in this round; see host checks and source anchors|
|28|Code chain passed (not verified on a device)|No known code gaps in this round; see host checks and source anchors|
|29|Code chain passed (not verified on a device)|No known code gaps in this round; see host checks and source anchors|
|30|Code chain passed (not verified on a device)|No known code gaps in this round; see host checks and source anchors|
|31|Code chain passed (not verified on a device)|No known code gaps in this round; see host checks and source anchors|
|32|Failed|Ordinary negative consent is implemented; encrypted consent payloads are incomplete|
|33|Failed|Ordinary redirects are implemented; query.jwt/fragment.jwt are still missing|
|34|Code chain passed (not verified on a device)|No known code gaps in this round; see host checks and source anchors|
|35|Failed|JWE response encryption is missing|
|36|Failed|Ordinary mappings are implemented; encrypted HTTP error responses are incomplete|
|37|Failed|Key negotiation validates structure only; there is no evidence of actual JWE computation yet|
|38|Code chain passed (not verified on a device)|No known code gaps in this round; see host checks and source anchors|
|39|Failed|Public value/configuration coverage is incomplete; some constructor invariants remain to be added|
|40|Code chain passed (not verified on a device)|No known code gaps in this round; see host checks and source anchors|
|41|Failed|Not all serialization factories are complete|
|42|Code chain passed (not verified on a device)|No known code gaps in this round; see host checks and source anchors|
|43|Code chain passed (not verified on a device)|No known code gaps in this round; see host checks and source anchors|
|44|Code chain passed (not verified on a device)|No known code gaps in this round; see host checks and source anchors|
|45|Code chain passed (not verified on a device)|No known code gaps in this round; see host checks and source anchors|
|46|Code chain passed (not verified on a device)|No known code gaps in this round; see host checks and source anchors|
|47|Code chain passed (not verified on a device)|No known code gaps in this round; see host checks and source anchors|
|48|Code chain passed (not verified on a device)|No known code gaps in this round; see host checks and source anchors|
|49|Code chain passed (not verified on a device)|No known code gaps in this round; see host checks and source anchors|
|50|Code chain passed (not verified on a device)|No known code gaps in this round; see host checks and source anchors|
|51|Code chain passed (not verified on a device)|No known code gaps in this round; see host checks and source anchors|
|52|Code chain passed (not verified on a device)|No known code gaps in this round; see host checks and source anchors|
|53|Code chain passed (not verified on a device)|No known code gaps in this round; see host checks and source anchors|
|54|Code chain passed (not verified on a device)|No known code gaps in this round; see host checks and source anchors|
|55|Code chain passed (not verified on a device)|No known code gaps in this round; see host checks and source anchors|
|56|Code chain passed (not verified on a device)|No known code gaps in this round; see host checks and source anchors|
|57|Code chain passed (not verified on a device)|No known code gaps in this round; see host checks and source anchors|
|58|Code chain passed (not verified on a device)|No known code gaps in this round; see host checks and source anchors|
|59|Code chain passed (not verified on a device)|No known code gaps in this round; see host checks and source anchors|
|60|Code chain passed (not verified on a device)|No known code gaps in this round; see host checks and source anchors|
|61|Code chain passed (not verified on a device)|No known code gaps in this round; see host checks and source anchors|
|62|Failed|Switched to native uri.URI validation; not verified on a device (code chain passed)|
|63|Code chain passed (not verified on a device)|No known code gaps in this round; see host checks and source anchors|
|64|Failed|Registered certificate policies and certificate-hash authentication are missing|
|65|Failed|The registered certificate rejection chain is missing|
|66|Failed|Registered certificate existence checks and the actual client certificate chain are missing|
|67|Failed|Not all underlying Result containers are fully connected, so complete verification is not possible|

|Mocks involved|Whether they have been removed and replaced|Actual implementation|
|---|---|---|
|Old DeferredApiExecutor unified rejector|Replaced with the actual runtime; unfinished branches still fail explicitly, so this chunk fails|PublicRuntime/PublicHttp/PublicProtocol/PublicJose|
|Explicit responses simulation|User-specified explicit configuration is retained as required by the SPEC; no implicit success fallback is used|Exact matching of the complete URL|

The native MVVM/px-vp hook passed. The host check failed at the signed DC test; the test reused an HTTP payload and omitted the mandatory DC field response_mode=dc_api. Production code returned Invalid as specified, and the original AssertionError is retained in round_2_host.stderr. ES256/384/512 actual host cryptographic vectors and the signed HTTP chain passed; native execution on HarmonyOS has not been demonstrated.

Network evidence: all request URLs come from runtime input; the SPEC provides only the issuer.example default, with no actual service address for replay. GET JAR is recorded as network-evidence: unavailable (runtime input endpoint absent). POST JAR and response dispatch are recorded as network-evidence: unavailable (side-effecting); no requests were sent to external networks. Each request has a budget of 0/3; other requests were not skipped after exhausting a budget.

API output contains no layout calculations, so there are no unit candidates. The UI continues to use V2 @Trace, and source URLs have not been rewritten.
