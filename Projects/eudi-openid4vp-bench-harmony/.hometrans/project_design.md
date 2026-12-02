## 项目结构

```text
products/
└── bench/  # HAP
    └── src/
        └── main/
            ├── ets/
            │   ├── applicationability/
            │   ├── entryability/
            │   └── pages/
            └── resources/
features/
├── apiworkbench/  # HAR
│   └── src/
│       └── main/
│           ├── ets/
│           │   ├── catalog/
│           │   ├── invocation/
│           │   ├── session/
│           │   ├── viewmodel/
│           │   └── components/
│           └── resources/
└── presentation/  # HAR
    └── src/
        └── main/
            ├── ets/
            │   ├── components/
            │   ├── authorization/
            │   ├── query/
            │   ├── response/
            │   └── model/
            └── resources/
common/
└── platform/  # HAR
    └── src/
        └── main/
            ├── ets/
            │   ├── components/
            │   ├── transport/
            │   ├── cryptography/
            │   └── encoding/
            └── resources/
```

## 模块语义

| 模块路径 | 模块功能 |
|---|---|
| products/bench/src/main/ets/entryability | 目标职责：应用启动时创建 UIAbility 和窗口，组合 API 工作台并承载目录与详情路由，管理前后台与销毁生命周期。 当前目录尚无业务源码，保留为待实现能力。 |
| products/bench/src/main/ets/pages | 目标承载 API 目录和调用详情的页面入口及所选 API 编号导航；当前仅有模板首页，展示 Hello World，点击后显示 Welcome，尚无工作台页面。 |
| features/apiworkbench/src/main/ets/catalog | 目标职责：加载完整公开 API 调用目录，按类型、方法和编号筛选并返回匹配项、签名、参数及源码信息，选择条目后准备对应调用。 当前目录尚无业务源码，保留为待实现能力。 |
| features/apiworkbench/src/main/ets/invocation | 目标职责：接收 JSON 参数和接收者，按类型注册表解码构造器、枚举、集合、对象引用及回调，调用实际协议能力并执行序列化器往返，输出真实值或错误。 当前目录尚无业务源码，保留为待实现能力。 |
| features/apiworkbench/src/main/ets/session | 目标职责：在当前应用进程内分配递增对象引用并校验引用类型，支持后续调用复用对象、元组与列表子项，进程结束后清空。 当前目录尚无业务源码，保留为待实现能力。 |
| features/apiworkbench/src/main/ets/viewmodel | 目标职责：使用 V2 可观测状态维护搜索文本、筛选数、当前 API、JSON 输入、运行中状态与输出，处理异步超时、退出取消及按钮恢复。 当前目录尚无业务源码，保留为待实现能力。 |
| features/apiworkbench/src/main/ets/components | 目标展示目录按钮、参数类型、源码位置、JSON 编辑器、调用按钮和结果文本，并通过参数和事件连接工作台状态；当前仅有模板示例组件，点击 Hello World 后显示 Welcome。 |
| features/presentation/src/main/ets/authorization | 目标职责：接收重定向 URI 或 DC API 请求对象，依据钱包配置获取请求、鉴别客户端、验证签名与来源、处理注册证书策略，返回解析结果或具体授权错误。 当前目录尚无业务源码，保留为待实现能力。 |
| features/presentation/src/main/ets/query | 目标职责：构造和校验数字凭证查询、声明路径、凭证集合及可信机构条件，执行格式、标识符和引用一致性检查并支持 JSON 编解码。 当前目录尚无业务源码，保留为待实现能力。 |
| features/presentation/src/main/ets/response | 目标职责：接收用户同意或拒绝及凭证展示数据，按协议模式生成直接提交、查询、片段或 DC API 响应，处理加密、错误派发和验证方接受或拒绝结果。 当前目录尚无业务源码，保留为待实现能力。 |
| features/presentation/src/main/ets/model | 目标职责：定义客户端、交易数据、凭证格式、钱包配置、请求解析结果和错误等协议数据契约，维持构造约束、默认参数、常量与序列化语义。 当前目录尚无业务源码，保留为待实现能力。 |
| common/platform/src/main/ets/transport | 目标职责：按调用请求执行 HTTP GET 和 POST，保持 URL、表单、头部、状态与响应内容语义；提供同一接口下显式注入的本地响应及取消超时支持。 当前目录尚无业务源码，保留为待实现能力。 |
| common/platform/src/main/ets/cryptography | 目标职责：提供协议所需的签名验证、密钥解析、证书处理、摘要、随机数与加解密原语，使用平台密码能力并将错误返回给调用者。 当前目录尚无业务源码，保留为待实现能力。 |
| common/platform/src/main/ets/encoding | 目标职责：提供 JSON、Base64URL、URI、时间和二进制转换，保持边界校验及标准表示，供请求解析、响应生成和工作台参数处理复用。 当前目录尚无业务源码，保留为待实现能力。 |
| . | 组合产品入口、业务能力静态库及公共平台静态库的工程根，保留已设计的能力目录。 |
| common | 归集公共平台能力模块，当前实现仍为静态库模板。 |
| common/platform | 保留目标架构的模块边界和目录职责，当前源码由模板导出及示例组件构成。 |
| common/platform/src | 组织该模块主源码层级。 |
| common/platform/src/main | 组织模块主源代码与资源的 Stage 主目录。 |
| common/platform/src/main/ets | 组织该模块的能力包与当前源码，保留目标架构中尚未落地的目录。 |
| common/platform/src/main/ets/components | 当前保留静态库模板组件，展示可点击的示例文本；不将其视为已经实现的业务能力。 |
| features | 归集工作台与协议业务能力模块，当前实现仍为静态库模板。 |
| features/apiworkbench | 保留目标架构的模块边界和目录职责，当前源码由模板导出及示例组件构成。 |
| features/apiworkbench/src | 组织该模块主源码层级。 |
| features/apiworkbench/src/main | 组织模块主源代码与资源的 Stage 主目录。 |
| features/apiworkbench/src/main/ets | 组织该模块的能力包与当前源码，保留目标架构中尚未落地的目录。 |
| features/presentation | 保留目标架构的模块边界和目录职责，当前源码由模板导出及示例组件构成。 |
| features/presentation/src | 组织该模块主源码层级。 |
| features/presentation/src/main | 组织模块主源代码与资源的 Stage 主目录。 |
| features/presentation/src/main/ets | 组织该模块的能力包与当前源码，保留目标架构中尚未落地的目录。 |
| features/presentation/src/main/ets/components | 当前保留静态库模板组件，展示可点击的示例文本；不将其视为已经实现的业务能力。 |
| products | 归集产品应用的启动与页面组合。 |
| products/bench | 产品应用模块，当前由生命周期入口加载模板首页，尚未集成工作台业务。 |
| products/bench/src | 组织该模块主源码层级。 |
| products/bench/src/main | 组织模块主源代码与资源的 Stage 主目录。 |
| products/bench/src/main/ets | 组织该模块的能力包与当前源码，保留目标架构中尚未落地的目录。 |
| products/bench/src/main/ets/applicationability | 当前应用生命周期入口，创建窗口时加载模板首页并记录生命周期与加载结果。 |
