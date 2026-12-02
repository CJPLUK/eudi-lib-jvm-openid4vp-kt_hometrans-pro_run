## 项目结构

```text
products/
└── vpbench/  # HAP
    └── src/
        └── main/
            ├── ets/
            │   ├── entryability/
            │   └── pages/
            └── resources/
features/
├── apiexplorer/  # HAR
│   └── src/
│       └── main/
│           ├── ets/
│           │   ├── catalog/
│           │   ├── invocation/
│           │   └── viewmodels/
│           └── resources/
└── presentation/  # HAR
    └── src/
        └── main/
            ├── ets/
            │   ├── configuration/
            │   ├── request/
            │   ├── dcql/
            │   ├── response/
            │   └── models/
            └── resources/
common/
└── securetransport/  # HAR
    └── src/
        └── main/
            ├── ets/
            │   ├── network/
            │   ├── cryptography/
            │   └── serialization/
            └── resources/
```

## 模块语义

| 模块路径 | 模块功能 |
|---|---|
| products/vpbench/src/main/ets/entryability | 应用启动时创建主窗口并装载测试目录，协调前后台生命周期与页面返回，使用户进入可交互的公开 API 测试应用。 |
| products/vpbench/src/main/ets/pages | 展示可搜索的 API 目录和参数详情；点击条目传递 API 标识进入详情，点击运行提交 JSON 输入并展示结果、引用或错误，返回时恢复目录。使用 ArkUI V2 状态绑定与 Navigation 管理页面。 |
| features/apiexplorer/src/main/ets/catalog | 加载公开调用目录、签名、参数和类型注册表；按编号或名称筛选，提供可选调用项及对应的类型描述。 |
| features/apiexplorer/src/main/ets/invocation | 接收 API 标识和 JSON 参数，按显式类型注册及工厂绑定解码参数、恢复对象引用和回调，调用实际协议能力，执行序列化往返并返回输出；会话对象引用仅驻留内存，调用超时或页面销毁时取消任务。 |
| features/apiexplorer/src/main/ets/viewmodels | 以 ObservedV2 与 Trace 管理目录筛选、参数文本、执行中状态和调用结果；用户操作触发异步调用，完成或失败时恢复按钮并更新可观察状态。 |
| features/presentation/src/main/ets/configuration | 由调用方构造钱包配置、客户端标识规则、支持格式、加密要求、请求方式和校验策略，形成后续请求解析与响应处理的约束。 |
| features/presentation/src/main/ets/request | 接收重定向请求 URI 或 DC API 请求对象，获取并解析请求、校验客户端身份、签名、时效、来源、元数据及证书策略，返回经验证的请求或明确的解析错误。 |
| features/presentation/src/main/ets/dcql | 构造和解析凭证查询、凭证集合与声明路径，校验标识、引用、格式、可信机构和查询约束，输出有效查询模型或验证失败。 |
| features/presentation/src/main/ets/response | 按用户同意或拒绝及已验证请求生成响应载荷，处理呈现令牌、事务数据、加密和错误，按 direct_post、查询、片段或 DC API 方式分发或组装结果，并返回验证方接受、拒绝或重定向信息。 |
| features/presentation/src/main/ets/models | 维护请求、响应、格式、事务和验证方信息的类型及值约束，供配置、查询和协议处理共享，保证调用输入输出使用一致的领域语义。 |
| common/securetransport/src/main/ets/network | 为上层提供异步 HTTP 获取与提交、响应状态和正文处理；使用 NetworkKit 并声明 INTERNET 权限，支持由调用输入指定的可复现响应，网络仅在相关调用执行时发起。 |
| common/securetransport/src/main/ets/cryptography | 为请求认证和响应保护提供密钥、证书、签名校验、摘要与加解密机制，使用 CryptoArchitectureKit 并通过明确的算法适配边界返回字节结果或失败。 |
| common/securetransport/src/main/ets/serialization | 提供 JSON、JOSE 数据结构、Base64URL 与时间值的编码解码，保留结构约束和错误信息，供协议模型和调用参数处理共同使用。 |
