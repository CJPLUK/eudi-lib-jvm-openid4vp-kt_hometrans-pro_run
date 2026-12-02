# OpenID4VP migration with HomeTransPro

[Chinese original](README.md) · [English document index](DOCUMENTS.en.md)

The latest run ended on December 2, 2026 with status `completed_with_failures`. The main HarmonyOS project built successfully and passed the emulator cold-start check. **22 of 67 protocol scenarios failed the final self-check.** The workflow merged 0 of 1 business logic groups. In the final app, 0 button acceptance tests passed, 4 failed and 5 were blocked.

## Acceptance results and failure analysis

- [Run 6 report](Logs/vp-clean-campaign.HiaGuR/logic-06/VP-business-rerun.en.md) · [All 67 scenarios by self-check round](Logs/vp-clean-campaign.HiaGuR/logic-06/scenario-review.en.csv) · [22 unresolved scenarios](Logs/vp-clean-campaign.HiaGuR/logic-06/evidence/attempt_2/issues.en.md)
- [Emulator results and screenshots](Logs/vp-clean-campaign.HiaGuR/logic-06/device-results) · [Workspace change history](Logs/vp-clean-campaign.HiaGuR/logic-06/timeline.jsonl) · [Unmerged protocol source](Logs/vp-clean-campaign.HiaGuR/logic-06/protocol-before-final-review.zip)
- [Acceptance report for runs 1–4](Logs/vp-clean-campaign.HiaGuR/VP-migration-acceptance.en.md) · [Original run 4 stage records](Logs/vp-clean-campaign.HiaGuR/r04-before-logic/.hometrans) · [Run 5 host incident](Logs/vp-clean-campaign.HiaGuR/logic-05/host-incident.json)
- Unmerged catalog changes from [run 4](Logs/vp-clean-campaign.HiaGuR/attempt-04/catalog-af54788.diff) and [run 6](Logs/vp-clean-campaign.HiaGuR/logic-06/catalog-3504bfd.diff)

## Six workflow runs

| Run | Outcome | Records | Tokens including cached input |
|---|---|---|---:|
| 1 | The architecture check failed to identify a preference key. | [Terminal](Logs/vp-clean-campaign.HiaGuR/attempt-01/live.log) · [Events](Logs/vp-clean-campaign.HiaGuR/attempt-01/workflow.jsonl) · [Usage](Logs/vp-clean-campaign.HiaGuR/attempt-01/token-usage.json) | 7,946,407 |
| 2 | The protocol group failed. The permissions check stopped when it could not locate the entry module. | [Terminal](Logs/vp-clean-campaign.HiaGuR/attempt-02/live.log) · [Events](Logs/vp-clean-campaign.HiaGuR/attempt-02/workflow.jsonl) · [Usage](Logs/vp-clean-campaign.HiaGuR/attempt-02/token-usage.json) | 159,471,116 |
| 3 | UI capture started before the service readiness check passed. | [Terminal](Logs/vp-clean-campaign.HiaGuR/attempt-03/live.log) · [Events](Logs/vp-clean-campaign.HiaGuR/attempt-03/workflow.jsonl) · [Usage](Logs/vp-clean-campaign.HiaGuR/attempt-03/token-usage.json) | 29,050,901 |
| 4 | The protocol group failed its self-check. | [Terminal](Logs/vp-clean-campaign.HiaGuR/attempt-04/live.log) · [Events](Logs/vp-clean-campaign.HiaGuR/attempt-04/workflow.jsonl) · [Usage](Logs/vp-clean-campaign.HiaGuR/attempt-04/token-usage.json) | 230,704,759 |
| 5 | Initializing task dispatch inadvertently archived the new progress record. | [Terminal](Logs/vp-clean-campaign.HiaGuR/logic-05/live.log) · [Events](Logs/vp-clean-campaign.HiaGuR/logic-05/workflow.jsonl) · [Usage](Logs/vp-clean-campaign.HiaGuR/logic-05/token-usage.json) | 2,448,884 |
| 6 | The protocol group failed its self-check. | [Terminal](Logs/vp-clean-campaign.HiaGuR/logic-06/live.log) · [Events](Logs/vp-clean-campaign.HiaGuR/logic-06/workflow.jsonl) · [Usage](Logs/vp-clean-campaign.HiaGuR/logic-06/token-usage.json) | 81,679,843 |

The six runs used **511,301,910 tokens** in total. Each run counts the main workflow session and each child session once. Earlier runs have separate records.

## Earlier migrations and regression tests

- [Early protocol acceptance tests](Logs/vp26-verification-20261126) · [First migration rerun](Logs/eudi-hometrans-reconversion.tg1EVL) · [Resumption on a persistent host](Logs/eudi-vp-resident.QUlWPY)
- [G4 navigation evidence checks](Logs/hometrans-g4-navigation.X28mj5/validation.en.md) · [G4 rerun](Logs/eudi-hometrans-g4-rerun.tQBEei)
- [Android snapshot repair](Logs/vp-android-snapshot-fix.J6dYH6/snapshot-repair.en.md) · [Snapshot restoration regression tests](Logs/vp-snapshot-recovery.AEmbyC/campaign/report.md)
- [Android API audit](Logs/eudi-api-assertion-audit.OPsSpB) · [Signed request tests before and after the fix](Logs/vp-clean-campaign.HiaGuR/source-diagnosis)
- [All logs](Logs) · [Stage records by project](Projects)

## Public archive

The archive includes OpenID4VP workflow records, Android regression results, specifications, designs, UI captures, self-checks, code from failed tasks and device acceptance results. Shared reports also compare OpenID4VP and OpenID4VCI. Most stage artifacts are in each project's hidden `.hometrans` directory. Run 5 reused the run 4 project path. The records as they stood at the end of run 4 are in `r04-before-logic`.

The public copies redact machine identifiers and ADB public keys. Some Markdown links use repository-relative paths. Absolute paths and original hashes in the logs document the environment at the time of each run. The archive excludes snapshot disk images, app data archives, private keys, signing files, Git history bundles, reproducible build caches, installation packages and VCI-only runs. Diffs preserve the changes from failed commits. The test vectors include public keys and signed requests for review.

## Verify the archive

The [original SHA-256 manifest](SHA256SUMS) covers the 7,378 original public record files. The [English SHA-256 manifest](SHA256SUMS.en) covers the English additions. Run both checks from the repository root.

```sh
shasum -a 256 -c SHA256SUMS
shasum -a 256 -c SHA256SUMS.en
```
