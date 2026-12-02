## 项目结构

```text
products/
└── apitest/  # HAP
    └── src/
        └── main/
            ├── ets/
            │   ├── application/
            │   ├── applicationability/
            │   └── pages/
            └── resources/
features/
├── apiconsole/  # HAR
│   └── src/
│       └── main/
│           ├── ets/
│           │   ├── catalog/
│           │   ├── invocation/
│           │   ├── session/
│           │   ├── components/
│           │   ├── model/
│           │   ├── pages/
│           │   └── viewmodel/
│           └── resources/
└── presentation/  # HAR
    └── src/
        └── main/
            ├── ets/
            │   ├── request/
            │   ├── query/
            │   ├── response/
            │   ├── model/
            │   └── components/
            └── resources/
common/
└── platform/  # HAR
    └── src/
        └── main/
            ├── ets/
            │   ├── transport/
            │   ├── security/
            │   ├── preferences/
            │   └── components/
            └── resources/
```

## 模块语义

| 模块路径 | 模块功能 |
|---|---|
| products/apitest/src/main/ets/application | 应用启动时由 UIAbility 组织 API 测试产品入口，装载目录页与调用详情页；ArkUI 状态管理 V2 展示异步执行状态，退出页面时取消所属任务，返回后保留目录搜索条件。 |
| features/apiconsole/src/main/ets/catalog | 进入目录后展示全部公开可调用项及准确编号、签名和源码信息；按类型、方法与编号过滤，显示总数和当前数量，点击携带 api_id 打开对应调用详情。 |
| features/apiconsole/src/main/ets/invocation | 点击运行后解析 JSON，按目录登记的静态类型绑定调用真实协议公开 API；支持构造参数默认值、具体类型、回调和已有对象引用，最多 30 秒异步执行后显示返回值或实际异常；序列化器支持编码与往返结果。 |
| features/apiconsole/src/main/ets/session | 在同一进程内分配递增对象引用并保存真实类型值，校验后续引用与接口类型；展示对象、列表及二元组子项，失效引用和嵌套超限产生明确错误，不持久化调用对象。 |
| features/presentation/src/main/ets/request | 由公开解析入口接收重定向请求或 DC API 请求对象，依配置获取请求、校验参数与查询、认证客户端及签名、验证来源与注册证书策略，返回解析结果或结构化错误；HTTP 请求按调用触发。 |
| features/presentation/src/main/ets/query | 构造及序列化 DCQL 凭据、声明路径、声明集合和可信机构，验证标识、引用、格式及约束，提供与公开构造器、工厂和操作一致的可复用查询对象。 |
| features/presentation/src/main/ets/response | 依据已解析请求和用户共识构建成功或拒绝响应，执行重定向编码、HTTP 派发与 DC API 组装，按配置处理 JWT 加密和错误派发，返回服务端接受、拒绝或明确失败。 |
| features/presentation/src/main/ets/model | 提供协议配置、客户端、格式、交易数据、验证者信息与响应模式的公开类型和不变量；调用构造、属性及序列化接口时保留真实值、默认参数和校验结果，供请求、查询、响应及调用目录复用。 |
| common/platform/src/main/ets/transport | 接受上层明确发起的网络请求并通过 NetworkKit 完成 HTTP 传输，提供状态码、头部与响应体；显式提供 responses 时使用指定响应表，缺失匹配项报错，保留真实网络与可复现响应的调用契约。 |
| common/platform/src/main/ets/security | 为协议处理提供字节与 Base64URL 编解码、时钟和随机数、JOSE 签名校验及加密、JWK 和证书处理适配，使用平台密码能力返回实际计算结果及失败。 |
| common/platform/src/main/ets/preferences | 通过 Preferences 保存 catalog 命名空间下的 search_query 字符串，首次缺失时写入空串；搜索变化时写回，应用重启后读取并恢复。 |
| . | 组织产品入口、功能模块与公共平台模块的工程边界。 |
| common | 组织供功能模块复用的平台能力模块。 |
| common/platform | 组织平台适配的目标职责目录及当前共享库脚手架。 |
| common/platform/src | 组织平台适配的目标职责目录及当前共享库脚手架。 |
| common/platform/src/main | 组织平台适配的目标职责目录及当前共享库脚手架。 |
| common/platform/src/main/ets | 组织平台适配的目标职责目录及当前共享库脚手架。 |
| common/platform/src/main/ets/components | 保留对应模块的脚手架展示组件，与产品路由页面分开。 |
| features | 组织调用控制台与凭证呈现协议两个功能模块。 |
| features/apiconsole | 组织公开调用目录与调用详情的源码、模型和界面，协议执行由后续业务实现接入。 |
| features/apiconsole/src | 组织公开调用目录与调用详情的源码、模型和界面，协议执行由后续业务实现接入。 |
| features/apiconsole/src/main | 组织公开调用目录与调用详情的源码、模型和界面，协议执行由后续业务实现接入。 |
| features/apiconsole/src/main/ets | 组织公开调用目录与调用详情的源码、模型和界面，协议执行由后续业务实现接入。 |
| features/apiconsole/src/main/ets/components | 保留对应模块的脚手架展示组件，与产品路由页面分开。 |
| features/apiconsole/src/main/ets/model | 保存完整调用元数据及执行、取消接口定义，供目录检索和详情装配使用；当前延后执行器明确拒绝调用，真实公开协议实现尚未接入。 |
| features/apiconsole/src/main/ets/pages | 组织本模块页面展示、路由参数及页面生命周期衔接。 |
| features/apiconsole/src/main/ets/viewmodel | 管理目录筛选、偏好保存与调用详情的输入、状态、超时和结果交付。 |
| features/presentation | 组织凭证呈现协议的目标职责目录及当前脚手架源码。 |
| features/presentation/src | 组织凭证呈现协议的目标职责目录及当前脚手架源码。 |
| features/presentation/src/main | 组织凭证呈现协议的目标职责目录及当前脚手架源码。 |
| features/presentation/src/main/ets | 组织凭证呈现协议的目标职责目录及当前脚手架源码。 |
| features/presentation/src/main/ets/components | 保留对应模块的脚手架展示组件，与产品路由页面分开。 |
| products | 组织 API 测试产品的应用入口和页面装配。 |
| products/apitest | 组织 API 测试产品的应用入口和页面装配。 |
| products/apitest/src | 组织 API 测试产品的应用入口和页面装配。 |
| products/apitest/src/main | 组织 API 测试产品的应用入口和页面装配。 |
| products/apitest/src/main/ets | 组织 API 测试产品的应用入口和页面装配。 |
| products/apitest/src/main/ets/applicationability | 处理产品应用窗口生命周期并载入首页。 |
| products/apitest/src/main/ets/pages | 装配目录首页与调用详情路由，读取 api_id 并提供返回回调；当前详情路由注入延后执行器，真实协议调用尚未接入。 |
