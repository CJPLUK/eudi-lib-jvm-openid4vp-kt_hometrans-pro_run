# Round 3: all 67 scenarios (final, no fourth iteration)

|scenario|verdict|reason|
|---|---|---|
|1|FAIL|1210编号目录映射已有，但全部公开行为/常量/特殊工厂未完整验证实现|
|2|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|3|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|4|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|5|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|6|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|7|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|8|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|9|FAIL|部分公开类型的自定义/inline/默认序列化规则尚未全覆盖|
|10|FAIL|全部公开对象/接口/密码类型的兼容和实际对象还原未全覆盖|
|11|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|12|FAIL|96类数据载体已登记；全部公开构造重载、工厂和继承关系未闭合|
|13|FAIL|源callbackOr默认值及部分接口已实现；证书/密钥返回类型与全部回调未闭合|
|14|FAIL|基础时间/安全随机/JWK/容器已补，X509/PublicKey和Long完整64位语义缺失|
|15|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|16|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|17|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|18|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|19|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|20|FAIL|POST表单/元数据/安全随机已有，临时密钥与JWE解密链未实现|
|21|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|22|FAIL|仅预登记身份完成签名链，其他有效前缀认证未实现|
|23|FAIL|多签策略选择已有，全部身份信任及头扩展规则未闭合|
|24|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|25|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|26|FAIL|X509链/SAN/叶证书哈希、DID解析和VerifierAttestation信任缺失|
|27|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|28|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|29|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|30|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|31|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|32|FAIL|普通负向同意载荷通过，加密同意未完成|
|33|FAIL|普通query/fragment已实现，JWT方式尚无JWE|
|34|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|35|FAIL|ECDH/RSA JWE响应加密未实现|
|36|FAIL|加密错误未闭合；InvalidClientIdPrefix沿源映射invalid_request，与本SPEC明确前缀错误invalid_client不一致|
|37|FAIL|格式/方法/算法和结构化公钥筛选已实现，完整公钥可用性/JWE链缺失|
|38|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|39|FAIL|配置/默认与部分约束已实现，全部公开值行为/精确散列/重载未闭合|
|40|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|41|FAIL|已实现工厂可保存serializer引用，全部公开序列化工厂未闭合|
|42|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|43|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|44|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|45|FAIL|typed construct与convert双层递增可能早于源16层边界，尚未证明完全一致|
|46|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|47|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|48|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|49|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|50|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|51|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|52|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|53|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|54|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|55|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|56|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|57|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|58|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|59|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|60|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|61|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|62|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|63|Code chain checked; device not verified|No known defect on this path in the source review and host checks|
|64|FAIL|登记证书策略与实际证书哈希客户端认证缺失|
|65|FAIL|登记证书授权拒绝及派发详情链缺失|
|66|FAIL|登记证书存在性/唯一性与实际证书身份链缺失|
|67|FAIL|failure容器在store前抛出，但全部公开Result返回路径未全接通|

|mock inventory|replacement|evidence|
|---|---|---|
|Old blanket Deferred executor|Real runtime now connected; unsupported branches still fail and block this chunk|PublicRuntime/PublicHttp/PublicProtocol/PublicJose|
|Explicit responses|Kept as SPEC input; exact full URL, no network fallback on miss|PublicHttp|
|Host SDK adapters|Test-only in this attempt; not production or native device proof|Node crypto and explicit responses|

50 host logic checks passed, including ES256/ES384/ES512 real host cryptographic positive/negative vectors, preregistered HTTP/DC signatures, origin rejection, ordinary resolution and unencrypted responses. Native MVVM/px-vp hook passed. No build, installation or device verification.

Original failures preserved: round_1_host.stderr (test used failure as type rather than kind), round_2_host.stderr (DC test reused HTTP payload and omitted dc_api mode). Test corrections do not resolve the substantive missing scenarios above.

Network evidence per request: GET JAR unavailable (runtime input endpoint absent), 0/3; POST JAR unavailable (side-effecting), 0/3; response POST unavailable (side-effecting), 0/3. No real business request was sent.

No layout-number computations or px/vp candidates. UI remains V2 @Trace. URI validation retains the original literal URL. Official API semantics reads 5/5, no extra reads.
