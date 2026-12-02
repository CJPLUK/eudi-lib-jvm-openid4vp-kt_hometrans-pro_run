# VP 本轮迁移报告

本轮 run：run-1796043915641-abc0ac7e-4432-44b5-b3f8-638ca71be99a。仅处理 VP，使用本轮新建工程与本轮设备证据。此报告是阶段记录，不是 Runner 完成证书。

## 编译结论

编译通过。报告节点按原流程对清洁主工程执行 devecocli build，实际 exit 0、BUILD SUCCESSFUL，0 修复；产物 `/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/products/apitest/build/default/outputs/default/apitest-default-unsigned.hap`。build-profile.json5 未改，无新增提交，工作区干净。日志：/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/.hometrans/app-migrate/finalize-build.log。

业务逻辑未合入主工程，主工程仍注入 DeferredApiExecutor。主工程构建、Homecheck 与冷启动通过，均不代表真实公开 API 或协议应用交互通过。

## 业务逻辑

本轮实际运行，2 份规格、1 个分组、74 个场景。完成并合并 0 组，失败 1 组；规格完成 0、失败 2。原生完成检查 exit 3：all 1 groups failed; no code landed。没有开放编码块或未终态分组。

| 分组 | 规格 | 设计 | 结果 |
|---|---|---|---|
| G1 g01-vpapp | so-1 目录与搜索；so-2 真实调用与协议 | SPEC_DESIGN_G1_c1.md；SPEC_DESIGN_G1_c2.md | failed，未合并 |

目录块自身已提交 af54788ce9af2a8d35db8d1a3efbf19ef0e9eb26，但同组协议块两次 validation_failure，原生 content-exhausted 后整个组失败，目录块也未落地。两轮问题记录分别位于 /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/.hometrans/spec_group_1/chunk_2/attempt_1/issues.md 与 attempt_2/issues.md；逐场景自检、所有实际日志与退出码保留。当前局部 219 条 Query 绑定未覆盖其余 991 个编号，请求认证、响应派发、完整 JOSE 加解密、实际执行与取消主链尚未闭合。

45 条模型/Runtime 断言与 24 条本次宿主密钥转换断言仅为局部验证，不能代替 ArkTS 构建或应用协议验收。未接线源码已保存 attempt_2/partial-source.zip（10 文件，完整性核验通过）；失败分组提交归档为 /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/.hometrans/wave_1/failed-G1-commits.bundle。原生失败清理已移除工作树与分支，没有第二轮 run 或替代执行。

原生设计校验通过；设计映射检查 exit 0。实际写集审计 audited 0、无落地组，报告 /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/.hometrans/wave_1/claim_audit.json；B4 对 merged 组的集合为空，无业务评审通过结论。B5 按原生工作器结果刷新 0 块、总数 27，/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/.hometrans/wave_1/docs_refresh.json。详细流水线报告：/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/.hometrans/spec_pipeline_report.md。

B2 默认权限检查原始 exit 2：no module.json5 found under the project root。按本轮 build-profile 注册定位 products/apitest，核实 module.type=entry，再由同一 check_permissions.ts 对相同项目、wave 1 使用公开 --entry 完整核验，exit 0；required 0、added 0、missing 0、held 0。原始及复查日志、退出记录分别在 /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/.hometrans/wave_1/permissions-default.log、permissions-entry.log 及对应 exit.json。未创建替代入口、未缩小范围。

## 界面转换

本轮已生成 2 个页面：目录与调用详情，失败 0。原生确认记录 ui_status=ok、manual_follow_ups=11；详见 /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/.hometrans/app-migrate/checkpoints/ui-batch-reviewed.ok 和 /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/.hometrans/batch_report.md。它说明界面阶段产物状态，不说明协议逻辑已实现。

本轮实际抓取覆盖 2/2 页面、1/1 跳转。目录保留 20 个滚动帧，原生 capture_audit 为 DEGRADED(scroll_truncated)，不声称完整滚动到底；调用详情以本次真实页面截图与源码核实。来源 /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/.hometrans/ui_info 与 /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/.hometrans/utg_explore。

快照恢复：本轮初始状态为空，原生 restore-initial 按规则清应用数据；fresh.tar 为本轮真实可恢复快照。round 1 与 round 2 的 stage-end restore-initial 均记录 ok，详见 /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/.hometrans/utg_explore/states.json、cycle_progress.jsonl 与 /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/.hometrans/work/capture-parent-review.json。

采集前置按三个独立调用执行：原生 detach 启动 fixture_server 并返回；单独 d_prereqs check 同配置明确 exit 0；其后新调用首次 run_cycle。服务与检查日志保留，check 日志 /Volumes/AndroidDev/Logs/vp-clean-campaign.HiaGuR/attempt-04/fixture-check-01.log。结束后按原生顺序停止服务并释放设备反向映射。

界面静态、实际编译与冷启动检查通过；目录元数据 1210 项与真实 Android 绑定逐字段核验。真实 API 执行、网络协议、密码与取消行为没有应用验收通过结论。手动跟进的 11 项、原静态错误及修复重跑记录均在界面报告；未将未验证项算作通过。

## 功能清单

功能清单已生成，共 2 份，清单 /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/.hometrans/app-migrate/reqgen/run-20261130-140127/generation/pages/specs.json。本轮 G4 按源页面、目标页面和触发动作核对，场景关联通过 1 条：activity:MainActivity → activity:ApiActivity，触发 onClick@vpapp/src/main/kotlin/Activities.kt:59，场景 6。报告 /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/.hometrans/app-migrate/reqgen/run-20261130-140127/generation/pages/coverage-report.json；该记录只反映跳转证据检查。

## 模块介绍

原生扫描生成并校验 27 块模块介绍，保留架构基线全部 11 条语义行；commit_module_state 成功，design_drift 为空。业务 wave 的 B5 复查更新 0 块、共 27 块。架构目标与代码实际完成度分别记录，未把计划职责作为已实现证据。

## 静态与运行检查

Homecheck 本次原生完整规则扫描 pass，errors 0→0，迁移规则 warnings 0→0，未修改代码；4 条原始 Invalid requestPermissions 诊断保留。报告 /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/.hometrans/homecheck/summary.json，runId 与本 campaign 相符。

模拟器 127.0.0.1:5555 本次安装并启动 com.example.vpharmonyhiagurr04/ApplicationAbility，等待 5000 ms，Smoke PASS、exit 0，日志 /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04/.hometrans/post-smoke-round1.log。该冷启动只验证存活与非白屏，不包含真实 API 交互。失败协议分组未接线、未部署、未验收。

## 失败步骤

- 签名还没配好：仅模拟器，不要求 devecocli auth login；签名未生成。
- 业务逻辑没有全部写完：all 1 groups failed; no code landed。已经写进工程的部分还在。未完成 G1 已列于上文。

以上来自本轮最后一个 run_start 之后的原生失败台账。没有 blocked_acks；没有请求或执行受阻节点重试。

台账共记录 2 个页面。
