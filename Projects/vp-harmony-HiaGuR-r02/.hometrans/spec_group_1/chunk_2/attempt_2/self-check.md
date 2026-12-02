# chunk:g1c2 attempt 2 自检

unitId: chunk:g1c2

## 三轮自检

1. 对照原始 Runtime/Config/交易源码检查基础实现，发现取消与超时混淆、取消后二次destroy、配置字段不全等问题，修正取消原因保留、请求释放与 SupportedRequestUriMethods/Post 字段。该轮完整公开绑定检查仍失败。
2. 对照 BenchBindings 实际编号补 ClaimPathBindings/类型工厂及 DcqlSerializer，消除从元数据标题推断操作；复查类型构造与回调，全量类型目录、655回调及完整执行器仍不成立。
3. 对全部44场景逐项闭合检查，静态MVVM/单位hook通过，但协议工厂、认证、JWE、响应、登记策略和全1210绑定链仍失败，达到本版自检上限后按Procedure 2不提交。

|场景|自检是否通过|不通过原因|
|---|---|---|
| so-2 场景1 | 否 | 既有目录按 api_id 路由和参数展示路径仍在；本 attempt 未执行设备交互，且协议调用链未闭合。 |
| so-2 场景2 | 否 | 既有 HAP wrapper 无编号回退静态路径存在；本 attempt 未运行未携带编号的实际入口。 |
| so-2 场景3 | 否 | 既有 JSON 初值生成仍在；nullable optional 标记与各类型完整规则未逐 API 运行核对。 |
| so-2 场景4 | 否 | 1210 ID 对应真实绑定未完成；没有可安装的完整公开 API 执行器。 |
| so-2 场景5 | 否 | 既有异常展示未实现 cause 优先完整规则；本次未触发真实解析失败界面。 |
| so-2 场景6 | 否 | Format 实体有真实空白校验，但编号 412 未注册到应用执行器，不能算端到端通过。 |
| so-2 场景7 | 否 | CallLifetime 实现三十秒期限/销毁，但未连接实际执行器，未做真实30秒任务验收。 |
| so-2 场景8 | 否 | 取消基础区分 TimeoutCancellationException 和 CancellationException，页面任务尚未接线，未验离页取消。 |
| so-2 场景9 | 否 | RuntimeValues 已保留对象身份及递增编号/二元与列表展开，但没有全量公开返回值与应用展示链。 |
| so-2 场景10 | 否 | RuntimeValues.reference 实现不存在编号错误，但未由完整公开绑定触发。 |
| so-2 场景11 | 否 | PublicTypes/RuntimeDecoder 有明确类型兼容验证，但全量父类型图未注册。 |
| so-2 场景12 | 否 | RuntimeDecoder 在每层先检查 depth<16，但完整类型构造链未装配与验证。 |
| so-2 场景13 | 否 | 已实现公开类型工厂接口和 ClaimPath/Element实际工厂；枚举、所有单例及可选构造字段目录未全量实现。 |
| so-2 场景14 | 否 | 基础转换部分已写；ByteArray/JWK/算法对象未连接，Long精度与全部 Kotlin 集合等价性未闭合。 |
| so-2 场景15 | 否 | 真实接口代理和现有函数引用调用分派未完成；不以固定回调成功值冒充。 |
| so-2 场景16 | 否 | ProtocolHttpClient 实现完整URL精确匹配和真实HTTP路径，但没有公开HttpClient参数注册/端到端调用。 |
| so-2 场景17 | 否 | DcqlSerializer 是真实对象且可解码编码，但完整serializer工厂目录及编号947应用注册未完成。 |
| so-2 场景18 | 否 | DcqlSerializer 完成真实DCQL解码编码再解码基础；未通过编号947实际触发验收。 |
| so-2 场景19 | 否 | DCQL 对未知查询引用已有真实校验，尚未从编号947应用调用验证失败。 |
| so-2 场景20 | 否 | ClaimPathBindings 显式映射633–654实际操作，但655分支回调及全局执行器注册未完成。 |
| so-2 场景21 | 否 | ClaimElement.array 和 ClaimPath 数值校验拒绝负数；编号648未装入应用调用链。 |
| so-2 场景22 | 否 | DCQL 实体默认语义保留，公开构造输入类型映射/注册及后续复用未完成。 |
| so-2 场景23 | 否 | DCQL 重复标识校验仍在；没有运行编号对应输入获取真实失败界面。 |
| so-2 场景24 | 否 | TransactionData 完成Base64URL与type/credential_ids覆盖及默认sha-256基础；43/44/45/54/61未注册。 |
| so-2 场景25 | 否 | TransactionData.parse 实际比对查询标识，但编号43未注册且未运行。 |
| so-2 场景26 | 否 | TransactionData.parse 实际验证同一格式，应用链未连接。 |
| so-2 场景27 | 否 | 配置实体有部分实际校验，完整配置/密钥/运行工厂与签名加密消费链未建立。 |
| so-2 场景28 | 否 | 空算法列表校验已写，303绑定未装配与实际运行。 |
| so-2 场景29 | 否 | 时钟偏移上限校验已写，353绑定未装配与实际运行。 |
| so-2 场景30 | 否 | HTTP请求基础不是已认证协议解析器；签名、aud、client_id、wallet_nonce、信任链与结果组装未完成。 |
| so-2 场景31 | 否 | 完整POST wallet_metadata、随机nonce、请求解密与验证工厂未完成。 |
| so-2 场景32 | 否 | 真实JWS验证/密钥信任策略未实现；不能用预定Invalid signature字符串冒充密码学验证。 |
| so-2 场景33 | 否 | request与request_uri互斥的完整请求解析入口未实现；不能确认阻止远程获取。 |
| so-2 场景34 | 否 | 数字凭证工厂421与245完整请求解析、格式与origin校验链未实现。 |
| so-2 场景35 | 否 | DC API协议拒绝对象和dispatchDetails完整真实路径未实现。 |
| so-2 场景36 | 否 | 钱包能力与查询格式交集的完整配置解析链未实现。 |
| so-2 场景37 | 否 | 真实同意结果、vp_token组织、direct_post与服务器结果解析未实现；只有HTTP基础。 |
| so-2 场景38 | 否 | 未形成可用direct_post链，不能证明非2xx拒绝保留行为。 |
| so-2 场景39 | 否 | 实际JWE、ECDH/RSA密钥处理和可解密密文尚未实现；绝不以JSON/Base64冒充加密。 |
| so-2 场景40 | 否 | query/fragment及jwt响应完整URI编码/加密分派未实现。 |
| so-2 场景41 | 否 | 409/410/411错误分发真实载荷与响应模式链未实现。 |
| so-2 场景42 | 否 | 442/443数字凭证响应组装及实际加密未实现。 |
| so-2 场景43 | 否 | 客户端元数据兼容密钥选择、共同算法与凭证格式交集验证链未完成。 |
| so-2 场景44 | 否 | 登记证书唯一性、禁止credential_ids、真实策略许可与警告链未实现。 |

## Mock 清单

|涉及到的mock|是否已删除并替换|真实实现|
|---|---|---|
| ApiExecutionBinding 的 TODO/未接入错误 | 否，完整执行器尚不存在 | 保留明确错误，未用假成功覆盖，故整体不能通过。 |
| ProtocolHttpClient 的 No mock response for | 不应删除；这是源Runtime明确允许的responses输入能力 | 精确完整URL匹配，未提供responses走平台HTTP；未固定协议成功。 |

## 网络证据

- network-evidence: request_uri GET → unavailable（本场景URL由用户实际输入提供；本attempt无可用真实验证端点，未构造或替换地址）。
- network-evidence: request_uri POST → unavailable（side-effecting），未发送。
- network-evidence: responseURI direct_post → unavailable（side-effecting），未发送。
- network-evidence: responseURI direct_post.jwt → unavailable（side-effecting），未发送。
- network-evidence: error dispatch POST → unavailable（side-effecting），未发送。
- query/fragment与DC API组装不应发网络，本次未实现可验调用链。

## 检查与限制

- stop_check_hook.ts 实际exit 0：MVVM + px/vp unit checks passed；不等价编译、设备或协议通过。
- git diff --check 实际exit 0；未提交的新文件不包含在git diff补丁内，因此不据此宣称全量源码检验。
- 未引入布局测量数值，无API返回数值用于布局。
- 新增代码没有硬编码协议成功、伪签名/伪加密或元数据结果替代。未编译、安装依赖、部署或设备测试。
- HEAD仍是62575a0fa12f1f8ead1662184ec4ef59cb29c13c；本attempt无so-2 commit，不写commit-info成功字段。
