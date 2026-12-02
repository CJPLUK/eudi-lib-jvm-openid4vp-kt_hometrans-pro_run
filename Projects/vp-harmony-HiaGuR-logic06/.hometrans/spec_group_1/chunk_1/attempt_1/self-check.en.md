[Chinese original](self-check.md) · [English document index](../../../../../../DOCUMENTS.en.md)

# chunk:g1c1 self-check round 1

|Scenario|Whether the self-check passed|Reason for failure|
|---|---|---|
|so-1 Scenario One: Initial Catalog|Passed (code chain inspection)|The branch for a missing hasSync key uses putSync with an empty string + flush; all 12 shards contain 1210 entries/1210 unique IDs, exactly matching the 5 metadata fields in the source; title and description resources match the SPEC.|
|so-1 Scenario Two: Restore After Recreation|Passed (code chain inspection)|The new VM synchronously reads the original text through getSync; filter preserves order and does not trim; after TextInput mounts, the controller moves the cursor to query.length; no public API call is initiated.|
|so-1 Scenario Three: Immediate Updates on Input|Passed (code chain inspection)|onChange→updateQuery→query/entries assignment and putSync of the original text/flush; Trace+Computed update the count on the next frame; case matching is checked against metadata samples.|
|so-1 Scenario Four: No matches|Passed (code chain inspection)|Original spaces/nonexistent text are preserved, and filter returns 0; there is no empty-result message or additional call.|
|so-1 Scenario Five: Clear|Passed (code chain inspection)|Empty-string includes matches all 1210 entries; the empty string is saved; the original Catalog order is preserved.|
|so-1 Scenario Six: Click to Open the Corresponding Call|Passed (code chain inspection)|api.id→onOpenApi→router params api_id→product ApiRoutePage→ApiViewModel Catalog.find exact id; the title/signature/source/parameter types are displayed from that entry; page creation does not run the executor.|
|so-1 Scenario Seven: Preserve State on Return|Passed (code chain inspection)|The surviving vm is retained; there is no reread in onPageShow; the initialize idempotency guard prevents repeated initialization; returning does not trigger execution.|

|Mocks involved|Whether they have been removed and replaced|Actual implementation|
|---|---|---|
|No mock markers in the catalog browsing/search/saving chain|Not applicable|Catalog0..11 is real public binding metadata from the source, not a mock; Preferences uses real platform persistence.|
|ApiPage DeferredApiExecutor|No execution in this chunk's browsing/search/metadata-entry chain|Real execution belongs to so-2; this chunk does not call execute, hide its absence, or claim that the protocol has been implemented.|

## Actual Corrections and Scope of Round 1
This self-check round found no new logic failures, so round 2/3 was not performed. Actual corrections before entering the self-check: added cursor positioning at the end; made initialization of the retained VM idempotent; handled flush Promise rejections; made the page depend only on the VM catalog projection and removed direct model imports. No so-1 Scenario code remains incomplete; device testing, cross-process persistence testing, and compilation were not performed (the original workflow assigns these to B3/subsequent verification, and the coder is prohibited from building/probing devices); static checks are not described as runtime verification.

## Raw Verification
- Metadata: 1210 items/1210 unique IDs; 5 fields match the 12 BenchBindings field by field and in order; see catalog-verification.json.
- Empty string 1210, CLIENT 201, openid4vp_1 322, double space 0, NO_MATCH_zzzz 0.
- Native stop_check_hook.ts: MVVM + px/vp unit checks passed; git diff --check exited with 0.
- No new API layout calculations; no check_units candidates, and no mixed px/vp usage.
- URLs are not involved; browsing, searching, restoring, and opening catalog details involve no network exchanges.
- network-evidence: not-applicable (so-1 performs no request and no response decoding; no probes sent)。
- The documentation budget omitted rereading the existing hasSync semantics and unchanged router.pushUrl semantics; state_docs_used.md accurately marks them as unavailable; this does not block the chunk.
