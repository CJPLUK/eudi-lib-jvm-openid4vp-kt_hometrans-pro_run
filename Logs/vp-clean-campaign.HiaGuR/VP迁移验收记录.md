# OpenID4VP 迁移验收记录

2026 年 11 月 30 日，伦敦时间。HomeTransPro 第四轮原生终态为 `completed_with_failures`。最终 HAP 编译和模拟器冷启动通过。协议批次达到重试上限，业务分组合入 0/1，设备按钮验收 0 项通过、4 项失败、5 项因缺少前置结果阻塞。[原生迁移报告](<r04-before-logic/.hometrans/app-migrate/logic-convert-report.md>) · [流程终态](<attempt-04/vp-dag/dag-run-state.json>) · [设备验收结果](<acceptance/device-r04/results.json>)

## 四次干净运行

| 轮次 | 结果与处置 | 工作流 token（含缓存输入） | 记录 |
|---|---|---:|---|
| 1 | 架构检查未识别原应用以常量访问的搜索偏好。原 Android 应用改用明确键名，并让首次读取的默认值与界面空查询一致。原检查器复验通过。 | 7,946,407 | [日志](<attempt-01/live.log>) · [计量](<attempt-01/token-usage.json>) |
| 2 | 快照、界面构建与跳转通过。协议工作器两次自检失败，分组未合入。权限检查默认查找遗漏嵌套入口，内层流程停止，外层保留 `waiting_external`。 | 159,471,116 | [日志](<attempt-02/live.log>) · [计量](<attempt-02/token-usage.json>) |
| 3 | 宿主在本地服务就绪检查成功前启动采集。本轮证据未用于验收，宿主已关闭。 | 29,050,901 | [日志](<attempt-03/live.log>) · [计量](<attempt-03/token-usage.json>) |
| 4 | 使用全新设备和输出目录重新启动。服务就绪检查成功后才启动采集。权限检查使用同一工具的 `--entry` 定位本轮真实入口，通过。协议执行器未接入，最终返回失败终态。 | 230,704,759 | [日志](<attempt-04/live.log>) · [计量](<attempt-04/token-usage.json>) |

四轮合计 **427,173,183 token**，其中缓存输入 419,454,464、非缓存输入 7,059,941、输出 658,778。计量涵盖每一轮的迁移宿主和关联工作器，每个会话去重。外层诊断和独立设备验收另行执行。

四轮使用已验证的快照恢复版本，`DEVECO_HOME=/Applications/DevEco-Studio.app/Contents`。第四轮的 Android 源码逐文件取自修复后的原工程，新 APK 在迁移前通过模拟器回归，随后擦除设备、冷启动并核验包与数据已清除。[工具版本与 APK 摘要](<attempt-04/setup.json>) · [第四轮设备清洁核验](<attempt-04/device-migration-ready.log>)

## 原 Android 应用的修复与回归

- 将目录搜索真实读写的偏好键明确为 `catalog/search_query`，保留首次写入、恢复搜索词及保存修改的行为。[应用源码](../../Projects/eudi-openid4vp-bench/vpapp/src/main/kotlin/Activities.kt) · [数据说明复验](<attempt-02/compatibility-check/confirmed.json>)
- 修复公开接口 `#246` 的非空公钥集被反射构造成空集合的问题。原应用通过 Nimbus 解析标准 `JWKSet`，设备上重放同一输入，结果从 `JWKSet cannot be empty` 变为保留公钥的 `PreregisteredClient`。新设备用例通过 #246、#256、#383、#421、#245 构造可信配置并提交请求，核对可信签名的解析结果与不可信签名的拒绝原因。[解析修复](<../../Projects/eudi-openid4vp-bench/vpapp/src/main/kotlin/Runtime.kt>) · [设备逐项证据](<source-diagnosis/fixed-device-summary.json>)
- 修复后的原 Android 公开 API 回归 **1,210/1,210**，JVM 测试 **1,348/1,348**，设备用例 **6/6**。协议库行覆盖率 87.72%，分支覆盖率 69.16%。[原工程全量回归](<source-diagnosis/original-after-full-regression.log>) · [干净 APK 设备回归](<attempt-04/device-regression.json>)

## 界面、G4 与协议验收

第四轮 Android 采集确认 2/2 页、1/1 条跳转。`fresh.tar` 含 `shared_prefs/catalog.xml`。本轮干净设备的初始状态为空，两次原生 `restore-initial` 按空状态清理并成功。长目录只采集到 20 帧，剩余条目依据 Android 源码生成；界面报告保留了视觉和滚动方面的待核对项。鸿蒙端的搜索、详情导航、JSON 编辑及运行按钮已在独立设备验收中实际操作。[采集报告](<r04-before-logic/.hometrans/utg_explore/report.md>) · [快照记录](<r04-before-logic/.hometrans/utg_explore/states.json>) · [界面报告](<r04-before-logic/.hometrans/batch_report.md>)

第四轮发布 2 份规格，7 个目录场景、67 个调用与协议场景。G4 在场景 6 核对了 `MainActivity`、`ApiActivity` 以及 `Activities.kt:59` 的点击事件。G4 的证据和结论也已写入工具自身生成的迁移报告。[跳转审计](<r04-before-logic/.hometrans/app-migrate/reqgen/run-20261130-140127/generation/pages/coverage-report.json>) · [原生报告](<r04-before-logic/.hometrans/app-migrate/logic-convert-report.md>)

原生工作器两次尝试协议批次，最终在隔离工作区生成了 219 条局部绑定，另有 991 个编号尚未实现。45 条模型或运行时断言、24 条宿主密钥转换断言通过。10 个局部源码文件保留在失败归档；整个业务组未合入，最终 HAP 仍使用 `DeferredApiExecutor`。签名请求认证、响应分发、完整 JOSE 加解密和取消执行链仍缺少端到端实现。签名节点独立记录为失败，本次只生成供模拟器验证的未签名 HAP。[协议自检](<r04-before-logic/.hometrans/spec_group_1/chunk_2/attempt_2/issues.md>) · [局部源码归档](<r04-before-logic/.hometrans/spec_group_1/chunk_2/attempt_2/partial-source.zip>) · 最终 HAP（本地路径 `Logs/vp-clean-campaign.HiaGuR/r04-before-logic/.hometrans/final_build/apitest-default-unsigned.hap`）

| 最终 HAP 的按钮验收 | 设备观测 | 结果 |
|---|---|---|
| #947 合法嵌套 DCQL | 提示真实公开 API 实现尚未接入，未产生编码或往返结果 | 失败 |
| #947 未知凭据引用 | 同一提示，未返回未知凭据 ID | 失败 |
| #947 非法 JSON | 确实拒绝输入，提示 `Unexpected Text in JSON: Invalid Token`，与 Android 已有断言要求的 `Unexpected JSON token` 不同 | 失败 |
| #246 合法 ES256 公钥集 | 提示真实公开 API 实现尚未接入，未返回可信客户端引用 | 失败 |
| #256、#383、#421、#245 可信及不可信签名 | 前置调用未能建立客户端、配置和钱包，无法提交这五项测试 | 阻塞 |

已在鸿蒙模拟器 `127.0.0.1:5555` 的本轮前台应用执行。四个实际提交的输入均在点击前逐字回读，保留命令、结果和截图。HAP SHA-256 为 `70324a9b1f00026ba73ad46c7e27db3bb76d491ede9af296d493d5173c26ef79`。[设备操作](<acceptance/device-r04/commands.jsonl>) · [四项结果与五项阻塞](<acceptance/device-r04/results.json>) · [HAP 核验](<acceptance/device-r04/provenance.json>)

原 Android 的 1,210 个有编号的库调用都已有可执行绑定。当前剩余缺口位于鸿蒙执行器和协议移植。继续完成验收所需的实质变更是补齐目标端真实调用和跨平台协议实现并接入应用，或增强 HomeTransPro 对此类 JVM 协议库的转换。相同输入再次干净重跑没有已验证的源应用修复可带入。[Android 绑定清单](<../../Projects/eudi-openid4vp-bench/api/openid4vp/bindings.json>) · [目标端缺口核对](<r04-before-logic/.hometrans/spec_group_1/chunk_2/attempt_2/closure-iteration-3.json>)
