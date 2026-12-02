# VP 业务重跑与故障定位

2026 年 12 月 2 日，伦敦时间。HomeTransPro 从 logic.spec_pipeline 续跑，复用经原流程核验的架构、界面、规格与模块介绍。运行使用快照恢复修正版和 /Applications/DevEco-Studio.app/Contents。保留第四轮全量备份，业务工作区独立，监控仅从外部读取文件。VCI 和外部签发未参与。

## 编码任务为何失败

目录批次 7 场景在工作区完成，提交 3504bfd。协议批次含同一规格的全部 67 场景。工作器两次都在已知缺少重要协议实现时开始有次数上限的自检。第二次显著扩展了实现范围，但后两轮主要纠正局部行为和测试输入，未实现 JWE、完整身份信任与证书策略。计数单位为场景，与 API 个数不同。

|尝试|转入第 1 / 2 / 3 轮自检的时间|各轮未通过|关键变化|
|---|---|---|---|
|首次|12:29:57 / 12:32:23 / 12:34:18|47 / 47 / 47|完成 19 种查询与路径构造、编码和引用后开始自检。第三轮场景 27 改为代码检查通过，67 改为未通过。|
|重试|13:39:19 / 13:45:05 / 13:48:22|22 / 22 / 22|已加入 96 类数据载体、HTTP、取消、预注册签名与未加密响应。第三轮场景 62 改为代码检查通过，45 改为未通过。|

13:51:35 重试完成，50 条宿主断言通过。45 项场景代码检查未发现缺项，未在设备验证。剩余 22 项列在下表。工作器给出 validation_failure，调度器以 content-exhausted 关闭协议任务。目录与协议必须同组合入，主工程业务组 0/1 合入。工作器保留了旧类名，但隔离工作区已通过 PublicRuntime 按操作名称分派。监控的静态编号和旧类名计数无法推导接口覆盖率。本轮没有可验证的逐接口执行通过率。

|场景编号|最终未通过原因|
|---|---|
|1、9、10、12、13、14、39、41、45、67|公开接口行为、序列化、重载、回调、64 位值、嵌套边界和错误传播缺少完整实现或验证|
|20、32、33、35、36、37|请求解密、临时密钥、响应及错误加密、公钥可用性|
|22、23、26、64、65、66|多签与客户端信任、X.509、DID、验证方证明和登记证书策略|

场景 36 的规格将前缀错误统一归为 invalid_client。Android 对 InvalidClientIdPrefix 返回 invalid_request，对 UnsupportedClientIdPrefix 和 InvalidClientId 返回 invalid_client。该场景同时缺少加密错误处理。[规格](evidence/chunk_2_spec.md) · [源代码](../../../Projects/vp-android-HiaGuR-r04/openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationRequestErrorCode.kt)

[67 场景逐轮对照](场景逐轮核对.csv) · [首次进度](evidence/attempt_1/progress.md) · [重试进度](evidence/attempt_2/progress.md) · [22 项逐项原因](evidence/attempt_2/issues.md) · [15 个未合入的源码文件](protocol-before-final-review.zip)

## 运行中发生的问题

- 第五轮预检的默认目录含占位符，规格检查 3 失败。显式提供原运行目录后，同一检查器通过。[预检记录](../logic-05/precheck-01/vp-runner-start.json)
- 第五轮宿主初始化派发时误加 --new-run，刚建立的进度被归档，读取报 ENOENT。未开始编码。停止宿主，原状态保留 waiting_external。第六轮使用第四轮备份的独立副本，显式指定 FROM_NODE 与 RUN_DIR，按普通 init 派发。[事故记录](../logic-05/host-incident.json)
- 第六轮 12:52 起模型连接反复中断。13:32 调度检查时任务心跳超期，宿主记录核对前漏发心跳。工作器继续执行，原流程接收迟到的失败证据，关闭依据为内容重试用尽。
- 首次尝试误判 Any 的类型处理。重试先误构造失败容器，再用 HTTP 请求样本测试 DC API，漏填 dc_api 响应方式。纠正后宿主断言通过。报告写入时的字符编码错误已由工作器重写报告并保留原始错误。
- 默认权限检查未找到嵌套入口。按工程注册路径使用原检查器的 --entry 参数后通过。仅有模拟器，未配置 HAP 签名，原流程记录该节点失败后继续。

[实时日志](live.log) · [每 3 秒采样的文件变化](timeline.jsonl) · [原始任务事件](workflow.jsonl) · [宿主事件](host-events.jsonl)

## 最终产物验收

14:00:37 原生状态 completed_with_failures。主工程保留基线 12e0fc0，Homecheck、编译和鸿蒙模拟器冷启动通过。工作流结束后，使用本轮安装包和原有按钮断言，在模拟器前台实际点击并保存输入、输出和截图。

|用例|实际结果|
|---|---|
|#947 合法 DCQL、未知凭据 ID，#246 合法 ES256 公钥集|三项在主工程 ApiCall.ets 第 23 行遇到占位执行器错误|
|#947 非法 JSON|拒绝输入，但提示与 Android 断言不一致|
|#256、#383、#421、#245 的合法与非法签名|#246 无对象引用，五项阻塞|

[原生报告](evidence/native-report.md) · [本轮冷启动](evidence/smoke.log) · [工作流终态](vp-dag/dag-run-state.json) · [设备结果](device-results/results.json) · [HAP 指纹](device-results/provenance.json)

## 工作流 token

按宿主及子会话去重累计。缓存为输入的一部分。外层分析与按钮验收不在统计范围。初次路径预检未启动模型。

|运行|未缓存输入|缓存输入|输出|总量|
|---|---:|---:|---:|---:|
|[第五轮](../logic-05/token-usage.json)|137,577|2,302,336|8,971|2,448,884|
|[第六轮](token-usage.json)|828,971|80,694,656|156,216|81,679,843|
|合计|966,548|82,996,992|165,187|84,128,727|
