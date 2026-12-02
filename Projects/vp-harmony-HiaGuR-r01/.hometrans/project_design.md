## 项目结构

```text
products/
└── workbench/  # HAP
    └── src/
        └── main/
            ├── ets/
            │   ├── entryability/
            │   └── pages/
            └── resources/
features/
├── ApiWorkbench/  # HAR
│   └── src/
│       └── main/
│           ├── ets/
│           │   ├── catalog/
│           │   └── invocation/
│           └── resources/
└── PresentationProtocol/  # HAR
    └── src/
        └── main/
            ├── ets/
            │   ├── requests/
            │   ├── responses/
            │   └── queries/
            └── resources/
common/
└── PlatformServices/  # HAR
    └── src/
        └── main/
            ├── ets/
            │   ├── transport/
            │   ├── cryptography/
            │   └── preferences/
            └── resources/
```

## 模块语义

| 模块路径 | 模块功能 |
|---|---|
| products/workbench/src/main/ets/entryability | 应用启动时创建窗口并装配公开 API 测试能力，关闭窗口时取消执行任务。 |
| products/workbench/src/main/ets/pages | 展示 API 目录和详情，搜索类型、方法或编号后筛选按钮，点击按钮携带 API 编号进入详情，输入 JSON 并运行后显示真实调用结果或失败。 |
| features/ApiWorkbench/src/main/ets/catalog | 提供真实公开 API 元数据与编号映射，保持标题、签名、参数、源码路径一致，持久化并恢复目录搜索词。 |
| features/ApiWorkbench/src/main/ets/invocation | 解析 JSON、对象引用与具体类型参数，调用对应公开 API 并管理进程内对象引用，提供序列化往返结果、超时与异常。 |
| features/PresentationProtocol/src/main/ets/requests | 实现 OpenID4VP 公开请求解析、钱包配置、客户端认证、签名与证书策略校验，支持重定向和 DC API，返回解析对象或准确的协议错误。 |
| features/PresentationProtocol/src/main/ets/responses | 根据用户共识和响应模式组装、加密并派发真实协议响应，保留直接提交、重定向与 DC API 返回结果和错误行为。 |
| features/PresentationProtocol/src/main/ets/queries | 实现 DCQL 凭证与声明查询模型、路径操作、引用校验和 JSON 编解码，输出有效模型或校验错误。 |
| common/PlatformServices/src/main/ets/transport | 通过 HarmonyOS HTTP 能力执行点击触发的请求，支持注入可复现响应并释放连接。 |
| common/PlatformServices/src/main/ets/cryptography | 通过 HarmonyOS 加密与证书能力提供签名、摘要、密钥及证书校验，供请求认证和响应加密调用。 |
| common/PlatformServices/src/main/ets/preferences | 通过 HarmonyOS Preferences 保存 catalog 命名空间的 search_query 字符串，首次运行初始化为空串，下次启动恢复搜索词。 |
