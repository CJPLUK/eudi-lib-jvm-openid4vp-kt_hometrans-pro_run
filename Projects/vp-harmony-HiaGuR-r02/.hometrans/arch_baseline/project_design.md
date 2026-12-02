## 项目结构

```text
products/
└── vpworkbench/  # HAP
    └── src/
        └── main/
            ├── ets/
            │   └── entryability/
            └── resources/
features/
├── apiworkbench/  # HAR
│   └── src/
│       └── main/
│           ├── ets/
│           │   ├── pages/
│           │   ├── viewmodel/
│           │   └── execution/
│           └── resources/
└── presentationprotocol/  # HAR
    └── src/
        └── main/
            ├── ets/
            │   ├── requests/
            │   ├── responses/
            │   └── queries/
            └── resources/
common/
└── runtimeservices/  # HAR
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
| products/vpworkbench/src/main/ets/entryability | 应用启动时创建主窗口，装配 API 工作台，退出时释放会话任务；以 UIAbility 和 ArkUI 页面承载产品生命周期。 |
| features/apiworkbench/src/main/ets/pages | 提供公开 API 目录、大小写不敏感检索和调用详情；选择 API 后显示签名、源码、参数、JSON 输入与真实执行结果。 |
| features/apiworkbench/src/main/ets/viewmodel | 管理查询文本、当前 API、运行中状态和可观察结果；通过状态管理 V2 将用户动作转换为执行调用，结束后恢复按钮可用状态。 |
| features/apiworkbench/src/main/ets/execution | 将 JSON 参数、可选构造参数、具体类型、回调及对象引用转换为协议对象，分派到真实公开 API；维护进程内编号引用并输出错误和序列化往返结果。 |
| features/presentationprotocol/src/main/ets/requests | 接受重定向 URI 或数字凭据请求，读取配置并抓取请求对象，校验客户端、签名、元数据、nonce、查询格式、事务数据和注册证书策略，产出已解析请求或具体协议错误。 |
| features/presentationprotocol/src/main/ets/responses | 根据用户同意或拒绝及已解析请求组装响应，实施所需签名和加密，通过重定向、HTTP 提交或数字凭据通道输出响应；支持错误分派。 |
| features/presentationprotocol/src/main/ets/queries | 表达 DCQL 凭据查询、凭据集合、声明路径和可信颁发机构约束，校验标识与结构，提供解析和序列化能力。 |
| common/runtimeservices/src/main/ets/transport | 提供由显式 API 调用触发的 HTTP 通信及按请求 URL 匹配的可复现响应，保留状态码、响应体与网络失败。 |
| common/runtimeservices/src/main/ets/cryptography | 为协议提供安全随机、Base64URL、JWK、签名验证、证书解析与响应加密能力。 |
| common/runtimeservices/src/main/ets/preferences | 使用 HarmonyOS Preferences 的 catalog 命名空间保存 search_query 字符串，首次默认为空，应用重启后恢复检索条件。 |
