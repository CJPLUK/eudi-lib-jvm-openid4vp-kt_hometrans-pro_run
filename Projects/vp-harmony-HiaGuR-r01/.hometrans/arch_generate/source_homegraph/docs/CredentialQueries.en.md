[Chinese original](CredentialQueries.md) · [English document index](../../../../../../DOCUMENTS.en.md)

# CredentialQueries

## Responsibility

Provides public construction, validation, and JSON serialization capabilities for DCQL credential queries, query sets, claim paths, and trusted authority models. Queries maintain nonempty values, unique identifiers, valid references, and format constraints during construction and parsing. Claim paths support names, array indices, wildcards, concatenation, containment checks, and decomposition, serving as protocol models shared by authorization request parsing and verifiable presentation responses. Anchors: `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:27`, `:193`, `:448`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:40`.

## Key interactions

- DCQL contains credentials and optional credentialSets; its initialization validates set references. CredentialSets must be nonempty, and each option is checked for unknown credential query IDs. Indexed violations are aggregated before rejection. Anchors: `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:27`, `:79`, `:96`.
- CredentialQuery contains id, format, meta, multiple, trustedAuthorities, holder binding, claims, and claimSets. When claims are present, they are validated according to format. claimSets must reference known claims and cannot be provided without claims. Any supplied set of trusted authorities must be nonempty. Anchors: `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:193`, `:229`.
- The values in ClaimsQuery may contain only non-null primitive values; an mdoc path contains exactly two named elements, and other formats do not allow intent_to_retain. Anchors: `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:448`, `:456`, `:482`, `:491`, `:497`.
- QueryId and ClaimId use the same DCQLId validation, rejecting empty strings and characters other than letters, digits, underscores, and hyphens. Anchors: `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:178`, `:436`, `:572`.
- ClaimPath ensures that paths are nonempty. plus appends paths/elements, contains compares individual path elements, and parent/tail use null to represent the root or an empty remainder. JSON serialization preserves the protocol representation of strings, integers, and null wildcard elements. Anchors: `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:40`, `:51`, `:55`, `:79`, `:87`, `:200`.
- HomeGraph found that BenchBindings8 and BenchBindings9 in the actual test application call the claim path and query models, respectively. The request parser references DCQL, and the response implementation tests also construct CredentialQuery. Anchors: `vpapp/src/main/kotlin/BenchBindings8.kt:13`, `vpapp/src/main/kotlin/BenchBindings9.kt:13`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:20`; `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:1118`.

## Evidence

`homegraph explore` and `homegraph callers` have been executed for every component, with raw results saved in `query_response_evidence/CredentialQueries-NNN-explore.json` and the corresponding numbered `-callers.json`. Numbering follows the 0-based order of the Components below. Exact short-name explore results and callers/callees txt files are also available for the core models. Qualified-name queries sometimes locate only the namespace; key behavior is established by short-name source summaries and explicit file:line references. HomeGraph shows a partial locator for DCQLId but provides its complete definition and usage anchors for QueryId/ClaimId. These were used for verification, without inferring nonexistent call edges. This description provides static source evidence, not a record of passed device interaction or serialization tests.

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
