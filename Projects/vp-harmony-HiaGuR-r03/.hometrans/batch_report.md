# VP 本轮 UI 阶段中止记录

状态：STOPPED_BY_HOST。不是 Runner 终态，不宣告迁移完成或验收通过。

## 错误与节点

节点：ui.batch；attempt：run-1796042881148-baccdf5f-2e84-4e65-a13e-31ee34b3ab2b:ui.batch:1。

fixture server 启动后的首次 `d_prereqs.mjs check` exit 1：
`{"ok": false, "why": "config.fixture_server_url names no port: serve has not written it yet"}`

宿主在尚未取得检查通过结果前误启动 run_cycle，违反先通过 prerequisite gate 再启动的顺序。已通过原生 detach stop 停止 run_cycle，依用户“出现中止时停在原处”要求不再推进。随后原生 check exit 0：
`{"ok": true, "port": 65000, "fixture_server_url": "http://10.0.2.2:65000/"}`
后续检查通过不抹去之前的顺序错误。未向 Runner 提交 ui.batch 完成或伪造业务失败；当前原生状态仍 waiting_external / ui.batch。

## 本轮真实产物与验收边界

工程架构、页面关系由 Runner 提交 done；架构工程壳实际编译与冷启动 Smoke: PASS，日志 .hometrans/arch-smoke.log。该结论仅限架构工程壳。

本轮 APK 已安装；静态 UTG 为2个 Activity、1条导航边，2个 View interaction 已审核；控件提取 no_source=2 / widgets=0、ui_elements 有2项 gaps，均保留在静态工作区记录。

资源转换已用本轮 APK 完成，报告 .hometrans/work/resources.report.md：4 inventory/6 mapping，SVG fidelity 0 errors/0 warnings，App identity GATE PASS。资源工作器未运行 UI 或协议验收。

采集循环只进入 p0-fresh，不作页面覆盖或转换完成声明。未生成 UI 业务页面，未进行 UI 构建、交互验收或协议逻辑验收。G4 源页面、目标页面、触发动作核验均未执行，未形成 G4 验收结果。

## 快照恢复与清理

原生 states.json 记录 initial.empty=true、archive=null、restorable=false（干净安装初态）；中止后通过同一 d_prereqs.mjs restore-initial 原生入口清理，exit 0，输出 `{"restored": true, "empty": true}`。没有伪称存在快照归档。

原生 detach 已确认 run_cycle stopped、fixture_server stopped；d_prereqs release exit 0，`{"port":65000,"reverse":false}`。

## 后续人工处理

本 run 保留在原处，由外层按本次证据决定处理。未新建第二个 run，未重写 DAG 状态，未改工具、Android 源码或用户操作说明。
