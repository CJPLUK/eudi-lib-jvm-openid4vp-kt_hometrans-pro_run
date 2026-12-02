# VP 界面转换报告（本轮）

本轮 run_id: run-1796037375847-8e060b71-8721-4232-ac30-83e6b23f651d。仅VP，新建工程；未复制上轮产物。
Android: /Volumes/AndroidDev/Projects/vp-android-HiaGuR-r02
Harmony: /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02
APK: /Volumes/AndroidDev/Projects/vp-android-HiaGuR-r02/vpapp/build/outputs/apk/debug/vpapp-debug.apk

## 覆盖总表

{
  "static_nodes": 2,
  "pages_captured": 2,
  "pages_tree_only": 0,
  "pages_capture_rejected": 0,
  "pages_capture_unverified": 0,
  "pages_scroll_gap": 0,
  "pages_scroll_degraded": 1,
  "pages_source_only": 0,
  "attached": 0,
  "skipped": 0,
  "page_dirs_total": 2,
  "stale_source_only_removed": 0,
  "placement": "complete",
  "groups": 2,
  "entry_node": "activity:MainActivity",
  "groups_by_class": {
    "host-chain": 1,
    "serial": 0,
    "self-contained": 1
  },
  "groups_by_stage": {
    "0": 1,
    "1": 1,
    "2": 0
  },
  "group_warnings": 0
}

静态节点2，逐项对应以下两行；skip行0，附属节点0。入口 activity:MainActivity；无warning组，无需拆组，无after依赖链。两组按架构放在features/apiworkbench，产品HAP负责Ability与路由。captured2，像素接受2、rejected0、tree-only0；capture_audit exit0但DEGRADED：MainActivity滚动20帧truncated，未声称完整滚动覆盖。

## Per-page results

| group | 静态页面 | 目录 | tier | status | output | summary |
|---|---|---|---|---|---|---|
| G001 | activity:MainActivity | page_0001_MainActivity | captured | done | ["features/apiworkbench/src/main/ets/model/ApiCatalogModel.ets","features/apiworkbench/src/main/ets/pages/MainPage.ets","features/apiworkbench/src/main/ets/viewmodel/MainViewModel.ets"] | phase5 blocking 0 |
| G002 | activity:ApiActivity | page_0002_ApiActivity | captured | done | ["features/apiworkbench/src/main/ets/pages/ApiPage.ets","features/apiworkbench/src/main/ets/viewmodel/ApiViewModel.ets"] | phase5 blocking 0 |

组证据：/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02/.hometrans/queue_logs/G001.report.md、G002.report.md。两组均完成实际Phase5两轮；第2轮零修改。父侧group_pass机械复核blocking0并分别提交0adabe54、5724bcd5。父侧读报告与代码、核对源行与算式，无parent-reconstructed证据。接线提交a3ee11c；编译根容器修复9b6aaca。

## Build status

- 全工程静态检查：8 ETS/4模块，最终GATE0、CANDIDATES0、orphan-component0；父侧重跑同结果。
- 真实编译SUCCESS，第1次10905210根容器错误已定位修复，第2次通过；unsigned HAP仅安装鸿蒙模拟器127.0.0.1:5555。
- 冷启动 Smoke PASS，5000ms、1轮，见 /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02/.hometrans/work/verify-smoke.log。编译通过不表示协议实现验收通过。
- 父侧对接线以来所有修改/未跟踪ETS（27文件）phase5_check blocking0；verify以来修改的MainPage再查blocking0。fullsize-container候选是MainCatalogView根交互Column，无Stack覆盖；报告已有交互证据。局部扫描的batch-level hit由全工程static orphan0复核，不隐去局部输出。
- 构建的app_name/page_text_font_size/page_show资源同名WARN保留在verify-build-2.log，未隐藏。

## 本轮真实交互与状态恢复

Android本轮 /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02/.hometrans/utg_explore/report.md：2/2静态页、1/1静态边确认；任务1、atomic actions24、observations25。目录→点击API条目→ApiActivity的实际source/target/action_chain见events.jsonl edge_mapping；没有外部探索器。cycle finished=true、round2，skipped=[r2:A-D: later rounds run direct launch only]、failed_phases=[]。

初始Android状态为未启动空数据，initial.empty=true、archive=null；fresh.tar是本轮真实首启快照。states.json时间线两次restore-initial (empty: cleared)，最终恢复初始空数据；不声称恢复了不存在的initial.tar。快照与恢复证据位于 /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02/.hometrans/utg_explore/states.json、snapshots/、cycle_progress.jsonl，以及 /Volumes/AndroidDev/Logs/vp-clean-campaign.HiaGuR/attempt-02/vp-capture-evidence.json。

鸿蒙本轮真实交互：MainPage空搜索1210/1210→输入openid4vp_144→匹配1条→点击id=openid4vp_144→ApiPage同标题、签名、源码:488、{}→实际编辑JSON→点击运行→真实缺失执行器错误→Back返回筛选目录→清空搜索恢复1210/1210。详表和每个截图/组件树/动作日志在 /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02/.hometrans/work/verify.report.md；父侧已打开verify-run-visible.png，确认实际显示调用失败及未接入错误。

这不是后续SPEC G4门禁结论；本节点未运行G4。真实协议实现和验收待原生业务节点，不能从UI、编译或Smoke推导完成。

## Manual Follow-up TODOs

1. 视觉未校准：目标详情长标题2行、源码3行，运行按钮视觉显示“运行 …”；正文换行/行高、阴影、IME外观未判定完全一致。仅144详情做了实际操作，未逐点1210项。见verify.report.md与verify-detail.png、verify-run-visible.png。
2. MainActivity源滚动20帧truncated（capture_audit.scroll_degraded1，hard-gap0）：采集到的帧真实，之后条目由完整1210目录和源行模板转换；未宣称全目录逐像素验证。
3. 后续原生业务节点接线：G001#3、G002#2 deferred:logic.spec_pipeline。ApiExecutionPort尚未安装，实测“公开 API 执行器尚未接入”。serializer往返、对象引用、真实网络、协议成功/失败和30秒超时均未验收；严禁用目录metadata或固定成功值替代真实实现链。
4. 资源文档审计缺口：非图像inventory/bindings资产未列入mapping审计行、drawable图标分类写成mipmap、固定文案PNG与实际SVG不符、generation timestamp缺项。实际资产原样保留、SVG fidelity与identity门禁通过；不称全部文档契约完整。见 /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02/.hometrans/work/resources.report.md。
5. 静态布局提取限制：代码构造UI的widget计数0，group_pack未自动定位成员文件；工作器已实际读取Activities.kt/Catalog.kt/Runtime.kt等源文件并引用真实证据，未修改工具补洞。

deferred_human.json items=[]；dynamic_only0、foreign_tree_captures0；无树截图阻断页，无空白页，无未接线UI入口。draw_coverage degraded输出原样：(none)。

## 宿主与清理

PARADIGM=V2，STATE_DOCS check成功29key。image_read由本UI节点独立新探测code matched得true，未沿用bootstrap；截图由工作器逐帧读取。host_env报告unknown/enable，auto模式未重启或修改宿主配置，使用本会话原生子任务、台账与完成文件接续，无shell worker冒充skill。

按Step7顺序先stop run_cycle（exited）、再stop fixture_server（stopped）、release端口62928（emulator无adb reverse），然后写本报告。没有后台fixture服务残留。
