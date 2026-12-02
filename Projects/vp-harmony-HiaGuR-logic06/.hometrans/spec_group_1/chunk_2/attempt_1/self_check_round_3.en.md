[Chinese original](self_check_round_3.md) · [English document index](../../../../../../DOCUMENTS.en.md)

# Self-check of all 67 Scenarios, round 3 (final)

Total self-check rounds: 3. This attempt failed and will not be committed. 20 Scenarios passed based only on code/pure-value evidence, and 47 Scenarios failed; builds and device checks are not performed by this worker.

|Scenario|Whether the self-check passed|Reason for failure|
|---|---|---|
|1 Display the actual public API call after selection|No|The catalog of 1210 entries remains complete, but actual execution dispatch for 1210 entries has not been fully implemented|
|2 Show the running state after submission and prevent duplicate submissions|Code/pure-value checks passed (not verified on a device)||
|3 Save a reference to the actual non-empty success result|Code/pure-value checks passed (not verified on a device)||
|4 Do not allocate a new reference for an empty success result|Code/pure-value checks passed (not verified on a device)||
|5 Recursively expand actual composite results|Code/pure-value checks passed (not verified on a device)||
|6 Display the actual error reason for an ordinary failure|Code/pure-value checks passed (not verified on a device)||
|7 Actually time out execution that exceeds thirty seconds|No|Without actual long-running tasks/network chains, it is impossible to demonstrate cancellation of underlying work when the 30-second deadline expires|
|8 Cancel the actual task when the call page is destroyed|No|Native task registration and protocol network/cryptographic operations have not been integrated into the cancellation chain|
|9 Perform an actual round trip for serialization samples|No|Only 19 DCQL/path encoders are available; encoders for other public types are still missing|
|10 Restore an actual compatible object from an existing reference|No|Only implemented native value types can be retrieved; not all public types have been implemented|
|11 Stop actual parameter conversion for an unknown reference|Code/pure-value checks passed (not verified on a device)||
|12 Preserve optional defaults when constructing concrete types|No|19 constructors have been implemented; coverage of all public concrete types and selection of the constructor with the fewest required parameters are missing|
|13 Use the actual specified result for interface callbacks|No|Actual generic interface callbacks, default callbacks, and execution for callback return types are missing|
|14 Convert basic parameters according to their actual types|No|Conversions for URI/URL, time, duration, clocks, secure random generators, JWK/JWKSet, Map/enums, and other types are incomplete|
|15 Use the actual network when no mock response is configured|No|The actual protocol chain for request parsing, client authentication, JOSE/certificates, negotiation/transactions/proofs/policies, or response dispatch is not implemented|
|16 Match addresses exactly for explicit mock responses|No|The actual protocol chain for request parsing, client authentication, JOSE/certificates, negotiation/transactions/proofs/policies, or response dispatch is not implemented|
|17 Parse actual fields from ordinary link requests|No|The actual protocol chain for request parsing, client authentication, JOSE/certificates, negotiation/transactions/proofs/policies, or response dispatch is not implemented|
|18 Successfully perform actual verification of inline signed requests|No|The actual protocol chain for request parsing, client authentication, JOSE/certificates, negotiation/transactions/proofs/policies, or response dispatch is not implemented|
|19 Use actual fetching for remote read requests|No|The actual protocol chain for request parsing, client authentication, JOSE/certificates, negotiation/transactions/proofs/policies, or response dispatch is not implemented|
|20 Use actual randomness and metadata for remote form requests|No|The actual protocol chain for request parsing, client authentication, JOSE/certificates, negotiation/transactions/proofs/policies, or response dispatch is not implemented|
|21 Successfully parse digital credentials through the ordinary channel|No|The actual protocol chain for request parsing, client authentication, JOSE/certificates, negotiation/transactions/proofs/policies, or response dispatch is not implemented|
|22 Successfully verify digital credentials through the signed channel|No|The actual protocol chain for request parsing, client authentication, JOSE/certificates, negotiation/transactions/proofs/policies, or response dispatch is not implemented|
|23 Select digital credential multiple signatures according to policy|No|The actual protocol chain for request parsing, client authentication, JOSE/certificates, negotiation/transactions/proofs/policies, or response dispatch is not implemented|
|24 Display an invalid parsed object for an invalid signature|No|The actual protocol chain for request parsing, client authentication, JOSE/certificates, negotiation/transactions/proofs/policies, or response dispatch is not implemented|
|25 Reject digital credentials with a mismatched origin|No|The actual protocol chain for request parsing, client authentication, JOSE/certificates, negotiation/transactions/proofs/policies, or response dispatch is not implemented|
|26 Authenticate the actual client identity according to its prefix|No|The actual protocol chain for request parsing, client authentication, JOSE/certificates, negotiation/transactions/proofs/policies, or response dispatch is not implemented|
|27 Preserve actual fields and defaults when constructing queries|Code/pure-value checks passed (not verified on a device)||
|28 Perform actual claim path concatenation and containment checks|Code/pure-value checks passed (not verified on a device)||
|29 Perform actual serialization of claim path samples|Code/pure-value checks passed (not verified on a device)||
|30 Dispatch an acceptance response form through the actual service|No|The actual protocol chain for request parsing, client authentication, JOSE/certificates, negotiation/transactions/proofs/policies, or response dispatch is not implemented|
|31 Dispatch a rejection response form through the actual service|No|The actual protocol chain for request parsing, client authentication, JOSE/certificates, negotiation/transactions/proofs/policies, or response dispatch is not implemented|
|32 Dispatch actual access denial for negative consent|No|The actual protocol chain for request parsing, client authentication, JOSE/certificates, negotiation/transactions/proofs/policies, or response dispatch is not implemented|
|33 Actually encode the destination address for redirect responses|No|The actual protocol chain for request parsing, client authentication, JOSE/certificates, negotiation/transactions/proofs/policies, or response dispatch is not implemented|
|34 Assemble an actual presentation for digital credential responses|No|The actual protocol chain for request parsing, client authentication, JOSE/certificates, negotiation/transactions/proofs/policies, or response dispatch is not implemented|
|35 Use actual key operations for encrypted responses|No|The actual protocol chain for request parsing, client authentication, JOSE/certificates, negotiation/transactions/proofs/policies, or response dispatch is not implemented|
|36 Preserve actual protocol mappings for authorization errors|No|The actual protocol chain for request parsing, client authentication, JOSE/certificates, negotiation/transactions/proofs/policies, or response dispatch is not implemented|
|37 Select the actual compatible intersection for client metadata|No|The actual protocol chain for request parsing, client authentication, JOSE/certificates, negotiation/transactions/proofs/policies, or response dispatch is not implemented|
|38 Parse transaction and proof data according to their actual structures|No|The actual protocol chain for request parsing, client authentication, JOSE/certificates, negotiation/transactions/proofs/policies, or response dispatch is not implemented|
|39 Preserve actual capabilities in configuration and public values|No|Scope and some DCQL value operations are implemented; configuration, all constants/enums/cryptographic capabilities/hash behavior are not fully covered|
|40 Close immediately if no call ID is provided|Code/pure-value checks passed (not verified on a device)||
|41 Save a reference to an empty object returned by a serialization factory|No|Implemented types can return actual encoders; not all public factories are covered yet|
|42 Fail execution when the input is not an object|Code/pure-value checks passed (not verified on a device)||
|43 Actually fail for an incompatible reference type|Code/pure-value checks passed (not verified on a device)||
|44 Fail conversion for an unknown concrete public type|Code/pure-value checks passed (not verified on a device)||
|45 Fail conversion when actual nesting reaches the limit|Code/pure-value checks passed (not verified on a device)||
|46 Fail conversion when an interface has no usable content|No|The actual interface types/content requirements and call chains are missing|
|47 Fail when a mock response lacks a complete address|No|The explicit responses client and complete address matching are not implemented yet|
|48 Actually reject an unknown digital credential protocol|No|The actual protocol chain for request parsing, client authentication, JOSE/certificates, negotiation/transactions/proofs/policies, or response dispatch is not implemented|
|49 Digital credential payload shape mismatch|No|The actual protocol chain for request parsing, client authentication, JOSE/certificates, negotiation/transactions/proofs/policies, or response dispatch is not implemented|
|50 Reject a multiple-signature request under the default policy|No|The actual protocol chain for request parsing, client authentication, JOSE/certificates, negotiation/transactions/proofs/policies, or response dispatch is not implemented|
|51 Signed digital credential has no expected origin|No|The actual protocol chain for request parsing, client authentication, JOSE/certificates, negotiation/transactions/proofs/policies, or response dispatch is not implemented|
|52 Actually fail construction for duplicate credential IDs|Code/pure-value checks passed (not verified on a device)||
|53 Actually fail construction for an unknown query reference|Code/pure-value checks passed (not verified on a device)||
|54 Fail construction for an empty credential query list|Code/pure-value checks passed (not verified on a device)||
|55 Fail for an invalid query or claim ID|Code/pure-value checks passed (not verified on a device)||
|56 Fail construction for a negative claim path index|Code/pure-value checks passed (not verified on a device)||
|57 Fail construction for an invalid claim matching value|Code/pure-value checks passed (not verified on a device)||
|58 Produce an invalid object when a request lacks a nonce|No|The actual protocol chain for request parsing, client authentication, JOSE/certificates, negotiation/transactions/proofs/policies, or response dispatch is not implemented|
|59 Reject a request with two query sources|No|The actual protocol chain for request parsing, client authentication, JOSE/certificates, negotiation/transactions/proofs/policies, or response dispatch is not implemented|
|60 Reject a request with no query source|No|The actual protocol chain for request parsing, client authentication, JOSE/certificates, negotiation/transactions/proofs/policies, or response dispatch is not implemented|
|61 The actual request format is not supported by the configuration|No|The actual protocol chain for request parsing, client authentication, JOSE/certificates, negotiation/transactions/proofs/policies, or response dispatch is not implemented|
|62 Invalid redirect content from the actual service|No|The actual protocol chain for request parsing, client authentication, JOSE/certificates, negotiation/transactions/proofs/policies, or response dispatch is not implemented|
|63 Key agreement response lacks actual parameters|No|The actual protocol chain for request parsing, client authentication, JOSE/certificates, negotiation/transactions/proofs/policies, or response dispatch is not implemented|
|64 Actually grant authorization under the registered certificate policy|No|The actual protocol chain for request parsing, client authentication, JOSE/certificates, negotiation/transactions/proofs/policies, or response dispatch is not implemented|
|65 Actually deny authorization under the registered certificate policy|No|The actual protocol chain for request parsing, client authentication, JOSE/certificates, negotiation/transactions/proofs/policies, or response dispatch is not implemented|
|66 Produce an invalid object when the registered certificate is missing|No|The actual protocol chain for request parsing, client authentication, JOSE/certificates, negotiation/transactions/proofs/policies, or response dispatch is not implemented|
|67 A failure result container cannot become a success object|No|The object table rejects failure containers, but the bindings for generating/unwrapping actual public Result objects and the error propagation chain are incomplete|

|Mocks involved|Whether they have been removed and replaced|Actual implementation|
|---|---|---|
|Unified deferred rejection executor TODO|Partially replaced; the full chain is not complete yet|PublicRuntime performs actual type/reference/DCQL/path operations through existing execution entry points and explicitly reports errors for unsupported operations; it cannot pass the completeness gate|
|Explicit responses|Not implemented, and no network behavior is faked|This is an explicit testing feature required by the SPEC; its absence has been marked as a failure|

## Actual fixes and original failures
1. After round 1: JSON primitive type validation, nonempty Format validation, value-class text, per-item Scope operations, and DCQL decomposition.
2. After round 2: fixed path components incorrectly entering generic decomposition; strictly rejected unknown JSON keys; used all source-registered names to distinguish unknown types from unimplemented types; added DCQL and Claims factories.
3. The pure-value test in round 3 initially failed (round_3_original_failure.txt) because the test incorrectly required Any to handle $type. Any in Android Runtime.kt returns JsonElement unchanged, so only the test's expected type was corrected to VPConfiguration; the check then passed. The implementation was not modified to accommodate the test.
4. Native stop_check_hook.ts: MVVM + px/vp unit checks passed. No build/compilation/dependency installation/device calls were performed.

## Network validation
network-evidence: unavailable (request_uri GET: no complete runtime request address was provided, and the actual retrieval chain is not implemented; no fabricated URLs/parameters)
network-evidence: unavailable (side-effecting: request_uri POST form/wallet metadata requests were not sent)
network-evidence: unavailable (side-effecting: response_uri direct_post success/rejection/error dispatches were not sent)
network-evidence: unavailable (upstream request retrieval unavailable: remote key/certificate dependency chain)
The SPEC provides no fixed, complete address for replay, so no endpoints were guessed and no three-request budget was spent on nonexistent targets.

## Basis for stopping
Under the original coder Procedure 2: implementation and validation defects remain unresolved after three rounds of full-Scenario self-checks, so do not commit; write issues.md and return failure for the host to handle under the native retry and ledger rules. The work is incomplete because specific business backends are missing, not because of context/time/documentation budgets.
