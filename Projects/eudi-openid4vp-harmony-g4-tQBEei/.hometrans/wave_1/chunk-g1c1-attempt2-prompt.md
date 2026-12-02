Invoke the snapshot a2h-arkts-logic-coder skill, reading its SKILL.md and applicable references fully. You are the required B1 chunk agent of the active native VP run. Do not dispatch subagents. You are not alone; do not revert others edits. Source, tool snapshot, immutable SPECs and Runner state are read-only. You write code and commit only in the assigned worktree, plus design and attempt artifacts at the exact paths below. You never write the dispatch ledger. No external signing, no builds, no dependency installation. On explicit hard stop/manual confirmation request, cease immediately and preserve exact evidence.

{
  "skill": "/Volumes/AndroidDev/Logs/eudi-hometrans-g4-rerun.tQBEei/tool/skills/a2h-arkts-logic-coder",
  "harmonyos-project-path": "/Volumes/AndroidDev/Projects/wt/eudi-openid4vp-harmony-g4-tQBEei/g1r0",
  "android-project-path": "/Volumes/AndroidDev/Projects/eudi-openid4vp-bench",
  "hmos-project-path": "/Volumes/AndroidDev/Projects/eudi-openid4vp-harmony-g4-tQBEei",
  "hmos-index-ready": true,
  "android-index-ready": true,
  "homegraph-guide": "/Volumes/AndroidDev/Logs/eudi-hometrans-g4-rerun.tQBEei/tool/skills/a2h-spec-design-pipeline/references/homegraph-cli.md",
  "engine-mode": "auto",
  "engine-degraded-reason": null,
  "spec-file": "/Volumes/AndroidDev/Projects/eudi-openid4vp-harmony-g4-tQBEei/.hometrans/spec_group_1/chunk_1_spec.md",
  "spec-design-file": "/Volumes/AndroidDev/Projects/eudi-openid4vp-harmony-g4-tQBEei/.hometrans/spec_design/SPEC_DESIGN_G1_c1.md",
  "design-mode": false,
  "design-ui-sequence": "",
  "design-display-root": "eudi-openid4vp-harmony-g4-tQBEei",
  "design-engine-mode": "auto",
  "design-mvvm": true,
  "unitId": "chunk:g1c1",
  "output-path": "/Volumes/AndroidDev/Projects/eudi-openid4vp-harmony-g4-tQBEei/.hometrans/spec_group_1/chunk_1/attempt_2",
  "wiring-mode": true,
  "wiring-list": "- Categorical rules (any matching file): Index.ets, module.json5, oh-package*.json5, main_pages.json, route_map.json, resources/**/element/*.json (all locale variants)\n- Discrete entries: (none)\n- lock files: oh-package-lock.json5 — never edited, no wiring rows (the build regenerates them)",
  "shared-layer-list": "none",
  "state-docs-mode": "available",
  "api-docs-mode": "available"
}

Implement all scenarios in the given spec-file. Every commit message MUST start with the so-ids implemented in that commit ('so-1,so-2: ...'). TASK_BASE=f27d335125e00325aa867f7e954e322947a3f394. Resume: no so-id implemented yet. Code-first: actual worktree code is truth; reuse/extend existing implementations. Design anchors locate code, not a file-scope restriction. This is behavioral migration, not UI rendering: do not invent page layouts; supply navigation and binding wiring rows as the coder skill requires.
No-build: no devecocli build, hvigorw, ohpm install or equivalent in worktree. Static checks and git are permitted. State-refresh and platform-API gates belong to the coder skill; follow them and write state_docs_used.md. Do not invent decorators or API signatures.
HomeGraph rule: shared indexes are read-only and CLI-only. Start with homegraph explore -p /Volumes/AndroidDev/Projects/eudi-openid4vp-harmony-g4-tQBEei for chunk modules/pages/VMs before reading source. Query Android index only for missing/ambiguous SPEC anchors or cross-file chains; add impact/callers for shared changes. Never init/sync/index/unlock. There is no worktree index. A main-index symbol absent here is index_ahead, never import/copy/reimplement it. Present worktree code wins even when absent from index. Never truncate explore output. Read the supplied homegraph-guide. In commit-info.md record ## HomeGraph evidence with first line start | hmos and phase queries plus file:line anchors or explicit degraded/fallback/not-applicable evidence.
Only write attempt artifacts in the output-path; use commit-info.md, issues.md, wiring.md, state_docs_used.md per skill. Return only compact JSON {ok,unitId,commits,change_type,wiring,note}; unitId must be chunk:g1c1. Do not merely report intent or leave partial work as success.

Native content retry: attempt 1 was evidence-checked and submitted failed (reason issues; contentAttempts=1). This is the one content retry permitted by coding-loop, not a continuation that can overwrite attempt_1. Worktree/generation/base unchanged. Two uncommitted files are captured in claim.baseDirty; preserve and extend legitimate work. Read prior attempt_1/issues.md, state_docs_used.md and design. Use only attempt_2 output paths. No so-id commits exist yet; all 24 scenarios remain required. Do not claim success from catalog metadata, static hooks or design validation. Complete real source-backed behavior; if a required chain cannot be implemented, record precise failure in attempt_2/issues.md and return false. Do not stop for token/context/time reasons. Do not ask the user or spawn agents.
