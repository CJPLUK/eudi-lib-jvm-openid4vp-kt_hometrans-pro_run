[Chinese original](validation.md) · [English document index](../../DOCUMENTS.en.md)

# G4 transition evidence repair record

The baseline is `f38be1519b73bb7f5a68894e649ae21cdf410d27` on HomeTransPro main. Validation uses the fixed version in the repository workspace.

G4 identifies the source page, target page, and trigger from the frozen page relationships. Scenario steps must describe the recorded trigger action and the page subsequently reached. Also verify visible control labels when available. Multiple transitions with the same source and target must specify their triggers; retain the failed status when targets with identical names cannot be distinguished.

| Item | Original transition | Strict submission gate | Rejected counterexamples |
|---|---|---|---|
| VP | Scenario 5: clicking a catalog entry opens the API call page; passed | Existing pre-audit inconsistencies and failure diagnostics | 7/7 |
| VCI | Scenario 5: clicking a catalog entry opens the API call page; passed | Passed | 7/7 |

Both sides use the original frozen page relationships, click paths, plan, and third-attempt draft. For the input SHA-256, original edge identities, and individual counterexamples, see [Replay details](replay-result.en.json).

Feature lists subsequently generated using the fixed tools will write `navigation_evidence` to `coverage-report.json`. The feature list section of the final migration report will record the validation rules, the number of passing Scenario associations, and the evidence files.

## Regression results

| Check | Passed | Failed | Skipped |
|---|---:|---:|---:|
| Full Page SpecGen suite | 1478 | 1 | 3 |
| English G4 and publication | 153 | 0 | 0 |
| Chinese migration report | 13 | 0 | 0 |
| English migration report | 13 | 0 | 0 |

Both the Chinese and English workflow structure checks passed. In the full test suite, 1 tests failed because the repository lacks the `docs/superpowers` test materials; this failure was also reproduced on the unmodified baseline. All 4 differences reported by the Chinese–English mirror check already existed in the baseline.
