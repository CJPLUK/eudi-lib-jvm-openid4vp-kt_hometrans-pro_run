[Chinese original](issues.md) · [English document index](../../../../../../DOCUMENTS.en.md)

# chunk:g1c2 attempt 2

type: validation_failure
unitId: chunk:g1c2

After three rounds of self-checks for this coder version, the complete public API call/protocol execution chain for 44 Scenarios remains incomplete; no commit is made, in accordance with Procedure 2. There is no new commit, no commit-info, and no claim of successful compilation, device acceptance, or protocol acceptance. The Runner/dispatch ledger was not modified.

## Exact unimplemented/unverified items

- Actual bindings for all 1210 public IDs and the public type graph are incomplete. ApiExecutionBinding still has no actual executor installed (ApiViewModel.ets:29 continues to report an explicit error); partial adaptations or catalog metadata must not be treated as successful results.
- The Runtime foundation already includes process references, recursion, and basic value conversion, but complete constructor defaults, interface callbacks, function references, Long precision, and Kotlin collection equivalence are not fully implemented; Scenarios 4 and 9–17 cannot be declared passed.
- Some IDs in 633–654 already have actual ClaimPath operation adapters and type factories, and the DCQL serializer performs actual decoding/encoding followed by decoding again; however, the 655 callback, 947 global registration, and complete application chain remain incomplete. Scenarios 18–23 are unverified.
- Validation of Base64URL transaction data, query references and matching credential formats is implemented. 43/44/45/54/61 is still disconnected from the full public API executor. Scenarios 24–26 are unverified.
- The configuration validation classes provide a partial foundation; the complete OpenId4VPConfig, key, and actual signing/encryption consumption chains are absent. Scenarios 27–29 do not form a complete end-to-end chain.
- The 244/245/420/421 factory, JWS algorithm/signature/trust/nonce/aud/client authentication, request decryption, and registration certificate policy do not form a complete implemented chain. Scenarios 30–36 and 43–44 fail.
- 409–411/439–443 response and error dispatch, actual vp_token/status encoding, ECDH/RSA JWE encryption, and verification that the ciphertext can be decrypted are all incomplete. Scenarios 37–42 fail. No fake encryption or preset protocol success is used as a substitute.
- Cause-first handling in details, ordinary cancellation/timeouts, and actual page interactions have not completed device acceptance in this attempt; the basic CallLifetime has not been wired into page tasks.
- See this attempt's freshly generated self-check.md for all 44 items; all unverified items are retained, with none skipped.

## Actual partial artifacts from this attempt (uncommitted)

Working tree /Volumes/AndroidDev/Projects/wt/vp-harmony-HiaGuR-r02/g1r0:
- common/runtimeservices/src/main/ets/transport/ProtocolHttpClient.ets: response inputs matched against exact complete URLs, actual platform HTTP and forms, a 30000ms deadline, and cancellation/release.
- common/runtimeservices/src/main/ets/cryptography/Base64Url.ets: actual Base64URL/UTF8 encoding/decoding.
- features/presentationprotocol/src/main/ets/requests/{TransactionData,ProtocolConfiguration}.ets: transaction/configuration foundations.
- features/apiworkbench/src/main/ets/execution/{RuntimeValues,ClaimPathBindings}.ets: process reference/conversion foundations and explicit adapters for path operations by ID.
- features/presentationprotocol/src/main/ets/queries/DcqlSerializer.ets: actual DCQL round-trip conversion.
- The ClaimPath/Dcql from attempt1 in this run are retained and used; their success evidence was not copied.
The actual hashes of the nine files from this run are in partial-files.json, and wiring requirements are in wiring.md (a failed attempt, which must not be treated as a delivered application).

## Actual checks

- stop_check_hook.ts exit 0 (MVVM/units) does not constitute compilation or protocol acceptance.
- git diff --check exit 0; new uncommitted files are not included in the diff patch, so this does not support a claim of complete verification.
- HEAD remains 62575a0fa12f1f8ead1662184ec4ef59cb29c13c. No stage/commit/build/ohpm/install/deploy was performed; the source and tools are read-only.
- state-docs not-applicable (no UI state changed in this attempt); gaps remain in platform API semantic evidence, and api-docs unavailable is explicitly recorded.

## HomeGraph evidence

- start | hmos | explore -p /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02 'ApiExecutionBinding ApiViewModel ApiDetailView' → features/apiworkbench/src/main/ets/viewmodel/ApiViewModel.ets:21, features/apiworkbench/src/main/ets/pages/ApiPage.ets:21; the Partial locator was read in full and checked against the working tree.
- code | hmos | impact -p /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02 -d 2 ApiExecutionBinding → ApiViewModel.ets:21、26、64、94。
- source anchors read: vpapp/src/main/kotlin/Runtime.kt:27, 55, 114, actual operations 630–655/947 in BenchBindings, openid4vp/.../AuthorizationRequestResolver.kt:115, Config.kt:217/406, internal/request/RequestAuthenticator.kt:107, internal/response/ResponseEncryption.kt:37.
- degraded: source-readonly reused the current-run Android index; no init/sync/index/unlock was performed; the working tree has no index.
