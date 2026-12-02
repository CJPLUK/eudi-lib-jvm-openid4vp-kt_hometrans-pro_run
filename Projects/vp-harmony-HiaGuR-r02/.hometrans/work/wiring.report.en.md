[Chinese original](wiring.report.md) · [English document index](../../../../DOCUMENTS.en.md)

# Wiring report

## File
| File | Changes |
|---|---|
| products/vpworkbench/src/main/ets/pages/MainPage.ets | Created the sole catalog HAP entry point, instantiating MainCatalogView |
| products/vpworkbench/src/main/ets/pages/ApiPage.ets | Created the details HAP entry point, looking up the actual catalog by api_id and instantiating ApiDetailView |
| products/vpworkbench/src/main/ets/applicationability/ApplicationAbility.ets | Changed loadContent to pages/MainPage; the window still uses the default safe area |
| products/vpworkbench/src/main/resources/base/profile/main_pages.json | Registered only pages/MainPage and pages/ApiPage |
| products/vpworkbench/src/main/module.json5 | Added ohos.permission.INTERNET based on the source INTERNET permission |
| features/apiworkbench/Index.ets | Exported the catalog view, details view, catalog model with 1210 entries, and business injection contract |
| features/apiworkbench/src/main/ets/pages/MainPage.ets | Removed the duplicate feature @Entry wrapper, retaining the complete MainCatalogView |
| features/apiworkbench/src/main/ets/pages/ApiPage.ets | Removed the duplicate feature @Entry wrapper, retaining ApiLabel/ApiDetailView and parameter/business exports |
| features/presentationprotocol/Index.ets | Removed the Hello World component export with no corresponding source business functionality; no protocol implementation was fabricated |
| common/runtimeservices/Index.ets | Removed the Hello World component export with no corresponding source business functionality; no platform implementation was fabricated |

## shell requests
| id | verdict | Actual action taken |
|---|---|---|
| G001#1 | applied | The product MainPage wraps MainCatalogView, and the Ability loads pages/MainPage; there is no fullscreen/system bar height code. |
| G001#2 | applied | The product ApiPage reads params.api_id (with support for params.api.id) and locates the entry in ApiCatalogModel.all by its actual ID; source catalog metadata is retained, and the captured 144 is not used as a default; Index exports the actual components/models; the existing oh-package dependency on apiworkbench is retained. |
| G001#3 | deferred:logic.spec_pipeline: The actual public API execution chain belongs to the subsequent business implementation phase | The original inventory/bindings and 1210 catalog are unchanged; the ApiExecutionBinding injection contract is retained, and an unbound implementation still truthfully reports an error, without fabricated success. |
| G002#1 | applied | The details HAP wrapper imports ApiDetailView and passes the actual descriptor. The route is standardized as pages/ApiPage to match the source catalog handler's convention; no additional pages/Api alias unused by the handler was created. |
| G002#2 | deferred:logic.spec_pipeline: Parameter conversion, references, networking, serializer round trips, and result rendering require an actual protocol implementation | The execute/cancel interfaces are retained; buttons remain disabled during UI execution, and the 30-second timeout/cancellation on leaving the page remain in place; an unbound implementation does not return a fixed success value. |

## registry_requests
| Request | Action taken |
|---|---|
| G001 main_pages MainPage/ApiPage + entry_route MainPage | applied: the product profile registers both routes, and the Ability's initial page matches; no second set of Entry components is retained in the feature |
| G002 main_pages pages/Api | rejected: conflicts with pages/ApiPage in the actual catalog MainPage.ets:15; its details page registration semantics are consistently implemented through ApiPage, with no TODO route left |
| Element/dependency additions | Neither group requested new elements or dependencies; the product already has the file:../../features/apiworkbench dependency, and other dependencies are not overwritten |

## Route and defect fixes
- The source Activities.kt:59 passes api_id from MainActivity to ApiActivity; pushUrl in the target features/apiworkbench/src/main/ets/pages/MainPage.ets:15 now points to the actual ApiPage in the product profile; the product ApiPage.ets:14-17 looks up the catalog by ID. No UNWIRED markers, skipped pages, or TODO routes remain.
- The initial shell's original ApplicationAbility.ets:21 loaded pages/Index and still displayed Hello World; it now loads pages/MainPage and mounts the actual workbench.
- The first static check found three orphan scaffold MainPage components: each only changed Hello World to Welcome on click, with no Android protocol/page capabilities; these exports and components without corresponding source implementations were removed, while all actual behavior branches in both groups were retained.

## Deletions and merges
deleted products/vpworkbench/src/main/ets/pages/Index.ets → merged into products/vpworkbench/src/main/ets/pages/MainPage.ets: The former contained only scaffold Hello World/Welcome clicks and had no source application responsibilities; the latter hosts the complete 1210 catalog workbench. Scaffold demo text is not retained.
deleted features/apiworkbench/src/main/ets/components/MainPage.ets → merged into features/apiworkbench/src/main/ets/pages/MainPage.ets: The former contained only scaffold demo text; the latter retains the real catalog/filtering/counts/navigation. No production behavior was sacrificed.
deleted features/presentationprotocol/src/main/ets/components/MainPage.ets → merged into products/vpworkbench/src/main/ets/pages/MainPage.ets: Removed scaffold demo UI from the protocol HAR that had no source counterpart; the real workbench is hosted only through the product entry point. UI was not used as a substitute for protocol execution.
deleted common/runtimeservices/src/main/ets/components/MainPage.ets → merged into products/vpworkbench/src/main/ets/pages/MainPage.ets: Removed scaffold demo UI from the common HAR that had no source counterpart; the real workbench is hosted only through the product entry point. No common capabilities were fabricated.

## runtime_risks
| item | file:line | Conclusion |
|---|---|---|
| theme | .hometrans/shell_contract.json theme.mode | done: static; no theme-setting writes, runtime_slots or persistent theme state; no setColorMode added |
| Global UI state | ETS in all four modules | done: no shared AppStorageV2/PersistenceV2 key; MainViewModel holds its own Preferences; no duplicate shared class added |
| Public API execution | features/apiworkbench/src/main/ets/viewmodel/ApiViewModel.ets:21-34 | deferred:logic.spec_pipeline: The real executor has not yet been installed; actual protocol behavior has not passed acceptance testing |
| Target device calibration | Uncalibrated items in the two sets of original reports | deferred:Step6: This task completed only wiring and static checks; there are no build, cold-start or actual interaction acceptance conclusions |

## Static review
Initial GATE=3, all attributable to the scaffold orphan components above; after correction, the project-wide scan covered 8 ETS files and 4 modules, with GATE=0, CANDIDATES=0 and orphan-component=0.
The first phase5_check call treated the root Index.ets files of 3 modules as ETS paths relative to the UI module and reported missing; the check was rerun using their actual absolute paths, without modifying the tool or fabricating files.
CAND fullsize-container: The root Column in MainCatalogView is a real interactive host, with sequential flow and no Stack overlay; the original interaction reachability EVIDENCE has already been listed, so no layout change is needed.
Reference input evidence: Both groups read all frames from this round; wiring does not redraw pages. Icon source classification evidence: N/A, the wiring wrapper contains no media or new icons.

Raw final review results: An independent project-wide static scan covered 8 ETS files/4 modules, GATE0, CANDIDATES0; the phase5 --files scan covered 8 files, blocking0, with all text_color/icons/effects checked0 (wiring checks, not pixel or protocol acceptance testing). The local phase5 scan still shows batch_level=1 and fullsize-container CAND (its scan scope cannot discover call sites imported through the HAR Index); this local diagnostic is retained, and the actual batch-level conclusion comes from the independent checks across all modules above.
shell_requests verify explicitly included the 4 files deleted in this task: 5 requests, 4 deleted .ets, 0 problems. git was not invoked.
