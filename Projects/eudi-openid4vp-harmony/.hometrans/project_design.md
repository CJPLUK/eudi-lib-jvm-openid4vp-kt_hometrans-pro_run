## 项目结构

```text
products/
└── entry/  # HAP
    └── src/
        └── main/
            ├── ets/
            │   ├── entryability/
            │   └── pages/
            └── resources/
features/
├── apibench/  # HAR
│   └── src/
│       └── main/
│           ├── ets/
│           │   ├── catalog/
│           │   ├── arguments/
│           │   ├── invocation/
│           │   ├── objectpool/
│           │   └── viewmodel/
│           └── resources/
└── openidpresentation/  # HAR
    └── src/
        └── main/
            ├── ets/
            │   ├── configuration/
            │   ├── requests/
            │   ├── responses/
            │   └── dcql/
            └── resources/
common/
└── platform/  # HAR
    └── src/
        └── main/
            ├── ets/
            │   ├── http/
            │   ├── crypto/
            │   ├── json/
            │   └── time/
            └── resources/
```

## 模块语义

| 模块路径 | 模块功能 |
|---|---|
| products/entry/src/main/ets/entryability | 应用启动时创建 UIAbility，装配测试服务并载入入口页面；在窗口与页面生命周期变化时处理安全区域、页面恢复和退出清理，使测试应用可以独立启动。 |
| products/entry/src/main/ets/pages | 展示公开 API 目录与调用详情两个页面；接收搜索、选择、JSON 编辑、运行和返回操作，将用户输入交给视图模型，并呈现条目数量、源码签名、真实调用结果或错误。 |
| features/apibench/src/main/ets/catalog | 提供 OpenID4VP 测试条目的完整目录，保留 1210 个公开构造、方法、属性与对象访问项的稳定编号、参数描述及直接调用绑定；搜索或按编号选择时返回对应条目，保持目录与可调用项一一对应。 |
| features/apibench/src/main/ets/arguments | 运行条目前按照公开类型描述和显式类型工厂表，将 JSON、集合、可选构造参数、具体类型选择及回调返回夹具转为协议参数；校验对象引用与类型兼容性，错误输入产生明确失败。 |
| features/apibench/src/main/ets/invocation | 用户运行条目后异步调用对应的真实协议操作，管理执行中状态、30 秒超时、页面退出取消及成功或异常结果；只在实际调用完成后交付结果，不以展示元数据代替执行。 |
| features/apibench/src/main/ets/objectpool | 在应用进程内为非空实际结果分配唯一对象编号，保留后续调用可引用的对象，并展开二元组成员及最多 20 个列表项；进程结束后对象引用失效，不写入持久化存储。 |
| features/apibench/src/main/ets/viewmodel | 使用 ArkUI V2 可观察状态管理目录筛选、选中条目、参数文本、运行状态和输出；将页面事件转为目录与调用服务操作，并把结果变化通知界面。 |
| features/openidpresentation/src/main/ets/configuration | 向调用方提供钱包端配置、客户端标识、凭证格式、交易数据、响应模式和算法标识等公开模型与工厂；构造或修改配置时校验跨字段约束并输出有效值或对应验证错误。 |
| features/openidpresentation/src/main/ets/requests | 通过公开入口接收 HTTP 请求 URI 或调用方提供的 DC API 协议、来源与请求数据；完成请求获取、签名载体验证、客户端身份与证书策略校验、交易数据和请求参数校验，返回解析结果、警告或错误，并仅在条件满足时附带派发上下文。 |
| features/openidpresentation/src/main/ets/responses | 接收解析后的请求、持有者同意结果和展示数据，组装成功或拒绝响应，按响应模式编码跳转 URI、发送表单或构建 DC API JSON，并在需要时完成响应加密；交付接收、拒绝、编码结果或错误。 |
| features/openidpresentation/src/main/ets/dcql | 接收 DCQL、凭证查询集合和声明路径模型，校验标识唯一性、集合引用、格式约束与路径元素；提供声明路径组合、包含关系及 JSON 序列化，输出有效查询描述或验证错误。 |
| common/platform/src/main/ets/http | 为协议请求与测试调用提供可注入的异步 HTTP 传输，使用 Network Kit 完成实际网络请求；选用响应夹具时按完整 URL 返回配置内容，未登记 URL 明确失败，真实与模拟传输互斥，并支持超时和取消。 |
| common/platform/src/main/ets/crypto | 提供请求验签和响应加密所需的 JOSE、JWK、证书、摘要、随机数及密钥运算适配，使用 HarmonyOS 加解密与证书能力执行底层操作，并保留调用方注入的信任、密钥查询和算法选择策略；校验或算法失败以错误返回。 |
| common/platform/src/main/ets/json | 为协议与测试参数提供 JSON 值、字符串、字节、Base64url、URI 与序列化基础能力；通过调用方登记的类型描述和编解码器保持字段、数值与编码约束，不依赖 JVM 运行时类加载。 |
| common/platform/src/main/ets/time | 提供可注入的当前时间、时间点、持续时间及超时计时基础能力，用于协议有效期、时钟偏差和调用超时判断；保留 UTC 与时间精度语义，交付确定的比较结果或转换错误。 |
