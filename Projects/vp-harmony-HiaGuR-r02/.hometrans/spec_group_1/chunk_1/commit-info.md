commit-id: 62575a0fa12f1f8ead1662184ec4ef59cb29c13c
change-type: code
unitId: chunk:g1c1

## 实现

so-1 七场景沿用本轮真实目录与既有页面，补齐搜索恢复末尾光标、初始化期间输入保存与迟到读取保护。仅修改 MainPage 和 MainViewModel。TASK_BASE: 1c5e0878162f698291ef5b78c1312c93d33c09db。

## 验证

设计输出验证 exit0；MVVM/px-vp hook exit0；git diff --check exit0；catalog-check.json 核对1210唯一编号、全量顺序/标题/签名/源码与本轮 APK assets字节一致。机械差分判定 code。本工作树未编译或设备运行；self-check.md明确列出实际交互待后续原生验收。平台 has 语义读超5项预算，api-docs: unavailable 已记录。

## HomeGraph evidence

- start | hmos | explore -p /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02 'MainViewModel MainCatalogView ApiCatalogModel' → features/apiworkbench/src/main/ets/pages/MainPage.ets:5, features/apiworkbench/src/main/ets/viewmodel/MainViewModel.ets:6, features/apiworkbench/src/main/ets/model/ApiCatalogModel.ets:4。
- Android 已有明确锚点，直接读取 vpapp/src/main/kotlin/Activities.kt:16、29、36、49、59、64，未重复按场景查询索引。
- index_ahead: none；工作树实际文件核对后原位扩展。
- degraded: Android source-readonly reused current-run index；未init/sync/index/unlock，未写源目录。
- 该次 explore 为 Partial locator，完整读取输出，并用工作树文件补足不确定关系，未以footer作新鲜度证明。

## 后续验收

本次提交不确认编译或设备通过。B3统一编译后须检验恢复搜索光标、快速输入持久化、目录→详情实际触发和系统边缘变化；协议执行在下一chunk。
