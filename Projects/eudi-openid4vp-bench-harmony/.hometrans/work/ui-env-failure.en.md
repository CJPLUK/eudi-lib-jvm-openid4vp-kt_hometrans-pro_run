[Chinese original](ui-env-failure.md) · [English document index](../../../../DOCUMENTS.en.md)

# UI environment gate failed

state_doc.mjs check --project /Volumes/AndroidDev/Projects/eudi-openid4vp-bench-harmony

Exit code 1, devecocli 1.3.12, resolved=26, cache="not written (check failed)".

Original errors:
- mix-migration: unresolved: no harmonyos-guides document ends with /arkts-v1-v2-migration under 状态管理V1-V2迁移指导/ (State Management Migration Guide) (the docs were reorganised or retitled; update DOCS in state_doc.mjs)
- mix-usage: unresolved: no harmonyos-guides document ends with /arkts-v1-v2-mixusage under 状态管理V1-V2迁移指导/ (State Management Migration Guide) (the docs were reorganised or retitled; update DOCS in state_doc.mjs)
- mix-usage-pre19: unresolved: no harmonyos-guides document ends with /arkts-v1-v2-mixusage-before-api-version under 状态管理V1-V2迁移指导/ (State Management Migration Guide) (the docs were reorganised or retitled; update DOCS in state_doc.mjs)

All candidate directories in the original output followed the path guides/harmonyos-guides/指南/应用框架/ArkUI_方舟UI框架/UI开发_ArkTS声明式开发范式/学习UI范式状态管理/状态管理V1/V2迁移指导/…. The lookup expected 状态管理V1-V2迁移指导/. The state management migration guide uses a slash between version numbers in the actual path and a hyphen in the expected directory name.

After the original leaf requirement fails, the user must choose to fix it or explicitly accept conversion without official documentation. The current mode is auto, with no safe default; ok:false was returned according to the parent workflow's policy.leaf_questions, and processing continued according to ui.batch soft_continue. state_doc.mjs, workflows, and gates were not modified, and STATE_DOCS=unavailable was not written to simulate authorization. No pages, resource reports, batch_report, or UI build acceptance results have been generated yet.

Other measured results: host_env check returned unknown / background_ready=false; the current host actually provides a native background agent and has completed the one-time image-reading probe (image_read=true/code matched); detect_paradigm returned V2. This capability does not resolve the official documentation resolution gate failure.
