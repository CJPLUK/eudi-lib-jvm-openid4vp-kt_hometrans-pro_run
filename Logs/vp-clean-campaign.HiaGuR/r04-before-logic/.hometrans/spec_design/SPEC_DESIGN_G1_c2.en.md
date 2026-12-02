[Chinese original](SPEC_DESIGN_G1_c2.md) · [English document index](../../../../../DOCUMENTS.en.md)

# Real Public API Calls and Credential Protocol Execution Spec Code Design

## Related UI

### UI operation sequence


### Related UI and file paths

| Related UI | Semantic description of related UI | File Path |
|---|---|---|
| ApiPage | Displays the call title, signature, source, parameters, sample input, and run button, binds execution status and output, and releases the associated call when the page exits. | /vp-harmony-HiaGuR-r04/features/apiconsole/src/main/ets/pages/ApiPage.ets |

## Related data

### Database Tables

Not applicable

### Preferences-Related Keys

Not applicable

### Related data entities and file paths

| Data entity | Semantic description of the data entity | File Path |
|---|---|---|
| ApiCall | Defines call IDs, titles, signatures, sources, parameters and type metadata, and execution and cancellation interfaces; the current deferred executor explicitly rejects calls, and real protocol business logic has not yet been integrated. | /vp-harmony-HiaGuR-r04/features/apiconsole/src/main/ets/model/ApiCall.ets |

## Related logic

### Related logic modules and file paths

| Logic module name | Module semantic description | Logic file name | File semantic description | File Path |
|---|---|---|---|---|
| invocation | After the run button is clicked, parse JSON and invoke the real public protocol API through the static type bindings registered in the catalog; support constructor parameter defaults, concrete types, callbacks, and existing object references, and display the return value or actual exception after asynchronous execution lasting at most 30 seconds; serializers support encoding and round-trip results. | ApiViewModel.ets | Loads call metadata by ID and generates parameter samples; manages input, running status, output, failures, and the 30-second timeout; cancels the injected executor when leaving the page and prevents stale results from being written back. | /vp-harmony-HiaGuR-r04/features/apiconsole/src/main/ets/viewmodel/ApiViewModel.ets |
| invocation | After the run button is clicked, parse JSON and invoke the real public protocol API through the static type bindings registered in the catalog; support constructor parameter defaults, concrete types, callbacks, and existing object references, and display the return value or actual exception after asynchronous execution lasting at most 30 seconds; serializers support encoding and round-trip results. | ApiCall.ets | Defines call IDs, titles, signatures, sources, parameters and type metadata, and execution and cancellation interfaces; the current deferred executor explicitly rejects calls, and real protocol business logic has not yet been integrated. | /vp-harmony-HiaGuR-r04/features/apiconsole/src/main/ets/model/ApiCall.ets |
| catalog | On entering the catalog, display all publicly callable items with accurate identifiers, signatures, and source information; filter by type, method, and identifier, display the total and current counts, and pass api_id when an item is clicked to open its corresponding call details. | Catalog.ets | Merges metadata for all 1210 calls in the original shard order and looks up individual calls by ID; this file does not execute the protocol. | /vp-harmony-HiaGuR-r04/features/apiconsole/src/main/ets/model/Catalog.ets |
