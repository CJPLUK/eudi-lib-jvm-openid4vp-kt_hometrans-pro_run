[Chinese original](homecheck-fix-report.md) · [English document index](../../../../../../DOCUMENTS.en.md)

# Static Defect Gate Record

The native homecheck_scan.ts actually exited with 0 in this run, and scan.outcome in findings.json was success. Raw logs and configuration are retained unchanged; no rules, check scope, source code, dependencies, or configuration were changed.

- errors: 0; migration-rule warnings: 0; no fixes or waivers required.
- The native configuration specifies a project-wide checkProject=true, three complete rule domains, and fix=false; HomeCheck.log shows that 43 applicable file units were scheduled, the external migration ruleset was loaded, and 457 rules were registered; filesChecked=4 in findings is a native report statistic and must not be interpreted as meaning that only 4 source files were checked.
- totals.warn=4 belongs to other fixed rule domains and, under this version's gate requirements, is not reviewed, fixed, or listed as an outstanding migration-rule issue.
- The raw HomeCheck.log contains 4 occurrences of ReasonsForUserGrantCheck Invalid requestPermissions text; the native scan still returned success, errors[] was empty, and there were no INCOMPLETE or callback-abort records. These raw diagnostics are retained without being recast as findings or hidden.
- No code changes were made in this round; this scan serves as the closing verification, and the unchanged project is not rescanned. The additional build for this gate was skipped as specified in the original text, build=SKIPPED; the host independently retains the main project's latest actual B3 build result.
- G1 coding failed content validation twice and was not merged; the product currently still uses DeferredApiExecutor. The pass here applies only to the native static defect check of the current main project and does not prove that 1210 public API call implementations, the protocol, cryptographic execution, the main cancellation chain, or device interaction acceptance passed.
