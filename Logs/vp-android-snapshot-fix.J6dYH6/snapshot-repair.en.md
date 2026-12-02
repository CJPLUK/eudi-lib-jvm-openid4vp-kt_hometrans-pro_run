[Chinese original](snapshot-repair.md) · [English document index](../../DOCUMENTS.en.md)

# VP first-launch snapshot verification

2026-11-30 ran VP application regression tests and an individual snapshot validation on an isolated Android API 35 emulator. The migration workflow was not started.

## Cause and application changes

Both failed runs used the same APK, with SHA-256 `776f06dea46e5cac47b886cb6f7a64f3fb1d578dd5eb3f62a8857f41841f5dfe`. Both collection runs confirmed 2 pages and 1 transitions. When generating a fresh snapshot, the tool repeated the sequence of clearing data, launching the home page, waiting, and force-stopping the app, then excluded directories such as caches and checked the archive contents. The original application generated the catalog in memory, leaving no entries to archive after the first launch and triggering `has no app data`.

The fix was applied to `/Volumes/AndroidDev/Projects/eudi-openid4vp-bench` in the original project. The home page saves and reads the catalog search term using Android private SharedPreferences. On the first run, it synchronously saves the default empty string; after input, it retains the actual search term and uses it to filter the same catalog on the next application launch. API parameters, return values, and protocol objects are not written to this preference. For the SHA-256 values of the new APK and test APK, see [apk.sha256](apk.sha256).

## Independent validation

| Check | Actual Result |
|---|---|
| All VP public APIs | 1,210/1,210 passed; untested items: 0. [Build and test logs](gradle-regression.log) |
| Android device tests | 5/5 passed, covering catalog buttons, actual API calls, complex JSON, error messages, and search persistence. [Device test logs](campaign/instrumentation.log) |
| Native fresh snapshots for the version that failed in both runs | Created a 2,560-byte tar containing shared_prefs/catalog.xml, which the application actually reads. Both the empty string and the filtered value were verified in their respective archives. [Snapshot results](campaign/fresh.log) · [Device records](device-results.jsonl) |
| Native restore using the same version | Reported tar did not finish the unpack before clearing existing data. The archive generation issue has been fixed; the ADB unpacking issue in the old version remains reproducible. [Restore logs](campaign/tool.restore.fresh.log) |
| Existing independent version with the restore fix | Used the same archive. After clearing application data, confirmed that the preference file was gone; after restoration, read back openid4vp_1210 before launching the application. The actual launch displayed 1 matching items; restoring fresh displayed all 1,210 items. [Clear and restore records](device-cleared-restore.log) |

## Subsequent VP migration

After receiving the restart instruction, create a clean source copy of the corrected original project that includes the verified changes, remove build artifacts, and rebuild the APK; record the source, APK, and tool versions. Run from scratch using a new emulator state, a new HarmonyOS target, and separate DAG, ledger, snapshot, and log directories. Retain the old run for comparison. The persistent host and Runner must explicitly inherit the original environment, including `DEVECO_HOME=/Applications/DevEco-Studio.app/Contents`. Continuously output logs and track token usage for the current run.

For each failed run, first identify the cause from the logs. For issues attributable to the original test application, fix them in that application, run regression validation, and then start a new run under the conditions above. For tool defects, identify the version actually used; this run has distinguished the old version from the existing version with the restore fix. Success requires completed translation of the actual UI and business Scenarios and passing native acceptance checks.
