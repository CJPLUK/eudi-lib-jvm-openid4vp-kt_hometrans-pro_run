[Chinese original](issues.md) · [English document index](../../../../../../DOCUMENTS.en.md)

# validation_failure

unitId: chunk:g1c2
attempt: 2
spec: so-2
self-check iterations: 3 (native limit; no fourth iteration)
commit: none

Unfinished scenarios: 1,9,10,12,13,14,20,22,23,26,32,33,35,36,37,39,41,45,64,65,66,67 (22/67).

- Scenario 1: The 1210 numbered directory mapping exists, but the implementation of all public behavior/constants/special factories has not been fully verified
- Scenario 9: Custom/inline/default serialization rules for some public types are not fully covered yet
- Scenario 10: Compatibility and actual object reconstruction for all public objects/interfaces/cryptographic types are not fully covered
- Scenario 12: 96 data-carrier classes are registered; not all public constructor overloads, factories, and inheritance relationships are fully connected
- Scenario 13: Source callbackOr defaults and some interfaces are implemented; certificate/key return types and all callbacks are not fully connected
- Scenario 14: Basic time/secure randomness/JWK/container support has been added; X509/PublicKey and full 64-bit Long semantics are missing
- Scenario 20: POST forms/metadata/secure randomness are available; ephemeral keys and the JWE decryption chain are not implemented
- Scenario 22: The signing chain is complete only for preregistered identities; authentication for other valid prefixes is not implemented
- Scenario 23: Multisignature policy selection is available; trust for all identities and header extension rules are incomplete
- Scenario 26: X509 chain/SAN/leaf certificate hash, DID resolution, and VerifierAttestation trust are missing
- Scenario 32: Ordinary negative consent payloads pass; encrypted consent is incomplete
- Scenario 33: Ordinary query/fragment modes are implemented; JWT modes do not yet support JWE
- Scenario 35: ECDH/RSA JWE response encryption is not implemented
- Scenario 36: Encryption error handling is incomplete; InvalidClientIdPrefix maps to invalid_request as in the source, which conflicts with this SPEC's explicit requirement to use invalid_client for prefix errors
- Scenario 37: Format/method/algorithm and structured public-key filtering are implemented; complete public-key usability checks and the JWE chain are missing
- Scenario 39: Configuration/defaults and some constraints are implemented; all public value behavior/exact hashing/overloads are incomplete
- Scenario 41: Implemented factories can retain serializer references; not all public serialization factories are complete
- Scenario 45: Increments at both the typed construct and convert levels may reach the limit earlier than the source's 16-level boundary; full consistency has not been demonstrated
- Scenario 64: Registered certificate policies and actual certificate-hash client authentication are missing
- Scenario 65: The chain for registered certificate authorization rejection and dispatch details is missing
- Scenario 66: Registered certificate existence/uniqueness checks and the actual certificate identity chain are missing
- Scenario 67: Failure containers throw before store, but not all public Result return paths are fully connected

Safe partial code remains uncommitted in the owned worktree. Preserve so-1 commit 3504bfd. Do not merge or treat the partial result as a completed spec.

Implemented scope (native build/device not verified): 96 source data-carrier schemas and reviewed defaults/invariants; primitive/container/callback input paths; real HTTP lifecycle/cancellation and exact explicit responses; unsigned and preregistered signed request chains; metadata/transaction/verifier data; unencrypted response post/redirect/DC chains.

Original AssertionErrors are preserved. A report-writing command also failed with SyntaxError: Non-UTF-8 code starting with byte 0xe5 in stdin on line 4; no reports were written by that failed command. This Node report write records that raw tooling failure.

Coder Procedure 2 applies: validation_failure, no so-2 commit; native content retry is exhausted. No state or dispatch ledger writes by this worker.
