commit-id: af54788ce9af2a8d35db8d1a3efbf19ef0e9eb26
change-type: code
unitId: chunk:g1c1

## 实现

完成 so-1 的 7 个目录场景。复用本轮真实1210项目录与现有页面，补齐保存查询后的光标末尾恢复、存活目录只初始化一次及先保存再筛选；以真实Preferences同步落盘避免未处理的异步flush失败。页面元数据类型经ViewModel边界传递，未修改布局、id、资源注册、路由与任何工具或Android实现。

修改文件：features/apiconsole/src/main/ets/pages/MainPage.ets；features/apiconsole/src/main/ets/viewmodel/MainViewModel.ets。

## 验证

- 原生设计 inspect/validate exit 0，issue_count 0。
- 本次原生 state_doc 状态与API文档读取均 exit 0，见 state_docs_used.md 与 doc-*.log。
- 真实源12绑定与目标目录1210项的id/title/signature/source/parameters逐项对照完全相同，保持源聚合顺序，见 catalog-parity.json。
- 场景逐项自检见 self-check.md；目录路径无mock标记，没有提前网络请求。
- stop_check_hook 实际 exit 0：MVVM与px/vp门禁通过；git diff --check exit 0。
- TASK_BASE..HEAD机械分类：20条非空非注释差异，两个ETS文件，change-type为code（delta-classification.json）。
- 工作树干净。按No-build要求未编译或安装依赖；未声称设备交互或公开协议执行已通过。真实调用执行由后续so-2完成。

## HomeGraph evidence

- start | hmos | `homegraph explore -p "/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04" "MainPage MainViewModel Catalog ApiCall"` → `features/apiconsole/src/main/ets/pages/MainPage.ets:6`、`features/apiconsole/src/main/ets/viewmodel/MainViewModel.ets:14`、`features/apiconsole/src/main/ets/model/Catalog.ets:15`。原始全文 homegraph-start.log；MainPage有多定义，已按工作树pages路径核实。
- design | android | 直接读取明确SPEC锚点 `vpapp/src/main/kotlin/Activities.kt:30-73`、`vpapp/src/main/kotlin/Catalog.kt:2`，无不明确锚点或需扩展调用链，未额外查询索引。
- anchors: `features/apiconsole/src/main/ets/viewmodel/MainViewModel.ets:18`、`features/apiconsole/src/main/ets/viewmodel/MainViewModel.ets:36`、`features/apiconsole/src/main/ets/pages/MainPage.ets:44`。
- index_ahead: none。两个共享索引均只读CLI；未创建工作树索引。
- degraded: none。
