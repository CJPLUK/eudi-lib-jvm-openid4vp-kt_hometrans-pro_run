# CredentialQueries

## Responsibility

提供 DCQL 凭证查询、查询集合、声明路径和可信机构模型的公开构造、校验和 JSON 序列化能力；查询在构造与解析时维持非空、唯一标识、有效引用及格式约束，声明路径支持命名、数组索引、通配符、拼接、包含判断与分解，作为授权请求解析和可验证展示响应共同使用的协议模型。锚点：`openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:27`、`:193`、`:448`，`openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:40`。

## Key interactions

- DCQL 包含 credentials 与可选 credentialSets；其初始化调用集合引用校验。CredentialSets 必须非空，并逐 option 检查未知 credential query id，将索引化违例汇总后拒绝。锚点：`openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:27`、`:79`、`:96`。
- CredentialQuery 包含 id、format、meta、multiple、trustedAuthorities、holder binding、claims 和 claimSets；存在 claims 时按 format 校验，claimSets 必须引用已知声明，不允许在无 claims 时提供 claimSets，提供的可信机构集合不得为空。锚点：`openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:193`、`:229`。
- ClaimsQuery 的 values 只能含非空原始值；mdoc 路径恰好含两个命名元素，其他格式不允许 intent_to_retain。锚点：`openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:448`、`:456`、`:482`、`:491`、`:497`。
- QueryId 与 ClaimId 使用同一 DCQLId 校验，拒绝空串及字母、数字、下划线、连字符之外的字符。锚点：`openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:178`、`:436`、`:572`。
- ClaimPath 保证路径非空，plus 追加路径/元素，contains 比较各路径元素，parent/tail 以 null 表示根或空余项；JSON 序列化保留字符串、整数与 null 通配元素的协议形状。锚点：`openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:40`、`:51`、`:55`、`:79`、`:87`、`:200`。
- HomeGraph 发现真实测试应用的 BenchBindings8 与 BenchBindings9 分别调用声明路径和查询模型；请求解析器引用 DCQL，响应实现测试同样构建 CredentialQuery。锚点：`vpapp/src/main/kotlin/BenchBindings8.kt:13`、`vpapp/src/main/kotlin/BenchBindings9.kt:13`、`openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:20`；`openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:1118`。

## Evidence

每个组件均已执行 `homegraph explore` 和 `homegraph callers`，原始结果保存在 `query_response_evidence/CredentialQueries-NNN-explore.json` 和同编号 `-callers.json`。编号采用下列 Components 的 0-based 顺序。核心模型另有简名精确 explore 与 callers/callees txt。限定名查询有时仅定位到命名空间，关键行为以简名源码摘要和明确 file:line 为准。DCQLId 的 HomeGraph 显示 partial locator，但提供完整定义及 QueryId/ClaimId 的使用锚点，已据此核对，没有推断不存在的调用边。本说明是静态源码证据，不是设备交互或序列化测试通过记录。

## Components

- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath`
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathElement::AllArrayElements`
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathElement::ArrayElement`
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathElement::Claim`
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathSerializer`
- `eu.europa.ec.eudi.openid4vp.dcql::DCQL`
- `eu.europa.ec.eudi.openid4vp.dcql::Credentials`
- `eu.europa.ec.eudi.openid4vp.dcql::CredentialSets`
- `eu.europa.ec.eudi.openid4vp.dcql::TrustedAuthorityType`
- `eu.europa.ec.eudi.openid4vp.dcql::TrustedAuthority`
- `eu.europa.ec.eudi.openid4vp.dcql::QueryId`
- `eu.europa.ec.eudi.openid4vp.dcql::CredentialQuery`
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimSet`
- `eu.europa.ec.eudi.openid4vp.dcql::CredentialSetQuery`
- `eu.europa.ec.eudi.openid4vp.dcql::CredentialQueryIds`
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimId`
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimsQuery`
- `eu.europa.ec.eudi.openid4vp.dcql::DCQLMetaSdJwtVcExtensions`
- `eu.europa.ec.eudi.openid4vp.dcql::MsoMdocDocType`
- `eu.europa.ec.eudi.openid4vp.dcql::DCQLMetaMsoMdocExtensions`
- `eu.europa.ec.eudi.openid4vp.dcql::DCQLId`
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathElement`
- `eu.europa.ec.eudi.openid4vp.dcql::MsoMdocClaimsQueryExtension`
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath::contains::comp`
- `eu.europa.ec.eudi.openid4vp.dcql::metaAs`
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath::toString`
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath::plus`
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath::contains`
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath::allArrayElements`
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath::arrayElement`
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath::claim`
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath::parent`
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath::head`
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath::tail`
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath::component1`
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath::component2`
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathElement::AllArrayElements::toString`
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathElement::ArrayElement::toString`
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathElement::Claim::toString`
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathElement::contains`
- `ClaimPathElement::fold`
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathSerializer::claimPathElement`
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathSerializer::claimPath`
- `ClaimPath::toJson`
- `ClaimPathElement::toJson`
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathSerializer::serialize`
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathSerializer::deserialize`
- `eu.europa.ec.eudi.openid4vp.dcql::Credentials::toString`
- `eu.europa.ec.eudi.openid4vp.dcql::Credentials::invoke`
- `List::ensureUniqueIds`
- `eu.europa.ec.eudi.openid4vp.dcql::CredentialSets::ensureKnownIds`
- `eu.europa.ec.eudi.openid4vp.dcql::CredentialSets::toString`
- `eu.europa.ec.eudi.openid4vp.dcql::CredentialSets::invoke`
- `eu.europa.ec.eudi.openid4vp.dcql::TrustedAuthorityType::toString`
- `eu.europa.ec.eudi.openid4vp.dcql::TrustedAuthority::authorityKeyIdentifiers`
- `eu.europa.ec.eudi.openid4vp.dcql::TrustedAuthority::trustedLists`
- `eu.europa.ec.eudi.openid4vp.dcql::TrustedAuthority::federatedEntities`
- `eu.europa.ec.eudi.openid4vp.dcql::QueryId::toString`
- `eu.europa.ec.eudi.openid4vp.dcql::CredentialQuery::sdJwtVc`
- `eu.europa.ec.eudi.openid4vp.dcql::CredentialQuery::mdoc`
- `List::ensureValid`
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimSet::ensureKnownClaimIds`
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimSet::toString`
- `List::ensureNotEmpty`
- `eu.europa.ec.eudi.openid4vp.dcql::CredentialQueryIds::unknownIds`
- `eu.europa.ec.eudi.openid4vp.dcql::CredentialQueryIds::toString`
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimId::toString`
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimsQuery::sdJwtVc`
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimsQuery::mdoc`
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimsQuery::ensureMsoMdoc`
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimsQuery::ensureNotMsoMdoc`
- `JsonArray::ensureContainsOnlyPrimitives`
- `eu.europa.ec.eudi.openid4vp.dcql::MsoMdocDocType::toString`
- `eu.europa.ec.eudi.openid4vp.dcql::DCQLId::ensureValid`
