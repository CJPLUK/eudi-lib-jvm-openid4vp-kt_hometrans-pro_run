# chunk:g1c1 自检第1轮

|场景|自检是否通过|不通过原因|
|---|---|---|
|so-1 场景一：首次目录|通过（代码链检查）|hasSync缺失分支putSync空串+flush；全部12分片共1210项/1210唯一编号，与源码5个元数据字段完全相等；标题和说明资源与SPEC一致。|
|so-1 场景二：重建恢复|通过（代码链检查）|新VM同步getSync原文，filter保序且不trim；TextInput挂载后控制器将光标移至query.length；不发起公开调用。|
|so-1 场景三：输入立即更新|通过（代码链检查）|onChange→updateQuery→query/entries赋值与putSync原文/flush；Trace+Computed下一帧更新数量；大小写命中与元数据样本核对。|
|so-1 场景四：无命中|通过（代码链检查）|原始空格/不存在文本保留，filter为0；没有空结果提示或额外调用。|
|so-1 场景五：清空|通过（代码链检查）|空串includes命中全部1210；保存空串；原Catalog顺序不变。|
|so-1 场景六：点击对应调用|通过（代码链检查）|api.id→onOpenApi→router params api_id→产品ApiRoutePage→ApiViewModel Catalog.find exact id；标题/签名/来源/参数类型从该条目展示；页面创建不执行executor。|
|so-1 场景七：返回保留|通过（代码链检查）|存续vm retained；无onPageShow回读；initialize幂等闸防重复初始化；无返回执行。|

|涉及到的mock|是否已删除并替换|真实实现|
|---|---|---|
|目录浏览/搜索/保存链无mock标记|不涉及|Catalog0..11为源码真实公开绑定元数据，非模拟；Preferences真实平台持久化。|
|ApiPage DeferredApiExecutor|不在本chunk浏览/搜索/进入元数据链上执行|真实运行属于so-2；本chunk不调用execute，不把其缺失隐藏或宣称协议已实现。|

## 第1轮实际修正和范围
本轮自检未发现新的逻辑失败，未执行第2/3轮。进入自检前实际修正：补光标末尾；存续VM初始化幂等；flush Promise拒绝处理；页面只依赖VM目录投影，移除直接model导入。没有未完成的so-1场景代码；设备实测、持久化跨进程实测和编译未做（原流程规定B3/后续验证负责，coder禁止构建/设备探测），不将静态检查表述为运行验证。

## 原始验证
- 元数据1210项/1210唯一编号，5字段逐项逐序与12个BenchBindings相等，见catalog-verification.json。
- 空串1210，CLIENT 201，openid4vp_1 322，双空格0，NO_MATCH_zzzz 0。
- 原生stop_check_hook.ts：MVVM + px/vp unit checks passed；git diff --check退出0。
- 无新增API布局计算；无check_units候选，无px/vp混用。
- URL不涉及；浏览、搜索、恢复、进入目录详情均无网络交换。
- network-evidence: not-applicable (so-1 performs no request and no response decoding; no probes sent)。
- 文档预算遗漏原有hasSync和未变更router.pushUrl语义重读，state_docs_used.md已如实标unavailable；不阻断chunk。
