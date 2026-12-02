[Chinese original](vp-stop-report.md) · [English document index](../../DOCUMENTS.en.md)

# VP migration shutdown record

VP was executed first in this run, using the hash-verified patched version of HomeTransPro G4 and the native DAG Runner.

The native node stopped at `logic.spec_pipeline`, with Runner status `waiting_external`. The host process has exited, and the coding node has not yet received a completion callback. The child session responsible for waiting for the coding results recorded the following error when the host exited.

`2026-11-27T14:46:08.050028Z ERROR codex_core::session: failed to record rollout items: thread 01a21d78-4b7b-7a82-bfd0-5c6dd6dc8d19 not found`

VCI has not yet been started. The Runner state, old project, and artifacts from this run have been retained for verification.

## Confirmed phase results

- The project architecture, page relationships, and module descriptions are complete.
- The official documentation check passed for 29 documents. UI capture reported `snapshot_app_data failed: eu.eudi.bench.openid4vp has no app data` during the snapshot stage. Runner recorded this stage as a soft failure.
- Both feature lists have been published in full. The new version of G4 verified the transition in Scenario 5 against the source page, target page, and triggering action; the transition diagnostic was 0.

## Token usage

- Total 46,636,401
- Cached input 45,573,760
- Uncached input 986,067
- Output 76,574

The statistics include the main session and its child sessions, totaling 12 sessions.
