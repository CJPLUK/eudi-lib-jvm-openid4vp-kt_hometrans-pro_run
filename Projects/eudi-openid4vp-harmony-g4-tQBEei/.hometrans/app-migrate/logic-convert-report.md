# VP 迁移报告

本报告汇总既有原生 VP run `run-1795789187365-035c1300-0482-48f9-a7ee-f05f823e3640` 的阶段结果；报告本身不是完成证书，最终状态由 Runner 核验。原逻辑 attempt 1、派工 run r-4bbefe、波次 1 均未重置。

## 编译结论

编译通过。业务逻辑 Finalization 的最终编译为 SUCCESS；因全部分组失败，按迁移报告节点规则在干净主工程上额外执行一次兜底编译，也为 SUCCESS，零修复、无新提交、git 工作区干净。证据：`final_build/fallback-build-report.json`。未修改签名配置。

冷启动 PASS，证据：`../spec_pipeline_smoke.log`。当前可构建、可冷启动的仍是现有工程；未完成的业务场景没有因此转为成功。

## 业务逻辑

2 份规格：完成 0，失败 2；1 个分组：完成 0，失败 1；24 个场景均未完成。原生完成检查 exit 3，原文：`all 1 groups failed; no code landed`。groups_terminal=true、finalized=true、open_chunks=0、unfinished=[]。

编码原任务和唯一一次内容重试均失败；证据检查两次均认定 issues，第二次后原工具记入 close(content-exhausted) 和 group-fail。未重复派发已结束任务，没有重置 run、波次或 worktree generation，没有代码合入主工程。真实调用链、原生类型和对象注册、协议提供者、序列化、会话存储、取消与 30 秒超时、HTTP 生命周期及页面绑定均未交付。逐场景失败原因见 `../spec_group_1/chunk_1/attempt_2/issues.md`，前次记录仍在 attempt_1。

| 分组 | 规格 | 场景 | 结果 | 提交 |
|---|---|---|---|---|
| G1 g01-vpapp | so-1、so-2 | 24 | failed / content-exhausted | 无 |

| 规格 | 状态 | Stage | Design | Commit |
|---|---|---|---|---|
| so-1 公开调用目录与搜索-SPEC | failed | None | None | None |
| so-2 公开调用参数与结果-SPEC | failed | None | None | None |

设计索引原文：

# Design map

| G | Group (dir) | Specs | Scenarios | Design File | UI Sequence | Start | End |
|---|---|---|---|---|---|---|---|
| 1 | g01-vpapp | so-1..so-2 | 24 | SPEC_DESIGN_G1_c1.md (design valid; coding failed) | | 2026-11-27T14:45:03.304Z | 2026-11-27T15:07:52.043302+00:00 |

实际写入审计：

```json
{
  "wave": 1,
  "base": "f27d335125e00325aa867f7e954e322947a3f394",
  "groups": {},
  "cross_group_overlaps": []
}
```

B3 编译成功；没有已合并分组，因此评审集为空；B5 文档刷新成功（更新 0 / 共 24 模块）。失败分组未被标为 C 完成。Homecheck 因 I2 已记录的环境缺失为 SKIPPED，遵循原恢复规则未重试，不计静态检查通过。完整流水线报告：`../spec_pipeline_report.md`。原生派工台账：`../dispatch/ledger.jsonl`，最终快照 `../dispatch/ledger.final-20261127T150832Z.jsonl`；无活动或未解决任务，waker 已停止。未提交目录和 ViewModel 仍在失败工作树 `/Volumes/AndroidDev/Projects/wt/eudi-openid4vp-harmony-g4-tQBEei/g1r0`，不计入已迁实现。

## 界面转换

界面转换失败。核对点 ui_status=failed，无成功转换页面或转换分组。抓取在应用数据快照步骤失败，原文：`AdapterError: snapshot_app_data failed: eu.eudi.bench.openid4vp has no app data`。未重试或绕过抓取门禁。证据：`checkpoints/ui-batch-reviewed.ok`、`../jobs/run_cycle.log`、`../batch_report.md`。资源转换已输出资源映射，但不代表界面已转换。

## 功能清单

功能清单已生成，共 2 份。G4 按源页面、目标页面和触发动作核对，通过的场景关联数为 1：MainActivity → ApiActivity，触发 onClick@vpapp/src/main/kotlin/Activities.kt:50，场景 5。该记录只反映跳转证据检查。

报告路径：`reqgen/run-20261127-143221/generation/pages/coverage-report.json`；清单：同目录 `specs.json`。

## 模块介绍

模块介绍已生成，24 份模块文档；波次文档刷新成功且无增量变化。工程架构与页面关系步骤已完成。

## 签名

仅连接模拟器 127.0.0.1:5555。签名阶段原生记录失败：`仅模拟器，不要求 devecocli auth login；签名未生成`。后续按原规则使用未签名 HAP 编译与冷启动。

## 本轮失败汇总

以下为最后一个 run_start 后原生台账中的全部失败，保留原始原因；阶段名使用面向用户的名称。

### 界面转换（failed）

```text
stage failed: d_prereqs.mjs snapshot --config /Volumes/AndroidDev/Projects/eudi-openid4vp-harmony-g4-tQBEei/.hometrans/utg_explore/config.json
pshot_app_data failed: ${pkg} has ${Array.isArray(given) ? 'none of ' + wanted.join(', ') : 'no app data'}`); }
                                ^

AdapterError: snapshot_app_data failed: eu.eudi.bench.openid4vp has no app data
    at DeviceAdapter.act (file:///Volumes/AndroidDev/Logs/eudi-hometrans-g4-rerun.tQBEei/tool/skills/a2h-utg-explorer/scripts/utg_explorer/adapters.mjs:1424:33)
    at takeSnapshot (file:///Volumes/AndroidDev/Logs/eudi-hometrans-g4-rerun.tQBEei/tool/skills/a2h-utg-explorer/scripts/d_prereqs.mjs:174:10)
    at file:///Volumes/AndroidDev/Logs/eudi-hometrans-g4-rerun.tQBEei/tool/skills/a2h-utg-explorer/scripts/d_prereqs.mjs:140:20
    at deviceLock (file:///Volumes/AndroidDev/Logs/eudi-hometrans-g4-rerun.tQBEei/tool/skills/a2h-utg-explorer/scripts/utg_explorer/task_runner.mjs:157:16)
    at snapshot (file:///Volumes/AndroidDev/Logs/eudi-hometrans-g4-rerun.tQBEei/tool/skills/a2h-utg-explorer/scripts/d_prereqs.mjs:135:12)
    at main (file:///Volumes/AndroidDev/Logs/eudi-hometrans-g4-rerun.tQBEei/tool/skills/a2h-utg-explorer/scripts/d_prereqs.mjs:788:50)
    at runMain (file:///Volumes/AndroidDev/Logs/eudi-hometrans-g4-rerun.tQBEei/tool/skills/a2h-utg-explorer/scripts/utg_explorer/_py.mjs:2036:9)
    at file:///Volumes/AndroidDev/Logs/eudi-hometrans-g4-rerun.tQBEei/tool/skills/a2h-utg-explorer/scripts/d_prereqs.mjs:802:97
    at ModuleJob.run (node:internal/modules/esm/module_job:439:25)
    at async node:internal/modules/esm/loader:643:26

Node.js v24.19.0
```

### 签名（failed）

```text
仅模拟器，不要求 devecocli auth login；签名未生成
```

### 业务逻辑（failed）

```text
all 1 groups failed; no code landed; specs_total=2 specs_done=0 specs_failed=2; groups_total=1 groups_done=0 groups_failed=1; final_build=SUCCESS; smoke=PASS; Finalization complete. check_spec_pipeline_done exit 3; unfinished=[]; report=/Volumes/AndroidDev/Projects/eudi-openid4vp-harmony-g4-tQBEei/.hometrans/spec_pipeline_report.md
```

## 人工确认与边界

blocked_acks：无；没有确认或重试 Runner 阻塞。四项外部开发签发继续暂停，VCI 未启动。工具、工作流和 Android 源工程未被补丁替换。权限默认入口发现曾报错，随后使用同一工具支持的 --entry 参数定位 products/bench，原文与核验结果保留在波次日志中。

## 工程级迁移台账

由原生 source_fp.mjs 与 migration_manifest.mjs 写入 `../migration_manifest.json`，匹配本轮逻辑状态，界面页 0、逻辑规格 2、skipped=[]。台账共记录 2 个页面。
