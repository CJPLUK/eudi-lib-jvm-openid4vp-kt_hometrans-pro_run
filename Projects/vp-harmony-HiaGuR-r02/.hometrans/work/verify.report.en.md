[Chinese original](verify.report.md) · [English document index](../../../../DOCUMENTS.en.md)

# UI verify report

## Conclusion
- Step6.1: 8 ETS files/4 modules across the entire project; final GATE=0, CANDIDATES=0, orphan-component=0; no CANDIDATES were pinned. Raw logs: verify-static.log and verify-static-after-fix-1.log.
- Step6.2: SUCCESS; 2 actual builds, 1 compiler diagnostics traced to source and fixed (hvigor reported ERROR:2 in its summary for build 1, but actually listed only the single item 10905210). The log for build 2 contains BUILD SUCCESSFUL.
- Actual HAP: /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02/products/vpworkbench/build/default/outputs/default/vpworkbench-default-unsigned.hap. Build Type=Unsigned HAP; detected as unsigned (app.signingConfigs is empty); emulator only, with no login required. build-profile.json5 was untouched; no signing references were removed and no signing configuration was generated.
- Step6.3: PASS, rounds=1; DEVECO_CLI_SMOKE_WAIT_MS=5000 devecocli run --skip-build performed an actual installation and launch, logged in verify-smoke.log. CLI1.3.12, device 127.0.0.1:5555, bundle=com.example.vpharmonyhiagurr02, ability=ApplicationAbility.
- The actual interaction chain was executed, with screenshots/component trees/command logs retained. The Run button actually displayed “公开 API 执行器尚未接入” (“The public API executor has not yet been connected”), so protocol execution acceptance failed and wiring remains pending for the subsequent business implementation phase; no successful result was fabricated.

## Compilation fixes and files
| File | Cause/action |
|---|---|
| products/vpworkbench/src/main/ets/pages/MainPage.ets | 10905210: the @Entry build root contained only the custom MainCatalogView; as required by the compiler, it was wrapped in a Column container with width and height of 100% and Start alignment, retaining the default system safe area and actual workbench content. |
| local.properties | Set hwsdk.dir=/Applications/DevEco-Studio.app/Contents/sdk as required by the build skill; it is covered by .gitignore, and no tools were changed. |

Only the files above were changed; git was not run, no subagents were dispatched, and neither Android nor the tools were modified. All other new files are verification logs/screenshots from this run under .hometrans/work.

## Actual interaction verification
| Source page | Trigger action | Target/observation | Evidence from this run (all under .hometrans/work) |
|---|---|---|---|
| HarmonyOS pages/MainPage catalog | Cold start | Title: EUDI OpenID4VP API Tests; actual full catalog 1210/1210 | verify-main.png、verify-main-layout.json、verify-smoke.log |
| HarmonyOS catalog | devecocli ui text openid4vp_144 --selector id=catalog_search | Search field: openid4vp_144; currently displayed: 1; RequestValidationError.UnsupportedClientIdPrefix actual rows | verify-search.png、verify-search-layout.json、verify-search-action.log |
| Filtered catalog | devecocli ui click --selector id=openid4vp_144 | pages/ApiPage displays the same title, signature=data object UnsupportedClientIdPrefix : RequestValidationError, source AuthorizationRequestResolver.kt:488, the parameters heading, and {} | verify-detail.png、verify-detail-layout.json、verify-open-detail-action.log |
| API details | cleartext api_json_input, then enter JSON with text | Actual editor value: {"probe":"vp-ui-r02"}; the text was not written into source code to pass it off as device input | verify-edited.png、verify-edited-layout.json、verify-edit-clear.log、verify-edit-action.log |
| API details | Click id=api_run | Invocation failed: Error / “公开 API 执行器尚未接入” (“The public API executor has not yet been connected”), with stack locations ApiViewModel.ets:29/81 and ApiPage.ets:86. The keyboard obscured the output in the first screenshot; after Back hid the keyboard, the button was clicked again and a screenshot showing the error was retained | verify-run-visible.png、verify-run-visible-layout.json、verify-run-action.log、verify-run-visible-action.log、verify-after-back-layout.json |
| API details | Back (the first Back previously only hid the keyboard; the second returned to the catalog) | After returning to the catalog, the search remains openid4vp_144 and the currently displayed count remains 1; the app was not exited | verify-return.png、verify-return-layout.json、verify-back-action.log、verify-return-action.log |
| Return to catalog | cleartext catalog_search, then Back to hide the keyboard | Restored empty search, 1210/1210 | verify-final-layout.json、verify-clear-search-action.log、verify-hide-keyboard-action.log |

Used the device CLI described by devecocli ui --help and each subcommand's --help; all actions were performed on the app deployed in this run. The component tree JSON files retain the CLI's actual output and version notices; the evidence was not rewritten. The above is source page → trigger → target evidence for the UI phase, not a gate conclusion for the subsequent SPEC G4.

## Comparison with this run's Android references / uncalibrated items
- Visually compared this run's Android ui_info/page_0001_MainActivity and page_0002_ApiActivity screenshot.png files and measure_summary files; the target retains the catalog title, hint, count, and actual entries, while the signature, source:488, {}, and description in details 144 correspond to the source. This is not described as a complete pixel-for-pixel match.
- Android screenshots: 1080×2400, density2.625; target screenshots: 1280×2832, with different available logical widths. The long title in the target details wraps to 2 lines, and the source to 3 lines; the target Run button is visually truncated to “运行 …” (“Run …”), while the layout still contains the full title. These are listed as uncalibrated items/visual differences, and are not recorded as passing full-fidelity acceptance.
- The target's overall body text wrapping/line height and button shadows do not fully match Android; editing usability was actually checked with the IME active, but no claim was made that the input method appearance matches. In this run, only compiler diagnostics were fixed under build-fixer; the pages were not arbitrarily redrawn.
- Only the single API details page 144 and JSON editing/return navigation were verified. The 1210 items were not clicked individually; serializer round trips, object references, actual networking, actual protocol success/failure semantics, and the 30-second timeout were not verified. These require subsequent actual business implementation and acceptance.
- The source MainActivity scrolling evidence has 20 frames marked truncated; this verification did not fabricate complete scrolling evidence.

## Supplementary static review
- After the fixes, 6.1 was rerun across the entire project: GATE0, CANDIDATES0; verify-static-after-fix-1.log.
- Ran phase5_check on MainPage.ets changed in this run: blocking0; verify-phase5.log. The wrapper provides only the root container and does not redraw text/icons; Grade B items such as reference input/icon sources belong to the original report for the mounted MainCatalogView, and the wrapper itself has no additional media.
- The build warning about resources with the same name (app_name/page_text_font_size/page_show) is an actual log warning and was not hidden; it did not cause compilation to fail.

## Pending business implementation phase
The actual ApiExecutionPort has not yet been installed, and evidence of the observed error has been retained; the protocol and public API implementation chain, serializer/references/networking have not passed acceptance. Their completion cannot be inferred from this run's build SUCCESS or Smoke PASS.
