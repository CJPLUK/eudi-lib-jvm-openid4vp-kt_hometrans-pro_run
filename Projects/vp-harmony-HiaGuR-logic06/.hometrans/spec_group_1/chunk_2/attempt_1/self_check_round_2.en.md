[Chinese original](self_check_round_2.md) · [English document index](../../../../../../DOCUMENTS.en.md)

# Self-check of all 67 Scenarios, round 2

|Scenario|Whether the self-check passed|Reason for failure|
|---|---|---|
|1 Display the actual public API call after selection|No|The catalog data is complete, but bindings for actual execution of all 1210 entries have not been implemented|
|2 Show the running state after submission and prevent duplicate submissions|Code/pure-value checks passed (not verified on a device)||
|3 Save a reference to the actual non-empty success result|Code/pure-value checks passed (not verified on a device)||
|4 Do not allocate a new reference for an empty success result|Code/pure-value checks passed (not verified on a device)||
|5 Recursively expand actual composite results|Code/pure-value checks passed (not verified on a device)||
|6 Display the actual error reason for an ordinary failure|Code/pure-value checks passed (not verified on a device)||
|7 Actually time out execution that exceeds thirty seconds|No|The current synchronization primitives do not cover actual long-running tasks or cancellation of their underlying work|
|8 Cancel the actual task when the call page is destroyed|No|There is no cancellation chain for actual asynchronous protocol tasks yet|
|9 Perform an actual round trip for serialization samples|No|Only 19 DCQL/path encoders are available; other public serializers are missing|
|10 Restore an actual compatible object from an existing reference|No|Only implemented native values can be restored compatibly; not all public types are covered|
|11 Stop actual parameter conversion for an unknown reference|Code/pure-value checks passed (not verified on a device)||
|12 Preserve optional defaults when constructing concrete types|No|Concrete type registration covers only 19 types; selection of the constructor with the fewest required parameters is incomplete|
|13 Use the actual specified result for interface callbacks|No|Interface callbacks and default callbacks have not been implemented|
|14 Convert basic parameters according to their actual types|No|Conversions for addresses, clocks, secure random generators, JWKs, and generic containers/enums are incomplete|
|15 Use the actual network when no mock response is configured|No|The actual protocol request/client authentication/cryptography/response dispatch chain has not been implemented and cannot be replaced by basic type operations|
|16 Match addresses exactly for explicit mock responses|No|The actual protocol request/client authentication/cryptography/response dispatch chain has not been implemented and cannot be replaced by basic type operations|
|17 Parse actual fields from ordinary link requests|No|The actual protocol request/client authentication/cryptography/response dispatch chain has not been implemented and cannot be replaced by basic type operations|
|18 Successfully perform actual verification of inline signed requests|No|The actual protocol request/client authentication/cryptography/response dispatch chain has not been implemented and cannot be replaced by basic type operations|
|19 Use actual fetching for remote read requests|No|The actual protocol request/client authentication/cryptography/response dispatch chain has not been implemented and cannot be replaced by basic type operations|
|20 Use actual randomness and metadata for remote form requests|No|The actual protocol request/client authentication/cryptography/response dispatch chain has not been implemented and cannot be replaced by basic type operations|
|21 Successfully parse digital credentials through the ordinary channel|No|The actual protocol request/client authentication/cryptography/response dispatch chain has not been implemented and cannot be replaced by basic type operations|
|22 Successfully verify digital credentials through the signed channel|No|The actual protocol request/client authentication/cryptography/response dispatch chain has not been implemented and cannot be replaced by basic type operations|
|23 Select digital credential multiple signatures according to policy|No|The actual protocol request/client authentication/cryptography/response dispatch chain has not been implemented and cannot be replaced by basic type operations|
|24 Display an invalid parsed object for an invalid signature|No|The actual protocol request/client authentication/cryptography/response dispatch chain has not been implemented and cannot be replaced by basic type operations|
|25 Reject digital credentials with a mismatched origin|No|The actual protocol request/client authentication/cryptography/response dispatch chain has not been implemented and cannot be replaced by basic type operations|
|26 Authenticate the actual client identity according to its prefix|No|The actual protocol request/client authentication/cryptography/response dispatch chain has not been implemented and cannot be replaced by basic type operations|
|27 Preserve actual fields and defaults when constructing queries|No|DCQL fields and invariants have been implemented, but bindings for public factories/all properties are incomplete|
|28 Perform actual claim path concatenation and containment checks|Code/pure-value checks passed (not verified on a device)||
|29 Perform actual serialization of claim path samples|Code/pure-value checks passed (not verified on a device)||
|30 Dispatch an acceptance response form through the actual service|No|The actual protocol request/client authentication/cryptography/response dispatch chain has not been implemented and cannot be replaced by basic type operations|
|31 Dispatch a rejection response form through the actual service|No|The actual protocol request/client authentication/cryptography/response dispatch chain has not been implemented and cannot be replaced by basic type operations|
|32 Dispatch actual access denial for negative consent|No|The actual protocol request/client authentication/cryptography/response dispatch chain has not been implemented and cannot be replaced by basic type operations|
|33 Actually encode the destination address for redirect responses|No|The actual protocol request/client authentication/cryptography/response dispatch chain has not been implemented and cannot be replaced by basic type operations|
|34 Assemble an actual presentation for digital credential responses|No|The actual protocol request/client authentication/cryptography/response dispatch chain has not been implemented and cannot be replaced by basic type operations|
|35 Use actual key operations for encrypted responses|No|The actual protocol request/client authentication/cryptography/response dispatch chain has not been implemented and cannot be replaced by basic type operations|
|36 Preserve actual protocol mappings for authorization errors|No|The actual protocol request/client authentication/cryptography/response dispatch chain has not been implemented and cannot be replaced by basic type operations|
|37 Select the actual compatible intersection for client metadata|No|The actual protocol request/client authentication/cryptography/response dispatch chain has not been implemented and cannot be replaced by basic type operations|
|38 Parse transaction and proof data according to their actual structures|No|The actual protocol request/client authentication/cryptography/response dispatch chain has not been implemented and cannot be replaced by basic type operations|
|39 Preserve actual capabilities in configuration and public values|No|Public operations for all configurations, enums, hashes, and constants have not been implemented|
|40 Close immediately if no call ID is provided|Code/pure-value checks passed (not verified on a device)||
|41 Save a reference to an empty object returned by a serialization factory|No|Only implemented types can return actual serializers|
|42 Fail execution when the input is not an object|Code/pure-value checks passed (not verified on a device)||
|43 Actually fail for an incompatible reference type|Code/pure-value checks passed (not verified on a device)||
|44 Fail conversion for an unknown concrete public type|Code/pure-value checks passed (not verified on a device)||
|45 Fail conversion when actual nesting reaches the limit|Code/pure-value checks passed (not verified on a device)||
|46 Fail conversion when an interface has no usable content|No|Interface content requirements have not been implemented according to actual interface registrations|
|47 Fail when a mock response lacks a complete address|No|The actual HTTP client has not been integrated yet|
|48 Actually reject an unknown digital credential protocol|No|The actual protocol request/client authentication/cryptography/response dispatch chain has not been implemented and cannot be replaced by basic type operations|
|49 Digital credential payload shape mismatch|No|The actual protocol request/client authentication/cryptography/response dispatch chain has not been implemented and cannot be replaced by basic type operations|
|50 Reject a multiple-signature request under the default policy|No|The actual protocol request/client authentication/cryptography/response dispatch chain has not been implemented and cannot be replaced by basic type operations|
|51 Signed digital credential has no expected origin|No|The actual protocol request/client authentication/cryptography/response dispatch chain has not been implemented and cannot be replaced by basic type operations|
|52 Actually fail construction for duplicate credential IDs|Code/pure-value checks passed (not verified on a device)||
|53 Actually fail construction for an unknown query reference|Code/pure-value checks passed (not verified on a device)||
|54 Fail construction for an empty credential query list|Code/pure-value checks passed (not verified on a device)||
|55 Fail for an invalid query or claim ID|Code/pure-value checks passed (not verified on a device)||
|56 Fail construction for a negative claim path index|Code/pure-value checks passed (not verified on a device)||
|57 Fail construction for an invalid claim matching value|Code/pure-value checks passed (not verified on a device)||
|58 Produce an invalid object when a request lacks a nonce|No|The actual protocol request/client authentication/cryptography/response dispatch chain has not been implemented and cannot be replaced by basic type operations|
|59 Reject a request with two query sources|No|The actual protocol request/client authentication/cryptography/response dispatch chain has not been implemented and cannot be replaced by basic type operations|
|60 Reject a request with no query source|No|The actual protocol request/client authentication/cryptography/response dispatch chain has not been implemented and cannot be replaced by basic type operations|
|61 The actual request format is not supported by the configuration|No|The actual protocol request/client authentication/cryptography/response dispatch chain has not been implemented and cannot be replaced by basic type operations|
|62 Invalid redirect content from the actual service|No|The actual protocol request/client authentication/cryptography/response dispatch chain has not been implemented and cannot be replaced by basic type operations|
|63 Key agreement response lacks actual parameters|No|The actual protocol request/client authentication/cryptography/response dispatch chain has not been implemented and cannot be replaced by basic type operations|
|64 Actually grant authorization under the registered certificate policy|No|The actual protocol request/client authentication/cryptography/response dispatch chain has not been implemented and cannot be replaced by basic type operations|
|65 Actually deny authorization under the registered certificate policy|No|The actual protocol request/client authentication/cryptography/response dispatch chain has not been implemented and cannot be replaced by basic type operations|
|66 Produce an invalid object when the registered certificate is missing|No|The actual protocol request/client authentication/cryptography/response dispatch chain has not been implemented and cannot be replaced by basic type operations|
|67 A failure result container cannot become a success object|Code/pure-value checks passed (not verified on a device)||

|Mocks involved|Whether they have been removed and replaced|Actual implementation|
|---|---|---|
|ApiCall.DeferredApiExecutor blanket-rejection TODO|Partially replaced; not yet complete|Integrated actual values and DCQL/path operations from PublicRuntime; the rest explicitly report missing functionality without pretending to succeed|

Validation: pure-value Node behavior checks passed (using a copy of the actual code, with only file extension differences removed and no platform API substitutes). Builds were prohibited; no compiler, installation, or device was used.
The conclusion for round 2 remains a failure. Actual corrections: strict validation of unknown JSON keys and types, Format and path constraints, actual Scope operations, prioritized dispatch for path components, distinction between unknown and unimplemented using the complete registered type names, and native construction through public DCQL factories. Missing: requests/responses/JOSE/client authentication and complete bindings remain substantively unimplemented.
network-evidence: unavailable (the runtime address for request_uri GET has not yet been provided through call input, and the parsing chain has not been implemented; no URL was fabricated)
network-evidence: unavailable (side-effecting: remote request_uri POST)
network-evidence: unavailable (side-effecting: response_uri direct_post success/rejection/error dispatch)
network-evidence: unavailable (upstream request fetching unavailable: remote JWK/key/certificate dependency chain)
