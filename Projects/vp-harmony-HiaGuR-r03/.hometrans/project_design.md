## 项目结构

```text
products/
└── workbench/  # HAP
    └── src/
        └── main/
            ├── ets/
            │   ├── entryability/
            │   ├── pages/
            │   ├── viewmodel/
            │   ├── catalog/
            │   └── invocation/
            └── resources/
features/
└── presentation/  # HAR
    └── src/
        └── main/
            ├── ets/
            │   ├── models/
            │   ├── resolution/
            │   ├── queries/
            │   └── response/
            └── resources/
common/
└── platform/  # HAR
    └── src/
        └── main/
            ├── ets/
            │   ├── network/
            │   ├── cryptography/
            │   └── preferences/
            └── resources/
```

## 模块语义

| 模块路径 | 模块功能 |
|---|---|
| products/workbench/src/main/ets/entryability | 应用启动时创建测试工作台窗口、加载目录首屏，管理前后台与销毁生命周期；目录与详情在同一 UIAbility 内导航，详情退出时取消未完成调用。 |
| products/workbench/src/main/ets/pages | 展示全部公开可调用项及数量，支持按类型、方法和编号搜索；点击 API 进入详情，展示签名、源位置、参数与 JSON 输入，执行后展示真实结果或错误，返回目录保留筛选。 |
| products/workbench/src/main/ets/viewmodel | 使用 @ObservedV2 与 @Trace 管理筛选词、目录计数、选中 API、输入、运行中和结果状态；接收 @ComponentV2 视图事件，异步调用执行服务并将结果同步到视图。 |
| products/workbench/src/main/ets/catalog | 加载完整公开 API 清单和强类型调用绑定，保留编号、标题、签名、源位置与参数模式的一一对应；目录项必须连接实际协议公开实现。 |
| products/workbench/src/main/ets/invocation | 运行按钮触发 JSON 参数解码、具体类型构造、可选参数默认值与显式回调适配，支持类型检查的对象引用及内存会话、嵌套对象和集合；调用真实公开接口，序列化器支持编解码往返，30 秒超时后输出错误并恢复运行按钮。 |
| features/presentation/src/main/ets/models | 公开构造器或工厂调用触发配置、客户端、格式、事务数据、验证者信息、请求、共识、响应和错误模型构造；校验非法输入、算法和配置组合，保留实际默认值与可观察失败。 |
| features/presentation/src/main/ets/resolution | HTTP URI 或 DC API 请求入口触发请求获取、请求对象解码、客户端认证、签名验证、nonce、origin、查询来源、格式与注册证书策略验证；返回真实成功对象、警告或结构化错误，按策略提供错误分发信息。 |
| features/presentation/src/main/ets/queries | 公开 DCQL 与声明路径调用触发凭证查询、凭证集合、声明集合、可信颁发者及声明路径的构造、组合与序列化；验证标识唯一性、已知引用、格式适配和声明值，保留字符串、数组索引及通配路径语义。 |
| features/presentation/src/main/ets/response | 成功共识、拒绝共识或请求错误触发响应构造与分发；支持 query、fragment、direct_post 及 JWT 变体和 DC API 响应，协商加密参数并实际加密，保留 state、nonce、vp_token 和错误字段及接收方接受或拒绝结果。 |
| common/platform/src/main/ets/network | 显式网络调用创建 NetworkKit HTTP 请求并返回状态、头和正文，负责连接资源释放；默认真实网络，仅在调用参数显式提供 responses 时使用可复现响应映射，GET 与 POST 都保留实际请求数据。 |
| common/platform/src/main/ets/cryptography | 由上层协议调用触发 Base64URL、JOSE/JWK、散列、签名验证、证书与 DID 处理和响应加密；通过 CryptoArchitectureKit 等平台机制完成真实运算并返回可校验结果或错误。 |
| common/platform/src/main/ets/preferences | 目录启动时通过 Preferences 读取 catalog 存储中的 search_query，缺省为空字符串；筛选词变化时写入并持久化，后续启动恢复查询。 |
