# chunk:g1c2 attempt 2 实现验证未闭合

type: validation_failure
unitId: chunk:g1c2
spec: so-2
commit-id: none

按照code-generation Step3三轮自检与coder Procedure2，本次没有形成67场景完整可交付链，停止编辑，不提交、不接线，交宿主原生内容失败调度。

## 准确未通过项

- 真实1210个公开调用中，当前仅写出Query相关219个静态编号case（它们也未全部语义验收）；991个编号缺失。不能把元数据目录或219个case存在当作真实完整公开绑定。
- 产品与既有ApiViewModel仍使用DeferredApiExecutor；真实Inputs完整类型/接口/构造默认表、Values到实际公开调用与30秒取消链没有闭合。
- HTTP/DC API获取、客户端前缀认证、普通/签名/多签名请求的实际校验、来源/受众/时间/交易/元数据协商与登记证书策略未闭合。
- 响应派发、完整真实JOSE加/解密（包括ECDH、RSA、所有配置方法与请求解密）未实现；新增NativeJwsVerifier只是一段未执行的原生验签适配，不代表已完成这些场景。
- Query公开Encoder/Decoder直接方法658/659未实现；全部类型的复制、hash与序列化描述符一致性仍有未核验项。纯模型构造与Query调用测试不能代替全场景或应用交互验收。
- 本attempt没有编译、依赖安装、设备运行或真实网络/协议应用验收；规定后续B3负责构建，不能倒推当前缺失实现已通过。

## 真实保留产物

10个未提交partial源码文件（含首轮两个query文件的本次继续修改）及哈希在partial-artifacts.json；本attempt当前字节另存partial-source.zip供原生失败处置后的审阅。它们未接产品运行路径，不返回伪造成功，不包含伪造JWT或密码结果。

三轮完整自检均失败，closure-iteration-1/2/3.json的辅助必要条件检查均真实exit1；45条模型/Runtime断言与24条宿主本次密钥转换断言exit0只代表局部验证。原生MVVM/units检查10文件exit0、hook exit0只代表静态边界。所有原始失败、修复、重跑日志与准确限制见self-check.md和*.exit.json；未写成功commit-info。

工具、Android源码、冻结UTG、immutable证据与dispatch台账均未更改；没有第二run、替代调用或绕过门禁。
