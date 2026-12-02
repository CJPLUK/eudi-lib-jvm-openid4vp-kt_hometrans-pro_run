# so-1 本轮自检

实现与静态核对结果如下。所有设备运行和编译均未在工作树中执行，不将其记为已验收。

|场景|自检是否通过|不通过原因|
|---|---|---|
|一 完整目录|代码与数据核对通过|1210 项逐项 ID/顺序/标题/签名/源码与本轮 assets 比对通过；首次缺键写空串；实际首次进入待原生设备验收。|
|二 恢复搜索及末尾光标|代码核对通过|读取字符串默认空，恢复后通过控制器定位末尾；输入版本保护阻止迟到恢复覆盖新输入；重复初始化共用 Promise。光标实际位置待原生设备验收。|
|三 输入保存和过滤|代码与数据核对通过|原样保存，toLowerCase/includes 不 trim；串行 put/flush，I/O 完成前输入会在恢复结束持久化最新文本；真实保存/重启待设备验收。|
|四 无匹配|代码与数据核对通过|数据例 impossible vp empty result r02 返回0，无额外空态；页面绑定原样保留。|
|五 清空|代码与数据核对通过|空查询返回1210并保存空字符串。|
|六 目录到详情|代码核对通过|现有按钮回调传真实 api_id；产品详情按目录解析，导航不调用执行器。G4实际触发由宿主本轮验收。|
|七 系统边缘|现有实现静态核对通过|保留 ArkUI 默认安全区，不开全屏/expandSafeArea，原始 padding 位于安全区内；系统避让区域改变时由框架重新布局；标题说明 CopyOptions.LocalDevice 和纵向 Scroll 保留。动态边缘实际验收待宿主。|

|涉及到的mock|是否已删除并替换|真实实现|
|---|---|---|
|无|不涉及|当前场景链 MainPage/MainViewModel/ApiCatalogModel/产品主页/Ability marker sweep 无命中；目录是本轮 APK 的真实1210条，byte-equal inventory/bindings。详情 API 执行器不在本目录搜索或导航触发链内，交下一 chunk 的调用规格。|

- mock sweep exit1 表示无匹配，不是闸门失败。
- stop_check_hook.ts：MVVM + px/vp passed；没有新增 API 返回数参与布局计算，CANDIDATE/GATE 均无新增。
- git diff --check 通过。
- catalog-check.json：1210 uniqueIds，顺序和元数据匹配，两个 assets 与本轮 APK 字节一致。OPENID4VP_144=1、保留首尾空白的查询=0、无匹配=0、空查询=1210。
- 第一遍 unzip 读取遇 Node 默认 maxBuffer 上限 ENOBUFS；以32MiB输出缓冲重跑完成，记录真实失败及纠正。
- network-evidence: not-applicable；本目录不产生网络交换，无请求探测。
- 平台 API 文档：5项语义读成功；has 原有调用超预算未做语义读，明确 api-docs: unavailable，不冒充全 API 文档核验。
- 无 SPEC 行为偏离；采用既有 HarmonyOS 默认安全区实现系统边缘避让。
- 未构建、未安装依赖、未改工具/Android/Runner 台账；最终编译和所有实际交互由后续原生阶段确认。
