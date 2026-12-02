[Chinese original](issues.md) · [English document index](../../../../../../DOCUMENTS.en.md)

# validation_failure

unitId: chunk:g1c2
spec: so-2
Self-check rounds: 3 (original limit; no additional rounds)
Status: Failed; no so-2 commit was created. safe partial remains uncommitted in the owned worktree.

## Incomplete Scenarios

1, 7–10, 12–26, 30–39, 41, 46–51, 58–67, totaling 47 items; see self_check_round_3.md for individual assessments.

## Substantive Defects

- Native bindings do not cover all 1210 public capabilities; only 19 kinds of DCQL/path data constructors/encoders and some value operations are connected.
- General public types, interface callbacks, and foundational conversions for JWK/clocks/randomness are not fully implemented.
- HTTP/DC API request parsing, real fetching/full-URL matching in simulations, JOSE signing/encryption/decryption, certificate/DID/attestation client trust, and origin/metadata/transaction/registration-certificate policies are still missing.
- Form/redirect/DC API response assembly and the encryption/error-mapping dispatch chain are still missing; fixed success/invalid results cannot serve as substitutes.
- The underlying real tasks are not all connected, so the cancellation and 30-second timeout chains cannot be fully demonstrated.

## Results of the Safe Portion

New native values, types, encoders, registered names, and runtime under features/apiconsole/src/main/ets/invocation; ApiCall.ets replaces the old universal TODO rejector with this runtime; ApiViewModel.ets adds silent handling of ordinary cancellation and prioritizes cause messages. No wiring surfaces were edited, no build/installation/device operations were performed, and no archived failed code was read.

## Evidence

self_check_round_1.md、self_check_round_2.md、self_check_round_3.md、progress.md、round_3_original_failure.txt、state_docs_used.md。
Passing the native MVVM/px-vp hook does not establish functional completeness. This failure must be recorded in the host's native ledger; it must not be merged directly or claimed as complete.
