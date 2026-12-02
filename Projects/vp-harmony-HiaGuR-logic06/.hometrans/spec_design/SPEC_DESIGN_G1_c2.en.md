[Chinese original](SPEC_DESIGN_G1_c2.md) · [English document index](../../../../DOCUMENTS.en.md)

# Real Public API Calls and Credential Protocol Execution Spec Code Design

## Related UI

### UI operation sequence


### Related UI and file paths

| Related UI | Semantic description of related UI | File Path |
|---|---|---|
| ApiPage | Displays the call title, signature, source, parameters, sample input, and run button, binds execution status and output, and releases the associated call when the page exits. | /vp-harmony-HiaGuR-logic06/features/apiconsole/src/main/ets/pages/ApiPage.ets |
| ApiRoutePage | Reads api_id from the product route and assembles the shared-library call details page and back callback; the deferred executor is currently injected, and real business logic awaits integration in a subsequent stage. | /vp-harmony-HiaGuR-logic06/products/apitest/src/main/ets/pages/ApiPage.ets |

## Related data

### Database Tables

Not applicable

### Preferences-Related Keys

Not applicable

### Related data entities and file paths

| Data entity | Semantic description of the data entity | File Path |
|---|---|---|
| ApiCall | Defines call IDs, titles, signatures, sources, parameters and type metadata, and execution and cancellation interfaces; the current deferred executor explicitly rejects calls, and real protocol business logic has not yet been integrated. | /vp-harmony-HiaGuR-logic06/features/apiconsole/src/main/ets/model/ApiCall.ets |

## Related logic

### Related logic modules and file paths

| Logic module name | Module semantic description | Logic file name | File semantic description | File Path |
|---|---|---|---|---|
| viewmodel | Manages catalog filtering, preference persistence, and call-details input, status, timeouts, and result delivery. | ApiViewModel.ets | Loads call metadata by ID and generates parameter samples; manages input, running status, output, failures, and the 30-second timeout; cancels the injected executor when leaving the page and prevents stale results from being written back. | /vp-harmony-HiaGuR-logic06/features/apiconsole/src/main/ets/viewmodel/ApiViewModel.ets |
| model | Stores complete call metadata and execution and cancellation interface definitions for catalog search and details assembly; the current deferred executor explicitly rejects calls, and the real public protocol implementation has not yet been integrated. | ApiCall.ets | Defines call IDs, titles, signatures, sources, parameters and type metadata, and execution and cancellation interfaces; the current deferred executor explicitly rejects calls, and real protocol business logic has not yet been integrated. | /vp-harmony-HiaGuR-logic06/features/apiconsole/src/main/ets/model/ApiCall.ets |
