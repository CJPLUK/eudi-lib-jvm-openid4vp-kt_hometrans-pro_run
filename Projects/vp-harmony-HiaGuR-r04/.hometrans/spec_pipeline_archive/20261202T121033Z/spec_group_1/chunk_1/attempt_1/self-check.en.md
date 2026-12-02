[Chinese original](self-check.md) · [English document index](../../../../../../../../DOCUMENTS.en.md)

# chunk:g1c1 Scenario self-check (attempt 1)

|Scenario|Whether the self-check passed|Reason for failure|
|---|---|---|
|so-1 Scenario One: Initialize the complete catalog for the first time|Yes (source-path and static-data verification)|None. When the real catalog preferences lack the key, putSync writes an empty string and flushSync persists it; the 1210 entries across the catalog's 12 shards retain their order; the page title, description, buttons, and count are reused.|
|so-1 Scenario Two: Read back the original query after recreation|Yes (source-path verification)|None. The new VM reads search_query with an empty-string default and preserves the original text; caretPosition(query.length) runs after TextInput first appears.|
|so-1 Scenario Three: Save input and filter|Yes (source-path verification)|None. First putSync writes the original text and actually persists it, then a case-insensitive contains filter is applied to titles or numbers, preserving the order.|
|so-1 Scenario Four: No matches|Yes (source-path verification)|None. The real filter returns an empty array, the count is 0, and the search text is retained; no additional message content was added.|
|so-1 Scenario Five: Clear the query to restore all entries|Yes (source-path verification)|None. Saves an empty string; includes with an empty string matches all 1210 entries, reusing the complete catalog.|
|so-1 Scenario Six: Navigate through real entries|Yes (source-path verification)|None. Existing onOpenApi(api.id)→pages/ApiPage api_id→Catalog.find; the catalog's 5 fields match the real 12 bindings entry by entry (catalog-parity.json). No API is executed in advance.|
|so-1 Scenario Seven: Preserve the catalog on normal back navigation|Yes (source-path verification)|None. The VM initializes once; the still-existing page retains its original query/entries, without adding reads or protocol calls on return.|

|Mocks involved|Whether they have been removed and replaced|Actual implementation|
|---|---|---|
|No mocks in the catalog/filter/preferences paths involved in this chunk's 7 Scenarios|Not applicable|The native marker scan found no matches; the 5 fields of the catalog's 1210 entries were compared individually against the source 12 bindings and aggregation order, with no metadata substitutions; Preferences performs real reads and writes.|

- The Api executor still belongs to the subsequent so-2 protocol execution chain; this chunk completes only the catalog and metadata for entering details, without claiming that the executor has been implemented or protocol execution has passed.
- state_docs_used.md records the actual official documentation reads for this run; query/entries/persistenceError uses @ObservedV2+@Trace, vm uses @Local, and countLabel uses @Computed.
- No dimensions, layout calculations, API return numbers, URLs, or network requests were added. network-evidence: not-applicable (catalog browsing/search sends no network requests).
- The layout, all existing ids, resource references, labels, and route entry points remain unchanged; the page's direct model import was removed, and metadata types are exported through the VM boundary.
- Native design inspect/validate exit0 issue0; stop_check_hook actual exit0, MVVM and px/vp passed; git diff --check exit0.
- This self-check reports source-code and static-gate conclusions, without presenting them as compilation, device interaction, or protocol acceptance results; those are left to native B3 and subsequent real-device checks.
