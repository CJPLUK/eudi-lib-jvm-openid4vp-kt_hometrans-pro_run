[Chinese original](self-check.md) · [English document index](../../../../../../DOCUMENTS.en.md)

# so-1 Self-check for this round

The implementation and static verification results are as follows. No device runs or builds were performed in the worktree, and these are not recorded as accepted.

|Scenario|Whether the self-check passed|Reason for failure|
|---|---|---|
|One: Complete catalog|Code and data verification passed|The IDs/order/titles/signatures/source code of all 1210 items matched this round's assets item by item; an empty string is written if the key is missing on first use; actual first entry awaits acceptance testing on a native device.|
|Two: Restored search and cursor at the end|Code verification passed|The string is read with an empty default, and the controller positions the cursor at the end after restoration; input version protection prevents late restoration from overwriting new input; repeated initialization shares a Promise. The actual cursor position awaits acceptance testing on a native device.|
|Three: Input saving and filtering|Code and data verification passed|Input is saved unchanged, using toLowerCase/includes without trim; put/flush operations are serialized, and input entered before I/O completes causes the latest text to be persisted when restoration finishes; actual saving/restart behavior awaits device acceptance testing.|
|Four: No matches|Code and data verification passed|The data example impossible vp empty result r02 returns 0, with no additional empty state; page bindings are preserved unchanged.|
|Five: Clear|Code and data verification passed|An empty query returns 1210 and saves an empty string.|
|Six: Catalog to detail|Code verification passed|The existing button callback passes the real api_id; product details are resolved from the catalog, and navigation does not invoke the executor. Actual triggering of G4 is subject to acceptance testing by the host in this round.|
|Seven: System edges|Static verification of the existing implementation passed|The default ArkUI safe area is retained, without enabling full screen/expandSafeArea, and the original padding remains inside the safe area; the framework lays out the page again when system avoidance regions change; the title description CopyOptions.LocalDevice and vertical Scroll are retained. Actual acceptance testing of dynamic edges awaits the host.|

|Mocks involved|Whether they have been removed and replaced|Actual implementation|
|---|---|---|
|None|Not applicable|The current Scenario chain MainPage/MainViewModel/ApiCatalogModel/ product home page/Ability marker sweep found no matches; the catalog contains the actual 1210 entries from this round's APK, with byte-equal inventory/bindings. The detail API executor is outside this catalog search or navigation trigger chain and is deferred to the call specification in the next chunk.|

- mock sweep exit1 means no matches, not a gate failure.
- stop_check_hook.ts: MVVM + px/vp passed; no new API return values participate in layout calculations, and there are no additions to CANDIDATE/GATE.
- git diff --check passed.
- catalog-check.json: 1210 uniqueIds, with matching order and metadata; both assets are byte-identical to this round's APK. OPENID4VP_144=1, query preserving leading and trailing whitespace=0, no matches=0, empty query=1210.
- The first unzip read hit Node's default maxBuffer limit with ENOBUFS; the rerun completed with a 32MiB output buffer, recording the actual failure and correction.
- network-evidence: not-applicable; this catalog produces no network exchanges, and no request probing was performed.
- Platform API documentation: semantic reads succeeded for 5 items; the existing has call exceeded the budget and did not receive a semantic read, explicitly marked api-docs: unavailable, without claiming full API documentation verification.
- No deviations from SPEC behavior; the existing HarmonyOS default safe area implementation handles system edge avoidance.
- No build was run, no dependencies were installed, and no tools/Android/Runner ledgers were modified; the final build and all actual interactions must be confirmed in the subsequent native phase.
