## 项目结构

```text
products/
└── bench/  # HAP
    └── src/
        └── main/
            ├── ets/
            │   ├── entryability/
            │   ├── applicationability/
            │   └── pages/
            └── resources/
features/
├── apiexercise/  # HAR
│   └── src/
│       └── main/
│           ├── ets/
│           │   ├── catalog/
│           │   ├── invocation/
│           │   ├── pages/
│           │   ├── viewmodel/
│           │   └── components/
│           └── resources/
└── presentation/  # HAR
    └── src/
        └── main/
            ├── ets/
            │   ├── authorization/
            │   ├── response/
            │   ├── query/
            │   ├── configuration/
            │   └── components/
            └── resources/
common/
└── securetransport/  # HAR
    └── src/
        └── main/
            ├── ets/
            │   ├── network/
            │   ├── cryptography/
            │   └── components/
            └── resources/
```

## 模块语义

| 模块路径 | 模块功能 |
|---|---|
| products/bench/src/main/ets/entryability | 应用启动时由 UIAbility 创建窗口并装配接口测试功能，通过 Navigation 承载目录与参数执行页面，窗口销毁时释放运行任务。 |
| features/apiexercise/src/main/ets/catalog | 打开接口目录或输入搜索词时，按公开类型、方法名和 API 编号筛选可调用项，展示总数与命中数，选择项目后携带接口标识进入执行页。 |
| features/apiexercise/src/main/ets/invocation | 运行接口时解析 JSON 参数、具体类型、对象引用及回调结果，保留省略的可选参数默认值，通过显式工厂和调用注册表执行真实协议能力；30 秒超时、异常与成功均恢复可执行状态，结果保留在进程内引用表供后续调用使用。 |
| features/apiexercise/src/main/ets/pages | 使用 ArkUI 展示目录、签名、参数类型、JSON 编辑区和运行结果；序列化器提供编码与往返 JSON，页面退出时取消未完成任务。 |
| features/apiexercise/src/main/ets/viewmodel | 使用状态管理 V2 管理搜索、选中接口、输入、执行状态与结果，将界面事件交给执行能力并将成功、超时及错误映射为可观察状态。 |
| features/presentation/src/main/ets/authorization | 接收 HTTP 跳转 URI 或数字凭证接口请求对象时，获取并验证请求、身份、签名、来源、时效、nonce、查询格式和注册证书策略，输出解析请求与警告或附带响应分派信息的错误。 |
| features/presentation/src/main/ets/response | 授权同意、拒绝或解析失败后构造展示响应，按 query、fragment、direct_post 及 JWT 变体或数字凭证接口模式编码、加密并分派，返回发送结果、拒绝或重定向地址。 |
| features/presentation/src/main/ets/query | 构造与解析凭证查询时维护凭证、声明路径、集合、可信机构与格式元数据，验证标识唯一性、引用关系、路径及集合约束，并提供 JSON 序列化往返。 |
| features/presentation/src/main/ets/configuration | 构造钱包和验证方配置时维护客户端标识前缀、响应模式、算法、加密要求、请求方法、交易数据与证明信息，并在请求解析和响应阶段执行约束。 |
| common/securetransport/src/main/ets/network | 获取请求、发送响应或执行接口网络调用时，通过 Network Kit 发起真实 HTTP 请求；明确提供响应映射时使用可复现模拟传输，并释放网络资源及取消的任务。 |
| common/securetransport/src/main/ets/cryptography | 请求验签与响应加密时通过 CryptoArchitectureKit 和证书能力处理 JWK、JWS、JWE、散列、随机数与 X509/DID 信任输入，返回校验结果或明确失败。 |
| . | 按产品入口、接口演练、凭证展示与公共传输划分的应用工程，当前源码由各层模块壳组成。 |
| common | 组织公共传输和安全基础能力模块。 |
| common/securetransport | 组织该模块当前的构建配置导出、示例组件及能力目录。 |
| common/securetransport/src | 汇集当前模块的主源代码结构。 |
| common/securetransport/src/main | 组织当前模块的主运行源代码及其下级目录。 |
| common/securetransport/src/main/ets | 组织该模块的声明式组件、生命周期或预留能力目录，维持源代码内部结构。 |
| common/securetransport/src/main/ets/components | 保存当前模块导出的示例组件，显示问候文本并在点击后更新文本。 |
| features | 组织接口演练与凭证展示功能模块。 |
| features/apiexercise | 组织该模块当前的构建配置导出、示例组件及能力目录。 |
| features/apiexercise/src | 汇集当前模块的主源代码结构。 |
| features/apiexercise/src/main | 组织当前模块的主运行源代码及其下级目录。 |
| features/apiexercise/src/main/ets | 组织该模块的声明式组件、生命周期或预留能力目录，维持源代码内部结构。 |
| features/apiexercise/src/main/ets/components | 保存当前模块导出的示例组件，显示问候文本并在点击后更新文本。 |
| features/presentation | 组织该模块当前的构建配置导出、示例组件及能力目录。 |
| features/presentation/src | 汇集当前模块的主源代码结构。 |
| features/presentation/src/main | 组织当前模块的主运行源代码及其下级目录。 |
| features/presentation/src/main/ets | 组织该模块的声明式组件、生命周期或预留能力目录，维持源代码内部结构。 |
| features/presentation/src/main/ets/components | 保存当前模块导出的示例组件，显示问候文本并在点击后更新文本。 |
| products | 组织应用入口产品模块。 |
| products/bench | 组织该模块当前的构建配置导出、示例组件及能力目录。 |
| products/bench/src | 汇集当前模块的主源代码结构。 |
| products/bench/src/main | 组织当前模块的主运行源代码及其下级目录。 |
| products/bench/src/main/ets | 组织该模块的声明式组件、生命周期或预留能力目录，维持源代码内部结构。 |
| products/bench/src/main/ets/applicationability | 承载应用生命周期，创建窗口时装载入口页，并记录前后台、窗口和销毁事件。 |
| products/bench/src/main/ets/pages | 当前入口示例页在中央显示问候文本，点击后更新欢迎文本。 |
