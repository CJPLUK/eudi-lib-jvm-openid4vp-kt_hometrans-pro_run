## Spec Pipeline Overview (grouped, wave-parallel)
- Specs: 2   Groups: 1   Scenarios: 74   Waves: 1
- Designed (per-chunk, in B1): 2   Coded+Merged (B1/B2): 0   Docs refreshed (B5): 0（本轮B5实际执行，27块均未变）   B5 degraded waves: []   Groups committed (C): 0
- Final build: SUCCESS；Smoke: PASS。仅实际主工程；G1未合并且产品仍注入Deferred，不代表公开API与协议验收。
- Static defect check (before smoke): PASS；errors 0 → 0；warnings 0 → 0 (accepted 0)；fixed 0；suppressed 0；remaining 0；build SKIPPED（无代码修改）。
- Actual-write audit: registry edits 0 (coder) + 0 (resolver), cross-group overlaps 0, empty-diff groups []；audited 0，失败组未落地。见wave_1/claim_audit.json。
- Dispatch-hold: held-then-released groups []；cycle edges ignored []；flat waves []。
- Shared layer (F0): wave 1 — skipped(members<2)；docs=none；modules=0；foundation_overlaps_after=0。
- Review (B4): wave 1 — rounds run 0；groups reviewed per round []；failed组未merged，原生review set为空；没有评审通过结论或修复。
- HomeGraph: syncs 4 (I2 2, W0 1, B2 0, B3 0, B4 1, resume/build-breaker 0)；degraded []；circuit-open []。B4 sync在B3返回前执行，B3结果为零修改同一HEAD；没有据此声称业务评审完成。
- Failed groups: [G1]。第二chunk两次validation_failure，content-exhausted；整个组两份规格未合并，无其他依赖组。

### Per-Group Results
| G | Group (dir) | Specs | Scenarios | Wave | Design File | Commit | Status |
|---|---|---|---|---|---|---|---|
| 1 | g01-vpapp | so-1,so-2 | 74 | 1 | SPEC_DESIGN_G1_c1.md；SPEC_DESIGN_G1_c2.md | none（未落地） | failed |

### Per-Spec Results
| so-id | Spec | Group | Status | Stage | Commit |
|---|---|---|---|---|---|
| 1 | 真实公开目录与保存搜索 | 1 | failed（chunk本身完成，但全组未合并） | A | af54788ce9af2a8d35db8d1a3efbf19ef0e9eb26（仅失败组归档） |
| 2 | 真实公开调用与凭证协议执行 | 1 | failed | 未完成 | none |

### Manual Follow-up TODOs
- 本次原生内容失败：spec_group_1/chunk_2/attempt_1/issues.md 与 attempt_2/issues.md、self-check.md 保留。219个局部Query绑定未覆盖其余991个编号；请求认证、响应派发、完整JOSE加解密、实际执行/取消主链未闭合。没有接线、提交或设备交互验收。
- 45条模型/Runtime断言、24条本run宿主密钥转换断言及10文件静态检查仅属局部验证，不是应用通过证据。partial-source.zip已核验10文件完整，SHA256 ec3d1dfb6dcd375e81018d035f521a9cf0a7fa046e14d9e8ab36f472494e7c83；失败组提交保存在wave_1/failed-G1-commits.bundle。按原规则已移除失败工作树与分支，未合并。
- B2默认权限检查exit2，原错误与日志在wave_1/permissions-default.log；核实build-profile实际注册 products/apitest 且module.type=entry后，同一脚本/项目/wave用公开--entry完整检查exit0，见permissions-entry.log。required 0, added 0, missing 0, held 0；两次退出记录均保留，无替代路径。
- 设计issue文件无；check_design_map exit0；无state-docs证据警告；B5无降级；无Homecheck未解决errors/warnings。Homecheck原始4条Invalid requestPermissions诊断保留，scan.outcome success不扩大为协议或权限使用验收。
- 实际主工程编译SUCCESS（final_build/build-fix-report.md），冷启动PASS（post-smoke-round1.log），均不验收失败分组代码或真实协议交互。
- Dispatch最终：chunk:g1c1 done（未落地）、chunk:g1c2 closed(content-exhausted)、resolver:g1 closed(group-failed)，无active、orphaned或accepted单位；ledger.final-*快照保留，waker已stop。
