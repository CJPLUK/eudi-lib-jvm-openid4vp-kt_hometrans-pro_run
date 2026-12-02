# validation_failure

unitId: chunk:g1c2
attempt: 2
spec: so-2
self-check iterations: 3 (native limit; no fourth iteration)
commit: none

Unfinished scenarios: 1,9,10,12,13,14,20,22,23,26,32,33,35,36,37,39,41,45,64,65,66,67 (22/67).

- Scenario 1: 1210编号目录映射已有，但全部公开行为/常量/特殊工厂未完整验证实现
- Scenario 9: 部分公开类型的自定义/inline/默认序列化规则尚未全覆盖
- Scenario 10: 全部公开对象/接口/密码类型的兼容和实际对象还原未全覆盖
- Scenario 12: 96类数据载体已登记；全部公开构造重载、工厂和继承关系未闭合
- Scenario 13: 源callbackOr默认值及部分接口已实现；证书/密钥返回类型与全部回调未闭合
- Scenario 14: 基础时间/安全随机/JWK/容器已补，X509/PublicKey和Long完整64位语义缺失
- Scenario 20: POST表单/元数据/安全随机已有，临时密钥与JWE解密链未实现
- Scenario 22: 仅预登记身份完成签名链，其他有效前缀认证未实现
- Scenario 23: 多签策略选择已有，全部身份信任及头扩展规则未闭合
- Scenario 26: X509链/SAN/叶证书哈希、DID解析和VerifierAttestation信任缺失
- Scenario 32: 普通负向同意载荷通过，加密同意未完成
- Scenario 33: 普通query/fragment已实现，JWT方式尚无JWE
- Scenario 35: ECDH/RSA JWE响应加密未实现
- Scenario 36: 加密错误未闭合；InvalidClientIdPrefix沿源映射invalid_request，与本SPEC明确前缀错误invalid_client不一致
- Scenario 37: 格式/方法/算法和结构化公钥筛选已实现，完整公钥可用性/JWE链缺失
- Scenario 39: 配置/默认与部分约束已实现，全部公开值行为/精确散列/重载未闭合
- Scenario 41: 已实现工厂可保存serializer引用，全部公开序列化工厂未闭合
- Scenario 45: typed construct与convert双层递增可能早于源16层边界，尚未证明完全一致
- Scenario 64: 登记证书策略与实际证书哈希客户端认证缺失
- Scenario 65: 登记证书授权拒绝及派发详情链缺失
- Scenario 66: 登记证书存在性/唯一性与实际证书身份链缺失
- Scenario 67: failure容器在store前抛出，但全部公开Result返回路径未全接通

Safe partial code remains uncommitted in the owned worktree. Preserve so-1 commit 3504bfd. Do not merge or treat the partial result as a completed spec.

Implemented scope (native build/device not verified): 96 source data-carrier schemas and reviewed defaults/invariants; primitive/container/callback input paths; real HTTP lifecycle/cancellation and exact explicit responses; unsigned and preregistered signed request chains; metadata/transaction/verifier data; unencrypted response post/redirect/DC chains.

Original AssertionErrors are preserved. A report-writing command also failed with SyntaxError: Non-UTF-8 code starting with byte 0xe5 in stdin on line 4; no reports were written by that failed command. This Node report write records that raw tooling failure.

Coder Procedure 2 applies: validation_failure, no so-2 commit; native content retry is exhausted. No state or dispatch ledger writes by this worker.
