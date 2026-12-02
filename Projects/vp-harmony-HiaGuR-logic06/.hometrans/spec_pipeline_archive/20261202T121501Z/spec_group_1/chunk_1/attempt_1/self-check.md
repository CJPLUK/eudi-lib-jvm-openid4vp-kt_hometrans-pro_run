# chunk:g1c1 场景自检（第 1 次）

|场景|自检是否通过|不通过原因|
|---|---|---|
|so-1 场景一：首次初始化完整目录|是（源码路径及静态数据核验）|无。真实 catalog 偏好缺键时 putSync 空串并 flushSync；目录 12 分片1210项保持顺序；页面标题、说明、按钮与数量复用。|
|so-1 场景二：重建回读原查询|是（源码路径核验）|无。新VM回读 search_query 默认空串，保留原文；TextInput首次出现后caretPosition(query.length)。|
|so-1 场景三：输入保存与筛选|是（源码路径核验）|无。先 putSync 原文并真实持久化，再不区分大小写按标题或编号包含筛选，顺序不变。|
|so-1 场景四：无命中|是（源码路径核验）|无。真实filter结果为空数组，计数为0，搜索文本保留；未增加提示内容。|
|so-1 场景五：清空恢复全部|是（源码路径核验）|无。保存空串，includes空串命中所有1210项，复用完整目录。|
|so-1 场景六：真实条目导航|是（源码路径核验）|无。原 onOpenApi(api.id)→pages/ApiPage api_id→Catalog.find；目录5字段与真实12绑定逐项一致（catalog-parity.json）。未提前执行API。|
|so-1 场景七：普通返回保留目录|是（源码路径核验）|无。VM初始化一次，仍存在页面保留原query/entries，不加返回重读或协议调用。|

|涉及到的mock|是否已删除并替换|真实实现|
|---|---|---|
|本块7个场景涉及的目录/筛选/偏好路径无mock|不涉及|原生标记扫描无命中；目录1210项5字段与源12绑定、聚合顺序逐一对照，无元数据替换；Preferences真实读写。|

- Api执行器仍属于后续so-2协议执行链；本块仅完成目录与进入详情元数据，没有宣称其已实现、协议运行已通过。
- state_docs_used.md记录本次实际官方读取；query/entries/persistenceError采用@ObservedV2+@Trace，vm采用@Local，countLabel采用@Computed。
- 没有新增尺寸或布局计算、API返回数字、URL、网络请求。network-evidence: not-applicable（目录浏览/搜索不发送网络）。
- 布局、全部现有id、资源引用、标签和路由入口未变；去除页面对model的直接导入，元数据类型通过VM边界导出。
- 原生设计 inspect/validate exit0 issue0；stop_check_hook实际exit0，MVVM及px/vp通过；git diff --check exit0。
- 本自检是源码与静态门禁结论，不冒充编译、设备交互或协议验收；这些交由原生B3及后续真实设备检查。
