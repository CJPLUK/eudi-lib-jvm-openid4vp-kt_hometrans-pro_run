# PresentationResponses

## Responsibility

将已解析的授权请求和持有者同意或拒绝转换为协议响应，并依响应模式生成跳转 URI、执行真实 HTTP 表单提交，或组装 DC API JSON；JWT 模式使用协商出的加密参数生成加密响应，保留成功、拒绝及请求错误三类可观察结果。公开调度入口为 `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt:88`，HTTP 实现为 `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:36`，DC API 实现为 `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDCApiResponseBuilder.kt:26`。

## Key interactions

- `OpenId4Vp.overRedirects` 创建 `DefaultDispatcherOverHttp`，`OpenId4Vp.overDcApi` 创建 `DefaultDCApiResponseBuilder`；后续调用走实际实现链而非按钮映射返回常量。锚点：`openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:50`、`openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:78`；HomeGraph：`query_response_evidence/DefaultDispatcherOverHttp.txt`、`query_response_evidence/DefaultDCApiResponseBuilder.txt`。
- HTTP `post` 将请求和共识交给 `responseWith`，通过 `formParameters` 选择普通或 JWT 表单，再调用 HTTP 客户端 `post`。2xx 返回 Accepted，其他状态返回 Rejected，均携带可选 redirect URI。锚点：`openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:40`、`:58`、`:63`、`:84`。
- DC API `assembleResponse` 要求响应属于 DCApi 或 DCApiJwt；普通模式直接生成数据 JSON，加密模式将密文放进 response 字段。`assembleErrorResponse` 把授权请求错误转换成 error code。锚点：`openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDCApiResponseBuilder.kt:27`、`:43`、`:49`、`:66`。
- 共识模型区分 NegativeConsensus 与包含可验证展示的 PositiveConsensus，驱动成功或拒绝响应；输出模型区分 RedirectURI、Accepted、Rejected。锚点：`openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt:25`、`:40`、`:49`。
- 响应加密依赖请求阶段协商的规范；`ClientMetaDataValidator` 通过 `EncrypterFactory` 选取可用算法与密钥，响应阶段消费同一规范。锚点：`openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:28`、`:68`；`openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:123`。

## Evidence

每个组件均已执行 `homegraph explore` 和 `homegraph callers`，原始结果保存在 `query_response_evidence/PresentationResponses-NNN-explore.json` 和同编号 `-callers.json`。编号采用下列 Components 的 0-based 顺序。另对核心实现以简名进行精确 explore 和 callers/callees 补查，见同目录的命名 txt。限定名 caller 查询有时返回无边；这表示索引未找到该限定名的调用关系，不表示该公开 API 无实现。上述关键链由简名查询的源码和调用锚点确认。本说明是静态源码证据，不是设备交互或协议测试通过记录。

## Components

- `eu.europa.ec.eudi.openid4vp::Consensus::NegativeConsensus`
- `eu.europa.ec.eudi.openid4vp::Consensus::PositiveConsensus`
- `eu.europa.ec.eudi.openid4vp::DispatchOutcome::RedirectURI`
- `eu.europa.ec.eudi.openid4vp::DispatchOutcome::VerifierResponse::Accepted`
- `eu.europa.ec.eudi.openid4vp::DispatchOutcome::VerifierResponse::Rejected`
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponsePayload::Success`
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponsePayload::NoConsensusResponseData`
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponsePayload::InvalidRequest`
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponse::DirectPost`
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponse::DirectPostJwt`
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponse::Query`
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponse::QueryJwt`
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponse::Fragment`
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponse::FragmentJwt`
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponse::DCApi`
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponse::DCApiJwt`
- `eu.europa.ec.eudi.openid4vp.internal.response::DefaultDCApiResponseBuilder`
- `eu.europa.ec.eudi.openid4vp.internal.response::DefaultDispatcherOverHttp`
- `eu.europa.ec.eudi.openid4vp.internal.response::DirectPostForm`
- `eu.europa.ec.eudi.openid4vp.internal.response::DirectPostJwtForm`
- `eu.europa.ec.eudi.openid4vp.internal.response::FormData`
- `eu.europa.ec.eudi.openid4vp.internal.response::JwtPayloadFactory`
- `eu.europa.ec.eudi.openid4vp.internal.response::EncrypterFactory`
- `eu.europa.ec.eudi.openid4vp::Consensus`
- `eu.europa.ec.eudi.openid4vp::DispatchOutcome`
- `eu.europa.ec.eudi.openid4vp::DispatchOutcome::VerifierResponse`
- `eu.europa.ec.eudi.openid4vp::DispatcherOverHttp`
- `eu.europa.ec.eudi.openid4vp::DCApiResponseBuilder`
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponsePayload`
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponsePayload::Failed`
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponse`
- `eu.europa.ec.eudi.openid4vp.internal.response::parametersOf`
- `eu.europa.ec.eudi.openid4vp.internal.response::responseWith`
- `eu.europa.ec.eudi.openid4vp.internal.response::jweHeader`
- `eu.europa.ec.eudi.openid4vp::Consensus::NegativeConsensus::readResolve`
- `eu.europa.ec.eudi.openid4vp::DispatcherOverHttp::dispatch`
- `eu.europa.ec.eudi.openid4vp::DispatcherOverHttp::post`
- `eu.europa.ec.eudi.openid4vp::DispatcherOverHttp::encodeRedirectURI`
- `eu.europa.ec.eudi.openid4vp::DCApiResponseBuilder::assembleResponse`
- `eu.europa.ec.eudi.openid4vp::DCApiResponseBuilder::assembleErrorResponse`
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationRequestErrorCode::fromError`
- `AuthorizationResponsePayload::asDispatchingMap`
- `AuthorizationResponsePayload::asJsonObject`
- `ResolvedRequestObject::responseWith`
- `ResolvedRequestObject::responsePayload`
- `eu.europa.ec.eudi.openid4vp.internal.response::DefaultDCApiResponseBuilder::assembleResponse`
- `eu.europa.ec.eudi.openid4vp.internal.response::DefaultDCApiResponseBuilder::assembleErrorResponse`
- `eu.europa.ec.eudi.openid4vp.internal.response::DefaultDCApiResponseBuilder::doAssemble`
- `AuthorizationResponse::encryptData`
- `eu.europa.ec.eudi.openid4vp.internal.response::DefaultDispatcherOverHttp::post`
- `eu.europa.ec.eudi.openid4vp.internal.response::DefaultDispatcherOverHttp::doPost`
- `eu.europa.ec.eudi.openid4vp.internal.response::DefaultDispatcherOverHttp::formParameters`
- `eu.europa.ec.eudi.openid4vp.internal.response::DefaultDispatcherOverHttp::submitForm`
- `HttpResponse::parseRedirectUri`
- `eu.europa.ec.eudi.openid4vp.internal.response::DefaultDispatcherOverHttp::encodeRedirectURI`
- `Query::encodeRedirectURI`
- `QueryJwt::encodeRedirectURI`
- `Parameters::toFragment`
- `Fragment::encodeRedirectURI`
- `FragmentJwt::encodeRedirectURI`
- `eu.europa.ec.eudi.openid4vp.internal.response::DirectPostForm::parametersOf`
- `VerifiablePresentations::asJsonObject`
- `VerifiablePresentations::asParam`
- `eu.europa.ec.eudi.openid4vp.internal.response::DirectPostJwtForm::parametersOf`
- `eu.europa.ec.eudi.openid4vp.internal.response::FormData::bytes`
- `AuthorizationRequestError::responseWith`
- `ResponseEncryptionSpecification::encrypt`
- `eu.europa.ec.eudi.openid4vp.internal.response::JwtPayloadFactory::encryptedJwtClaimSet`
- `JsonObjectBuilder::payloadClaims`
- `JsonObject::asJWTClaimSet`
- `eu.europa.ec.eudi.openid4vp.internal.response::EncrypterFactory::createEncrypter`
- `eu.europa.ec.eudi.openid4vp.internal.response::EncrypterFactory::createEncrypterOrNull`
- `eu.europa.ec.eudi.openid4vp.internal.response::EncrypterFactory::canBeUsed`
- `eu.europa.ec.eudi.openid4vp.internal.response::EncrypterFactory::familyOf`
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationRequestErrorCode`
