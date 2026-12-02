## 项目结构

```text
products/
└── vpworkbench/  # HAP
    └── src/
        └── main/
            ├── ets/
            │   ├── applicationability/
            │   ├── pages/
            │   └── entryability/
            └── resources/
features/
├── apiworkbench/  # HAR
│   └── src/
│       └── main/
│           ├── ets/
│           │   ├── components/
│           │   ├── model/
│           │   ├── pages/
│           │   ├── viewmodel/
│           │   └── execution/
│           └── resources/
└── presentationprotocol/  # HAR
    └── src/
        └── main/
            ├── ets/
            │   ├── components/
            │   ├── requests/
            │   ├── responses/
            │   └── queries/
            └── resources/
common/
└── runtimeservices/  # HAR
    └── src/
        └── main/
            ├── ets/
            │   ├── components/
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
| . | 组织 VP 工作台产品、业务特性和公共运行服务。 |
| common | 集中公共运行服务模块。 |
| common/runtimeservices | 提供平台运行服务的 HAR 模块边界，当前入口尚无服务导出。 |
| common/runtimeservices/src | 组织本模块源码层级。 |
| common/runtimeservices/src/main | 组织本模块主运行源码。 |
| common/runtimeservices/src/main/ets | 组织本模块 ArkTS 源码和能力分层目录。 |
| common/runtimeservices/src/main/ets/components | 预留本模块可复用界面组件目录。 |
| features | 组织 API 工作台与凭证出示协议特性。 |
| features/apiworkbench | 封装公开 API 目录、调用详情与状态管理，向产品导出页面和执行端口。 |
| features/apiworkbench/src | 组织本模块源码层级。 |
| features/apiworkbench/src/main | 组织本模块主运行源码。 |
| features/apiworkbench/src/main/ets | 组织本模块 ArkTS 源码和能力分层目录。 |
| features/apiworkbench/src/main/ets/components | 预留本模块可复用界面组件目录。 |
| features/apiworkbench/src/main/ets/model | 保存由本轮 APK 目录与绑定清单生成的 1210 项公开 API 描述。 |
| features/presentationprotocol | 承载凭证出示协议的 HAR 模块边界，当前入口尚无协议导出。 |
| features/presentationprotocol/src | 组织本模块源码层级。 |
| features/presentationprotocol/src/main | 组织本模块主运行源码。 |
| features/presentationprotocol/src/main/ets | 组织本模块 ArkTS 源码和能力分层目录。 |
| features/presentationprotocol/src/main/ets/components | 预留本模块可复用界面组件目录。 |
| products | 组织可安装的产品应用。 |
| products/vpworkbench | 承载 VP 工作台 HAP，装配应用生命周期和页面路由。 |
| products/vpworkbench/src | 组织本模块源码层级。 |
| products/vpworkbench/src/main | 组织本模块主运行源码。 |
| products/vpworkbench/src/main/ets | 组织本模块 ArkTS 源码和能力分层目录。 |
| products/vpworkbench/src/main/ets/applicationability | 创建主窗口并加载目录页，记录应用生命周期。 |
| products/vpworkbench/src/main/ets/pages | 承载产品入口页及详情路由，按原始 API 编号解析目录条目并挂载特性视图。 |
