# Code Review Report

## Overview

- **Review Scope**: `68305a54e9cefacfccecdcbf19b44a54a67676cb..9c15ab4b40ca85d8f59fb3444c191d954ef4464c`; extra commits `5af0acd455e5a203d42e58f259cf2b87c4dfb502`, `58f9653ce223ff83b8a093f3adc80ee886eef7b3`; 当前HEAD为后者。
- **Spec Doc**: `/Volumes/AndroidDev/Projects/eudi-openid4vp-bench-harmony/.hometrans/spec_group_1/merged_spec.md`
- **Total Scenarios**: 26，严格使用派发的26项；完整逐项原断言见 `evidence/selected-scenarios.md`。
- **Scenario Results**: **2 PASS | 5 PARTIAL | 0 FAIL | 19 UNABLE TO VERIFY**。
- **Per spec**: so-1: 1 PASS；so-2: 1 PASS、5 PARTIAL、19 UNABLE TO VERIFY。
- **Total Defects Found**: 2个唯一根因（D1：非法URI被接纳；D2：公开DH子类型被拒绝），影响5个PARTIAL场景。D2在196有实际拒绝输出，191/193/194为共享解码路径的静态影响；跨场景重复出现不再次计为新根因。另有未关闭观测O1，未计为已确认缺陷。
- **运行覆盖**: 2项完整运行PASS（so-1/6、so-2/20）；2项目标分支或反例实际执行（so-2/19、196），均为PARTIAL。191/193/194为D2同根源码影响，未执行目标断言。其余19项为UTV，其中37有输入尝试但未到证书/CN断言。合计26项；目标终端断言未实际执行22项（3项静态PARTIAL + 19项UTV）。工厂成功、打开详情和输入尝试均不计作目标协议断言执行。

这是原版 code-reviewer Review Mode 的独立补验，未重开wave、未修改原pipeline状态或旧报告。原round1/round2逐项结论仅作历史参照：本26项此前均存在UTV运行缺口（37取round2的UTV）；初版仅改变6与19；继续原入口补验后20新增运行PASS，196实际拒绝合法DH类型揭示D2，191/193/194由同一已确认解码缺陷为PARTIAL，其余19项保留UNABLE TO VERIFY。绝不将源代码完整、Smoke PASS或无崩溃日志当作协议成功。

读了 `/Volumes/AndroidDev/Tooling/HomeTransPro/agents/code-reviewer.md` 并依步骤提取range及两个extra diff（`evidence/change.diff`、`extra1.diff`、`extra2.diff`）。changed symbols包括ApiViewModel.run、PublicTypeDecoder.decode、PublicInvocation.execute、RequestResolver、ClientAuthenticator、ResponseDispatcher、JoseCrypto、Certificates、MainPage/ApiDirectoryDataSource等。HomeGraph仅status/explore，未写索引；status称新但explore明确stale/unindexed_connection（`evidence/homegraph.txt`），按原fallback用当前源码有限范围读取。项目未见C/C++源文件（`native-files.txt`），不存在需扩展的项目跨语言桥。

**源码路径缩写**（下文全部line引用相对于项目根）：MainPage/ApiPage = `products/entry/src/main/ets/pages/{MainPage,ApiPage}.ets`；MainVM/ApiVM = `features/apibench/src/main/ets/viewmodel/{MainViewModel,ApiViewModel}.ets`；Decoder = `features/apibench/src/main/ets/arguments/PublicTypeDecoder.ets`；Invocation/Context = `features/apibench/src/main/ets/invocation/{PublicInvocation,ExecutionContext}.ets`；Resolver/Authenticator/WalletMetadata = `features/openidpresentation/src/main/ets/requests/{RequestResolver,ClientAuthenticator,WalletMetadata}.ets`；Dispatcher = `features/openidpresentation/src/main/ets/responses/ResponseDispatcher.ets`；Jose/Certificates = `common/platform/src/main/ets/crypto/{JoseCrypto,Certificates}.ets`；Transport = `common/platform/src/main/ets/http/HttpTransport.ets`；Encoding = `common/platform/src/main/ets/json/Encoding.ets`；Time = `common/platform/src/main/ets/time/TimeValues.ets`。

## Launch Path

- **Resolved launch page**: `pages/Index`：`products/entry/src/main/module.json5:6` mainElement=ApplicationAbility → :16 srcEntry=`./ets/applicationability/ApplicationAbility.ets` → `ApplicationAbility.ets:20` loadContent('pages/Index') → `pages/Index.ets:8` MainPage。`resources/base/profile/main_pages.json:3`仅辅助证明地址注册。
- **路径**：Index/MainPage → 在TextInput输入查询（MainPage:91,104–107）→ 点击“<api.title> / <api.id>”按钮（:48–63）→ openApi/pushUrl(:39–41) → ApiPage.aboutToAppear(:14–18) → 编辑TextArea(:55–66) → 点“运行 <title>”(:69–83) → ApiVM.run(:65–93) → Invocation.execute → 实际分支 → 对象池/错误 → ApiPage:84输出。
- **Back**：so-1/6实际完成系统BACK；其他API同一页栈的源码路径成立。ApiPage:21在离页时cancel，但在途调用取消的运行断言仍属so-2/8 UTV。
- **Hop status**: 启动、搜索、打开_3/_7、Back及_7运行均已观测；其余入口只读追踪，未声称逐个点过1210个按钮。

## Runtime Evidence

现有unsigned HAP SHA256 `4cbbf21f5924acf7ce037c60f88a463e8f9a2168ad65689ccb071213bfd862a4`。按既有help契约执行 `devecocli run --skip-build --module entry --device 127.0.0.1:5555`，安装/启动已有产物，Smoke PASS（`run-skip-build.txt`、`relaunch.txt`）；没有build、签名或工具更新。设备Mate 80 Pro模拟器127.0.0.1:5555（`devices.txt`、`device-view.txt`）。最初前台是VCI应用（`ui-initial.json`），该页没有当作VP证据。

- so-1/6：`search4-action.txt`清空并输入 `Client.Preregistered.legalName`；`search4-before.json`实际为总1210/当前1，唯一匹配_3。`open4-action.txt`点唯一按钮；`detail4.json`确认正确详情。`back4-action.txt`系统BACK；`search4-after-back.json`确认原搜索、计数、同一唯一匹配按钮。完整断言覆盖，PASS。
- so-2/19：`uri-actions.txt`打开 `Client.RedirectUri()` / _7，编辑 `{}` 后运行；`uri-default-output.json`为“调用完成 / @1 / RedirectUri(clientId=https://issuer.example)”。`uri-invalid-actions.txt`输入 `{"clientId":"not a uri"}`并运行；`uri-invalid-output.json`及独立截图 `uri-invalid.png`均为“调用完成 / @2 / RedirectUri(clientId=not a uri)”。已目视截图确认。运行按钮回到“运行 Client.RedirectUri()”。这是实际格式错误反例，不是仅源码推断。
- 工具限制如实保留：首次含换行文字selector超时（`open-action.txt`；该次并未打开详情），随后用真实layout坐标成功。`ui text`为插入操作，中间 `search3-*`出现合并文字，随后以cleartext重建精确输入；不以这组作为有效完整场景。`scrolltoend`因页无需滚动找不到容器；之后按钮实际可见并成功点击，未伪造滚动成功。
- **O1 首次目录异常，未关闭**：`search-before.json`、`search-settled.json`、`search2-before.json`及`search2-after-back.json`中，精确查询 `openid4vp_3` 和计数111已更新，但可见列表仍为原始_1、_2、_3、_4…，含不匹配条目；这组不是search3文字插入失误，不删除或归因于输入错误。后来cleartext后查询法律名称的唯一匹配列表正确，so-1/6完整返回断言可独立成立，但不消除首次异常。当前只有layout证据，未有首次异常截图、节点/视觉一致性及稳定重现根因；不能仅凭源码通知链将其清除。详见State Management。

## Scenario Coverage Summary

所有“原结论”均明确保留历史UTV，只有新增实际覆盖才改变“本轮结论”。表中“未执行”指该项的终端断言未执行，不是说运行页不存在。
### Spec so-1: 公开能力浏览搜索与详情导航 SPEC

| # | Scenario | 原结论 | Verdict | Observables checked (produced-by evidence) | 实际执行/Key Gaps；原补验入口 |
|---|---|---|---|---|---|
| 1 | so-1 场景6：从参数页返回保留原目录筛选 | UTV | PASS | - 1. 在已输入搜索文字的目录页打开一项能力的参数页。；- 2. 使用返回操作关闭参数页，重新看到原目录页及原有搜索文字和匹配按钮。 ← MainPage:31,41,63,91–122; MainVM:6–18；search4-before.json → detail4.json → search4-after-back.json | 完整实际执行；输入Client.Preregistered.legalName，前后均计数1210/1且唯一匹配按钮openid4vp_3；中间详情显示Client.Preregistered.legalName、val legalName: String。 原入口：目录搜索 Client.Preregistered.legalName → 唯一openid4vp_3按钮 → 详情 → 系统Back。 |
### Spec so-2: 公开能力输入执行及凭证展示协议 SPEC

| # | Scenario | 原结论 | Verdict | Observables checked (produced-by evidence) | 实际执行/Key Gaps；原补验入口 |
|---|---|---|---|---|---|
| 2 | so-2 场景7：调用超过三十秒显示超时失败 | UTV | UNABLE TO VERIFY | - 1. 从公开能力目录打开执行持续超过 30 秒的能力对应的参数页。；- 2. 点击运行后，将公开能力执行与结果存储限制在 30000 毫秒内，到期终止本次工作。；- 3. 结果显示“调用失败：”及实际超时错误详情，运行按钮恢复可用。 ← ApiVM:65–93; Context:13–30; Transport:21–33 | 未执行；缺受控持续超过30000ms的挂起操作、取消观测与恢复按钮证据。静态responses立即返回，不能制造超时。 原入口：任一真实异步API；没有内置延迟API/超时fixture入口。 |
| 3 | so-2 场景8：关闭参数页取消尚未完成的调用 | UTV | UNABLE TO VERIFY | - 1. 在参数页点击运行，等待实际调用仍在执行。；- 2. 关闭参数页时取消本页工作，普通取消不转换为一次调用失败。；- 3. 详情页关闭，已取消任务不会继续在该详情页更新结果。 ← ApiPage:21; ApiVM:24,65–93; Context:24–30; Transport:21 | 未执行；缺可控在途调用及其取消后的完成/不回写观测。空闲页Back不能覆盖本项。 原入口：任一真实异步API；原详情页Back取消入口存在。 |
| 4 | so-2 场景19：时间网址和二进制输入按约定解析 | UTV | PARTIAL | - 1. 从公开能力目录打开带时间或网址或二进制参数的能力对应的参数页。；- 2. 点击运行后，网址缺省使用 https://issuer.example，时间点缺省取当前时间，时长缺省取 PT5M，时钟缺省使用 UTC 系统时钟或按输入时间固定，字节输入采用 URL 安全 Base64 解码。；- 3. 能力收到已解析的值；格式不合法时显示真实解析失败消息。 ← Decoder:128–142; Encoding:12; Time:3–29; ApiVM:82–89; ApiPage:84 | 部分实际执行；{} → 调用完成 @1，clientId=https://issuer.example；{"clientId":"not a uri"} → 调用完成 @2，原文not a uri。非法URI没有失败，见D1；Instant/Duration/Clock/ByteArray未运行。 原入口：openid4vp_7 Client.RedirectUri()；其他类型经对应构造/配置API输入。 |
| 5 | so-2 场景20：密码参数按名称和密钥内容解析 | UTV | PASS | - 1. 从公开能力目录打开带密码算法或密钥参数的能力对应的参数页。；- 2. 点击运行后，签名算法缺省 ES256，密钥管理算法缺省 ECDH-ES，内容加密方式缺省 A256GCM，密钥从输入文本或 JSON 内容解析。；- 3. 能力使用实际密码参数执行，密钥内容不可解析时显示真实失败详情。 ← Decoder:152–164; Jose:22–63,103–145 | 完整实际执行：_585复用原示例P-256公钥，输出@3且默认ECDH-ES/A256GCM；_246以同一公钥JWKSet对象及JSON文本运行，成功@4/@5/@6且jarConfig=ES256；_585非法密钥文本not-json实际失败Invalid JSON value。输入及输出见evidence/reused-vectors/encryption-input.json、encryption-output.json、signing-input.json、signing-output-visible.json、signing-input-text.json、signing-text-output.json、invalid-key-output.json。Decoder:152–164产生参数，模型真实构造并经ApiVM:82/86→ApiPage:84渲染；不声称native验签互操作。 |
| 6 | so-2 场景29：没有模拟响应配置时使用真实网络 | UTV | UNABLE TO VERIFY | - 1. 从公开能力目录打开HTTP 客户端参数未填 responses 的能力对应的参数页。；- 2. 点击运行后，创建真实网络客户端，JSON 解码忽略未知字段，不因 HTTP 非成功状态自动视为异常。；- 3. 仅在点击相关能力后执行实际网络交互，结果显示真实执行结果。 ← Decoder:144–145; Transport:11–33 | 未执行；缺受控真实HTTPS端点、请求记录与可核对响应。现存fixture服务已停且目录无文件，只有旧Android HTTP空目录服务记录。 原入口：openid4vp_244/439；HttpClient不填responses。 |
| 7 | so-2 场景37：读取验证者法律名称使用对应来源 | UTV | UNABLE TO VERIFY | - 1. 从公开能力目录打开验证者法律名称能力对应的参数页。；- 2. 点击运行后，预登记验证者使用登记名称，证书验证者按证书主体的第一个非空白通用名称读取，重定向、去中心化、证明与来源验证者没有名称。；- 3. 结果显示所用名称或 null，不额外生成缺失名称。 ← Invocation:70–79; Certificates:5–9,35–49 | 原ClientTest.kt:27–40已有verifierexample证书及预期CN=verifierExample；只读导出DER并经_36尝试，实际失败“_extension: X509Certificate needs a factory result object reference or concrete $type”（reused-vectors/certificate-output.json）。未进入证书/CN处理。缺直接DER公开导入入口或先经原签名Resolver产生证书ref，以及空/缺/多个CN对照；不是缺证书数据。 |
| 8 | so-2 场景116：默认使用读取方式获取引用请求 | UTV | UNABLE TO VERIFY | - 1. 从公开能力目录打开request_uri_method 缺省或为 get 的能力对应的参数页。；- 2. 点击运行后，确认钱包支持 get 后，向 request_uri 指定的完整 HTTPS 地址发送 GET，请求头 Accept 为 application/oauth-authz-req+jwt，直接读取响应正文作为签名请求。 Accept 使用固定接受类型 application/oauth-authz-req+jwt。；- 3. 继续校验获取的请求内容并显示真实解析结果。 ← Resolver:23–31,45–62; Transport:18–33 | 未执行；缺完整受信任签名请求、GET支持配置、受控HTTPS request_uri及服务器方法/Accept记录，不能用仅网络错误闭合。 原入口：openid4vp_244 resolveRequestUri()。 |
| 9 | so-2 场景118：显式写入方式缺少支持时回退读取方式 | UTV | UNABLE TO VERIFY | - 1. 从公开能力目录打开引用请求选择 post 但没有 post 配置且支持 get对应的参数页。；- 2. 点击运行后，按原获取规则回退 GET，向 request_uri 指定的完整 HTTPS 地址 发送读取请求并声明接受 application/oauth-authz-req+jwt。 Accept 使用固定接受类型 application/oauth-authz-req+jwt。；- 3. 显示回退读取所得内容的真实解析结果。 ← Resolver:29–31,45–62 | 未执行；缺post缺配/get支持配置及受控HTTPS返回的有效签名请求，需核对实际GET和Accept再验证解析结论。 原入口：openid4vp_244 resolveRequestUri()。 |
| 10 | so-2 场景119：写入方式发送钱包元数据与随机数 | UTV | UNABLE TO VERIFY | - 1. 从公开能力目录打开引用请求选择 post 且已配置支持对应的参数页。；- 2. 点击运行后，按配置生成 wallet_nonce，向 request_uri 指定的完整 HTTPS 地址发送 POST 表单，请求头 Accept 为 application/oauth-authz-req+jwt，表单仅按启用情况包含 wallet_nonce 文本和 wallet_metadata JSON 文本。 Accept 使用固定接受类型 application/oauth-authz-req+jwt。；- 3. 读取响应正文后，按所发送元数据中的 issuer 或默认 https://self-issued.me/v2 验证受众。 ← Resolver:33–57; Jose:64; WalletMetadata:4–27 | 未执行；缺允许POST的受控对端、钱包配置/issuer、请求表单记录、回显匹配nonce与aud的有效签名请求。未重放任何POST。 原入口：openid4vp_244 resolveRequestUri()。 |
| 11 | so-2 场景120：请求加密模式发布临时公钥并解密内容 | UTV | UNABLE TO VERIFY | - 1. 从公开能力目录打开引用请求选择 post 且要求请求加密对应的参数页。；- 2. 点击运行后，按配置曲线生成加密用途的临时椭圆曲线密钥，wallet_metadata 的 jwks 只发送公钥，接收内容要求 cty 为 JWT、alg 和 enc 均在已配置集合中，并用临时私钥完成真实解密。；- 3. 解密得到的签名请求继续校验，结果区显示真实解析结论。 ← Resolver:35–48; Jose:160–216 | 未执行；缺动态读取临时公钥并为该次私钥生成JWE的受控对端、曲线/alg/enc/cty契约、内部签名请求和解密参考。静态响应不能覆盖当次随机密钥协商。 原入口：openid4vp_244 resolveRequestUri()。 |
| 12 | so-2 场景122：收到无法用本次临时私钥解密的内容失败 | UTV | UNABLE TO VERIFY | - 1. 从公开能力目录打开加密请求获取能力且响应使用错误密钥对应的参数页。；- 2. 点击运行后，使用本次临时私钥执行真实解密，密码校验失败时中止后续验证。；- 3. 结果区显示“调用失败：”和真实密码处理失败详情。 ← Resolver:35,48; Jose:174–216; ApiVM:84–89 | 未执行；缺错误私钥对应的有效JWE、要求加密的钱包配置及可控制响应的对端。必须执行到真实解密校验失败，非JSON/缺字段错误不等价。 原入口：openid4vp_244 resolveRequestUri()。 |
| 13 | so-2 场景131：预登记客户端按登记信息认证 | UTV | UNABLE TO VERIFY | - 1. 从公开能力目录打开预登记标识的请求解析能力对应的参数页。；- 2. 点击运行后，在信任配置中寻找完全匹配的客户端登记，签名请求还须存在该登记的签名配置，再用登记算法与公钥集合验证请求。；- 3. 通过后保留登记的客户端编号和法律名称，继续内容校验。 ← Authenticator:23–34,75–80; Jose:40–45,81–95 | 未执行；缺匹配登记clientId/legalName、jarConfig算法/JWKSet及其签名请求向量；没有对应公钥验签输出。 原入口：openid4vp_244或_245请求解析。 |
| 14 | so-2 场景135：证书域名客户端核对信任链与域名 | UTV | UNABLE TO VERIFY | - 1. 从公开能力目录打开证书域名客户端请求解析能力对应的参数页。；- 2. 点击运行后，要求请求已签名且含非空 x5c，解析证书链并执行所配置的信任应答，再检查原客户端域名出现在叶证书 DNS 备用名称中。；- 3. 通过后使用叶证书公钥验证请求签名，保留客户端域名和叶证书。 ← Authenticator:42–51,75–78; Certificates:5–25; Jose:81–90 | 未执行；缺x5c DER链、受信任应答、含目标DNS SAN叶证书及对应私钥签名请求，不能以trust=true的静态输入替代签名观测。 原入口：openid4vp_244或_245请求解析。 |
| 15 | so-2 场景138：证书哈希客户端核对叶证书摘要 | UTV | UNABLE TO VERIFY | - 1. 从公开能力目录打开证书哈希客户端请求解析能力对应的参数页。；- 2. 点击运行后，要求已签名请求和受信任证书链，对叶证书 DER 字节做 SHA-256 并使用 URL 安全无填充 Base64 编码，与原客户端标识逐字核对。；- 3. 通过后保留叶证书并用其公钥验证请求签名。 ← Authenticator:42–51,75–78; Jose:65–66,81–90 | 未执行；缺受信任x5c链、叶DER SHA-256/Base64URL预期标识及对应签名请求，未执行摘要比较或验签。 原入口：openid4vp_244或_245请求解析。 |
| 16 | so-2 场景140：去中心化客户端核对密钥子资源并取公钥 | UTV | UNABLE TO VERIFY | - 1. 从公开能力目录打开去中心化客户端请求解析能力对应的参数页。；- 2. 点击运行后，要求已签名请求与合法去中心化标识，kid 必须是该标识下的绝对子资源网址，通过配置的密钥查找应答取得公钥。；- 3. 找到公钥后用该公钥验证签名，并保留客户端标识。 ← Authenticator:53–61,75–78; Jose:47–63,81–90 | 未执行；缺合法DID/kid子资源、密钥查找回调公钥、匹配签名请求及反例，未取得真实验签结论。 原入口：openid4vp_244或_245请求解析。 |
| 17 | so-2 场景143：验证者证明核对签名时间主体和公钥 | UTV | UNABLE TO VERIFY | - 1. 从公开能力目录打开验证者证明客户端请求解析能力对应的参数页。；- 2. 点击运行后，要求请求已签名，读取头部 jwt 文本，证明 typ 必须为 verifier-attestation+jwt，执行配置的真实签名验证与时间校验，要求 iss、sub、exp、cnf.jwk 存在且为非对称公钥，sub 与原客户端标识一致。；- 3. 认证保留证明中的公钥、redirect_uris 与 response_uris，后续用该公钥验证请求签名。 ← Authenticator:62–78; Jose:69–95 | 未执行；缺带attestation的签名请求、可核对JWSVerifier信任应答/公钥、iss/sub/exp/cnf.jwk和固定时钟预期，未执行证明及请求校验。 原入口：openid4vp_244或_245请求解析。 |
| 18 | so-2 场景145：请求签名检查类型签名和有效时间 | UTV | UNABLE TO VERIFY | - 1. 从公开能力目录打开任一受支持签名客户端的请求解析能力对应的参数页。；- 2. 点击运行后，请求类型须为 oauth-authz-req+jwt，使用客户端认证所得的公钥真实验签，按钱包时钟和整秒偏差校验已提供的 exp 与 nbf。；- 3. 通过后得到认证后的请求内容，未要求源码没有强制存在的时间字段。 ← Authenticator:75–78; Jose:81–95 | 未执行；缺受支持客户端的有效/篡改签名请求、认证公钥、exp/nbf边界及固定时钟向量，源码不能证明SDK验签成功。 原入口：openid4vp_244或_245请求解析。 |
| 19 | so-2 场景151：多签名请求按预期前缀选择首个签名 | UTV | UNABLE TO VERIFY | - 1. 从公开能力目录打开已启用多签名策略的数字凭证请求对应的参数页。；- 2. 点击运行后，按签名原始顺序读取受保护头部 client_id，选取首个与策略期望前缀相符且受支持的签名，认证相应客户端并真实验签。；- 3. 使用选中签名的负载继续内容校验，按实现处理该签名头部的验证者证明信息。 ← Resolver:77–97; Authenticator:13–80 | 未执行；缺按顺序包含多个受保护client_id头的多签名JSON、Expect策略及匹配公钥/签名，未核对首个选择和实际验签。 原入口：openid4vp_245 resolveRequestObject()。 |
| 20 | so-2 场景185：表单响应提交后保留验证者接受结论 | UTV | UNABLE TO VERIFY | - 1. 从公开能力目录打开响应模式为 direct_post 的分派能力对应的参数页。；- 2. 点击运行后，向请求的 response_uri 完整地址发送 POST，内容类型为 application/x-www-form-urlencoded，使用 US-ASCII 字节编码表单；同意时含 vp_token JSON 文本与可空 state，拒绝时含 error 文本 access_denied 与可空 state。；- 3. 验证者响应状态为成功范围时显示接受结果，其余显示拒绝结果，并附可解析的 redirect_uri。 ← Dispatcher:10–18,43–56; Transport:18–33; Encoding:19–24 | 未执行；缺可发送的direct_post请求对象、consensus/state和受控response_uri对端及请求/状态/正文记录；未发送POST。 原入口：openid4vp_439 dispatch() / _440 post()。 |
| 21 | so-2 场景186：空验证者响应正文不生成重定向地址 | UTV | UNABLE TO VERIFY | - 1. 从公开能力目录打开响应发送能力且验证者正文为空白对应的参数页。；- 2. 点击运行后，读取完整响应正文，空白正文不作为 JSON 解析。；- 3. 结果显示按真实 HTTP 状态判定的接受或拒绝，重定向地址为空值。 ← Dispatcher:47–56 | 未执行；缺可控空白响应正文和实际HTTP状态的受控发送对端。可配置responses是模拟入口，不是原报告欠缺的真实发送证据。 原入口：openid4vp_439/_440现有发送入口。 |
| 22 | so-2 场景187：验证者正文存在时解析可选重定向地址 | UTV | UNABLE TO VERIFY | - 1. 从公开能力目录打开响应发送能力且验证者正文为合法对象对应的参数页。；- 2. 点击运行后，读取可选 redirect_uri，提供时要求是文本并能解析为有效 URI，未要求该后续 URI 另加 HTTPS 限制。；- 3. 结果显示接受或拒绝以及实际解析出的地址或空值。 ← Dispatcher:49–56; Encoding:12 | 未执行；缺返回合法对象与可选redirect_uri的受控发送对端和预期URI；未发送POST。D1的URI宽松现象提示风险，但未执行本项，不扩写为已确认本项失败。 原入口：openid4vp_439/_440现有发送入口。 |
| 23 | so-2 场景191：加密响应使用真实密钥协商生成密文 | UTV | PARTIAL | - 1. 从公开能力目录打开需要加密的响应分派或组装能力对应的参数页。；- 2. 点击运行后，使用选定 alg、enc、kid 生成加密头，ECDH 算法必须提供 Diffie-Hellman 数据，以 apu 为发送方数据、nonce 的编码为 apv；载荷含 vp_token 对象或 error、error_description，并按存在情况写入 state。；- 3. 执行真实公钥加密并输出紧凑加密文本；不能用固定文本替代加密结果。 ← Dispatcher:30–37; Jose:103–145 | D2共享缺陷：ECDH所需EncryptionParameters.DiffieHellman被Decoder.accepts拒绝（Decoder:63–82、95–96、193；196实际反例dc-jwt-final-output.json）。本项未实际运行；其他算法及独立解密仍欠证，原_439/_441/_442入口存在。 |
| 24 | so-2 场景193：加密表单响应仅发送密文响应字段 | UTV | PARTIAL | - 1. 从公开能力目录打开direct_post.jwt 响应分派能力对应的参数页。；- 2. 点击运行后，将响应载荷按已协商密钥真实加密后，向 response_uri 发送 POST 表单，仅以 response 字段传送加密文本，内容类型为 application/x-www-form-urlencoded。；- 3. 结果显示由真实状态和可选 redirect_uri 决定的接受或拒绝结论。 ← Dispatcher:34–56; Jose:103–145 | D2共享缺陷：_439/_440的EncryptionParameters?同样拒绝公开DH子类型；196实际反例及Decoder:63–82、95–96、193证明ECDH分支受阻。此项未发送POST，真实对端/状态/密文解密仍未验证。 |
| 25 | so-2 场景194：加密跳转响应把密文放入响应字段 | UTV | PARTIAL | - 1. 从公开能力目录打开query.jwt 或 fragment.jwt 地址编码能力对应的参数页。；- 2. 点击运行后，使用已协商参数真实加密载荷，在对应查询或片段中只用 response 表示加密文本。；- 3. 结果显示含加密响应字段的完整地址，不主动进行跳转。 ← Dispatcher:34–37,58–67; Jose:103–145 | _420工厂已实际成功@7；_441有界UI输入时TextArea selector超时，最终layout仍为默认参数，未执行加密（query-jwt-actions.txt、query-jwt-output.json）。PARTIAL依据D2共享EncryptionParameters?子类型门阻断ECDH（196实际反例、Decoder:63–82、95–96、193），并非声称本项设备运行失败。缺独立解密及fragment分支观测。 |
| 26 | so-2 场景196：数字凭证加密响应组装为密文字段 | UTV | PARTIAL | - 1. 从公开能力目录打开dc_api.jwt 通道响应组装能力对应的参数页。；- 2. 点击运行后，将同意或拒绝载荷按请求中加密描述真实加密，以 response 字段承载紧凑密文。；- 3. 结果区显示只含相应密文字段的结构化响应，不发起 HTTP 请求。 ← Dispatcher:34–40; Jose:103–145 | _421工厂实际成功@8；_442按原测试nonce/DH参数及真实@8/@3输入后实际点击运行，终端“调用失败：Error / eu.europa.ec.eudi.openid4vp.EncryptionParameters.DiffieHellman is not a EncryptionParameters?”（reused-vectors/dc-jwt-input.json、dc-jwt-final-output.json）。D2在Decoder:193拒绝已登记子类型，未进入加密、未生成密文；没有参考解密不能PASS。 |

## Cross-Cutting Issues

### Permission Coverage — PASS (source)

`products/entry/src/main/module.json5:37`声明INTERNET。解析用户提供证书/密钥并非访问系统受保护证书库，当前场景未见额外权限缺项；权限声明不证明真实网络互操作。

### Navigation Completeness — PASS (source); selected runtime hops observed

真实launch及每个具体控制/handler链已列于Launch Path。两页注册不是可达证据。已实际确认_3和_7详情与Back；其余_244/_245/_439/_440/_441/_442/_585等为同一目录按钮→所选id→详情→run链。未发现必经no-op跳转。O1可能影响首次筛选的实际可见目标，仍待复现，不能宣称所有查询运行可达已测。

### Stub Traversal — PASS (source)

MainPage:63调用openApi而非仅日志；ApiPage:83调用run；ApiVM:75调用实际execute；Invocation:34–43连接resolver与dispatcher。ability日志伴有loadContent。未发现路径内TODO/log-only/空运行handler。

### Framework Precondition Pairing — PASS (source); timing UTV

ComponentV2/Local（MainPage:29–31、ApiPage:10–12）对应ObservedV2与Trace（MainVM:4–7、ApiVM:9–17）。List/LazyForEach/ListItem及IDataSource注册/通知两端见MainPage:4–19、116–122。cancel hook与generation/context两端见ApiPage:21、ApiVM:24,65–93、Context:13–30。已配对不等于30秒调度/离页取消运行通过。当前场景不依赖V1 ObjectLink/onItemMove/persistence。

### Seeded Fixture Conflicts — PASS (source)

1210项目录是所需基线，非多余种子；对象池初始为空（`features/apibench/src/main/ets/objectpool/ObjectPool.ets:5–6`）。未用现存旧Android fixture当有效协议基线：`.hometrans/utg_explore/config.json:8–10`仅p0-fresh空数组，fixture目录无文件，jobs/fixture_server.json记录stopped，旧地址是HTTP且Android包/设备与当前不同；没有HTTPS JWT/JWE响应契约可恢复。

### State Management — UNABLE TO VERIFY (O1); no decorator mixing found

静态query→Computed visibleEntries/countLabel→directory.replace/onDataReloaded→LazyForEach/Text链见MainPage:104–122、MainVM:6–18；V2无混用。不可变ApiEntry按id key不涉及原地更改标题内容。ApiVM Trace输出/运行态经ApiPage单interface对象字面量label及enabled消费（:36–45,70,82–84）。后续so-1/6完整运行PASS；首次精确openid4vp_3的计数111而列表仍初始_1/_2…的O1不能由上述源码链解释或清除。需在相同产物冷启动重现、同时采集截图/layout并核对通知时序后定位。未把O1算作已确认源代码根因，亦未用后续成功覆盖它。

### API Compatibility — PARTIAL (D1 observed); crypto outcomes UTV

SDK target/compatible均6.1.1(24)（build-profile.json5:8–9），未构建。URI源码以ArkTS URI构造替代Java URI（Decoder:128→Encoding:12）；本设备实际接纳含空格的`not a uri`并输出原文，未满足so-2/19非法格式应失败。SDK本地`@ohos.uri.d.ts:74–113`声明URI构造和Invalid uri string异常，但声明不能推翻本次实际结果。`evidence/uri-doc-search.txt`只作查阅记录，不当作某个官方段落已证明兼容。真实密钥生成、验签、GCM/DER互操作仍保留各项UTV。

### Resource Completeness — PASS (source)

目录/详情所用标题、帮助、搜索资源在`products/entry/src/main/resources/base/element/string.json:20,24,28`并由MainPage:77,84,91消费。API元数据存在title/signature/source/parameters。证书、密钥和有效请求向量是本轮运行证据缺项，不把未随应用打包的外部运行输入自动判成资源缺陷。

### Theming Support — NOT APPLICABLE

本26项未要求主题切换。

### Known Coding Mistakes — no uncleared static ISSUES.md match; O1 remains open

已完整阅读 `/Users/local-user/.codex/skills/a2h-arkts-logic-coder/references/ISSUES.md`。大列表模式由List/LazyForEach/IDataSource及通知清除原eager ForEach匹配（MainPage:4–19,116–122）；这只清除源码模式，不能清除O1。Builder按值模式：apiButton输入为不可变目录记录，目录筛选改变成员而非记录字段；ApiPage.label为单interface参数、调用处对象字面量（:36,51–54,68,84），符合引用形式。id-only key对应不可变记录，不是更新item内容的模式。无BuilderParam方法引用传递、测量px/vp混用或V1/V2混装。未知输入经Decoder:91–92归一并保留missing-vs-null，路由params在ApiPage:15–17检查。D1另列API语义兼容缺陷，不是凭未证实框架行为清除某条ISSUES匹配。

### Declared Spec Deviations

已读chunk_1与chunk_2/commit-info.md。唯有so-2/25,102,106的Encoder/Decoder与JsonObjectBuilder表示偏差，不在26项范围内；没有覆盖非法URI接受的偏差。本轮未撤销任何已记录适配。

### Shared Parameter Subtype Coverage — PARTIAL (D2)

原Android DefaultDispatcherTest.kt:1042–1058使用EncryptionParameters.DiffieHellman；当前ApiSchema公开登记其构造器_593。Decoder.accepts:63–82的family表有Client/ResponseMode等，但缺EncryptionParameters→DiffieHellman；:193的$type检查及:95–96的$ref检查均调用此门。_442提交此已声明子类型后实际被拒绝，见dc-jwt-final-output.json。_439/_440/_441/_442目标参数同为EncryptionParameters?；191/193/194/196的ECDH分支均受同一门阻断。只有196实际运行，191/193未运行，194未完成输入；这些限定与PARTIAL代码缺陷结论并存，不能把已确认代码缺项误标纯UTV。RSA等分支和真实密文独立解密尚未验证。

### Actionable Defects

| ID | Priority | Affected scenario | Actual input/output and source | Required repair (not performed) |
|---|---|---|---|---|
| D1 | P2 | so-2 场景19 | _7输入`{"clientId":"not a uri"}`，实际“调用完成 @2 / RedirectUri(clientId=not a uri)”（uri-invalid-output.json、uri-invalid.png）；Decoder:128→Encoding:12只构造ArkTS URI后返回原文 | 在URI转换边界执行符合既定解析契约的格式校验，非法URI进入统一失败输出；用同一输入和合法默认值复验。不得仅依赖构造器抛异常的假设。 |

| D2 | P1 | so-2 场景191/193/194/196（仅196实际执行，其余共享源码影响） | 合法公开DH子类型输入_442实际失败is not a EncryptionParameters?；Decoder:63–82缺family，:95–96与:193共同校验 | 在既有类型接纳规则中补齐公开DH子类型兼容，再用原输入实际运行和独立解密复验；本review未修复。 |

## Residual Gaps (not closable statically)

优先顺序：真实请求与身份认证/签名、响应加密互操作、真实网络收发、生命周期超时；具体依赖逐项列在下方。并非所有缺口都需网络：_441/_442可本地经既有API执行，但仍需有效请求/密钥与独立参考。原评审流程包含运行日志及现有UI补验通道；没有内置的26场景向量执行器、延迟测试能力、受控HTTPS服务或自动与对端比较密文的测试路径。现有1210个API按钮是手动输入入口，不等于已经配置好每项运行素材。

- **so-2 场景7 调用超过三十秒显示超时失败**：未执行；缺受控持续超过30000ms的挂起操作、取消观测与恢复按钮证据。静态responses立即返回，不能制造超时。 **原工作流入口**：任一真实异步API；没有内置延迟API/超时fixture入口；只有补齐上述输入/对端后在该入口实际运行，并记录输入、实际输出及相应断言，方可闭合。
- **so-2 场景8 关闭参数页取消尚未完成的调用**：未执行；缺可控在途调用及其取消后的完成/不回写观测。空闲页Back不能覆盖本项。 **原工作流入口**：任一真实异步API；原详情页Back取消入口存在；只有补齐上述输入/对端后在该入口实际运行，并记录输入、实际输出及相应断言，方可闭合。
- **so-2 场景29 没有模拟响应配置时使用真实网络**：未执行；缺受控真实HTTPS端点、请求记录与可核对响应。现存fixture服务已停且目录无文件，只有旧Android HTTP空目录服务记录。 **原工作流入口**：openid4vp_244/439；HttpClient不填responses；只有补齐上述输入/对端后在该入口实际运行，并记录输入、实际输出及相应断言，方可闭合。
- **so-2 场景37**：原ClientTest.kt:27–40已有verifierexample证书及预期CN=verifierExample；只读导出DER并经_36尝试，实际失败“_extension: X509Certificate needs a factory result object reference or concrete $type”（reused-vectors/certificate-output.json）。未进入证书/CN处理。缺直接DER公开导入入口或先经原签名Resolver产生证书ref，以及空/缺/多个CN对照；不是缺证书数据。
- **so-2 场景116 默认使用读取方式获取引用请求**：未执行；缺完整受信任签名请求、GET支持配置、受控HTTPS request_uri及服务器方法/Accept记录，不能用仅网络错误闭合。 **原工作流入口**：openid4vp_244 resolveRequestUri()；只有补齐上述输入/对端后在该入口实际运行，并记录输入、实际输出及相应断言，方可闭合。
- **so-2 场景118 显式写入方式缺少支持时回退读取方式**：未执行；缺post缺配/get支持配置及受控HTTPS返回的有效签名请求，需核对实际GET和Accept再验证解析结论。 **原工作流入口**：openid4vp_244 resolveRequestUri()；只有补齐上述输入/对端后在该入口实际运行，并记录输入、实际输出及相应断言，方可闭合。
- **so-2 场景119 写入方式发送钱包元数据与随机数**：未执行；缺允许POST的受控对端、钱包配置/issuer、请求表单记录、回显匹配nonce与aud的有效签名请求。未重放任何POST。 **原工作流入口**：openid4vp_244 resolveRequestUri()；只有补齐上述输入/对端后在该入口实际运行，并记录输入、实际输出及相应断言，方可闭合。
- **so-2 场景120 请求加密模式发布临时公钥并解密内容**：未执行；缺动态读取临时公钥并为该次私钥生成JWE的受控对端、曲线/alg/enc/cty契约、内部签名请求和解密参考。静态响应不能覆盖当次随机密钥协商。 **原工作流入口**：openid4vp_244 resolveRequestUri()；只有补齐上述输入/对端后在该入口实际运行，并记录输入、实际输出及相应断言，方可闭合。
- **so-2 场景122 收到无法用本次临时私钥解密的内容失败**：未执行；缺错误私钥对应的有效JWE、要求加密的钱包配置及可控制响应的对端。必须执行到真实解密校验失败，非JSON/缺字段错误不等价。 **原工作流入口**：openid4vp_244 resolveRequestUri()；只有补齐上述输入/对端后在该入口实际运行，并记录输入、实际输出及相应断言，方可闭合。
- **so-2 场景131 预登记客户端按登记信息认证**：未执行；缺匹配登记clientId/legalName、jarConfig算法/JWKSet及其签名请求向量；没有对应公钥验签输出。 **原工作流入口**：openid4vp_244或_245请求解析；只有补齐上述输入/对端后在该入口实际运行，并记录输入、实际输出及相应断言，方可闭合。
- **so-2 场景135 证书域名客户端核对信任链与域名**：未执行；缺x5c DER链、受信任应答、含目标DNS SAN叶证书及对应私钥签名请求，不能以trust=true的静态输入替代签名观测。 **原工作流入口**：openid4vp_244或_245请求解析；只有补齐上述输入/对端后在该入口实际运行，并记录输入、实际输出及相应断言，方可闭合。
- **so-2 场景138 证书哈希客户端核对叶证书摘要**：未执行；缺受信任x5c链、叶DER SHA-256/Base64URL预期标识及对应签名请求，未执行摘要比较或验签。 **原工作流入口**：openid4vp_244或_245请求解析；只有补齐上述输入/对端后在该入口实际运行，并记录输入、实际输出及相应断言，方可闭合。
- **so-2 场景140 去中心化客户端核对密钥子资源并取公钥**：未执行；缺合法DID/kid子资源、密钥查找回调公钥、匹配签名请求及反例，未取得真实验签结论。 **原工作流入口**：openid4vp_244或_245请求解析；只有补齐上述输入/对端后在该入口实际运行，并记录输入、实际输出及相应断言，方可闭合。
- **so-2 场景143 验证者证明核对签名时间主体和公钥**：未执行；缺带attestation的签名请求、可核对JWSVerifier信任应答/公钥、iss/sub/exp/cnf.jwk和固定时钟预期，未执行证明及请求校验。 **原工作流入口**：openid4vp_244或_245请求解析；只有补齐上述输入/对端后在该入口实际运行，并记录输入、实际输出及相应断言，方可闭合。
- **so-2 场景145 请求签名检查类型签名和有效时间**：未执行；缺受支持客户端的有效/篡改签名请求、认证公钥、exp/nbf边界及固定时钟向量，源码不能证明SDK验签成功。 **原工作流入口**：openid4vp_244或_245请求解析；只有补齐上述输入/对端后在该入口实际运行，并记录输入、实际输出及相应断言，方可闭合。
- **so-2 场景151 多签名请求按预期前缀选择首个签名**：未执行；缺按顺序包含多个受保护client_id头的多签名JSON、Expect策略及匹配公钥/签名，未核对首个选择和实际验签。 **原工作流入口**：openid4vp_245 resolveRequestObject()；只有补齐上述输入/对端后在该入口实际运行，并记录输入、实际输出及相应断言，方可闭合。
- **so-2 场景185 表单响应提交后保留验证者接受结论**：未执行；缺可发送的direct_post请求对象、consensus/state和受控response_uri对端及请求/状态/正文记录；未发送POST。 **原工作流入口**：openid4vp_439 dispatch() / _440 post()；只有补齐上述输入/对端后在该入口实际运行，并记录输入、实际输出及相应断言，方可闭合。
- **so-2 场景186 空验证者响应正文不生成重定向地址**：未执行；缺可控空白响应正文和实际HTTP状态的受控发送对端。可配置responses是模拟入口，不是原报告欠缺的真实发送证据。 **原工作流入口**：openid4vp_439/_440现有发送入口；只有补齐上述输入/对端后在该入口实际运行，并记录输入、实际输出及相应断言，方可闭合。
- **so-2 场景187 验证者正文存在时解析可选重定向地址**：未执行；缺返回合法对象与可选redirect_uri的受控发送对端和预期URI；未发送POST。D1的URI宽松现象提示风险，但未执行本项，不扩写为已确认本项失败。 **原工作流入口**：openid4vp_439/_440现有发送入口；只有补齐上述输入/对端后在该入口实际运行，并记录输入、实际输出及相应断言，方可闭合。

- **so-2/19未运行分支**：Instant当前时间、Duration默认PT5M、UTC/固定Clock及URL安全Base64字节仍须分别经公开能力输入执行；D1不能因这些证据缺失降为UTV，已观测反例故总体PARTIAL。
- **O1首次筛选异常**：保留所有原layout、失败selector及后续成功证据；后续唯一查询返回PASS不是首组异常不存在的证明。需要同一产物首次精确输入的截图/layout、节点实际文本及稳定复现条件；未获这些证据前保留不确定性。
- `errors-before.txt`/`errors-after.txt`是实际E日志，后者含ImsaKit系统错误；`crashes-before.txt`/`crashes-after.txt`均无本包崩溃日志。无crash只表示未查到记录，不验证任何UTV、取消或密码结果。

## Review Scope

commit_id: 68305a54e9cefacfccecdcbf19b44a54a67676cb..9c15ab4b40ca85d8f59fb3444c191d954ef4464c

extra_commits: 5af0acd455e5a203d42e58f259cf2b87c4dfb502, 58f9653ce223ff83b8a093f3adc80ee886eef7b3

review-only — 未修改任何项目源文件、配置、SPEC、工具、旧报告或pipeline状态；未build、未commit、未写HomeGraph索引、未添加hook/harness或新工作流、未重放网络POST。仅向本外部输出目录写独立报告/新证据，保留baseline.json；现有HAP安装和UI输入属于派发允许的可逆设备补验。`evidence/git-status-after.txt`为空。仅本报告结果适用于本26项，不重新认证原207项或更改原pipeline完成记录。

## Existing Source Vector Follow-up

**新增完整闭合1项：so-2/20。新增确认根因D2，影响4项。最终2 PASS、5 PARTIAL、0 FAIL、19 UTV。** 初版报告已原样保存在code-review-report.initial.md（44161 bytes），初版26项数据亦存evidence/scenario-results.initial.json；所有首轮原始观测、O1及URI反例均保留。

本次有界检索原Android工程openid4vp/src/test、src/test/resources、vpapp测试及HomeTransPro/UTG工具fixture；35个原测试/资源路径见evidence/reused-vectors/source-test-inventory.txt，向量锚点见source-vector-anchors.txt，工具检索见tool-fixture-inventory.txt，原文件SHA256/适配说明见provenance.json及reuse-notes.md。未创建harness、测试框架或新服务，未build，未修改任何原项目/工具/状态。以下输入适配均使用现有公开JSON字段，不添加新契约。

- **20实际证据**：原example/sd-jwt-vc-pid-key.json由Example.kt:342使用ECKey.parse读取。移除私钥d得到其现成公钥；加密输入只按原DefaultDispatcherTest.kt:66–73设置use=enc/alg=ECDH-ES，x/y/crv/kid不变，未生成密钥。_585得到@3，明确ECDH-ES/A256GCM。_246以同一公钥JWKSet对象及JSON文本两种形式均成功，明确ES256；原vpapp Runtime.kt:91–95亦给出三个默认名称。_585非法密钥文本not-json实际显示Invalid JSON value及Decoder:162堆栈。输入、actions与输出均在reused-vectors，表格逐项列明。此场景断言是参数解析/使用/失败输出，不要求将其扩写成原生验签PASS。
- **37实际证据及入口限制**：原ClientTest.kt:27–40从certificates.jks读取verifierexample并assertEquals(verifierExample, client.legalName())。只读keytool导出该现有DER，openssl确认CN=verifierExample与SHA256 D1:6B:A2:C7:E8:32:C7:B2:86:B6:67:F1:BA:CB:29:7A:DC:98:B2:78:D3:86:D1:8E:A4:8D:79:B3:94:15:3D:94。_36原API用certificate-input.json实际尝试后被解码器要求factory对象ref，certificate-output.json没有CN结果。原Android Runtime也无直接X509Certificate字节解码分支，因此不新增导入契约、也不把这次不支持的输入当Native CN失败；需原签名Resolver产生证书ref。缺失/空/多CN对照素材未在本次范围找到完整可复用套件。
- **194有界尝试及实际阶段**：_420原工厂实际成功@7 OverRedirects（redirect-factory-output.json），并非伪造callback receiver。query-jwt-input.json依原DefaultDispatcherTest.kt:680–722的query.jwt/negative consensus、nonce=0S6_WzA2Mj、DH apu=dummy_apu准备；_441 TextArea selector超时，后续BACK/点击只是重新打开默认参数页，query-jwt-output.json不是密文或业务结果。故没有本项运行PASS；共享D2的代码影响另行明确。没有参考解密更不可能升级为完整PASS。
- **196实际阶段与失败**：_421原工厂实际成功@8 OverDcAPI（dc-factory-output.json）；_442成功输入dc-jwt-input.json，含真实@8 receiver、@3规格、dc_api.jwt、negative consensus、原nonce/DH apu。第一次Button selector超时；第二次layout在(640,2515)确认按钮后实际点击并取得dc-jwt-final-output.json。结果是公开DiffieHellman子类型被拒绝，不是工厂错误，也不是密码算法错误；未进入encryptJwe、没有密文。原DefaultDispatcherTest.kt:1000–1070原本用该DH参数生成并由Nimbus独立解密核对response/apu/apv/载荷；本次没有参考解密，不给加密PASS。
- **原测试可复用程度**：RequestFetcherTest/RequestAuthenticatorTest以运行生成密钥/签名和Kotlin MockEngine回调构造协议应答，不能只复制一个现存固定JSON即得到本次完整授权请求。DIDTest/VerifierInfoTest的固定token属于其他DID/registration-certificate操作，不替代本26项oauth-authz-req+jwt输入。工具fixture检索找到静态解析/资源等测试素材，没有即用的VP HTTPS对端或该26项向量运行器。旧Android UTG fixture目录为空且旧HTTP服务stopped。20/37数据已经复用，不再泛称未提供；其他网络项仍缺的是可核对对端与完整协议输入，用户已授权本地准备无需再审批。
- **其他尝试保留**：config-actions.txt记录单独_383页面准备时按钮未取得，未声称该构造器业务失败；随后直接经原_420/_421内嵌同一合法配置成功。所有滚动、selector失败均保留，没有删去失败试验或把它们当成功运行。

## Remaining Runtime Evidence for PARTIAL Scenarios

- **19**：保留既有非法URI实际反例；Instant/Duration/Clock/Base64字节其他断言仍未运行。
- **191/193/194/196**：先修复D2后还须对应原API实际生成密文、独立解密与头/载荷比较；193还需真实POST字段和状态/redirect_uri，194还需query/fragment分支。此次仅196在参数解码阶段实际失败，不能用共享缺陷追踪声称其他3项实际执行。
- **O1**：首次openid4vp_3计数111而列表保留_1/_2等异常继续保留，后续成功不能清除此观测。

## Updated Review Scope

仅更新指定外部Logs内独立报告和新增证据；code-review-report.initial.md及旧pipeline所有报告/状态/源码未改。现有原API运行/输入与keytool导出是授权的可逆本地准备，不涉及新的测试框架或服务，不发送网络POST。最终日志/源码状态见evidence/reused-vectors/errors-final.txt、crashes-final.txt、git-status-final.txt。
