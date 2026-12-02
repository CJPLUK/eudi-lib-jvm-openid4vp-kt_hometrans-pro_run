# VP 迁移停机记录

本次先执行 VP，采用已核对散列的 HomeTransPro G4 修复版和原生 DAG Runner。

原生节点停在 `logic.spec_pipeline`，Runner 状态为 `waiting_external`。宿主进程已经退出，编码节点尚无完成回调。负责等待编码结果的子会话在宿主退出时记录以下错误。

`2026-11-27T14:46:08.050028Z ERROR codex_core::session: failed to record rollout items: thread 01a21d78-4b7b-7a82-bfd0-5c6dd6dc8d19 not found`

VCI 尚未启动。Runner 状态、旧工程和本轮产物保留供核对。

## 已确认的阶段结果

- 工程架构、页面关系和模块说明已完成。
- 官方文档检查通过 29 份。界面采集在快照阶段报 `snapshot_app_data failed: eu.eudi.bench.openid4vp has no app data`。Runner 将该阶段记为软失败。
- 两份功能清单完整发布。新版 G4 按源页面、目标页面和触发动作验证了第 5 场景的跳转，跳转诊断为 0。

## Token 用量

- 合计 46,636,401
- 缓存输入 45,573,760
- 未缓存输入 986,067
- 输出 76,574

统计含主会话及其子会话，共 12 个会话。
