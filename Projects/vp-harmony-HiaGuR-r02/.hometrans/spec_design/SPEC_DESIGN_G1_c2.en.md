[Chinese original](SPEC_DESIGN_G1_c2.md) · [English document index](../../../../DOCUMENTS.en.md)

# ApiDetailView Spec Coding Design

## Related UI

### UI operation sequence


### Related UI and file paths

| Related UI | Semantic description of related UI | File Path |
|---|---|---|
| ApiDetailView | Displays actual API descriptions, parameters, a JSON editor, a Run button, and results; connects to the detail state model and cancels the call on exit. | /vp-harmony-HiaGuR-r02/features/apiworkbench/src/main/ets/pages/ApiPage.ets |

## Related data

### Database Tables

Not applicable

### Preferences-Related Keys

Not applicable

### Related data entities and file paths

| Data entity | Semantic description of the data entity | File Path |
|---|---|---|
| ApiCatalogModel | Stores the public API numbers, titles, signatures, source locations, and parameter descriptions for all 1210 entries in this round’s APK. | /vp-harmony-HiaGuR-r02/features/apiworkbench/src/main/ets/model/ApiCatalogModel.ets |

## Related logic

### Related logic modules and file paths

| Logic module name | Module semantic description | Logic file name | File semantic description | File Path |
|---|---|---|---|---|
| viewmodel | Manage the query text, current API, running state, and observable results; use state management V2 to convert user actions into execution calls, and restore the button's enabled state when execution ends. | ApiViewModel.ets | Defines detail descriptions and the execution port, generates initial JSON values, and manages execution state, a thirty-second timeout, cancellation, and errors; reports an explicit error when the executor is not installed. | /vp-harmony-HiaGuR-r02/features/apiworkbench/src/main/ets/viewmodel/ApiViewModel.ets |
