[Chinese original](self-check.md) · [English document index](../../../../../../DOCUMENTS.en.md)

# chunk:g1c2 Self-check

Design output validation exit 0; has_issues=false. No build, dependency installation, device deployment, or device testing was performed.

## Self-check iterations

1. Established the foundation for ClaimPath and DCQL entities/validation; identified missing coverage for nullable JSON, default values, and the serializer's strict unknown-key behavior.
2. Compared against DCQL.kt and internal/Json.kt, added nullable normalization and the distinction between strict serializer behavior and lenient request parsing; identified some input arrays that were still directly aliased.
3. Added copies of input arrays, meta, and collection outputs, then checked the complete Scenario chain again: ApiExecutionBinding has no real executor installed, and the new data classes are not connected to public catalog numbers; the 44 Scenarios cannot pass overall. Passing the static hook cannot justify recording this as a success, so no commit was made, in accordance with coder Procedure 2.

|Scenario|Whether the self-check passed|Reason for failure|
|---|---|---|
| so-2 Scenario 1: Click a catalog entry to open real call details | No (the complete chain has not passed acceptance testing) | Existing detail/sample code is present, but this attempt has no device interaction evidence and does not treat its presence as overall success. |
| so-2 Scenario 2: Close the detail page when the entry lacks a number | No (the complete chain has not passed acceptance testing) | The complete public API/object conversion/protocol execution chain remains incomplete; metadata or fixed results were not used as substitutes. |
| so-2 Scenario 3: Generate editable samples based on parameter types | No (the complete chain has not passed acceptance testing) | Existing detail/sample code is present, but this attempt has no device interaction evidence and does not treat its presence as overall success. |
| so-2 Scenario 4: Click Run to execute real public logic | No (the complete chain has not passed acceptance testing) | The complete public API/object conversion/protocol execution chain remains incomplete; metadata or fixed results were not used as substitutes. |
| so-2 Scenario 5: Invalid input displays the actual parsing failure | No (the complete chain has not passed acceptance testing) | The complete public API/object conversion/protocol execution chain remains incomplete; metadata or fixed results were not used as substitutes. |
| so-2 Scenario 6: A blank format triggers real library validation | No (the complete chain has not passed acceptance testing) | The complete public API/object conversion/protocol execution chain remains incomplete; metadata or fixed results were not used as substitutes. |
| so-2 Scenario 7: A call exceeding the time limit displays an execution failure | No (the complete chain has not passed acceptance testing) | The complete public API/object conversion/protocol execution chain remains incomplete; metadata or fixed results were not used as substitutes. |
| so-2 Scenario 8: Destroying the detail page cancels an ongoing call | No (the complete chain has not passed acceptance testing) | The complete public API/object conversion/protocol execution chain remains incomplete; metadata or fixed results were not used as substitutes. |
| so-2 Scenario 9: Result references are available for subsequent real calls | No (the complete chain has not passed acceptance testing) | The complete public API/object conversion/protocol execution chain remains incomplete; metadata or fixed results were not used as substitutes. |
| so-2 Scenario 10: A nonexistent object reference fails immediately | No (the complete chain has not passed acceptance testing) | The complete public API/object conversion/protocol execution chain remains incomplete; metadata or fixed results were not used as substitutes. |
| so-2 Scenario 11: An object reference with a mismatched type fails | No (the complete chain has not passed acceptance testing) | The complete public API/object conversion/protocol execution chain remains incomplete; metadata or fixed results were not used as substitutes. |
| so-2 Scenario 12: Recursive input fails upon reaching the depth limit | No (the complete chain has not passed acceptance testing) | The complete public API/object conversion/protocol execution chain remains incomplete; metadata or fixed results were not used as substitutes. |
| so-2 Scenario 13: Concrete types and optional field construction | No (the complete chain has not passed acceptance testing) | The complete public API/object conversion/protocol execution chain remains incomplete; metadata or fixed results were not used as substitutes. |
| so-2 Scenario 14: Recursive conversion of collections, maps, and pairs | No (the complete chain has not passed acceptance testing) | The complete public API/object conversion/protocol execution chain remains incomplete; metadata or fixed results were not used as substitutes. |
| so-2 Scenario 15: Interface callbacks preserve actual return-value conversion | No (the complete chain has not passed acceptance testing) | The complete public API/object conversion/protocol execution chain remains incomplete; metadata or fixed results were not used as substitutes. |
| so-2 Scenario 16: Use mock responses matched by full URL | No (the complete chain has not passed acceptance testing) | The complete public API/object conversion/protocol execution chain remains incomplete; metadata or fixed results were not used as substitutes. |
| so-2 Scenario 17: Serialization factories return reusable references | No (the complete chain has not passed acceptance testing) | The complete public API/object conversion/protocol execution chain remains incomplete; metadata or fixed results were not used as substitutes. |
| so-2 Scenario 18: Nested queries complete a real serialization round trip | No (the complete chain has not passed acceptance testing) | The new underlying DCQL/ClaimPath implementation exists, but it is not connected to actual public bindings and cannot yet be triggered from the app. |
| so-2 Scenario 19: Nested queries fail on unknown credential references | No (the complete chain has not passed acceptance testing) | The new underlying DCQL/ClaimPath implementation exists, but it is not connected to actual public bindings and cannot yet be triggered from the app. |
| so-2 Scenario 20: Claim path operations preserve actual semantics | No (the complete chain has not passed acceptance testing) | The new underlying DCQL/ClaimPath implementation exists, but it is not connected to actual public bindings and cannot yet be triggered from the app. |
| so-2 Scenario 21: Negative claim indices display the actual failure | No (the complete chain has not passed acceptance testing) | The new underlying DCQL/ClaimPath implementation exists, but it is not connected to actual public bindings and cannot yet be triggered from the app. |
| so-2 Scenario 22: Digital credential queries preserve default semantics | No (the complete chain has not passed acceptance testing) | The new underlying DCQL/ClaimPath implementation exists, but it is not connected to actual public bindings and cannot yet be triggered from the app. |
| so-2 Scenario 23: Duplicate credential identifiers preserve validation failure | No (the complete chain has not passed acceptance testing) | The new underlying DCQL/ClaimPath implementation exists, but it is not connected to actual public bindings and cannot yet be triggered from the app. |
| so-2 Scenario 24: Transaction data undergoes real encoding/decoding and association | No (the complete chain has not passed acceptance testing) | The complete public API/object conversion/protocol execution chain remains incomplete; metadata or fixed results were not used as substitutes. |
| so-2 Scenario 25: Transactions fail when referencing unknown credentials | No (the complete chain has not passed acceptance testing) | The complete public API/object conversion/protocol execution chain remains incomplete; metadata or fixed results were not used as substitutes. |
| so-2 Scenario 26: Transactions fail when mixing credential formats | No (the complete chain has not passed acceptance testing) | The complete public API/object conversion/protocol execution chain remains incomplete; metadata or fixed results were not used as substitutes. |
| so-2 Scenario 27: Encryption and signing configurations construct real objects | No (the complete chain has not passed acceptance testing) | The complete public API/object conversion/protocol execution chain remains incomplete; metadata or fixed results were not used as substitutes. |
| so-2 Scenario 28: An empty encryption algorithm list triggers configuration failure | No (the complete chain has not passed acceptance testing) | The complete public API/object conversion/protocol execution chain remains incomplete; metadata or fixed results were not used as substitutes. |
| so-2 Scenario 29: Clock skew exceeding the upper limit causes configuration failure | No (the complete chain has not passed acceptance testing) | The complete public API/object conversion/protocol execution chain remains incomplete; metadata or fixed results were not used as substitutes. |
| so-2 Scenario 30: Fetch a signed request and complete real parsing | No (the complete chain has not passed acceptance testing) | The complete public API/object conversion/protocol execution chain remains incomplete; metadata or fixed results were not used as substitutes. |
| so-2 Scenario 31: Submit wallet data to obtain a signed request | No (the complete chain has not passed acceptance testing) | The complete public API/object conversion/protocol execution chain remains incomplete; metadata or fixed results were not used as substitutes. |
| so-2 Scenario 32: An invalid signature preserves actual protocol rejection | No (the complete chain has not passed acceptance testing) | The complete public API/object conversion/protocol execution chain remains incomplete; metadata or fixed results were not used as substitutes. |
| so-2 Scenario 33: Mutually exclusive request parameters prevent remote fetching | No (the complete chain has not passed acceptance testing) | The complete public API/object conversion/protocol execution chain remains incomplete; metadata or fixed results were not used as substitutes. |
| so-2 Scenario 34: Digital credential requests parse data successfully | No (the complete chain has not passed acceptance testing) | The complete public API/object conversion/protocol execution chain remains incomplete; metadata or fixed results were not used as substitutes. |
| so-2 Scenario 35: An unknown digital credential protocol produces actual rejection | No (the complete chain has not passed acceptance testing) | The complete public API/object conversion/protocol execution chain remains incomplete; metadata or fixed results were not used as substitutes. |
| so-2 Scenario 36: A query format unsupported by the wallet produces actual rejection | No (the complete chain has not passed acceptance testing) | The complete public API/object conversion/protocol execution chain remains incomplete; metadata or fixed results were not used as substitutes. |
| so-2 Scenario 37: Plaintext direct submission displays the actual acceptance result | No (the complete chain has not passed acceptance testing) | The complete public API/object conversion/protocol execution chain remains incomplete; metadata or fixed results were not used as substitutes. |
| so-2 Scenario 38: Direct submission displays the actual server rejection | No (the complete chain has not passed acceptance testing) | The complete public API/object conversion/protocol execution chain remains incomplete; metadata or fixed results were not used as substitutes. |
| so-2 Scenario 39: Encrypted direct submission preserves cryptographic behavior | No (the complete chain has not passed acceptance testing) | The complete public API/object conversion/protocol execution chain remains incomplete; metadata or fixed results were not used as substitutes. |
| so-2 Scenario 40: Query and fragment responses form real URLs | No (the complete chain has not passed acceptance testing) | The complete public API/object conversion/protocol execution chain remains incomplete; metadata or fixed results were not used as substitutes. |
| so-2 Scenario 41: Error dispatch preserves actual protocol payloads | No (the complete chain has not passed acceptance testing) | The complete public API/object conversion/protocol execution chain remains incomplete; metadata or fixed results were not used as substitutes. |
| so-2 Scenario 42: The digital credential channel actually assembles responses | No (the complete chain has not passed acceptance testing) | The complete public API/object conversion/protocol execution chain remains incomplete; metadata or fixed results were not used as substitutes. |
| so-2 Scenario 43: Client metadata determines a common encryption configuration | No (the complete chain has not passed acceptance testing) | The complete public API/object conversion/protocol execution chain remains incomplete; metadata or fixed results were not used as substitutes. |
| so-2 Scenario 44: Registration certificate policies preserve actual permission content | No (the complete chain has not passed acceptance testing) | The complete public API/object conversion/protocol execution chain remains incomplete; metadata or fixed results were not used as substitutes. |

|Mocks involved|Whether they have been removed and replaced|Actual implementation|
|---|---|---|
| ApiViewModel.ets:20 executor TODO and the not-integrated error at :29 | No, still incomplete; must not be committed as successful | No fabricated success executor was installed |

## Checks performed

check_mvvm --all：exit0，scanned32，view_files4，violations[]。
check_units --all：exit0，scanned32，gates0，findings[]。
stop_check_hook: exit0, MVVM + px/vp passed. git diff --check: exit0. These are static checks only and do not prove ArkTS compilation, device execution, public bindings, or cryptographic behavior.

## Network evidence

- network-evidence: request_uri GET unavailable (the complete URL is determined by the input; this attempt had no actual request instance; no address was guessed).
- network-evidence: request_uri POST unavailable (side-effecting; not sent).
- network-evidence: responseURI direct_post/direct_post.jwt unavailable (side-effecting; not sent).
- network-evidence: subsequent dependent requests unavailable (upstream request instance unavailable).

## Safe partial artifacts

Added to the working tree but not committed: features/presentationprotocol/src/main/ets/queries/ClaimPath.ets and Dcql.ets. The existing detail page, catalog, and missing-executor error are preserved; execution completion is not fabricated. Neither file has undergone compilation or device verification, so they cannot be treated as delivered functionality.
