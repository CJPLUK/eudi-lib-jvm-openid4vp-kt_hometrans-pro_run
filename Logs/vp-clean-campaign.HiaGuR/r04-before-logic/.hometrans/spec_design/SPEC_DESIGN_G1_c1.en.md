[Chinese original](SPEC_DESIGN_G1_c1.md) · [English document index](../../../../../DOCUMENTS.en.md)

# Catalog Search Spec Code Design

## Related UI

### UI operation sequence


### Related UI and file paths

| Related UI | Semantic description of related UI | File Path |
|---|---|---|
| MainPage | Displays the catalog title, description, search, total count, and filtered results; clicking an entry carries its ID to the call details page. | /vp-harmony-HiaGuR-r04/features/apiconsole/src/main/ets/pages/MainPage.ets |

## Related data

### Database Tables

Not applicable

### Preferences-Related Keys

| File | key | Type |
|---|---|---|
| catalog | search_query | String |

### Related data entities and file paths

| Data entity | Semantic description of the data entity | File Path |
|---|---|---|
| ApiCall | Defines call IDs, titles, signatures, sources, parameters and type metadata, and execution and cancellation interfaces; the current deferred executor explicitly rejects calls, and real protocol business logic has not yet been integrated. | /vp-harmony-HiaGuR-r04/features/apiconsole/src/main/ets/model/ApiCall.ets |
| Catalog | Merges metadata for all 1210 calls in the original shard order and looks up individual calls by ID; this file does not execute the protocol. | /vp-harmony-HiaGuR-r04/features/apiconsole/src/main/ets/model/Catalog.ets |

## Related logic

### Related logic modules and file paths

| Logic module name | Module semantic description | Logic file name | File semantic description | File Path |
|---|---|---|---|---|
| viewmodel | Manages catalog filtering, preference persistence, and call-details input, status, timeouts, and result delivery. | MainViewModel.ets | Reads search_query from the catalog preferences namespace, filters the catalog by title or ID without regard to case, updates the count, and saves the search criteria. | /vp-harmony-HiaGuR-r04/features/apiconsole/src/main/ets/viewmodel/MainViewModel.ets |
| model | Stores complete call metadata and execution interface definitions for catalog searches and detail assembly. | Catalog.ets | Merges metadata for all 1210 calls in the original shard order and looks up individual calls by ID; this file does not execute the protocol. | /vp-harmony-HiaGuR-r04/features/apiconsole/src/main/ets/model/Catalog.ets |
