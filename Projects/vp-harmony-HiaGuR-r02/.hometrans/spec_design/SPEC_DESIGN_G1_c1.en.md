[Chinese original](SPEC_DESIGN_G1_c1.md) · [English document index](../../../../DOCUMENTS.en.md)

# Public API Catalog and Search Spec Coding Design

## Related UI

### UI operation sequence


### Related UI and file paths

| Related UI | Semantic description of related UI | File Path |
|---|---|---|
| MainCatalogView | Displays the catalog, search box, count, and API buttons; filters and resets scrolling as the user types, and passes the original API number to open details when tapped. | /vp-harmony-HiaGuR-r02/features/apiworkbench/src/main/ets/pages/MainPage.ets |
| MainPage | Mounts the workbench catalog view and provides the product page entry point. | /vp-harmony-HiaGuR-r02/products/vpworkbench/src/main/ets/pages/MainPage.ets |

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
| ApiCatalogModel | Stores the public API numbers, titles, signatures, source locations, and parameter descriptions for all 1210 entries in this round’s APK. | /vp-harmony-HiaGuR-r02/features/apiworkbench/src/main/ets/model/ApiCatalogModel.ets |

## Related logic

### Related logic modules and file paths

| Logic module name | Module semantic description | Logic file name | File semantic description | File Path |
|---|---|---|---|---|
| MainViewModel | Manage the query text, current API, running state, and observable results; use state management V2 to convert user actions into execution calls, and restore the button's enabled state when execution ends. | MainViewModel.ets | Filters titles and API numbers case-insensitively, and serially saves and restores search_query in catalog Preferences. | /vp-harmony-HiaGuR-r02/features/apiworkbench/src/main/ets/viewmodel/MainViewModel.ets |
