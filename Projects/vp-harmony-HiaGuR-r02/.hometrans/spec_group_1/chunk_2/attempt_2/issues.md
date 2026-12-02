# chunk:g1c2 attempt 2

type: validation_failure
unitId: chunk:g1c2

本版 coder 三轮自检后，44 场景的完整公开 API/协议执行链仍未闭合，按 Procedure 2 不提交。没有新commit、没有commit-info、没有编译/设备/协议验收成功声明。未动Runner/dispatch台账。

## 精确未实现/未验证项

- 1210 个公开编号的全量真实绑定与公开类型图没有完成，ApiExecutionBinding仍未安装实际执行器（ApiViewModel.ets:29继续明确错误）；不得将局部适配或目录元数据作为成功结果。
- Runtime基础已有进程引用、递归与基础值转换，但全量构造默认、接口回调、函数引用、Long精度与Kotlin集合等价性未完整实现；场景4及9–17不可宣告通过。
- 633–654部分编号已有真实ClaimPath操作适配和类型工厂，DCQL serializer为真实解码/编码再解码；但655回调、947全局注册与完整应用链尚未闭合，场景18–23未验。
- 交易数据实体的Base64URL、查询引用与同格式校验已写，43/44/45/54/61没有接入完整公开执行器，场景24–26未验。
- 配置校验类为部分基础，没有完整OpenId4VPConfig、密钥与实际签名加密消费链，场景27–29未完成端到端闭合。
- 244/245/420/421工厂、JWS算法/签名/信任/nonce/aud/客户端认证、请求解密与登记证书策略未实现完整链，场景30–36、43–44失败。
- 409–411/439–443响应与错误分派、真实vp_token/状态编码、ECDH/RSA JWE加密和可解密验证均未完成，场景37–42失败。没有伪加密或预设协议成功替代。
- 详情cause优先、普通取消/超时及页面真实交互尚未完成本次设备验收；基础CallLifetime未装配至页面任务。
- 全44项详见本attempt新鲜self-check.md，未验证项全部保留，不跳过。

## 本次真实部分产物（未提交）

工作树 /Volumes/AndroidDev/Projects/wt/vp-harmony-HiaGuR-r02/g1r0：
- common/runtimeservices/src/main/ets/transport/ProtocolHttpClient.ets：完整URL精确响应输入、真实平台HTTP与表单、30000ms期限、取消/释放。
- common/runtimeservices/src/main/ets/cryptography/Base64Url.ets：实际Base64URL/UTF8编解码。
- features/presentationprotocol/src/main/ets/requests/{TransactionData,ProtocolConfiguration}.ets：交易/配置基础。
- features/apiworkbench/src/main/ets/execution/{RuntimeValues,ClaimPathBindings}.ets：进程引用/转换基础和明确编号路径操作适配。
- features/presentationprotocol/src/main/ets/queries/DcqlSerializer.ets：实际DCQL往返转换。
- 本run attempt1的ClaimPath/Dcql保留使用，没有复制其成功证据。
九文件本次实际hash在partial-files.json，接线需求在wiring.md（失败attempt，不应作为交付应用）。

## 实际检查

- stop_check_hook.ts exit 0（MVVM/单位），不等于编译或协议验收。
- git diff --check exit 0；未提交新文件不在diff补丁内，不据此宣称全量验证。
- HEAD仍62575a0fa12f1f8ead1662184ec4ef59cb29c13c。未stage/commit/build/ohpm/install/deploy；源与工具只读。
- state-docs not-applicable（本次未改变UI状态），平台API语义证据有缺口，api-docs unavailable已明确记录。

## HomeGraph evidence

- start | hmos | explore -p /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02 'ApiExecutionBinding ApiViewModel ApiDetailView' → features/apiworkbench/src/main/ets/viewmodel/ApiViewModel.ets:21、features/apiworkbench/src/main/ets/pages/ApiPage.ets:21；完整读取Partial locator并按工作树核对。
- code | hmos | impact -p /Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r02 -d 2 ApiExecutionBinding → ApiViewModel.ets:21、26、64、94。
- source anchors read: vpapp/src/main/kotlin/Runtime.kt:27、55、114，BenchBindings中630–655/947真实操作，openid4vp/.../AuthorizationRequestResolver.kt:115、Config.kt:217/406、internal/request/RequestAuthenticator.kt:107、internal/response/ResponseEncryption.kt:37。
- degraded: source-readonly reused current-run Android index；未init/sync/index/unlock；工作树没有索引。
