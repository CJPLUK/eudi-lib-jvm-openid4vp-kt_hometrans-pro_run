# 组合 Spec：g01-vpapp（G=1，2 个 spec）
> 由 a2h-spec-design-pipeline 机械拼接生成；组内顺序 = specs.json 顺序
>（group_id = 目录名；G = 组序号）

## Spec so-1: 公开API目录与搜索 SPEC

公开调用目录提供本应用全部真实公开调用项的目录入口，展示用途说明、搜索框、总数和当前显示数量。用户可按名称或编号即时筛选，搜索原文保存至本地并在重新进入时恢复；选中条目后携带对应编号进入调用详情。目录只负责查找与导航，执行行为由用户在调用详情中明确触发，系统边缘变化时保持内容可读。

### 场景一
#### 场景概述
首次进入展示完整调用目录
#### 场景逻辑步骤
- 1. 从应用启动入口进入公开调用目录，本地 catalog 尚无字符串 search_query 时创建空字符串记录。
- 2. 显示标题“EUDI OpenID4VP API 测试”和说明“每个按钮调用对应的真实公开 API。输入支持 JSON；前次调用产生的 @编号可通过 {"$ref":"@1"} 传入。网络请求只在点击相关 API 后执行。”。
- 3. 显示提示“搜索类型、方法或 API 编号”；按本次真实目录顺序显示全部 1210 项，按钮第一行显示真实名称、第二行显示编号，数量文案为“公开可调用项：1210；当前显示：1210”。

### 场景二
#### 场景概述
重新进入恢复已保存搜索
#### 场景逻辑步骤
- 1. 在 catalog 已保存字符串 search_query 的状态下重新进入公开调用目录，未取到字符串时默认使用空字符串。
- 2. 搜索框显示已保存的原文字串并将光标放在末尾，按标题或编号不区分大小写的包含关系恢复匹配列表。
- 3. 数量区域按真实目录与匹配结果显示“公开可调用项：总数；当前显示：匹配数”，每个按钮仍显示真实名称和编号。

### 场景三
#### 场景概述
输入搜索即时保存并筛选
#### 场景逻辑步骤
- 1. 在公开调用目录输入搜索文字，选择能够命中真实标题或编号的文字。
- 2. 把原样输入作为字符串写入 catalog 的 search_query，空字符串为默认值；匹配时不去除首尾空白，标题或编号包含输入即可命中，匹配不区分大小写。
- 3. 立即重建匹配按钮列表并更新“公开可调用项：总数；当前显示：匹配数”，目录搜索不会执行网络请求。

### 场景四
#### 场景概述
无匹配搜索展示零项结果
#### 场景逻辑步骤
- 1. 在公开调用目录输入搜索文字，文字在全部真实标题和编号中均无匹配。
- 2. 将搜索原文作为字符串保存到 catalog 的 search_query，默认空字符串，保留输入框文字。
- 3. 显示“公开可调用项：1210；当前显示：0”，列表不显示调用按钮，也不额外添加空态提示。

### 场景五
#### 场景概述
清空搜索恢复全部调用项
#### 场景逻辑步骤
- 1. 在已筛选的公开调用目录清空搜索框全部文字。
- 2. 把空字符串保存到 catalog 的字符串 search_query，空字符串也是该键默认值。
- 3. 立即恢复全部真实调用按钮，数量显示“公开可调用项：1210；当前显示：1210”。

### 场景六
#### 场景概述
选择目录条目进入调用详情
#### 场景逻辑步骤
- 1. 在公开调用目录点击所选调用条目的按钮，来源页面为公开调用目录，触发动作是点击该条目。
- 2. 携带所选真实编号 api_id 进入调用详情页，详情显示对应调用标题；导航期间不执行该调用。

### 场景七
#### 场景概述
系统边缘变化保持内容可读
#### 场景逻辑步骤
- 1. 公开调用目录显示后收到系统边缘遮挡范围变化，将遮挡量叠加到内容原始边距。
- 2. 标题和说明文字支持选择，目录列表支持纵向滚动，内容保持在系统遮挡区域内侧。

### 安卓代码参考
- vpapp/src/main/kotlin/Activities.kt:29
- vpapp/src/main/kotlin/Activities.kt:36
- vpapp/src/main/kotlin/Activities.kt:49
- vpapp/src/main/kotlin/Activities.kt:59
- vpapp/src/main/kotlin/Activities.kt:64
- vpapp/src/main/kotlin/Activities.kt:16
- vpapp/src/main/kotlin/Catalog.kt:2
- vpapp/src/main/kotlin/BenchBindings0.kt:18

## Spec so-2: 公开API真实调用与凭证协议 SPEC

调用详情页承接公开调用目录选中的真实编号，展示完整签名、源码位置和参数类型，并允许编辑 JSON 后主动执行对应公开实现。执行过程保留加载、按钮禁用、超时、失败与销毁取消语义，真实对象引用可供后续调用；序列化样本需要经过实际往返转换。凭证查询、交易数据、配置、HTTP 与数字凭证请求解析、签名验证、响应分发、加密与登记证书策略均沿原始公开实现链产生实际结果，不能用目录元数据或固定内容替代。

### 场景一
#### 场景概述
目录点击进入真实调用详情
#### 场景逻辑步骤
- 1. 从公开调用目录点击所选真实调用按钮，触发动作携带编号 api_id 到目标调用详情。
- 2. 按 api_id 唯一定位真实目录条目，显示真实标题、完整签名、“源码：”及原始源码位置、“参数与类型：”及参数名和类型。
- 3. 详情保持可编辑输入与运行按钮，进入时不执行所选调用；显示复杂字段、$type、$ref、可选字段和 responses 的原始帮助说明。

### 场景二
#### 场景概述
入口缺少编号结束详情
#### 场景逻辑步骤
- 1. 通过未携带 api_id 的入口到达调用详情。
- 2. 检测到 api_id 缺失后直接结束本页。
- 3. 用户回到原有页面，不出现新建的运行表单。

### 场景三
#### 场景概述
按参数类型生成编辑样本
#### 场景逻辑步骤
- 1. 从公开调用目录打开带有参数定义的真实调用详情。
- 2. 按参数表生成格式化 JSON，_receiver 和 _extension 使用 {"$ref":"@1"}，可空值为 null，字符串为空字符串，布尔为 false，整数为 1，列表或集合为空数组，其余为空对象。
- 3. 展示可换行且支持编辑的 JSON 样本，用户能直接修改参数再触发运行。

### 场景四
#### 场景概述
点击运行执行真实公开逻辑
#### 场景逻辑步骤
- 1. 在调用详情填入合法 JSON 对象参数后点击“运行”按钮。
- 2. 立即禁用运行按钮并显示“运行中…”，按真实目录编号绑定对应公开实现，传入转换后的参数并执行实际逻辑。
- 3. 完成后显示“调用完成”及真实结果文本和对象引用，重新启用按钮；1210 项各自保持原始绑定，元数据标题与固定成功文本不能充当运行结果。

### 场景五
#### 场景概述
非法输入展示真实解析失败
#### 场景逻辑步骤
- 1. 在调用详情输入无法解析的 JSON 文本后点击运行。
- 2. 先禁用运行按钮并显示“运行中…”，解析失败后保留实际异常类型，消息优先取 cause 的消息，没有 cause 时取异常自身消息。
- 3. 显示“调用失败：”及异常类型、消息和最多八条调用栈，重新启用运行按钮。

### 场景六
#### 场景概述
空白格式触发真实库校验
#### 场景逻辑步骤
- 1. 打开格式构造调用详情，将 value 填成只含空白的字符串后点击运行。
- 2. 真实构造校验拒绝空白值，保留消息“Format cannot be blank”。
- 3. 结果区域显示“调用失败：”和实际异常类型、上述消息及最多八条调用栈，运行按钮恢复可点击。

### 场景七
#### 场景概述
调用超过时限展示运行失败
#### 场景逻辑步骤
- 1. 在调用详情点击运行，使实际执行持续超过 30000 毫秒。
- 2. 达到 30000 毫秒后取消该次运行，并将超时纳入可展示的失败处理。
- 3. 显示“调用失败：”和本次超时异常的实际类型及消息，运行按钮恢复可点击。

### 场景八
#### 场景概述
详情销毁取消进行中调用
#### 场景逻辑步骤
- 1. 在调用详情已显示“运行中…”时离开并销毁本页。
- 2. 取消本页关联的进行中任务，普通取消继续向上传递。
- 3. 不把普通取消显示为“调用失败：”，收尾仍恢复运行按钮状态。

### 场景九
#### 场景概述
结果引用可供后续真实调用
#### 场景逻辑步骤
- 1. 运行能产生非空真实对象的调用，待详情显示“调用完成”。
- 2. 把实际对象保存在进程内对象表，分配 @ 递增编号；显示编号、实际类型和对象文本，二元结果展开 first、second，列表结果最多展开前二十项，空结果显示 null。
- 3. 在后续调用的 _receiver 或参数中填入 {"$ref":"前次编号"}，复用同一真实对象完成相应操作；对象表不宣称跨进程持久化。

### 场景十
#### 场景概述
不存在的对象引用立即失败
#### 场景逻辑步骤
- 1. 在调用详情把需要对象的参数填为不存在的 $ref 编号后点击运行。
- 2. 在执行公开调用前查找进程对象表，发现该编号不存在。
- 3. 显示“调用失败：”和包含“Unknown object reference”及该编号的实际消息，运行按钮恢复可点击。

### 场景十一
#### 场景概述
对象引用类型不符时失败
#### 场景逻辑步骤
- 1. 已获取真实对象编号，在需要另一种不兼容类型的调用参数内填入该 $ref。
- 2. 点击运行，校验实际对象是否符合所需类型，发现类型不兼容。
- 3. 显示“调用失败：”和包含实际类型、所需类型的消息，运行按钮恢复可点击。

### 场景十二
#### 场景概述
递归输入达到深度上限失败
#### 场景逻辑步骤
- 1. 在调用详情提供嵌套深度达到十六的对象参数后点击运行。
- 2. 每层先检查深度必须小于十六，再处理引用与类型转换；达到上限时停止转换。
- 3. 显示包含“Input nesting too deep”和使用前次对象引用建议的实际失败消息，运行按钮恢复可点击。

### 场景十三
#### 场景概述
具体类型与可选字段构造
#### 场景逻辑步骤
- 1. 在调用详情为复杂参数填入兼容的公开具体类型 $type，省略可选构造字段后点击运行。
- 2. 在公开类型目录选择该类型并检查兼容性；单例保持真实单例，枚举按输入名称选择，未匹配时取首项，构造时仅绑定必填字段及明确提供的可选字段。
- 3. 显示真实构造结果与对象编号，省略字段保留库自身默认值。

### 场景十四
#### 场景概述
基础参数按原始规则转换
#### 场景逻辑步骤
- 1. 在调用详情使用可接受缺省参数的真实调用，按界面生成的 JSON 对象点击运行。
- 2. 可空缺省值使用 null，文本为空字符串、字符为 a、布尔为 false、数值为 1；地址缺省 https://issuer.example，时间缺省当前时间，时长缺省 PT5M，时钟缺省当前时钟；显式时间解析为输入值，字节文本按 URL 安全的 Base64 解码，算法缺省 ES256、ECDH-ES、A256GCM，列表逐项递归转换，集合去除重复项。
- 3. 执行所选真实调用并显示实际结果，公开参数表仍保持原始字段名、顺序及类型。

### 场景十五
#### 场景概述
接口回调使用实际结果类型
#### 场景逻辑步骤
- 1. 在需要接口回调的调用详情中，使用现有 $ref 或兼容 $type，或者提供带 $return 的回调输入。
- 2. 执行回调时把 $return 按所需实际结果类型转换，已有回调引用直接复用；函数型参数仅接受现有可调用对象引用。
- 3. 显示真实回调参与运算后的调用结果，引用缺失或类型转换问题保留实际失败消息。

### 场景十六
#### 场景概述
按完整地址使用模拟响应
#### 场景逻辑步骤
- 1. 在调用详情的 HTTP 客户端参数内提供 responses 对象，按请求的完整 URL 配置模拟响应后点击运行。
- 2. 按完整请求 URL 精确匹配 responses 内的项目，body 为字符串且默认 {}，status 为整数且默认 200，响应内容类型为 application/json；未提供 responses 的客户端使用真实网络。
- 3. 匹配成功后所选公开调用消费真实模拟响应并显示实际结果；该配置不把预先写死的协议成功作为执行结果。

### 场景十七
#### 场景概述
序列化工厂返回可复用引用
#### 场景逻辑步骤
- 1. 从目录进入所选真实序列化工厂的调用详情页。
- 2. 查看“填入 {"json": <样本>} 可查看编码结果和往返后的 JSON。输入 {} 返回序列化器引用。”，保留输入 {} 后点击运行。
- 3. 显示“调用完成”与真实序列化器对象编号及文本，可继续作为对象引用使用。

### 场景十八
#### 场景概述
嵌套查询完成真实序列化往返
#### 场景逻辑步骤
- 1. 打开编号 openid4vp_947 的序列化工厂详情，在 json 中填入有效嵌套查询后点击运行；样本含 credentials、credential_sets、claims、claim_sets 以及 path，path 中字符串、null、非负整数保持各自语义。
- 2. 先真实解码 json，再编码所得对象，再解码编码后的数据；凭证项保留 id、format、meta，格式为 dc+sd-jwt 时 meta 使用 vct_values，格式为 mso_mdoc 时 meta 使用 doctype_value，凭证集合使用 options 与 required。
- 3. 显示“调用完成”和格式化对象，encoded 为编码数据，roundTrip 为再次解码后的重新编码数据，嵌套查询关联及声明路径保持实际语义。

### 场景十九
#### 场景概述
嵌套查询未知凭证引用失败
#### 场景逻辑步骤
- 1. 打开编号 openid4vp_947 的详情，在 json 的 credential_sets 中填写 options，其引用不在 credentials 的 id 中后点击运行。
- 2. 真实解码时核对凭证集合中的每项引用，保留包含“Unknown credential query ids”的实际失败消息与未知标识。
- 3. 显示“调用失败：”和原始异常内容，不显示 encoded 或 roundTrip 成功数据，运行按钮恢复可点击。

### 场景二十
#### 场景概述
声明路径操作保持真实语义
#### 场景逻辑步骤
- 1. 在声明路径公开调用详情使用实际对象引用，运行编号 633、634、635、636、637、638、639、640、641、645、654 或 655 对应所选操作。
- 2. 按所选操作真实执行路径追加、包含比较、通配数组追加、非负下标追加、声明名追加、父路径、首元素、尾路径或分支回调；通配数组可覆盖数组下标但不覆盖声明名，单元素路径的父路径与尾路径为空。
- 3. 显示所选操作的实际值或对象编号，回调仅执行当前路径元素对应的分支。

### 场景二十一
#### 场景概述
负数声明下标展示真实失败
#### 场景逻辑步骤
- 1. 进入数组下标构造调用详情，把 index 填为负数后点击运行。
- 2. 真实校验要求 index 为非负整数，保留消息“Index should be non-negative”。
- 3. 显示“调用失败：”和该实际校验消息，运行按钮恢复可点击。

### 场景二十二
#### 场景概述
数字凭证查询保留默认语义
#### 场景逻辑步骤
- 1. 进入凭证查询构造详情，填入合法 id、format、meta，按需填写 multiple、trusted_authorities、require_cryptographic_holder_binding、claims、claim_sets 后点击运行。
- 2. id 必须为非空的字母、数字、下划线或连字符；multiple 缺省 false，require_cryptographic_holder_binding 缺省 true，credential_sets 中 required 缺省 true；使用 claims 时保留 id、path、values 与仅适用 mso_mdoc 的 intent_to_retain。
- 3. 显示真实查询对象编号及内容，可将对象用于后续凭证解析与响应操作。

### 场景二十三
#### 场景概述
重复凭证标识保留校验失败
#### 场景逻辑步骤
- 1. 在凭证查询构造详情传入含两个相同 id 的 credentials 后点击运行。
- 2. 真实库检查标识唯一性，保留消息“Within the Authorization Request, the same credential query id MUST NOT be present more than once”。
- 3. 结果区域显示“调用失败：”及该真实消息，不自动去重，运行按钮恢复可点击。

### 场景二十四
#### 场景概述
交易数据真实编解码并关联
#### 场景逻辑步骤
- 1. 运行编号 43、44、45、54 或 61 的交易数据调用，提供属于同一格式且存在于 query 中的 credential_ids，以及有效 type。
- 2. 真实解码或编码无填充 URL 安全的 Base64 的 JSON，保留 type、credential_ids 和自定义字段；SD-JWT 的 transaction_data_hashes_alg 缺省 sha-256，构造时用明确参数覆盖构建内容中同名 type 和 credential_ids。
- 3. 显示真实交易数据对象、编码值或字段值与对象编号，后续调用能通过 $ref 使用该对象。

### 场景二十五
#### 场景概述
交易引用未知凭证时失败
#### 场景逻辑步骤
- 1. 进入编号 43 的详情，value 提供无填充 URL 安全的 Base64 的交易 JSON，其中 credential_ids 含 query 不存在的标识后点击运行。
- 2. 真实解码并核对 query 的凭证标识集合，保留“Invalid Transaction Data”及 credential_ids 和未知标识详情。
- 3. 显示“调用失败：”及真实失败内容，运行按钮恢复可点击。

### 场景二十六
#### 场景概述
交易混合凭证格式时失败
#### 场景逻辑步骤
- 1. 进入编号 43 的详情，value 中的 credential_ids 同时指向 query 内的 dc+sd-jwt 与 mso_mdoc 凭证后点击运行。
- 2. 真实检查交易关联凭证格式，保留消息“Transaction Data must refer to Credentials that use the same Format”。
- 3. 显示“调用失败：”及真实失败内容，运行按钮恢复可点击。

### 场景二十七
#### 场景概述
加密与签名配置构造真实对象
#### 场景逻辑步骤
- 1. 在配置构造详情填写合法且非空的 supportedAlgorithms、supportedMethods、supportedClientIdPrefixes，选择真实支持的算法与密钥后点击运行。
- 2. 保留所选配置的真实字段与默认值：签名 clockSkew 缺省十五秒且不超过六十秒，随机 nonce 长度不少于三十二字节，响应加密拒绝已弃用 RSA1_5 与 RSA-OAEP；加密算法与 recipientKey 的 alg 一致且 kid 非空。
- 3. 显示真实配置对象编号和内容，后续请求解析与响应加密复用该配置执行。

### 场景二十八
#### 场景概述
空加密算法列表触发配置失败
#### 场景逻辑步骤
- 1. 进入编号 303 的详情，把 supportedAlgorithms 填为空数组且提供非空 supportedMethods 后点击运行。
- 2. 真实构造检查算法列表，保留消息“At least an encryption algorithm must be provided”。
- 3. 显示“调用失败：”及该消息，运行按钮恢复可点击。

### 场景二十九
#### 场景概述
时钟偏移超过上限配置失败
#### 场景逻辑步骤
- 1. 进入编号 353 的详情，在合法签名算法配置下将 clockSkew 填为六十一秒后点击运行。
- 2. 真实配置检查偏移不超过六十秒，保留消息“clockSkew must not exceed 60 seconds”。
- 3. 显示“调用失败：”及该消息，运行按钮恢复可点击。

### 场景三十
#### 场景概述
获取签名请求并完成真实解析
#### 场景逻辑步骤
- 1. 打开编号 244 的详情，_receiver 指向真实 HTTP 处理器，uri 中 client_id 指定客户端，request_uri 指定完整 HTTPS 地址，request_uri_method 为 get，点击运行。
- 2. 向 request_uri 指定的完整地址发送 GET，请求头 Accept 为 application/oauth-authz-req+jwt；取回签名请求后依次校验 alg、client_id、适用的 wallet_nonce、aud、客户端信任与签名，再校验 response_type、nonce、response_mode、dcql_query 或已知 scope，全部受 30000 毫秒单次运行时限约束。
- 3. 显示“调用完成”和真实解析对象，包含实际客户端、responseMode、state、nonce、query、transactionData、verifierInfo 与 responseEncryptionSpecification，供后续同意与响应分发使用。

### 场景三十一
#### 场景概述
提交钱包数据获取签名请求
#### 场景逻辑步骤
- 1. 打开编号 244 的详情，使用支持 POST 的真实 HTTP 处理器，uri 的 request_uri 为本次完整 HTTPS 地址且 request_uri_method 为 post，点击运行。
- 2. 向 request_uri 指定地址发送 POST 表单，Accept 为 application/oauth-authz-req+jwt；wallet_nonce 为按配置随机生成的字符串，禁用 nonce 时省略，wallet_metadata 为配置生成的 JSON 字符串，未启用时省略；元数据包含 issuer、vp_formats_supported、client_id_prefixes_supported、response_types_supported 中的 vp_token 和 response_modes_supported 中的 direct_post、direct_post.jwt，并按签名与加密配置携带 request_object_signing_alg_values_supported、jwks、request_object_encryption_alg_values_supported、request_object_encryption_enc_values_supported、authorization_encryption_alg_values_supported、authorization_encryption_enc_values_supported。
- 3. 按配置真实解密签名请求，再核对 wallet_nonce、client_id、aud 与签名，显示“调用完成”和真实解析结果；单次运行时限为 30000 毫秒。

### 场景三十二
#### 场景概述
错误签名保留真实协议拒绝
#### 场景逻辑步骤
- 1. 打开编号 244 的详情，给 uri 的 request 填入由不受信任密钥签名的请求，并使用 OnlyAuthenticatedClients 策略后点击运行。
- 2. 真实核验签名，生成包含“Invalid signature”的协议拒绝内容，身份核验失败时 dispatchDetails 为空。
- 3. 显示“调用完成”和真实协议拒绝对象及其消息，不能把协议拒绝改成成功解析对象。

### 场景三十三
#### 场景概述
互斥请求参数阻止远程获取
#### 场景逻辑步骤
- 1. 打开编号 244 的详情，在 uri 同时提供非空 request 与 request_uri 后点击运行。
- 2. 解析参数时先拒绝同时使用两种请求来源，不发送 request_uri 下载。
- 3. 显示真实协议拒绝对象，保留互斥来源的实际内容，运行按钮恢复可点击。

### 场景三十四
#### 场景概述
数字凭证请求正常解析数据
#### 场景逻辑步骤
- 1. 先通过编号 421 获取真实数字凭证处理器，再进入编号 245 的详情，提供 _receiver、protocol 为 openid4vp-v1-unsigned、origin 与有效 requestData 后点击运行。
- 2. 检查协议与请求形态匹配，校验 response_type 为 vp_token、nonce 存在、dcql_query 有效且格式受支持、response_mode 为 dc_api，实际使用 origin 作为客户端来源。
- 3. 显示“调用完成”和真实解析对象，其中 nonce 与 query 保留输入语义，state 为 null，客户端来源保留 origin。

### 场景三十五
#### 场景概述
数字凭证未知协议真实拒绝
#### 场景逻辑步骤
- 1. 打开编号 245 的详情，提供有效 origin 与 requestData，但 protocol 填为未知字符串后点击运行。
- 2. 真实检查 protocol，仅接受 openid4vp-v1-unsigned、openid4vp-v1-signed、openid4vp-v1-multisigned，不改写未知字符串。
- 3. 显示“调用完成”和包含 UnsupportedDcApiExchangeProtocol 的真实协议拒绝对象，dispatchDetails 为 null。

### 场景三十六
#### 场景概述
钱包未支持查询格式真实拒绝
#### 场景逻辑步骤
- 1. 打开编号 245 的详情，_receiver 使用只支持 mso_mdoc 的钱包配置，requestData 请求 dc+sd-jwt 格式后点击运行。
- 2. 真实解析 dcql_query 并对照配置中的凭证格式，不删除原始查询或自动扩大钱包能力。
- 3. 显示“调用完成”和包含 UnsupportedQueryFormats 的真实协议拒绝对象。

### 场景三十七
#### 场景概述
明文直接提交展示真实接受结果
#### 场景逻辑步骤
- 1. 打开编号 439 或 440 的详情，request 指向 responseMode 为 direct_post 的真实解析对象，consensus 为真实同意结果后点击运行。
- 2. 向 request 内 responseURI 的完整 URL 发送 POST，请求内容类型为 application/x-www-form-urlencoded；vp_token 为按查询标识组织的凭证展示 JSON 字符串，state 为可选字符串，原请求为空时省略；单次运行时限 30000 毫秒。
- 3. 服务器实际返回 2xx 时显示“调用完成”和接受结果，响应非空正文按 JSON 解析，可选 redirect_uri 必须为合法 URI 字符串并随结果展示。

### 场景三十八
#### 场景概述
直接提交展示真实服务器拒绝
#### 场景逻辑步骤
- 1. 打开编号 439 或 440 的详情，填入有效 direct_post 请求与真实同意结果后点击运行。
- 2. 向 request 的 responseURI 完整 URL 发送 POST 表单，vp_token 为凭证展示 JSON 字符串，state 仅在原请求非空时发送；服务器实际返回非 2xx。
- 3. 显示“调用完成”和真实拒绝结果及响应中可选的合法 redirect_uri，服务器拒绝不改写为接受。

### 场景三十九
#### 场景概述
加密直接提交保留密码学行为
#### 场景逻辑步骤
- 1. 打开编号 439 或 440 的详情，使用 direct_post.jwt 真实解析对象、同意结果和兼容的 encryptionParameters 后点击运行。
- 2. 按真实加密配置 alg、enc、kid 对 vp_token 与可选 state 进行实际加密，ECDH 使用 apu 并将 nonce 编码为 apv；向 responseURI 的完整 URL 发送 POST，表单仅有字符串 response，内容类型 application/x-www-form-urlencoded。
- 3. 在服务器实际接受后显示“调用完成”和真实接受结果，解析响应中可选 redirect_uri；response 中的密文必须能用对应密钥解密，还原原始展示与 state。

### 场景四十
#### 场景概述
查询与片段响应形成真实地址
#### 场景逻辑步骤
- 1. 打开编号 441 的详情，选择真实 query、query.jwt、fragment 或 fragment.jwt 请求和同意结果后点击运行。
- 2. 按所选模式把响应写入原目标 URI 的查询串或片段；明文响应包含 vp_token 与可选 state，加密响应只含 response 并执行实际加密；原目标地址保持不变，不发送 HTTP 请求。
- 3. 显示“调用完成”和真实编码后的完整 URI，供调用者处理该响应地址。

### 场景四十一
#### 场景概述
错误分发保留真实协议载荷
#### 场景逻辑步骤
- 1. 打开编号 409、410 或 411 的详情，error 提供真实 MissingClientId 对象，errorDispatchDetails 提供匹配响应模式的真实回传信息后点击运行。
- 2. 按回传模式提交或编码错误响应，error 为 invalid_request，error_description 为 MissingClientId，state 仅在原请求非空时携带，加密模式的载荷仅使用 response。
- 3. 显示“调用完成”和服务器实际接受、拒绝结果或真实编码地址；结果遵循本次所选回传模式。

### 场景四十二
#### 场景概述
数字凭证通道实际组装响应
#### 场景逻辑步骤
- 1. 打开编号 442 的详情，填入真实数字凭证请求与同意结果；也可为编号 443 提供真实协议错误后运行所选操作。
- 2. dc_api 组装 vp_token 对象，dc_api.jwt 组装实际加密后只有 response 的对象；错误组装仅含 error，MissingClientId 对应 invalid_request，未知 scope 对应 invalid_scope，不发送网络。
- 3. 显示“调用完成”和所选操作的真实 JSON 结果，凭证展示保留查询标识和原始字符串或对象形式。

### 场景四十三
#### 场景概述
客户端元数据确定共同加密配置
#### 场景逻辑步骤
- 1. 运行包含有效 client_metadata 的加密请求解析，jwks 提供有唯一 kid 与 alg 的兼容公开密钥。
- 2. 校验加密需求和密钥字段，encrypted_response_enc_values_supported 缺省 A128GCM；依钱包方法顺序选择共同加密方法，再依支持算法顺序选择可用密钥，同时确认 vp_formats_supported 满足 dcql_query。
- 3. 显示真实解析对象中的 responseEncryptionSpecification 与共同凭证格式，保留原始密钥和选择结果。

### 场景四十四
#### 场景概述
登记证书策略保留真实许可内容
#### 场景逻辑步骤
- 1. 使用带 registrationCertificatePolicy 的真实钱包配置运行公开请求解析，提供适用且有效的登记证书与已验证请求。
- 2. 沿真实工厂在解析成功后执行登记证书策略，适用客户端需从 verifierInfo 找到唯一 registration_cert，credential_ids 不应出现且 data 为字符串，交给真实策略核验。
- 3. 策略许可后显示“调用完成”和原始解析对象及 policyViolationWarnings，不能在解析前或解析失败后伪造许可。

### 安卓代码参考
- vpapp/src/main/kotlin/Activities.kt:76
- vpapp/src/main/kotlin/Activities.kt:83
- vpapp/src/main/kotlin/Activities.kt:89
- vpapp/src/main/kotlin/Activities.kt:109
- vpapp/src/main/kotlin/Activities.kt:137
- vpapp/src/main/kotlin/Runtime.kt:27
- vpapp/src/main/kotlin/Runtime.kt:55
- vpapp/src/main/kotlin/Runtime.kt:84
- vpapp/src/main/kotlin/Runtime.kt:114
- vpapp/src/main/kotlin/Catalog.kt:2
- vpapp/src/main/kotlin/BenchBindings0.kt:18
- vpapp/src/main/kotlin/BenchBindings8.kt:19
- vpapp/src/main/kotlin/TypeCatalog.kt:1
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Format.kt:21
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:217
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:346
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:406
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:538
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:245
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:115
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:40
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:28
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:102
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt:31
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:36
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:107
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:31
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:40
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:50
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:37
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:52
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/WalletMetaData.kt:32
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt:32
- openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDCApiResponseBuilder.kt:28

