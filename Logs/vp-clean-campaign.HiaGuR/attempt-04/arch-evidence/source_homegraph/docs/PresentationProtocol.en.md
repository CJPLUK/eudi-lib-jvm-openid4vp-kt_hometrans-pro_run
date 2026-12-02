[Chinese original](PresentationProtocol.md) · [English document index](../../../../../../DOCUMENTS.en.md)

# PresentationProtocol

## Responsibility

This module implements the credential query model, formats and response modes, presentation sets, consent outcomes, response payloads, and error codes for OpenID4VP; it converts parsed requests and user consent into HTTP forms, redirect URIs, or DC API JSON, and performs real JWE encryption when required. DCQL construction and serialization preserve nonempty collections, identifier uniqueness, referential integrity, and format constraints, while ClaimPath provides field/array path operations. These responsibilities are supported jointly by the following public entry points and internal implementations, rather than preset strings in the test UI. Evidence: `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:27`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:40`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt:87`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:264`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:36`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDCApiResponseBuilder.kt:26`.

## Key interactions

- The request parser provides a ResolvedRequestObject; the consent branch produces Success or NoConsensusResponseData and selects DirectPost, Query, Fragment, the corresponding JWT variant, or DC API according to responseMode. The public HTTP factory is wired by `OpenId4Vp.kt:50`, and the DC API factory is wired by `OpenId4Vp.kt:78`. The HomeGraph callees of `DefaultDispatcherOverHttp::post` explicitly point to responseWith in `internal/response/AuthorizationResponse.kt:264` and doPost in `internal/response/DefaultDispatcherOverHttp.kt:58`.
- HTTP dispatch submits a form to responseUri, converts the verifier's success/failure status into Accepted/Rejected, and parses the optional redirect_uri; the Query/Fragment branches construct the return URI. Evidence: `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:58`, `:64`, `:85`, `:108`, `:148`, `:180`, `:195`.
- The DC API's assembleResponse restricts consent to positive/negative outcomes. A normal response is JSON; a JWT response is encrypted JSON containing response, and errors are output using unified error codes. Evidence: `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDCApiResponseBuilder.kt:27`, `:43`, `:49`, `:66`.
- Encryption starts from ResponseEncryptionSpecification to construct the JWE header and JWT claims, then uses Nimbus EncryptedJWT for encryption and serialization; ECDH_ES requires DiffieHellman parameters, derives apv from nonce, and passes in apu and the recipient's kid; the factory selects a real encryptor according to ECDH_ES/ECKey or RSA/RSAKey. Client metadata validation uses the same factory to validate key compatibility. Evidence: `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:42`, `:51`, `:92`, `:123`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:28`, `:154`.
- DCQL participates in request parsing, client metadata validation, and supported-format validation, and is exposed to the API catalog through BenchBindings0/1/9; Claims/ClaimPath operations are also exposed through BenchBindings8. HomeGraph callers/impact evidence: `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:16`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:16`, `vpapp/src/main/kotlin/BenchBindings9.kt:11`, `vpapp/src/main/kotlin/BenchBindings8.kt:13`. These relationships are source-code evidence and do not claim that device testing passed in this round.

## Evidence

- DCQL, Credentials, CredentialSets: `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:27`, `:48`, `:79`; construction validation includes nonempty credentials, unique query ids, and known references in credential sets.
- CredentialQuery: `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:193`; format and reference validation for claims/claimSets, nonempty trustedAuthorities, and default values of false/true for multiple and holder binding, respectively.
- ClaimPath: `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:40`; the three categories—all array elements, a specified element, and a field—are defined by `:121`, `:130`, and `:146`, with serialization and deserialization near `:239`.
- Response models: ResponseMode in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:222`, VerifiablePresentations in `:290`, and ResponseEncryptionSpecification in `:303`; presentation sets and the presentation list for each query must be nonempty.
- Error output: `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationRequestErrorCode.kt:24` and `:104` map domain errors, while `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:30` distinguishes success, refusal of consent, and invalid-request payloads.



## Components
- `eu.europa.ec.eudi.openid4vp::Format`
- `eu.europa.ec.eudi.openid4vp::Consensus::NegativeConsensus`
- `eu.europa.ec.eudi.openid4vp::Consensus::PositiveConsensus`
- `eu.europa.ec.eudi.openid4vp::DispatchOutcome::RedirectURI`
- `eu.europa.ec.eudi.openid4vp::DispatchOutcome::VerifierResponse::Accepted`
- `eu.europa.ec.eudi.openid4vp::DispatchOutcome::VerifierResponse::Rejected`
- `eu.europa.ec.eudi.openid4vp::OpenId4VPSpec`
- `eu.europa.ec.eudi.openid4vp::ETSI119472Part2`
- `eu.europa.ec.eudi.openid4vp::ETSI119475`
- `eu.europa.ec.eudi.openid4vp::RFC8414`
- `eu.europa.ec.eudi.openid4vp::RFC7519`
- `eu.europa.ec.eudi.openid4vp::Scope`
- `eu.europa.ec.eudi.openid4vp::VerifierId`
- `eu.europa.ec.eudi.openid4vp::ResponseMode::Query`
- `eu.europa.ec.eudi.openid4vp::ResponseMode::QueryJwt`
- `eu.europa.ec.eudi.openid4vp::ResponseMode::Fragment`
- `eu.europa.ec.eudi.openid4vp::ResponseMode::FragmentJwt`
- `eu.europa.ec.eudi.openid4vp::ResponseMode::DirectPost`
- `eu.europa.ec.eudi.openid4vp::ResponseMode::DirectPostJwt`
- `eu.europa.ec.eudi.openid4vp::ResponseMode::DCApi`
- `eu.europa.ec.eudi.openid4vp::ResponseMode::DCApiJwt`
- `eu.europa.ec.eudi.openid4vp::VerifiablePresentation::Generic`
- `eu.europa.ec.eudi.openid4vp::VerifiablePresentation::JsonObj`
- `eu.europa.ec.eudi.openid4vp::VerifiablePresentations`
- `eu.europa.ec.eudi.openid4vp::ResponseEncryptionSpecification`
- `eu.europa.ec.eudi.openid4vp::EncryptionParameters::DiffieHellman`
- `eu.europa.ec.eudi.openid4vp::HashAlgorithm`
- `eu.europa.ec.eudi.openid4vp::TransactionDataType`
- `eu.europa.ec.eudi.openid4vp::CoseAlgorithm`
- `eu.europa.ec.eudi.openid4vp::VpFormatsSupported`
- `eu.europa.ec.eudi.openid4vp::VpFormatsSupported::SdJwtVc`
- `eu.europa.ec.eudi.openid4vp::VpFormatsSupported::MsoMdoc`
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
- `eu.europa.ec.eudi.openid4vp.internal::AbsoluteDIDUrl`
- `eu.europa.ec.eudi.openid4vp.internal::DID`
- `eu.europa.ec.eudi.openid4vp.internal::JWSAlgorithmSerializer`
- `eu.europa.ec.eudi.openid4vp.internal::RFC7515Spec`
- `eu.europa.ec.eudi.openid4vp.internal::Base64UrlNoPadding`
- `eu.europa.ec.eudi.openid4vp.internal::Signature`
- `eu.europa.ec.eudi.openid4vp.internal::JwsJson::General`
- `eu.europa.ec.eudi.openid4vp.internal::JwsJson::Flattened`
- `eu.europa.ec.eudi.openid4vp.internal::JwsJsonSerializer`
- `eu.europa.ec.eudi.openid4vp.internal::Base64UrlNoPaddingSerializer`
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
- `eu.europa.ec.eudi.openid4vp::ErrorDispatcher`
- `eu.europa.ec.eudi.openid4vp::Consensus`
- `eu.europa.ec.eudi.openid4vp::DispatchOutcome`
- `eu.europa.ec.eudi.openid4vp::DispatchOutcome::VerifierResponse`
- `eu.europa.ec.eudi.openid4vp::DispatcherOverHttp`
- `eu.europa.ec.eudi.openid4vp::DCApiResponseBuilder`
- `eu.europa.ec.eudi.openid4vp::ResponseMode`
- `eu.europa.ec.eudi.openid4vp::VerifiablePresentation`
- `eu.europa.ec.eudi.openid4vp::EncryptionParameters`
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathElement`
- `eu.europa.ec.eudi.openid4vp.dcql::MsoMdocClaimsQueryExtension`
- `eu.europa.ec.eudi.openid4vp.internal::JwsJson`
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponsePayload`
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponsePayload::Failed`
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponse`
- `eu.europa.ec.eudi.openid4vp::VerifierId::parse::invalid`
- `eu.europa.ec.eudi.openid4vp::VerifierId::parse::preRegistered`
- `eu.europa.ec.eudi.openid4vp::runCatchingCancellable`
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath::contains::comp`
- `eu.europa.ec.eudi.openid4vp.dcql::metaAs`
- `eu.europa.ec.eudi.openid4vp.internal::AbsoluteDIDUrl::parse::isNotDID`
- `eu.europa.ec.eudi.openid4vp.internal::ensure`
- `eu.europa.ec.eudi.openid4vp.internal::ensureNotNull`
- `eu.europa.ec.eudi.openid4vp.internal.response::parametersOf`
- `eu.europa.ec.eudi.openid4vp.internal.response::responseWith`
- `eu.europa.ec.eudi.openid4vp.internal.response::jweHeader`
- `eu.europa.ec.eudi.openid4vp::ErrorDispatcher::dispatchError`
- `eu.europa.ec.eudi.openid4vp::ErrorDispatcher::post`
- `eu.europa.ec.eudi.openid4vp::ErrorDispatcher::encodeRedirectURI`
- `eu.europa.ec.eudi.openid4vp::Format::toString`
- `eu.europa.ec.eudi.openid4vp::Consensus::NegativeConsensus::readResolve`
- `eu.europa.ec.eudi.openid4vp::DispatcherOverHttp::dispatch`
- `eu.europa.ec.eudi.openid4vp::DispatcherOverHttp::post`
- `eu.europa.ec.eudi.openid4vp::DispatcherOverHttp::encodeRedirectURI`
- `eu.europa.ec.eudi.openid4vp::DCApiResponseBuilder::assembleResponse`
- `eu.europa.ec.eudi.openid4vp::DCApiResponseBuilder::assembleErrorResponse`
- `eu.europa.ec.eudi.openid4vp::Scope::items`
- `eu.europa.ec.eudi.openid4vp::Scope::plus`
- `eu.europa.ec.eudi.openid4vp::Scope::contains`
- `List::mergeOrNull`
- `eu.europa.ec.eudi.openid4vp::Scope::make`
- `eu.europa.ec.eudi.openid4vp::ClientIdPrefix::permitsSignedRequestObjects`
- `eu.europa.ec.eudi.openid4vp::ClientIdPrefix::make`
- `eu.europa.ec.eudi.openid4vp::VerifierId::toString`
- `eu.europa.ec.eudi.openid4vp::VerifierId::parse`
- `eu.europa.ec.eudi.openid4vp::ResponseMode::DCApi::readResolve`
- `eu.europa.ec.eudi.openid4vp::ResponseMode::DCApiJwt::readResolve`
- `ResponseMode::requiresEncryption`
- `eu.europa.ec.eudi.openid4vp::HashAlgorithm::toString`
- `eu.europa.ec.eudi.openid4vp::TransactionDataType::toString`
- `eu.europa.ec.eudi.openid4vp::CoseAlgorithm::toString`
- `VpFormatsSupported::containsAll`
- `VpFormatsSupported::filter`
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
- `eu.europa.ec.eudi.openid4vp.internal::AbsoluteDIDUrl::toString`
- `eu.europa.ec.eudi.openid4vp.internal::AbsoluteDIDUrl::didPart`
- `eu.europa.ec.eudi.openid4vp.internal::AbsoluteDIDUrl::parse`
- `eu.europa.ec.eudi.openid4vp.internal::DID::toString`
- `eu.europa.ec.eudi.openid4vp.internal::DID::parse`
- `eu.europa.ec.eudi.openid4vp.internal::JWSAlgorithmSerializer::serialize`
- `eu.europa.ec.eudi.openid4vp.internal::JWSAlgorithmSerializer::deserialize`
- `JsonObject::requiredString`
- `JsonObject::requiredStringArray`
- `JsonObject::optionalStringArray`
- `Map::toJsonObject`
- `eu.europa.ec.eudi.openid4vp.internal::Base64UrlNoPadding::toString`
- `eu.europa.ec.eudi.openid4vp.internal::Base64UrlNoPadding::invoke`
- `eu.europa.ec.eudi.openid4vp.internal::JwsJson::fromCompact`
- `JwsJson::flatten`
- `eu.europa.ec.eudi.openid4vp.internal::JwsJsonSerializer::selectDeserializer`
- `eu.europa.ec.eudi.openid4vp.internal::Base64UrlNoPaddingSerializer::deserialize`
- `eu.europa.ec.eudi.openid4vp.internal::Base64UrlNoPaddingSerializer::serialize`
- `Base64UrlNoPadding::decodeAs`
- `JwsJson::decodePayloadAs`
- `Result::mapError`
- `X509Certificate::sanOfUniformResourceIdentifier`
- `X509Certificate::sanOfDNSName`
- `X509Certificate::san`
- `X509SubjectAlternativeNameType::asInt`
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
- `eu.europa.ec.eudi.openid4vp::ClientIdPrefix`
- `eu.europa.ec.eudi.openid4vp.internal::X509SubjectAlternativeNameType`
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationRequestErrorCode`

## Per-component HomeGraph evidence

Executed homegraph explore for each component; all 245 runs exited with 0; anchors in the corresponding source files are retained below.

### `eu.europa.ec.eudi.openid4vp::Format`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Format.kt` — `Format`(class:20), `toString`(method:29), `MsoMdoc`(constant:32), `SdJwtVc`(constant:33)

### `eu.europa.ec.eudi.openid4vp::Consensus::NegativeConsensus`

- `Consensus` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt:25) — 7 callers; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt`, `vpapp/src/test/kotlin/bench/PresentationOperationsTest.kt`
- `Consensus` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt:25

### `eu.europa.ec.eudi.openid4vp::Consensus::PositiveConsensus`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt` — `PositiveConsensus`(class:40), `Consensus`(interface:25), `NegativeConsensus`(class:30), `eu.europa.ec.eudi.openid4vp`(namespace:16)

### `eu.europa.ec.eudi.openid4vp::DispatchOutcome::RedirectURI`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt` — `RedirectURI`(class:54), `dispatch`(method:105), `DispatchOutcome`(interface:49), `VerifierResponse`(interface:62)

### `eu.europa.ec.eudi.openid4vp::DispatchOutcome::VerifierResponse::Accepted`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt` — `Accepted`(class:66), `VerifierResponse`(interface:62), `dispatch`(method:105), `DispatchOutcome`(interface:49)

### `eu.europa.ec.eudi.openid4vp::DispatchOutcome::VerifierResponse::Rejected`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt` — `VerifierResponse`(interface:62), `Rejected`(class:77), `dispatch`(method:105), `DispatchOutcome`(interface:49)

### `eu.europa.ec.eudi.openid4vp::OpenId4VPSpec`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt` — `OpenId4VPSpec`(class:21), `RESPONSE_URI`(constant:22), `DCQL_QUERY`(constant:23), `NONCE`(constant:24)

### `eu.europa.ec.eudi.openid4vp::ETSI119472Part2`

homegraph explore exit 0; corresponding source file: `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt`.

### `eu.europa.ec.eudi.openid4vp::ETSI119475`

homegraph explore exit 0; corresponding source file: `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt`.

### `eu.europa.ec.eudi.openid4vp::RFC8414`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt` — `RFC8414`(class:119)

### `eu.europa.ec.eudi.openid4vp::RFC7519`

- `RFC7519` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:126) — 2 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt`; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcherTest.kt`
- `RFC7519` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:126

### `eu.europa.ec.eudi.openid4vp::Scope`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt` — `Scope`(class:34), `items`(method:38), `plus`(method:44), `contains`(method:46)

### `eu.europa.ec.eudi.openid4vp::VerifierId`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt` — `VerifierId`(class:162), `toString`(method:189), `parse`(method:192), `eu.europa.ec.eudi.openid4vp`(namespace:18)

### `eu.europa.ec.eudi.openid4vp::ResponseMode::Query`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt` — `ResponseMode`(interface:222), `Query`(class:227), `parse`(method:192), `QueryJwt`(class:231)

### `eu.europa.ec.eudi.openid4vp::ResponseMode::QueryJwt`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt` — `QueryJwt`(class:231), `ResponseMode`(interface:222), `Query`(class:227), `Jwt`(type_alias:276)

### `eu.europa.ec.eudi.openid4vp::ResponseMode::Fragment`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt` — `ResponseMode`(interface:222), `Fragment`(class:239), `FragmentJwt`(class:243), `parse`(method:192)

### `eu.europa.ec.eudi.openid4vp::ResponseMode::FragmentJwt`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt` — `FragmentJwt`(class:243), `ResponseMode`(interface:222), `Fragment`(class:239), `Jwt`(type_alias:276)

### `eu.europa.ec.eudi.openid4vp::ResponseMode::DirectPost`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt` — `DirectPost`(class:247), `ResponseMode`(interface:222), `Query`(class:227), `QueryJwt`(class:231)

### `eu.europa.ec.eudi.openid4vp::ResponseMode::DirectPostJwt`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt` — `DirectPostJwt`(class:251), `ResponseMode`(interface:222), `Query`(class:227), `QueryJwt`(class:231)

### `eu.europa.ec.eudi.openid4vp::ResponseMode::DCApi`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt` — `ResponseMode`(interface:222), `DCApi`(class:255), `DCApiJwt`(class:259), `parse`(method:192)

### `eu.europa.ec.eudi.openid4vp::ResponseMode::DCApiJwt`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt` — `DCApiJwt`(class:259), `ResponseMode`(interface:222), `Jwt`(type_alias:276), `readResolve`(method:260)

### `eu.europa.ec.eudi.openid4vp::VerifiablePresentation::Generic`

- `VerifiablePresentation` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:278) — 1 caller; tests: `vpapp/src/test/kotlin/bench/ModelFixtures.kt`
- `Generic` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:279) — 1 caller in `vpapp/src/main/kotlin/BenchBindings7.kt`; ⚠️ no covering tests found
- `VerifiablePresentation` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:278
- `Generic` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:279

### `eu.europa.ec.eudi.openid4vp::VerifiablePresentation::JsonObj`

- `VerifiablePresentation` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:278) — 1 caller; tests: `vpapp/src/test/kotlin/bench/ModelFixtures.kt`
- `JsonObj` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:284) — 1 caller in `vpapp/src/main/kotlin/BenchBindings7.kt`; ⚠️ no covering tests found
- `VerifiablePresentation` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:278
- `JsonObj` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:284

### `eu.europa.ec.eudi.openid4vp::VerifiablePresentations`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt` — `VerifiablePresentation`(interface:278), `VerifiablePresentations`(class:290), `Generic`(class:279), `JsonObj`(class:284)

### `eu.europa.ec.eudi.openid4vp::ResponseEncryptionSpecification`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt` — `ResponseEncryptionSpecification`(class:303), `parse`(method:192), `eu.europa.ec.eudi.openid4vp`(namespace:18), `Scope`(class:34)

### `eu.europa.ec.eudi.openid4vp::EncryptionParameters::DiffieHellman`

- `EncryptionParameters` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:314) — 2 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ErrorResponse.kt`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt`; ⚠️ no covering tests found
- `DiffieHellman` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:315) — 1 caller in `vpapp/src/main/kotlin/BenchBindings7.kt`; ⚠️ no covering tests found
- `EncryptionParameters` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:314

### `eu.europa.ec.eudi.openid4vp::HashAlgorithm`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt` — `HashAlgorithm`(class:325), `toString`(method:333), `SHA_256`(constant:336), `eu.europa.ec.eudi.openid4vp`(namespace:18)

### `eu.europa.ec.eudi.openid4vp::TransactionDataType`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt` — `TransactionDataType`(class:340), `toString`(method:348), `eu.europa.ec.eudi.openid4vp`(namespace:18), `Scope`(class:34)

### `eu.europa.ec.eudi.openid4vp::CoseAlgorithm`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt` — `CoseAlgorithm`(class:351), `toString`(method:356), `eu.europa.ec.eudi.openid4vp`(namespace:18), `Scope`(class:34)

### `eu.europa.ec.eudi.openid4vp::VpFormatsSupported`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt` — `VpFormatsSupported`(class:359), `SdJwtVc`(class:372), `MsoMdoc`(class:398), `containsAll`(method:416)

### `eu.europa.ec.eudi.openid4vp::VpFormatsSupported::SdJwtVc`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt` — `SdJwtVc`(class:372), `VpFormatsSupported`(class:359), `HAIP`(constant:389), `MsoMdoc`(class:398)

### `eu.europa.ec.eudi.openid4vp::VpFormatsSupported::MsoMdoc`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt` — `MsoMdoc`(class:398), `VpFormatsSupported`(class:359), `SdJwtVc`(class:372), `containsAll`(method:416)

### `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt` — `claimPath`(method:209), `claim`(method:74), `ClaimPath`(class:40), `claim`(method:106)

### `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathElement::AllArrayElements`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt` — `AllArrayElements`(class:121), `allArrayElements`(method:64), `Claim`(class:146), `claim`(method:74)

### `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathElement::ArrayElement`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt` — `ArrayElement`(class:130), `arrayElement`(method:69), `Claim`(class:146), `claim`(method:74)

### `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathElement::Claim`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt` — `Claim`(class:146), `claim`(method:74), `claim`(method:106), `claimPathElement`(method:201)

### `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathSerializer`

- `ClaimPathSerializer` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:200) — 1 caller; tests: `vpapp/src/test/kotlin/bench/ClaimBindingTests.kt`
- `ClaimPathSerializer` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:200
- `dcql` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:16  `package eu.europa.ec.eudi.openid4vp.dcql`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:16  `package eu.europa.ec.eudi.openid4v

### `eu.europa.ec.eudi.openid4vp.dcql::DCQL`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt` — `DCQL`(class:27), `DCQLId`(class:572), `DCQLMetaMsoMdocExtensions`(class:552), `DCQLMetaSdJwtVcExtensions`(class:517)

### `eu.europa.ec.eudi.openid4vp.dcql::Credentials`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt` — `Credentials`(class:48), `DCQL`(class:27), `CredentialSets`(class:79), `CredentialSetQuery`(class:372)

### `eu.europa.ec.eudi.openid4vp.dcql::CredentialSets`

- `CredentialSets` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:79) — 6 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt`, `vpapp/src/main/kotlin/BenchBindings9.kt`; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLParseTest.kt`, `vpapp/src/test/kotlin/bench/P1PresentationContractsTest.kt`, `vpapp/src/test/kotlin/bench/SerializerFactoryTest.kt`
- `CredentialSets` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:79

### `eu.europa.ec.eudi.openid4vp.dcql::TrustedAuthorityType`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt` — `TrustedAuthorityType`(class:134), `DCQL`(class:27), `toString`(method:143), `AuthorityKeyIdentifier`(constant:146)

### `eu.europa.ec.eudi.openid4vp.dcql::TrustedAuthority`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt` — `TrustedAuthority`(class:152), `DCQL`(class:27), `TrustedAuthorityType`(class:134), `authorityKeyIdentifiers`(method:164)

### `eu.europa.ec.eudi.openid4vp.dcql::QueryId`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt` — `QueryId`(class:178), `DCQL`(class:27), `toString`(method:187), `eu.europa.ec.eudi.openid4vp.dcql`(namespace:16)

### `eu.europa.ec.eudi.openid4vp.dcql::CredentialQuery`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt` — `CredentialQuery`(class:193), `DCQL`(class:27), `CredentialQueryIds`(class:404), `DEFAULT_MULTIPLE_VALUE`(constant:254)

### `eu.europa.ec.eudi.openid4vp.dcql::ClaimSet`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt` — `ClaimSet`(class:331), `DCQL`(class:27), `mdoc`(method:474), `CredentialQuery`(class:193)

### `eu.europa.ec.eudi.openid4vp.dcql::CredentialSetQuery`

- `CredentialSetQuery` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:372) — 6 callers in `vpapp/src/main/kotlin/BenchBindings9.kt`; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLParseTest.kt`, `vpapp/src/test/kotlin/bench/P1PresentationContractsTest.kt`, `vpapp/src/test/kotlin/bench/PresentationOperationsTest.kt`, `vpapp/src/test/kotlin/bench/SerializerFactoryTest.kt`
- `CredentialSetQuery` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:372

### `eu.europa.ec.eudi.openid4vp.dcql::CredentialQueryIds`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt` — `CredentialQueryIds`(class:404), `DCQL`(class:27), `unknownIds`(method:413), `toString`(method:415)

### `eu.europa.ec.eudi.openid4vp.dcql::ClaimId`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt` — `ClaimId`(class:436), `DCQL`(class:27), `mdoc`(method:474), `CredentialQuery`(class:193)

### `eu.europa.ec.eudi.openid4vp.dcql::ClaimsQuery`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt` — `ClaimsQuery`(class:448), `DCQL`(class:27), `MsoMdocClaimsQueryExtension`(interface:564), `sdJwtVc`(method:461)

### `eu.europa.ec.eudi.openid4vp.dcql::DCQLMetaSdJwtVcExtensions`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt` — `DCQLMetaSdJwtVcExtensions`(class:517), `DCQL`(class:27), `eu.europa.ec.eudi.openid4vp.dcql`(namespace:16), `Credentials`(class:48)

### `eu.europa.ec.eudi.openid4vp.dcql::MsoMdocDocType`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt` — `MsoMdocDocType`(class:537), `mdoc`(method:279), `mdoc`(method:467), `mdoc`(method:474)

### `eu.europa.ec.eudi.openid4vp.dcql::DCQLMetaMsoMdocExtensions`

- `DCQLMetaMsoMdocExtensions` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:552) — 10 callers in `vpapp/src/main/kotlin/BenchBindings9.kt`; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLParseTest.kt`, `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLRulesTest.kt`, `vpapp/src/test/kotlin/bench/P1PresentationContractsTest.kt`, `vpapp/src/test/kotlin/bench/PresentationOperationsTest.kt` +1
- `DCQLMetaMsoMdocExtensions` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:552

### `eu.europa.ec.eudi.openid4vp.dcql::DCQLId`

- `dcql` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:16  `package eu.europa.ec.eudi.openid4vp.dcql`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:16  `package eu.europa.ec.eudi.openid4vp.dcql`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:18  `import eu.europa.ec.eudi.openid4vp.Format`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:19  `import eu.europa.ec.eudi.openid4vp.OpenId4VPSpec`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:20  `import eu.europa.ec.eudi.openid4vp.internal.jsonSupport`
- `ec` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:16  `package eu.europa.ec.eudi.openid4vp.dcql`
- `ec` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:18  `import eu.eu

### `eu.europa.ec.eudi.openid4vp.internal::AbsoluteDIDUrl`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/DID.kt` — `AbsoluteDIDUrl`(class:21), `toString`(method:25), `didPart`(method:27), `parse`(method:35)

### `eu.europa.ec.eudi.openid4vp.internal::DID`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/DID.kt` — `DID`(class:46), `toString`(method:50), `parse`(method:53), `eu.europa.ec.eudi.openid4vp.internal`(namespace:16)

### `eu.europa.ec.eudi.openid4vp.internal::JWSAlgorithmSerializer`

- `JWSAlgorithmSerializer` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/JWSAlgorithmSerializer.kt:26) — 1 caller in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt`; ⚠️ no covering tests found
- `JWSAlgorithmSerializer` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/JWSAlgorithmSerializer.kt:26

### `eu.europa.ec.eudi.openid4vp.internal::RFC7515Spec`

homegraph explore exit 0; corresponding source file: `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt`.

### `eu.europa.ec.eudi.openid4vp.internal::Base64UrlNoPadding`

- `Base64UrlNoPadding` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt:38) — 3 callers; tests: `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt`, `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/SignedRequestOps.kt`
- `invoke` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt:46) — 1 caller; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/SignedRequestOps.kt`
- `Base64UrlNoPadding` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt:38

### `eu.europa.ec.eudi.openid4vp.internal::Signature`

- `Signature` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt:56) — 1 caller; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/SignedRequestOps.kt`
- `Signature` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt:56

### `eu.europa.ec.eudi.openid4vp.internal::JwsJson::General`

homegraph explore exit 0; corresponding source file: `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt`.

### `eu.europa.ec.eudi.openid4vp.internal::JwsJson::Flattened`

homegraph explore exit 0; corresponding source file: `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt`.

### `eu.europa.ec.eudi.openid4vp.internal::JwsJsonSerializer`

- `internal` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt:16  `package eu.europa.ec.eudi.openid4vp.internal`
- `internal` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt:30  `internal object RFC7515Spec {`
- `internal` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt:40  `internal value class Base64UrlNoPadding private constructor(`
- `internal` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt:57  `internal data class Signature(`
- `internal` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt:70  `internal sealed interface JwsJson {`
- `internal` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt:136  `internal object JwsJsonSerializer : JsonContentPolymorphicSer

### `eu.europa.ec.eudi.openid4vp.internal::Base64UrlNoPaddingSerializer`

- `internal` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt:16  `package eu.europa.ec.eudi.openid4vp.internal`
- `internal` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt:30  `internal object RFC7515Spec {`
- `internal` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt:40  `internal value class Base64UrlNoPadding private constructor(`
- `internal` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt:57  `internal data class Signature(`
- `internal` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt:70  `internal sealed interface JwsJson {`
- `internal` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt:136  `internal object JwsJsonSerializer : JsonContentPol

### `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponsePayload::Success`

homegraph explore exit 0; corresponding source file: `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt`.

### `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponsePayload::NoConsensusResponseData`

- `response` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:16  `package eu.europa.ec.eudi.openid4vp.internal.response`
- `response` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:19  `import eu.europa.ec.eudi.openid4vp.internal.response.AuthorizationResponse.DCApi`
- `response` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:20  `import eu.europa.ec.eudi.openid4vp.internal.response.AuthorizationResponse.DCApiJwt`
- `response` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:37  `* In response to a [ResolvedRequestObject].`

### `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponsePayload::InvalidRequest`

homegraph explore exit 0; corresponding source file: `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt`.

### `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponse::DirectPost`

- `AuthorizationResponse` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:157) — 2 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ErrorResponse.kt`; ⚠️ no covering tests found
- `AuthorizationResponse` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:157

### `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponse::DirectPostJwt`

- `AuthorizationResponse` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:157) — 2 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ErrorResponse.kt`; ⚠️ no covering tests found
- `AuthorizationResponse` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:157

### `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponse::Query`

- `AuthorizationResponse` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:157) — 2 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ErrorResponse.kt`; ⚠️ no covering tests found
- `AuthorizationResponse` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:157

### `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponse::QueryJwt`

- `AuthorizationResponse` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:157) — 2 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ErrorResponse.kt`; ⚠️ no covering tests found
- `AuthorizationResponse` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:157

### `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponse::Fragment`

- `AuthorizationResponse` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:157) — 2 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ErrorResponse.kt`; ⚠️ no covering tests found
- `AuthorizationResponse` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:157

### `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponse::FragmentJwt`

- `AuthorizationResponse` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:157) — 2 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ErrorResponse.kt`; ⚠️ no covering tests found
- `AuthorizationResponse` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:157

### `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponse::DCApi`

- `AuthorizationResponse` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:157) — 2 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ErrorResponse.kt`; ⚠️ no covering tests found
- `DCApi` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:248) — 1 caller in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt`; ⚠️ no covering tests found
- `AuthorizationResponse` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:157

### `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponse::DCApiJwt`

- `AuthorizationResponse` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:157) — 2 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ErrorResponse.kt`; ⚠️ no covering tests found
- `DCApiJwt` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:252) — 1 caller in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt`; ⚠️ no covering tests found
- `AuthorizationResponse` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:157

### `eu.europa.ec.eudi.openid4vp.internal.response::DefaultDCApiResponseBuilder`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDCApiResponseBuilder.kt` — `DefaultDCApiResponseBuilder`(class:26), `assembleResponse`(method:27), `assembleErrorResponse`(method:43), `doAssemble`(method:49)

### `eu.europa.ec.eudi.openid4vp.internal.response::DefaultDispatcherOverHttp`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt` — `DefaultDispatcherOverHttp`(class:36), `post`(method:40), `post`(method:49), `doPost`(method:58)

### `eu.europa.ec.eudi.openid4vp.internal.response::DirectPostForm`

- `response` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:16  `package eu.europa.ec.eudi.openid4vp.internal.response`
- `response` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:20  `import eu.europa.ec.eudi.openid4vp.internal.response.AuthorizationResponse.*`
- `response` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:45  `val response = request.responseWith(consensus, encryptionParameters)`
- `response` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:46  `return doPost(response)`
- `response` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:54  `val response = erro

### `eu.europa.ec.eudi.openid4vp.internal.response::DirectPostJwtForm`

- `response` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:16  `package eu.europa.ec.eudi.openid4vp.internal.response`
- `response` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:20  `import eu.europa.ec.eudi.openid4vp.internal.response.AuthorizationResponse.*`
- `response` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:45  `val response = request.responseWith(consensus, encryptionParameters)`
- `response` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:46  `return doPost(response)`
- `response` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:54  `val response = e

### `eu.europa.ec.eudi.openid4vp.internal.response::FormData`

- `FormData` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:266) — 1 caller in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt`; ⚠️ no covering tests found
- `submitForm` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:83) — 2 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt`; ⚠️ no covering tests found
- `FormData` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:266

### `eu.europa.ec.eudi.openid4vp.internal.response::JwtPayloadFactory`

- `response` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:16  `package eu.europa.ec.eudi.openid4vp.internal.response`
- `response` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:37  `* @param data the response to be sent to the verifier`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:16  `package eu.europa.ec.eudi.openid4vp.internal.response`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:28  `import eu.europa.ec.eudi.openid4vp.EncryptionParameters`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:29  `import eu.europa.ec.eudi.openid4vp.Jwt`

### `eu.europa.ec.eudi.openid4vp.internal.response::EncrypterFactory`

- `EncrypterFactory` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:123) — 1 caller in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt`; ⚠️ no covering tests found
- `EncrypterFactory` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:123

### `eu.europa.ec.eudi.openid4vp::ErrorDispatcher`

- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ErrorDispatcher.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ErrorDispatcher.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `ec` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ErrorDispatcher.kt:16  `package eu.europa.ec.eudi.openid4vp`

### `eu.europa.ec.eudi.openid4vp::Consensus`

- `Consensus` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt:25) — 7 callers; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt`, `vpapp/src/test/kotlin/bench/PresentationOperationsTest.kt`
- `Consensus` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt:25

### `eu.europa.ec.eudi.openid4vp::DispatchOutcome`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt` — `dispatch`(method:105), `DispatchOutcome`(interface:49), `DispatcherOverHttp`(interface:87), `post`(method:132)

### `eu.europa.ec.eudi.openid4vp::DispatchOutcome::VerifierResponse`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt` — `VerifierResponse`(interface:62), `dispatch`(method:105), `DispatchOutcome`(interface:49), `Accepted`(class:66)

### `eu.europa.ec.eudi.openid4vp::DispatcherOverHttp`

homegraph explore exit 0; corresponding source file: `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt`.

### `eu.europa.ec.eudi.openid4vp::DCApiResponseBuilder`

homegraph explore exit 0; corresponding source file: `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt`.

### `eu.europa.ec.eudi.openid4vp::ResponseMode`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt` — `ResponseMode`(interface:222), `parse`(method:192), `Query`(class:227), `QueryJwt`(class:231)

### `eu.europa.ec.eudi.openid4vp::VerifiablePresentation`

- `VerifiablePresentation` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:278) — 1 caller; tests: `vpapp/src/test/kotlin/bench/ModelFixtures.kt`
- `VerifiablePresentation` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:278

### `eu.europa.ec.eudi.openid4vp::EncryptionParameters`

- `EncryptionParameters` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:314) — 2 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ErrorResponse.kt`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt`; ⚠️ no covering tests found
- `EncryptionParameters` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:314

### `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathElement`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt` — `Claim`(class:146), `claim`(method:74), `claim`(method:106), `claimPathElement`(method:201)

### `eu.europa.ec.eudi.openid4vp.dcql::MsoMdocClaimsQueryExtension`

- `MsoMdocClaimsQueryExtension` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:564) — 1 caller; tests: `vpapp/src/test/kotlin/bench/FixtureContracts.kt`
- `MsoMdocClaimsQueryExtension` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:564
- `dcql` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:16  `package eu.europa.ec.eudi.openid4vp.dcql`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:16  `package eu.europa.ec.eudi.op

### `eu.europa.ec.eudi.openid4vp.internal::JwsJson`

homegraph explore exit 0; corresponding source file: `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt`.

### `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponsePayload`

- `response` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:16  `package eu.europa.ec.eudi.openid4vp.internal.response`
- `response` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:19  `import eu.europa.ec.eudi.openid4vp.internal.response.AuthorizationResponse.DCApi`
- `response` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:20  `import eu.europa.ec.eudi.openid4vp.internal.response.AuthorizationResponse.DCApiJwt`
- `response` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:37  `* In response to a [ResolvedRequestObject].`

### `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponsePayload::Failed`

homegraph explore exit 0; corresponding source file: `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt`.

### `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponse`

- `AuthorizationResponse` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:157) — 2 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ErrorResponse.kt`; ⚠️ no covering tests found
- `AuthorizationResponse` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:157

### `eu.europa.ec.eudi.openid4vp::VerifierId::parse::invalid`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt` — `invalid`(function:194), `VerifierId`(class:162), `parse`(method:192), `preRegistered`(function:196)

### `eu.europa.ec.eudi.openid4vp::VerifierId::parse::preRegistered`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt` — `preRegistered`(function:196), `VerifierId`(class:162), `parse`(method:192), `ClientIdPrefix`(enum:71)

### `eu.europa.ec.eudi.openid4vp::runCatchingCancellable`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Util.kt` — `runCatchingCancellable`(function:20), `eu.europa.ec.eudi.openid4vp`(namespace:16)

### `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath::contains::comp`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt` — `claimPath`(method:209), `claim`(method:74), `ClaimPath`(class:40), `claim`(method:106)

### `eu.europa.ec.eudi.openid4vp.dcql::metaAs`

homegraph explore exit 0; corresponding source file: `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt`.

### `eu.europa.ec.eudi.openid4vp.internal::AbsoluteDIDUrl::parse::isNotDID`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/DID.kt` — `isNotDID`(function:37), `parse`(method:35), `AbsoluteDIDUrl`(class:21), `parse`(method:53)

### `eu.europa.ec.eudi.openid4vp.internal::ensure`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt` — `ensure`(function:27), `eu.europa.ec.eudi.openid4vp.internal`(namespace:16), `mapError`(method:24), `ensureNotNull`(function:38)

### `eu.europa.ec.eudi.openid4vp.internal::ensureNotNull`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt` — `ensureNotNull`(function:38), `ensure`(function:27), `eu.europa.ec.eudi.openid4vp.internal`(namespace:16), `mapError`(method:24)

### `eu.europa.ec.eudi.openid4vp.internal.response::parametersOf`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt` — `parametersOf`(function:180), `parametersOf`(method:231), `parametersOf`(method:257), `eu.europa.ec.eudi.openid4vp.internal.response`(namespace:16)

### `eu.europa.ec.eudi.openid4vp.internal.response::responseWith`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ErrorResponse.kt` — `responseWith`(method:24), `responseWith`(function:39), `eu.europa.ec.eudi.openid4vp.internal.response`(namespace:16)

### `eu.europa.ec.eudi.openid4vp.internal.response::jweHeader`

- `jweHeader` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:51) — 1 caller in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt`; tests (via callers): `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcherTest.kt`
- `encrypt` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:42) — 3 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDCApiResponseBuilder.kt`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt`; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcherTest.kt`

### `eu.europa.ec.eudi.openid4vp::ErrorDispatcher::dispatchError`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ErrorDispatcher.kt` — `dispatchError`(method:23), `ErrorDispatcher`(interface:22), `post`(method:50), `encodeRedirectURI`(method:70)

### `eu.europa.ec.eudi.openid4vp::ErrorDispatcher::post`

- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ErrorDispatcher.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ErrorDispatcher.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `ec` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ErrorDispatcher.kt:16  `package eu.europa.ec.eudi.openid4vp`

### `eu.europa.ec.eudi.openid4vp::ErrorDispatcher::encodeRedirectURI`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ErrorDispatcher.kt` — `ErrorDispatcher`(interface:22), `dispatchError`(method:23), `post`(method:50), `encodeRedirectURI`(method:70)

### `eu.europa.ec.eudi.openid4vp::Format::toString`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Format.kt` — `Format`(class:20), `toString`(method:29), `MsoMdoc`(constant:32), `SdJwtVc`(constant:33)

### `eu.europa.ec.eudi.openid4vp::Consensus::NegativeConsensus::readResolve`

- `Consensus` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt:25) — 7 callers; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt`, `vpapp/src/test/kotlin/bench/PresentationOperationsTest.kt`
- `Consensus` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt:25

### `eu.europa.ec.eudi.openid4vp::DispatcherOverHttp::dispatch`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt` — `dispatch`(method:105), `DispatcherOverHttp`(interface:87), `DispatchOutcome`(interface:49), `post`(method:132)

### `eu.europa.ec.eudi.openid4vp::DispatcherOverHttp::post`

homegraph explore exit 0; corresponding source file: `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt`.

### `eu.europa.ec.eudi.openid4vp::DispatcherOverHttp::encodeRedirectURI`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt` — `DispatcherOverHttp`(interface:87), `encodeRedirectURI`(method:152), `dispatch`(method:105), `post`(method:132)

### `eu.europa.ec.eudi.openid4vp::DCApiResponseBuilder::assembleResponse`

- `assembleResponse` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDCApiResponseBuilder.kt:27) — 4 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt`; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt`
- `assembleResponse` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt:164

### `eu.europa.ec.eudi.openid4vp::DCApiResponseBuilder::assembleErrorResponse`

- `assembleErrorResponse` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDCApiResponseBuilder.kt:43) — 2 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt`; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt`
- `assembleErrorResponse` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt:170

### `eu.europa.ec.eudi.openid4vp::Scope::items`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt` — `items`(method:38), `Scope`(class:34), `contains`(method:46), `SEPARATOR`(constant:61)

### `eu.europa.ec.eudi.openid4vp::Scope::plus`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt` — `plus`(method:44), `Scope`(class:34), `mergeOrNull`(method:53), `items`(method:38)

### `eu.europa.ec.eudi.openid4vp::Scope::contains`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt` — `contains`(method:46), `Scope`(class:34), `containsAll`(method:416), `items`(method:38)

### `List::mergeOrNull`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt` — `mergeOrNull`(method:53), `Scope`(class:34), `EMPTY`(constant:60), `plus`(method:44)

### `eu.europa.ec.eudi.openid4vp::Scope::make`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt` — `make`(method:63), `make`(method:138), `Scope`(class:34), `SEPARATOR`(constant:61)

### `eu.europa.ec.eudi.openid4vp::ClientIdPrefix::permitsSignedRequestObjects`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt` — `permitsSignedRequestObjects`(method:131), `ClientIdPrefix`(enum:71), `make`(method:138), `eu.europa.ec.eudi.openid4vp`(namespace:18)

### `eu.europa.ec.eudi.openid4vp::ClientIdPrefix::make`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt` — `make`(method:138), `make`(method:63), `ClientIdPrefix`(enum:71), `parse`(method:192)

### `eu.europa.ec.eudi.openid4vp::VerifierId::toString`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt` — `VerifierId`(class:162), `toString`(method:189), `toString`(method:333), `toString`(method:348)

### `eu.europa.ec.eudi.openid4vp::VerifierId::parse`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt` — `VerifierId`(class:162), `parse`(method:192), `toString`(method:189), `eu.europa.ec.eudi.openid4vp`(namespace:18)

### `eu.europa.ec.eudi.openid4vp::ResponseMode::DCApi::readResolve`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt` — `ResponseMode`(interface:222), `parse`(method:192), `Query`(class:227), `QueryJwt`(class:231)

### `eu.europa.ec.eudi.openid4vp::ResponseMode::DCApiJwt::readResolve`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt` — `DCApiJwt`(class:259), `ResponseMode`(interface:222), `readResolve`(method:260), `Query`(class:227)

### `ResponseMode::requiresEncryption`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt` — `requiresEncryption`(method:264), `ResponseMode`(interface:222), `eu.europa.ec.eudi.openid4vp`(namespace:18), `Scope`(class:34)

### `eu.europa.ec.eudi.openid4vp::HashAlgorithm::toString`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt` — `toString`(method:333), `HashAlgorithm`(class:325), `toString`(method:189), `toString`(method:348)

### `eu.europa.ec.eudi.openid4vp::TransactionDataType::toString`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt` — `TransactionDataType`(class:340), `toString`(method:348), `toString`(method:189), `toString`(method:333)

### `eu.europa.ec.eudi.openid4vp::CoseAlgorithm::toString`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt` — `toString`(method:356), `CoseAlgorithm`(class:351), `toString`(method:189), `toString`(method:333)

### `VpFormatsSupported::containsAll`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt` — `containsAll`(method:416), `VpFormatsSupported`(class:359), `contains`(method:46), `eu.europa.ec.eudi.openid4vp`(namespace:18)

### `VpFormatsSupported::filter`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt` — `VpFormatsSupported`(class:359), `filter`(method:425), `SdJwtVc`(class:372), `MsoMdoc`(class:398)

### `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath::toString`

- `ClaimPath` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:40) — 13 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt`, `vpapp/src/main/kotlin/BenchBindings8.kt`; tests: `vpapp/src/test/kotlin/bench/ClaimBindingTests.kt`, `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt`, `vpapp/src/test/kotlin/bench/PresentationOperationsTest.kt`, `vpapp/src/test/kotlin/bench/SerializerFactoryTest.kt`
- `ClaimPath` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:40

### `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath::plus`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt` — `claimPath`(method:209), `claim`(method:74), `ClaimPath`(class:40), `claim`(method:106)

### `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath::contains`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt` — `claimPath`(method:209), `claim`(method:74), `ClaimPath`(class:40), `claim`(method:106)

### `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath::allArrayElements`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt` — `claimPath`(method:209), `claim`(method:74), `ClaimPath`(class:40), `allArrayElements`(method:64)

### `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath::arrayElement`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt` — `arrayElement`(method:69), `claimPath`(method:209), `claim`(method:74), `ClaimPath`(class:40)

### `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath::claim`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt` — `claimPath`(method:209), `claim`(method:74), `ClaimPath`(class:40), `claim`(method:106)

### `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath::parent`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt` — `claimPath`(method:209), `claim`(method:74), `ClaimPath`(class:40), `claim`(method:106)

### `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath::head`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt` — `claimPath`(method:209), `claim`(method:74), `ClaimPath`(class:40), `claim`(method:106)

### `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath::tail`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt` — `claimPath`(method:209), `claim`(method:74), `ClaimPath`(class:40), `claim`(method:106)

### `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath::component1`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt` — `claimPath`(method:209), `claim`(method:74), `ClaimPath`(class:40), `claim`(method:106)

### `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath::component2`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt` — `claimPath`(method:209), `claim`(method:74), `ClaimPath`(class:40), `claim`(method:106)

### `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathElement::AllArrayElements::toString`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt` — `AllArrayElements`(class:121), `allArrayElements`(method:64), `Claim`(class:146), `claim`(method:74)

### `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathElement::ArrayElement::toString`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt` — `ArrayElement`(class:130), `arrayElement`(method:69), `Claim`(class:146), `claim`(method:74)

### `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathElement::Claim::toString`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt` — `Claim`(class:146), `claim`(method:74), `claim`(method:106), `claimPathElement`(method:201)

### `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathElement::contains`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt` — `Claim`(class:146), `claim`(method:74), `claim`(method:106), `claimPathElement`(method:201)

### `ClaimPathElement::fold`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt` — `claimPathElement`(method:201), `ClaimPathElement`(interface:116), `Claim`(class:146), `claim`(method:74)

### `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathSerializer::claimPathElement`

- `ClaimPathSerializer` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:200) — 1 caller; tests: `vpapp/src/test/kotlin/bench/ClaimBindingTests.kt`
- `claimPathElement` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:201) — 1 caller in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt`; ⚠️ no covering tests found
- `claimPath` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:209) — 1 caller in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt`; ⚠️ no covering tests found
- `ClaimPathElement` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:116) — 9 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt`; tests: `vpapp/src/test/kotlin/b

### `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathSerializer::claimPath`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt` — `claimPath`(method:209), `claim`(method:74), `ClaimPath`(class:40), `claim`(method:106)

### `ClaimPath::toJson`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt` — `claimPath`(method:209), `ClaimPath`(class:40), `toJson`(method:218), `toJson`(method:220)

### `ClaimPathElement::toJson`

- `ClaimPathElement` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:116) — 9 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt`; tests: `vpapp/src/test/kotlin/bench/ClaimBindingTests.kt`, `vpapp/src/test/kotlin/bench/ModelFixtures.kt`, `vpapp/src/test/kotlin/bench/SerializerFactoryTest.kt`
- `toJson` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:218) — 1 caller in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt`; tests (via callers): `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcherTest.kt`
- `serialize` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:231) — 3 callers; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcherTest.kt`

### `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathSerializer::serialize`

- `ClaimPathSerializer` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:200) — 1 caller; tests: `vpapp/src/test/kotlin/bench/ClaimBindingTests.kt`
- `serialize` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:231) — 3 callers; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcherTest.kt`
- `ClaimPathSerializer` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:200
- `serialize` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:231

### `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathSerializer::deserialize`

- `ClaimPathSerializer` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:200) — 1 caller; tests: `vpapp/src/test/kotlin/bench/ClaimBindingTests.kt`
- `ClaimPathSerializer` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:200
- `deserialize` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:239

### `eu.europa.ec.eudi.openid4vp.dcql::Credentials::toString`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt` — `toString`(method:60), `toString`(method:125), `Credentials`(class:48), `DCQL`(class:27)

### `eu.europa.ec.eudi.openid4vp.dcql::Credentials::invoke`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt` — `invoke`(method:63), `invoke`(method:128), `Credentials`(class:48), `DCQL`(class:27)

### `List::ensureUniqueIds`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt` — `ensureUniqueIds`(method:67), `ensureUniqueIds`(method:310), `ensureUniqueIds`(method:358), `ensureUniqueIds`(method:427)

### `eu.europa.ec.eudi.openid4vp.dcql::CredentialSets::ensureKnownIds`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt` — `ensureKnownIds`(method:96), `CredentialSets`(class:79), `DCQL`(class:27), `CredentialSetQuery`(class:372)

### `eu.europa.ec.eudi.openid4vp.dcql::CredentialSets::toString`

- `CredentialSets` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:79) — 6 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt`, `vpapp/src/main/kotlin/BenchBindings9.kt`; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLParseTest.kt`, `vpapp/src/test/kotlin/bench/P1PresentationContractsTest.kt`, `vpapp/src/test/kotlin/bench/SerializerFactoryTest.kt`
- `CredentialSets` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:79

### `eu.europa.ec.eudi.openid4vp.dcql::CredentialSets::invoke`

- `CredentialSets` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:79) — 6 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt`, `vpapp/src/main/kotlin/BenchBindings9.kt`; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLParseTest.kt`, `vpapp/src/test/kotlin/bench/P1PresentationContractsTest.kt`, `vpapp/src/test/kotlin/bench/SerializerFactoryTest.kt`
- `CredentialSets` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:79

### `eu.europa.ec.eudi.openid4vp.dcql::TrustedAuthorityType::toString`

- `TrustedAuthorityType` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:134) — 9 callers in `vpapp/src/main/kotlin/BenchBindings9.kt`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt`; tests: `vpapp/src/test/kotlin/bench/ModelFixtures.kt`, `vpapp/src/test/kotlin/bench/SerializerFactoryTest.kt`, `vpapp/src/test/kotlin/bench/P1PresentationContractsTest.kt`, `vpapp/src/test/kotlin/bench/PresentationOperationsTest.kt`
- `TrustedAuthorityType` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:134

### `eu.europa.ec.eudi.openid4vp.dcql::TrustedAuthority::authorityKeyIdentifiers`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt` — `TrustedAuthority`(class:152), `authorityKeyIdentifiers`(method:164), `TrustedAuthorityType`(class:134), `DCQL`(class:27)

### `eu.europa.ec.eudi.openid4vp.dcql::TrustedAuthority::trustedLists`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt` — `trustedLists`(method:167), `TrustedAuthority`(class:152), `DCQL`(class:27), `TrustedAuthorityType`(class:134)

### `eu.europa.ec.eudi.openid4vp.dcql::TrustedAuthority::federatedEntities`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt` — `federatedEntities`(method:170), `TrustedAuthority`(class:152), `DCQL`(class:27), `TrustedAuthorityType`(class:134)

### `eu.europa.ec.eudi.openid4vp.dcql::QueryId::toString`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt` — `QueryId`(class:178), `toString`(method:187), `DCQL`(class:27), `eu.europa.ec.eudi.openid4vp.dcql`(namespace:16)

### `eu.europa.ec.eudi.openid4vp.dcql::CredentialQuery::sdJwtVc`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt` — `sdJwtVc`(method:257), `CredentialQuery`(class:193), `sdJwtVc`(method:461), `DCQL`(class:27)

### `eu.europa.ec.eudi.openid4vp.dcql::CredentialQuery::mdoc`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt` — `mdoc`(method:279), `CredentialQuery`(class:193), `mdoc`(method:467), `mdoc`(method:474)

### `List::ensureValid`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt` — `ensureValid`(method:301), `ensureValid`(method:318), `ensureValid`(method:347), `ensureValid`(method:418)

### `eu.europa.ec.eudi.openid4vp.dcql::ClaimSet::ensureKnownClaimIds`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt` — `ClaimSet`(class:331), `ensureKnownClaimIds`(method:340), `DCQL`(class:27), `toString`(method:344)

### `eu.europa.ec.eudi.openid4vp.dcql::ClaimSet::toString`

- `ClaimSet` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:331) — 6 callers in `vpapp/src/main/kotlin/BenchBindings9.kt`; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLParseTest.kt`, `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLRulesTest.kt`, `vpapp/src/test/kotlin/bench/P1PresentationContractsTest.kt`, `vpapp/src/test/kotlin/bench/PresentationOperationsTest.kt` +1
- `ClaimSet` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:331

### `List::ensureNotEmpty`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt` — `ensureNotEmpty`(method:352), `ensureNotEmpty`(method:423), `ensureValid`(method:301), `ensureValid`(method:318)

### `eu.europa.ec.eudi.openid4vp.dcql::CredentialQueryIds::unknownIds`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt` — `unknownIds`(method:413), `CredentialQueryIds`(class:404), `DCQL`(class:27), `ensureKnownIds`(method:96)

### `eu.europa.ec.eudi.openid4vp.dcql::CredentialQueryIds::toString`

- `CredentialQueryIds` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:404) — 9 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt`, `vpapp/src/main/kotlin/BenchBindings0.kt`, `vpapp/src/main/kotlin/BenchBindings9.kt`; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLParseTest.kt`, `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluatorTest.kt`, `vpapp/src/test/kotlin/bench/P1PresentationContractsTest.kt`, `vpapp/src/test/kotlin/bench/PresentationOperationsTest.kt` +1
- `CredentialQueryIds` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:404

### `eu.europa.ec.eudi.openid4vp.dcql::ClaimId::toString`

- `ClaimId` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:436) — 9 callers in `vpapp/src/main/kotlin/BenchBindings9.kt`; tests: `vpapp/src/test/kotlin/bench/ModelFixtures.kt`, `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLParseTest.kt`, `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLRulesTest.kt`, `vpapp/src/test/kotlin/bench/P1PresentationContractsTest.kt` +2
- `ClaimId` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:436

### `eu.europa.ec.eudi.openid4vp.dcql::ClaimsQuery::sdJwtVc`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt` — `sdJwtVc`(method:461), `ClaimsQuery`(class:448), `sdJwtVc`(method:257), `DCQL`(class:27)

### `eu.europa.ec.eudi.openid4vp.dcql::ClaimsQuery::mdoc`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt` — `mdoc`(method:467), `mdoc`(method:474), `ClaimsQuery`(class:448), `mdoc`(method:279)

### `eu.europa.ec.eudi.openid4vp.dcql::ClaimsQuery::ensureMsoMdoc`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt` — `ensureMsoMdoc`(method:482), `mdoc`(method:467), `mdoc`(method:474), `ClaimsQuery`(class:448)

### `eu.europa.ec.eudi.openid4vp.dcql::ClaimsQuery::ensureNotMsoMdoc`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt` — `ensureNotMsoMdoc`(method:491), `mdoc`(method:467), `mdoc`(method:474), `ClaimsQuery`(class:448)

### `JsonArray::ensureContainsOnlyPrimitives`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt` — `ensureContainsOnlyPrimitives`(method:497), `ClaimsQuery`(class:448), `sdJwtVc`(method:461), `mdoc`(method:467)

### `eu.europa.ec.eudi.openid4vp.dcql::MsoMdocDocType::toString`

- `MsoMdocDocType` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:537) — 12 callers in `vpapp/src/main/kotlin/BenchBindings9.kt`; tests: `vpapp/src/test/kotlin/bench/ModelFixtures.kt`, `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLParseTest.kt`, `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLRulesTest.kt`, `vpapp/src/test/kotlin/bench/P1PresentationContractsTest.kt` +2
- `MsoMdocDocType` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:537

### `eu.europa.ec.eudi.openid4vp.dcql::DCQLId::ensureValid`

- `ensureValid` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:301) — 3 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt`; tests (via callers): `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt`, `vpapp/src/test/kotlin/bench/SerializerFactoryTest.kt`, `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLParseTest.kt`, `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLRulesTest.kt`
- `ensureValid` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:301

### `eu.europa.ec.eudi.openid4vp.internal::AbsoluteDIDUrl::toString`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/DID.kt` — `toString`(method:25), `AbsoluteDIDUrl`(class:21), `didPart`(method:27), `parse`(method:35)

### `eu.europa.ec.eudi.openid4vp.internal::AbsoluteDIDUrl::didPart`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/DID.kt` — `didPart`(method:27), `AbsoluteDIDUrl`(class:21), `parse`(method:35), `toString`(method:25)

### `eu.europa.ec.eudi.openid4vp.internal::AbsoluteDIDUrl::parse`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/DID.kt` — `parse`(method:35), `AbsoluteDIDUrl`(class:21), `parse`(method:53), `isNotDID`(function:37)

### `eu.europa.ec.eudi.openid4vp.internal::DID::toString`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/DID.kt` — `parse`(method:35), `DID`(class:46), `toString`(method:50), `toString`(method:25)

### `eu.europa.ec.eudi.openid4vp.internal::DID::parse`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/DID.kt` — `parse`(method:53), `parse`(method:35), `DID`(class:46), `toString`(method:50)

### `eu.europa.ec.eudi.openid4vp.internal::JWSAlgorithmSerializer::serialize`

- `JWSAlgorithmSerializer` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/JWSAlgorithmSerializer.kt:26) — 1 caller in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt`; ⚠️ no covering tests found
- `JWSAlgorithmSerializer` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/JWSAlgorithmSerializer.kt:26

### `eu.europa.ec.eudi.openid4vp.internal::JWSAlgorithmSerializer::deserialize`

- `JWSAlgorithmSerializer` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/JWSAlgorithmSerializer.kt:26) — 1 caller in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt`; ⚠️ no covering tests found
- `JWSAlgorithmSerializer` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/JWSAlgorithmSerializer.kt:26

### `JsonObject::requiredString`

- `requiredString` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/Json.kt:27) — 1 caller in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt`; tests (via callers): `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/SignedRequestOps.kt`
- `requiredString` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/Json.kt:27

### `JsonObject::requiredStringArray`

- `requiredStringArray` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/Json.kt:34) — 1 caller in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt`; ⚠️ no covering tests found
- `requiredStringArray` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/Json.kt:34

### `JsonObject::optionalStringArray`

- `optionalStringArray` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/Json.kt:43) — 1 caller in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt`; ⚠️ no covering tests found
- `optionalStringArray` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/Json.kt:43

### `Map::toJsonObject`

**`openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/Json.kt`** — toJsonObject(method)

### `eu.europa.ec.eudi.openid4vp.internal::Base64UrlNoPadding::toString`

- `Base64UrlNoPadding` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt:38) — 3 callers; tests: `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt`, `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/SignedRequestOps.kt`
- `invoke` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt:46) — 1 caller; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/SignedRequestOps.kt`
- `Base64UrlNoPadding` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt:38

### `eu.europa.ec.eudi.openid4vp.internal::Base64UrlNoPadding::invoke`

- `Base64UrlNoPadding` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt:38) — 3 callers; tests: `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt`, `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/SignedRequestOps.kt`
- `invoke` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt:46) — 1 caller; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/SignedRequestOps.kt`
- `Base64UrlNoPadding` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt:38

### `eu.europa.ec.eudi.openid4vp.internal::JwsJson::fromCompact`

homegraph explore exit 0; corresponding source file: `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt`.

### `JwsJson::flatten`

homegraph explore exit 0; corresponding source file: `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt`.

### `eu.europa.ec.eudi.openid4vp.internal::JwsJsonSerializer::selectDeserializer`

homegraph explore exit 0; corresponding source file: `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt`.

### `eu.europa.ec.eudi.openid4vp.internal::Base64UrlNoPaddingSerializer::deserialize`

- `deserialize` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt:148
- `internal` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt:16  `package eu.

### `eu.europa.ec.eudi.openid4vp.internal::Base64UrlNoPaddingSerializer::serialize`

homegraph explore exit 0; corresponding source file: `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt`.

### `Base64UrlNoPadding::decodeAs`

homegraph explore exit 0; corresponding source file: `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt`.

### `JwsJson::decodePayloadAs`

homegraph explore exit 0; corresponding source file: `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt`.

### `Result::mapError`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt` — `mapError`(method:24), `eu.europa.ec.eudi.openid4vp.internal`(namespace:16), `ensure`(function:27), `ensureNotNull`(function:38)

### `X509Certificate::sanOfUniformResourceIdentifier`

- `san` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/X509SubjectAlternativeName.kt:25) — 2 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/X509SubjectAlternativeName.kt`; ⚠️ no covering tests found
- `sanOfUniformResourceIdentifier` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/X509SubjectAlternativeName.kt:21
- `san` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/X509SubjectAlternativeName.kt:25

### `X509Certificate::sanOfDNSName`

- `sanOfDNSName` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/X509SubjectAlternativeName.kt:23) — 1 caller in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt`; ⚠️ no covering tests found
- `san` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/X509SubjectAlternativeName.kt:25) — 2 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/X509SubjectAlternativeName.kt`; ⚠️ no covering tests 

### `X509Certificate::san`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/X509SubjectAlternativeName.kt` — `san`(method:25), `sanOfDNSName`(method:23), `sanOfUniformResourceIdentifier`(method:21), `eu.europa.ec.eudi.openid4vp.internal`(namespace:16)

### `X509SubjectAlternativeNameType::asInt`

- `asInt` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/X509SubjectAlternativeName.kt:43) — 1 caller in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/X509SubjectAlternativeName.kt`; ⚠️ no covering tests found
- `san` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/X509SubjectAlternativeName.kt:25) — 2 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/X509SubjectAlternativeName.kt`; ⚠️ no covering tests found
- `asInt` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/X509SubjectAlternativeName.kt:43

### `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationRequestErrorCode::fromError`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationRequestErrorCode.kt` — `fromError`(method:104), `AuthorizationRequestErrorCode`(enum:24), `eu.europa.ec.eudi.openid4vp.internal.response`(namespace:16), `AuthorizationRequestErrorCode.kt`(file:1)

### `AuthorizationResponsePayload::asDispatchingMap`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt` — `asDispatchingMap`(method:92), `AuthorizationResponsePayload`(interface:30), `AuthorizationResponse`(interface:157), `responseWith`(method:264)

### `AuthorizationResponsePayload::asJsonObject`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt` — `asJsonObject`(method:123), `AuthorizationResponsePayload`(interface:30), `AuthorizationResponse`(interface:157), `responseWith`(method:264)

### `ResolvedRequestObject::responseWith`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt` — `responseWith`(method:264), `responseWith`(method:297), `responsePayload`(method:272), `eu.europa.ec.eudi.openid4vp.internal.response`(namespace:16)

### `ResolvedRequestObject::responsePayload`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt` — `responsePayload`(method:272), `AuthorizationResponsePayload`(interface:30), `responseWith`(method:264), `responseWith`(method:297)

### `eu.europa.ec.eudi.openid4vp.internal.response::DefaultDCApiResponseBuilder::assembleResponse`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDCApiResponseBuilder.kt` — `assembleResponse`(method:27), `DefaultDCApiResponseBuilder`(class:26), `doAssemble`(method:49), `assembleErrorResponse`(method:43)

### `eu.europa.ec.eudi.openid4vp.internal.response::DefaultDCApiResponseBuilder::assembleErrorResponse`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDCApiResponseBuilder.kt` — `assembleErrorResponse`(method:43), `DefaultDCApiResponseBuilder`(class:26), `assembleResponse`(method:27), `doAssemble`(method:49)

### `eu.europa.ec.eudi.openid4vp.internal.response::DefaultDCApiResponseBuilder::doAssemble`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDCApiResponseBuilder.kt` — `doAssemble`(method:49), `DefaultDCApiResponseBuilder`(class:26), `encryptData`(method:66), `assembleResponse`(method:27)

### `AuthorizationResponse::encryptData`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDCApiResponseBuilder.kt` — `encryptData`(method:66), `DefaultDCApiResponseBuilder`(class:26), `doAssemble`(method:49), `assembleResponse`(method:27)

### `eu.europa.ec.eudi.openid4vp.internal.response::DefaultDispatcherOverHttp::post`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt` — `DefaultDispatcherOverHttp`(class:36), `post`(method:40), `post`(method:49), `doPost`(method:58)

### `eu.europa.ec.eudi.openid4vp.internal.response::DefaultDispatcherOverHttp::doPost`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt` — `DefaultDispatcherOverHttp`(class:36), `doPost`(method:58), `post`(method:40), `post`(method:49)

### `eu.europa.ec.eudi.openid4vp.internal.response::DefaultDispatcherOverHttp::formParameters`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt` — `DefaultDispatcherOverHttp`(class:36), `formParameters`(method:63), `post`(method:40), `post`(method:49)

### `eu.europa.ec.eudi.openid4vp.internal.response::DefaultDispatcherOverHttp::submitForm`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt` — `DefaultDispatcherOverHttp`(class:36), `submitForm`(method:83), `post`(method:40), `post`(method:49)

### `HttpResponse::parseRedirectUri`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt` — `parseRedirectUri`(method:106), `DefaultDispatcherOverHttp`(class:36), `submitForm`(method:83), `post`(method:40)

### `eu.europa.ec.eudi.openid4vp.internal.response::DefaultDispatcherOverHttp::encodeRedirectURI`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt` — `DefaultDispatcherOverHttp`(class:36), `post`(method:40), `post`(method:49), `doPost`(method:58)

### `Query::encodeRedirectURI`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt` — `encodeRedirectURI`(method:195), `encodeRedirectURI`(method:202), `encodeRedirectURI`(method:212), `encodeRedirectURI`(method:219)

### `QueryJwt::encodeRedirectURI`

- `parametersOf` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:180) — 3 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt`; tests (via callers): `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt`
- `encodeRedirectURI` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:202

### `Parameters::toFragment`

- `toFragment` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:209) — 2 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt`; tests (via callers): `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt`
- `encodeRedirectURI` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:212) — 2 callers; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt`
- `toFragment` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:209

### `Fragment::encodeRedirectURI`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt` — `encodeRedirectURI`(method:212), `encodeRedirectURI`(method:219), `encodeRedirectURI`(method:195), `encodeRedirectURI`(method:202)

### `FragmentJwt::encodeRedirectURI`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt` — `encodeRedirectURI`(method:219), `encodeRedirectURI`(method:212), `encodeRedirectURI`(method:195), `encodeRedirectURI`(method:202)

### `eu.europa.ec.eudi.openid4vp.internal.response::DirectPostForm::parametersOf`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt` — `parametersOf`(method:231), `parametersOf`(method:257), `parametersOf`(function:180), `DirectPostForm`(class:230)

### `VerifiablePresentations::asJsonObject`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt` — `asJsonObject`(method:239), `eu.europa.ec.eudi.openid4vp.internal.response`(namespace:16), `asParam`(method:254), `DefaultDispatcherOverHttp`(class:36)

### `VerifiablePresentations::asParam`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt` — `asParam`(method:254), `parametersOf`(function:180), `parametersOf`(method:231), `parametersOf`(method:257)

### `eu.europa.ec.eudi.openid4vp.internal.response::DirectPostJwtForm::parametersOf`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt` — `parametersOf`(method:257), `parametersOf`(method:231), `parametersOf`(function:180), `DirectPostJwtForm`(class:256)

### `eu.europa.ec.eudi.openid4vp.internal.response::FormData::bytes`

- `FormData` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:266) — 1 caller in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt`; ⚠️ no covering tests found
- `submitForm` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:83) — 2 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt`; ⚠️ no covering tests found
- `FormData` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:266

### `AuthorizationRequestError::responseWith`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ErrorResponse.kt` — `responseWith`(method:24), `responseWith`(function:39), `eu.europa.ec.eudi.openid4vp.internal.response`(namespace:16)

### `ResponseEncryptionSpecification::encrypt`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt` — `createEncrypter`(method:124), `createEncrypterOrNull`(method:131), `encrypt`(method:42), `canBeUsed`(method:143)

### `eu.europa.ec.eudi.openid4vp.internal.response::JwtPayloadFactory::encryptedJwtClaimSet`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt` — `JwtPayloadFactory`(class:86), `encryptedJwtClaimSet`(method:92), `VP_TOKEN_CLAIM`(constant:87), `STATE_CLAIM`(constant:88)

### `JsonObjectBuilder::payloadClaims`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt` — `payloadClaims`(method:97), `JwtPayloadFactory`(class:86), `encryptedJwtClaimSet`(method:92), `ERROR_CLAIM`(constant:89)

### `JsonObject::asJWTClaimSet`

- `asJWTClaimSet` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:117) — 1 caller in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt`; ⚠️ no covering tests found
- `encryptedJwtClaimSet` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:92) — 1 caller in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt`; tests (via callers): `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcherTest.kt`
- `asJWTClaimSet` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:117

### `eu.europa.ec.eudi.openid4vp.internal.response::EncrypterFactory::createEncrypter`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt` — `createEncrypter`(method:124), `EncrypterFactory`(class:123), `createEncrypterOrNull`(method:131), `encrypt`(method:42)

### `eu.europa.ec.eudi.openid4vp.internal.response::EncrypterFactory::createEncrypterOrNull`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt` — `EncrypterFactory`(class:123), `createEncrypterOrNull`(method:131), `createEncrypter`(method:124), `canBeUsed`(method:143)

### `eu.europa.ec.eudi.openid4vp.internal.response::EncrypterFactory::canBeUsed`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt` — `canBeUsed`(method:143), `EncrypterFactory`(class:123), `familyOf`(method:157), `createEncrypter`(method:124)

### `eu.europa.ec.eudi.openid4vp.internal.response::EncrypterFactory::familyOf`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt` — `familyOf`(method:157), `EncrypterFactory`(class:123), `createEncrypterOrNull`(method:131), `canBeUsed`(method:143)

### `eu.europa.ec.eudi.openid4vp::ClientIdPrefix`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt` — `ClientIdPrefix`(enum:71), `permitsSignedRequestObjects`(method:131), `make`(method:138), `eu.europa.ec.eudi.openid4vp`(namespace:18)

### `eu.europa.ec.eudi.openid4vp.internal::X509SubjectAlternativeNameType`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/X509SubjectAlternativeName.kt` — `X509SubjectAlternativeNameType`(enum:37), `asInt`(method:43), `eu.europa.ec.eudi.openid4vp.internal`(namespace:16), `sanOfUniformResourceIdentifier`(method:21)

### `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationRequestErrorCode`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationRequestErrorCode.kt` — `AuthorizationRequestErrorCode`(enum:24), `fromError`(method:104), `eu.europa.ec.eudi.openid4vp.internal.response`(namespace:16), `AuthorizationRequestErrorCode.kt`(file:1)

## Per-component relationships

- `eu.europa.ec.eudi.openid4vp::Format` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::Format` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::Consensus::NegativeConsensus` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::Consensus::NegativeConsensus` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::Consensus::PositiveConsensus` callers exit 0: vpapp/src/main/kotlin/BenchBindings5.kt:6
- `eu.europa.ec.eudi.openid4vp::Consensus::PositiveConsensus` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::DispatchOutcome::RedirectURI` callers exit 0: vpapp/src/main/kotlin/BenchBindings5.kt:6
- `eu.europa.ec.eudi.openid4vp::DispatchOutcome::RedirectURI` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::DispatchOutcome::VerifierResponse::Accepted` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:83; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:250; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:327; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:366; vpapp/src/main/kotlin/BenchBindings5.kt:6; vpapp/src/test/kotlin/bench/P1PresentationProtocolTest.kt:144
- `eu.europa.ec.eudi.openid4vp::DispatchOutcome::VerifierResponse::Accepted` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::DispatchOutcome::VerifierResponse::Rejected` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:83; vpapp/src/main/kotlin/BenchBindings5.kt:6; vpapp/src/test/kotlin/bench/P1PresentationProtocolTest.kt:144
- `eu.europa.ec.eudi.openid4vp::DispatchOutcome::VerifierResponse::Rejected` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::OpenId4VPSpec` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:16; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt:16; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ValidatedClientMetaData.kt:16; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLParseTest.kt:16; vpapp/src/main/kotlin/BenchBindings9.kt:2; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:139; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:141; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:146; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:219; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:222; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:268; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:166
- `eu.europa.ec.eudi.openid4vp::OpenId4VPSpec` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::ETSI119472Part2` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::ETSI119472Part2` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt:45; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:182; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt:34; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDCApiResponseBuilder.kt:26; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:36
- `eu.europa.ec.eudi.openid4vp::ETSI119475` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::ETSI119475` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt:45; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:182; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt:34; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDCApiResponseBuilder.kt:26; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:36
- `eu.europa.ec.eudi.openid4vp::RFC8414` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::RFC8414` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt:45; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:182; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt:34; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDCApiResponseBuilder.kt:26; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:36
- `eu.europa.ec.eudi.openid4vp::RFC7519` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::RFC7519` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt:45; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:182; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt:34; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDCApiResponseBuilder.kt:26; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:36
- `eu.europa.ec.eudi.openid4vp::Scope` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:46; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:34; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:83; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:165
- `eu.europa.ec.eudi.openid4vp::Scope` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:34; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:61
- `eu.europa.ec.eudi.openid4vp::VerifierId` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:38; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:573
- `eu.europa.ec.eudi.openid4vp::VerifierId` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::ResponseMode::Query` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::ResponseMode::Query` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::ResponseMode::QueryJwt` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::ResponseMode::QueryJwt` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::ResponseMode::Fragment` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::ResponseMode::Fragment` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::ResponseMode::FragmentJwt` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::ResponseMode::FragmentJwt` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::ResponseMode::DirectPost` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::ResponseMode::DirectPost` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::ResponseMode::DirectPostJwt` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::ResponseMode::DirectPostJwt` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::ResponseMode::DCApi` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::ResponseMode::DCApi` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:27; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt:125; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt:28; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:21
- `eu.europa.ec.eudi.openid4vp::ResponseMode::DCApiJwt` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:297
- `eu.europa.ec.eudi.openid4vp::ResponseMode::DCApiJwt` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::VerifiablePresentation::Generic` callers exit 0: vpapp/src/main/kotlin/BenchBindings7.kt:16
- `eu.europa.ec.eudi.openid4vp::VerifiablePresentation::Generic` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::VerifiablePresentation::JsonObj` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:139
- `eu.europa.ec.eudi.openid4vp::VerifiablePresentation::JsonObj` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::VerifiablePresentations` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:123; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:254
- `eu.europa.ec.eudi.openid4vp::VerifiablePresentations` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::ResponseEncryptionSpecification` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDCApiResponseBuilder.kt:66; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:180; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcherTest.kt:332
- `eu.europa.ec.eudi.openid4vp::ResponseEncryptionSpecification` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:51; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:92; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:124
- `eu.europa.ec.eudi.openid4vp::EncryptionParameters::DiffieHellman` callers exit 0: vpapp/src/main/kotlin/BenchBindings7.kt:16
- `eu.europa.ec.eudi.openid4vp::EncryptionParameters::DiffieHellman` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::HashAlgorithm` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::HashAlgorithm` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/Json.kt:43; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:21
- `eu.europa.ec.eudi.openid4vp::TransactionDataType` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::TransactionDataType` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::CoseAlgorithm` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::CoseAlgorithm` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::VpFormatsSupported` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:146; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:301; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:46; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:123; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:123
- `eu.europa.ec.eudi.openid4vp::VpFormatsSupported` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:308
- `eu.europa.ec.eudi.openid4vp::VpFormatsSupported::SdJwtVc` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::VpFormatsSupported::SdJwtVc` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::VpFormatsSupported::MsoMdoc` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::VpFormatsSupported::MsoMdoc` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:209
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:116
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathElement::AllArrayElements` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathElement::AllArrayElements` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathElement::ArrayElement` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathElement::ArrayElement` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathElement::Claim` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:209
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathElement::Claim` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:116
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathSerializer` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:209
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathSerializer` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:116
- `eu.europa.ec.eudi.openid4vp.dcql::DCQL` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:178; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:436
- `eu.europa.ec.eudi.openid4vp.dcql::DCQL` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:573
- `eu.europa.ec.eudi.openid4vp.dcql::Credentials` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::Credentials` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::CredentialSets` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:27
- `eu.europa.ec.eudi.openid4vp.dcql::CredentialSets` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:185; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:413
- `eu.europa.ec.eudi.openid4vp.dcql::TrustedAuthorityType` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::TrustedAuthorityType` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::TrustedAuthority` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::TrustedAuthority` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::QueryId` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::QueryId` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::CredentialQuery` callers exit 0: openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLParseTest.kt:164; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLParseTest.kt:233; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLParseTest.kt:599; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLRulesTest.kt:51; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLRulesTest.kt:81; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponseBuilderTest.kt:105; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:98; vpapp/src/test/kotlin/bench/P1PresentationContractsTest.kt:21; vpapp/src/test/kotlin/bench/P1PresentationContractsTest.kt:162; vpapp/src/test/kotlin/bench/PresentationOperationsTest.kt:244
- `eu.europa.ec.eudi.openid4vp.dcql::CredentialQuery` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:193; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:308
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimSet` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:318
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimSet` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::CredentialSetQuery` callers exit 0: openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLParseTest.kt:233; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLParseTest.kt:394; vpapp/src/main/kotlin/BenchBindings9.kt:11; vpapp/src/test/kotlin/bench/P1PresentationContractsTest.kt:162; vpapp/src/test/kotlin/bench/PresentationOperationsTest.kt:143; vpapp/src/test/kotlin/bench/SerializerFactoryTest.kt:51
- `eu.europa.ec.eudi.openid4vp.dcql::CredentialSetQuery` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::CredentialQueryIds` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:96; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:203
- `eu.europa.ec.eudi.openid4vp.dcql::CredentialQueryIds` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:425
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimId` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimId` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimsQuery` callers exit 0: openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLParseTest.kt:164; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLParseTest.kt:233; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLParseTest.kt:599; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLRulesTest.kt:81
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimsQuery` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:448
- `eu.europa.ec.eudi.openid4vp.dcql::DCQLMetaSdJwtVcExtensions` callers exit 0: openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLParseTest.kt:164; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLParseTest.kt:233; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLParseTest.kt:599; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLRulesTest.kt:51; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLRulesTest.kt:81; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponseBuilderTest.kt:105; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:98; vpapp/src/main/kotlin/BenchBindings9.kt:11; vpapp/src/test/kotlin/bench/P1PresentationContractsTest.kt:21; vpapp/src/test/kotlin/bench/P1PresentationContractsTest.kt:162; vpapp/src/test/kotlin/bench/PresentationOperationsTest.kt:143; vpapp/src/test/kotlin/bench/PresentationOperationsTest.kt:244
- `eu.europa.ec.eudi.openid4vp.dcql::DCQLMetaSdJwtVcExtensions` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::MsoMdocDocType` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::MsoMdocDocType` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::DCQLMetaMsoMdocExtensions` callers exit 0: openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLParseTest.kt:120; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLParseTest.kt:164; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLParseTest.kt:394; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLRulesTest.kt:51; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLRulesTest.kt:65; vpapp/src/main/kotlin/BenchBindings9.kt:11; vpapp/src/test/kotlin/bench/P1PresentationContractsTest.kt:21; vpapp/src/test/kotlin/bench/PresentationOperationsTest.kt:143; vpapp/src/test/kotlin/bench/PresentationOperationsTest.kt:244; vpapp/src/test/kotlin/bench/SerializerFactoryTest.kt:51
- `eu.europa.ec.eudi.openid4vp.dcql::DCQLMetaMsoMdocExtensions` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::DCQLId` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:178; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:436
- `eu.europa.ec.eudi.openid4vp.dcql::DCQLId` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:573
- `eu.europa.ec.eudi.openid4vp.internal::AbsoluteDIDUrl` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:364; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:342; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:366
- `eu.europa.ec.eudi.openid4vp.internal::AbsoluteDIDUrl` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal::DID` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:364
- `eu.europa.ec.eudi.openid4vp.internal::DID` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/DID.kt:35
- `eu.europa.ec.eudi.openid4vp.internal::JWSAlgorithmSerializer` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal::JWSAlgorithmSerializer` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal::RFC7515Spec` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt:101; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt:137
- `eu.europa.ec.eudi.openid4vp.internal::RFC7515Spec` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal::Base64UrlNoPadding` callers exit 0: openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/Example.kt:16; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/TransactionDataTest.kt.kt:16
- `eu.europa.ec.eudi.openid4vp.internal::Base64UrlNoPadding` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal::Signature` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal::Signature` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal::JwsJson::General` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal::JwsJson::General` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal::JwsJson::Flattened` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal::JwsJson::Flattened` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal::JwsJsonSerializer` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal::JwsJsonSerializer` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal::Base64UrlNoPaddingSerializer` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal::Base64UrlNoPaddingSerializer` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponsePayload::Success` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponsePayload::Success` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponsePayload::NoConsensusResponseData` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponsePayload::NoConsensusResponseData` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponsePayload::InvalidRequest` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponsePayload::InvalidRequest` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponse::DirectPost` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponse::DirectPost` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponse::DirectPostJwt` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponse::DirectPostJwt` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponse::Query` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponse::Query` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponse::QueryJwt` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponse::QueryJwt` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponse::Fragment` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponse::Fragment` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponse::FragmentJwt` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponse::FragmentJwt` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponse::DCApi` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:297
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponse::DCApi` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponse::DCApiJwt` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:297
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponse::DCApiJwt` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal.response::DefaultDCApiResponseBuilder` callers exit 0: openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:954; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:999; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:1068; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt:164
- `eu.europa.ec.eudi.openid4vp.internal.response::DefaultDCApiResponseBuilder` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:264; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDCApiResponseBuilder.kt:49
- `eu.europa.ec.eudi.openid4vp.internal.response::DefaultDispatcherOverHttp` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:83; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt:132; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ErrorDispatcher.kt:50
- `eu.europa.ec.eudi.openid4vp.internal.response::DefaultDispatcherOverHttp` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:264; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:58
- `eu.europa.ec.eudi.openid4vp.internal.response::DirectPostForm` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:180; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:212; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:219
- `eu.europa.ec.eudi.openid4vp.internal.response::DirectPostForm` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:92
- `eu.europa.ec.eudi.openid4vp.internal.response::DirectPostJwtForm` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:180
- `eu.europa.ec.eudi.openid4vp.internal.response::DirectPostJwtForm` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal.response::FormData` callers exit 0: vpapp/src/test/kotlin/bench/P1PresentationProtocolTest.kt:45; vpapp/src/test/kotlin/bench/P1PresentationProtocolTest.kt:144; vpapp/src/test/kotlin/bench/PresentationOperationsTest.kt:190
- `eu.europa.ec.eudi.openid4vp.internal.response::FormData` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal.response::JwtPayloadFactory` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:42
- `eu.europa.ec.eudi.openid4vp.internal.response::JwtPayloadFactory` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:117; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:97
- `eu.europa.ec.eudi.openid4vp.internal.response::EncrypterFactory` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:42
- `eu.europa.ec.eudi.openid4vp.internal.response::EncrypterFactory` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:131
- `eu.europa.ec.eudi.openid4vp::ErrorDispatcher` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::ErrorDispatcher` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::Consensus` callers exit 0: openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:294; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:405; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:443; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:679; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:831; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:1068; vpapp/src/test/kotlin/bench/PresentationOperationsTest.kt:190
- `eu.europa.ec.eudi.openid4vp::Consensus` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::DispatchOutcome` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:83; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:250; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:327; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:366; vpapp/src/test/kotlin/bench/P1PresentationProtocolTest.kt:144
- `eu.europa.ec.eudi.openid4vp::DispatchOutcome` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::DispatchOutcome::VerifierResponse` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::DispatchOutcome::VerifierResponse` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::DispatcherOverHttp` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::DispatcherOverHttp` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::DCApiResponseBuilder` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::DCApiResponseBuilder` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::ResponseMode` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::ResponseMode` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::VerifiablePresentation` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:123; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:254
- `eu.europa.ec.eudi.openid4vp::VerifiablePresentation` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::EncryptionParameters` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::EncryptionParameters` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathElement` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:209
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathElement` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:116
- `eu.europa.ec.eudi.openid4vp.dcql::MsoMdocClaimsQueryExtension` callers exit 0: vpapp/src/test/kotlin/bench/FixtureContracts.kt:1
- `eu.europa.ec.eudi.openid4vp.dcql::MsoMdocClaimsQueryExtension` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal::JwsJson` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal::JwsJson` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponsePayload` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponsePayload` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponsePayload::Failed` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponsePayload::Failed` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponse` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationResponse` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::VerifierId::parse::invalid` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:192
- `eu.europa.ec.eudi.openid4vp::VerifierId::parse::invalid` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::VerifierId::parse::preRegistered` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:192
- `eu.europa.ec.eudi.openid4vp::VerifierId::parse::preRegistered` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:162; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:71
- `eu.europa.ec.eudi.openid4vp::runCatchingCancellable` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:146; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:339; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:192; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/DID.kt:35; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/DID.kt:53; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt:46; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt:101; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/X509SubjectAlternativeName.kt:25; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt:78; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:111; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:359; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:466
- `eu.europa.ec.eudi.openid4vp::runCatchingCancellable` callees exit 0: vpapp/src/test/kotlin/bench/P1PresentationContractsTest.kt:203
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath::contains::comp` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:55
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath::contains::comp` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::metaAs` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::metaAs` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal::AbsoluteDIDUrl::parse::isNotDID` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/DID.kt:35
- `eu.europa.ec.eudi.openid4vp.internal::AbsoluteDIDUrl::parse::isNotDID` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/DID.kt:35
- `eu.europa.ec.eudi.openid4vp.internal::ensure` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:36; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:86; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:109; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:123; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:154; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:198; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt:96; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:111; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt:59; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:242; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:250; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:342
- `eu.europa.ec.eudi.openid4vp.internal::ensure` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal::ensureNotNull` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:36; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:231; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:257; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt:38; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:221; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:250; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:330; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:342; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:364; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:390; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:85; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:166
- `eu.europa.ec.eudi.openid4vp.internal::ensureNotNull` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal.response::parametersOf` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:63; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:195; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:202
- `eu.europa.ec.eudi.openid4vp.internal.response::parametersOf` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:42; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:257; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:231
- `eu.europa.ec.eudi.openid4vp.internal.response::responseWith` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ErrorResponse.kt:24
- `eu.europa.ec.eudi.openid4vp.internal.response::responseWith` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:222
- `eu.europa.ec.eudi.openid4vp.internal.response::jweHeader` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:42
- `eu.europa.ec.eudi.openid4vp.internal.response::jweHeader` callees exit 0: openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/Example.kt:203
- `eu.europa.ec.eudi.openid4vp::ErrorDispatcher::dispatchError` callers exit 0: openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponseDispatcherTest.kt:206; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponseDispatcherTest.kt:266; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponseDispatcherTest.kt:338; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponseDispatcherTest.kt:378; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponseDispatcherTest.kt:430; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponseDispatcherTest.kt:469; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:480
- `eu.europa.ec.eudi.openid4vp::ErrorDispatcher::dispatchError` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ErrorDispatcher.kt:50; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ErrorDispatcher.kt:70
- `eu.europa.ec.eudi.openid4vp::ErrorDispatcher::post` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ErrorDispatcher.kt:23; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponseDispatcherTest.kt:111; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponseDispatcherTest.kt:206; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponseDispatcherTest.kt:266
- `eu.europa.ec.eudi.openid4vp::ErrorDispatcher::post` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:40; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:49
- `eu.europa.ec.eudi.openid4vp::ErrorDispatcher::encodeRedirectURI` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ErrorDispatcher.kt:23
- `eu.europa.ec.eudi.openid4vp::ErrorDispatcher::encodeRedirectURI` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:148; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:157; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:166
- `eu.europa.ec.eudi.openid4vp::Format::toString` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::Format::toString` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::Consensus::NegativeConsensus::readResolve` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::Consensus::NegativeConsensus::readResolve` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::DispatcherOverHttp::dispatch` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::DispatcherOverHttp::dispatch` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::DispatcherOverHttp::post` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt:105
- `eu.europa.ec.eudi.openid4vp::DispatcherOverHttp::post` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:40; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:49
- `eu.europa.ec.eudi.openid4vp::DispatcherOverHttp::encodeRedirectURI` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt:105
- `eu.europa.ec.eudi.openid4vp::DispatcherOverHttp::encodeRedirectURI` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:148; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:157; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:166
- `eu.europa.ec.eudi.openid4vp::DCApiResponseBuilder::assembleResponse` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::DCApiResponseBuilder::assembleResponse` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDCApiResponseBuilder.kt:27
- `eu.europa.ec.eudi.openid4vp::DCApiResponseBuilder::assembleErrorResponse` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::DCApiResponseBuilder::assembleErrorResponse` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDCApiResponseBuilder.kt:43
- `eu.europa.ec.eudi.openid4vp::Scope::items` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:46; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:34; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:83; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:165
- `eu.europa.ec.eudi.openid4vp::Scope::items` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:34; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:61
- `eu.europa.ec.eudi.openid4vp::Scope::plus` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:53
- `eu.europa.ec.eudi.openid4vp::Scope::plus` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:34
- `eu.europa.ec.eudi.openid4vp::Scope::contains` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:224; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:490; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:534; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluatorTest.kt:129; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:280; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:297; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:317; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:418; vpapp/src/androidTest/kotlin/bench/tests/ButtonInstrumentedTest.kt:267; vpapp/src/main/kotlin/Activities.kt:49; vpapp/src/test/kotlin/bench/P1PresentationProtocolTest.kt:45; vpapp/src/test/kotlin/bench/PresentationOperationsTest.kt:190
- `eu.europa.ec.eudi.openid4vp::Scope::contains` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:38; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:416
- `List::mergeOrNull` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:34; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:83
- `List::mergeOrNull` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:180; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:60; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:44
- `eu.europa.ec.eudi.openid4vp::Scope::make` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:345; vpapp/src/test/kotlin/bench/FixtureContracts.kt:334; vpapp/src/test/kotlin/bench/P1PresentationProtocolTest.kt:144
- `eu.europa.ec.eudi.openid4vp::Scope::make` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:34; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:61
- `eu.europa.ec.eudi.openid4vp::ClientIdPrefix::permitsSignedRequestObjects` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/WalletMetaData.kt:39; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/WalletMetaDataTest.kt:154
- `eu.europa.ec.eudi.openid4vp::ClientIdPrefix::permitsSignedRequestObjects` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::ClientIdPrefix::make` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:192
- `eu.europa.ec.eudi.openid4vp::ClientIdPrefix::make` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:21
- `eu.europa.ec.eudi.openid4vp::VerifierId::toString` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:38; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:573
- `eu.europa.ec.eudi.openid4vp::VerifierId::toString` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::VerifierId::parse` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:340; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:221; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:330; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/WalletMetaData.kt:39; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/WalletMetaDataTest.kt:154; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:480
- `eu.europa.ec.eudi.openid4vp::VerifierId::parse` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Util.kt:20; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:196; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:138; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:194; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:162; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:21; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:71
- `eu.europa.ec.eudi.openid4vp::ResponseMode::DCApi::readResolve` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::ResponseMode::DCApi::readResolve` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::ResponseMode::DCApiJwt::readResolve` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::ResponseMode::DCApiJwt::readResolve` callees exit 0: no indexed relationship anchors
- `ResponseMode::requiresEncryption` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:36; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:378
- `ResponseMode::requiresEncryption` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:222
- `eu.europa.ec.eudi.openid4vp::HashAlgorithm::toString` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::HashAlgorithm::toString` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::TransactionDataType::toString` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::TransactionDataType::toString` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::CoseAlgorithm::toString` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp::CoseAlgorithm::toString` callees exit 0: no indexed relationship anchors
- `VpFormatsSupported::containsAll` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:146; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:301; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:46; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:123; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:123
- `VpFormatsSupported::containsAll` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:308
- `VpFormatsSupported::filter` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:146; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:413; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/X509SubjectAlternativeName.kt:25; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:123; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt:59; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:34; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:83; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/SignedRequestOps.kt:99; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:1030; vpapp/src/main/kotlin/Activities.kt:49; vpapp/src/main/kotlin/Runtime.kt:53; vpapp/src/test/kotlin/bench/FixtureContracts.kt:72
- `VpFormatsSupported::filter` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:359; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:308
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath::toString` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath::toString` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath::plus` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath::plus` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:40
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath::contains` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath::contains` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:57
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath::allArrayElements` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath::allArrayElements` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:116
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath::arrayElement` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath::arrayElement` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath::claim` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:209
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath::claim` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:116
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath::parent` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath::parent` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:40
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath::head` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:98
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath::head` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath::tail` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:103
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath::tail` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:40
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath::component1` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath::component1` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:85
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath::component2` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPath::component2` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:87
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathElement::AllArrayElements::toString` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathElement::AllArrayElements::toString` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathElement::ArrayElement::toString` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathElement::ArrayElement::toString` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathElement::Claim::toString` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathElement::Claim::toString` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathElement::contains` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathElement::contains` callees exit 0: no indexed relationship anchors
- `ClaimPathElement::fold` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:53; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:24
- `ClaimPathElement::fold` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:116
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathSerializer::claimPathElement` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:209
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathSerializer::claimPathElement` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:116
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathSerializer::claimPath` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:209
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathSerializer::claimPath` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:116
- `ClaimPath::toJson` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:231
- `ClaimPath::toJson` callees exit 0: no indexed relationship anchors
- `ClaimPathElement::toJson` callers exit 0: no indexed relationship anchors
- `ClaimPathElement::toJson` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:116
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathSerializer::serialize` callers exit 0: openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcherTest.kt:117; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcherTest.kt:153; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcherTest.kt:237
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathSerializer::serialize` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:218; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:227
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathSerializer::deserialize` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimPathSerializer::deserialize` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:209; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:227
- `eu.europa.ec.eudi.openid4vp.dcql::Credentials::toString` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::Credentials::toString` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::Credentials::invoke` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::Credentials::invoke` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:48
- `List::ensureUniqueIds` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:48
- `List::ensureUniqueIds` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::CredentialSets::ensureKnownIds` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:27
- `eu.europa.ec.eudi.openid4vp.dcql::CredentialSets::ensureKnownIds` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:185; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:413
- `eu.europa.ec.eudi.openid4vp.dcql::CredentialSets::toString` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::CredentialSets::toString` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::CredentialSets::invoke` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::CredentialSets::invoke` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:79
- `eu.europa.ec.eudi.openid4vp.dcql::TrustedAuthorityType::toString` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::TrustedAuthorityType::toString` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::TrustedAuthority::authorityKeyIdentifiers` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::TrustedAuthority::authorityKeyIdentifiers` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:152; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:146; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:134
- `eu.europa.ec.eudi.openid4vp.dcql::TrustedAuthority::trustedLists` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::TrustedAuthority::trustedLists` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:152; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:147; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:134
- `eu.europa.ec.eudi.openid4vp.dcql::TrustedAuthority::federatedEntities` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::TrustedAuthority::federatedEntities` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:152; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:148; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:134
- `eu.europa.ec.eudi.openid4vp.dcql::QueryId::toString` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::QueryId::toString` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::CredentialQuery::sdJwtVc` callers exit 0: openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLParseTest.kt:164; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLParseTest.kt:233; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLParseTest.kt:599; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLRulesTest.kt:51; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLRulesTest.kt:81; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponseBuilderTest.kt:105; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:98; vpapp/src/test/kotlin/bench/P1PresentationContractsTest.kt:21; vpapp/src/test/kotlin/bench/P1PresentationContractsTest.kt:162; vpapp/src/test/kotlin/bench/PresentationOperationsTest.kt:244
- `eu.europa.ec.eudi.openid4vp.dcql::CredentialQuery::sdJwtVc` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:193; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:308
- `eu.europa.ec.eudi.openid4vp.dcql::CredentialQuery::mdoc` callers exit 0: openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLParseTest.kt:120; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLParseTest.kt:164; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLParseTest.kt:394; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLRulesTest.kt:51; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLRulesTest.kt:65; vpapp/src/test/kotlin/bench/P1PresentationContractsTest.kt:21; vpapp/src/test/kotlin/bench/PresentationOperationsTest.kt:244
- `eu.europa.ec.eudi.openid4vp.dcql::CredentialQuery::mdoc` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:193; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:308
- `List::ensureValid` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:478
- `List::ensureValid` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimSet::ensureKnownClaimIds` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:318
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimSet::ensureKnownClaimIds` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimSet::toString` callers exit 0: openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/SignedRequestOps.kt:36
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimSet::toString` callees exit 0: no indexed relationship anchors
- `List::ensureNotEmpty` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:347
- `List::ensureNotEmpty` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:21
- `eu.europa.ec.eudi.openid4vp.dcql::CredentialQueryIds::unknownIds` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:96; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:203
- `eu.europa.ec.eudi.openid4vp.dcql::CredentialQueryIds::unknownIds` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:425
- `eu.europa.ec.eudi.openid4vp.dcql::CredentialQueryIds::toString` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::CredentialQueryIds::toString` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimId::toString` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimId::toString` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimsQuery::sdJwtVc` callers exit 0: openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLParseTest.kt:164; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLParseTest.kt:233; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLParseTest.kt:599; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLRulesTest.kt:81
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimsQuery::sdJwtVc` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:448
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimsQuery::mdoc` callers exit 0: openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLParseTest.kt:120; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLParseTest.kt:164; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQLParseTest.kt:394
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimsQuery::mdoc` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:482; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:448
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimsQuery::ensureMsoMdoc` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:301; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:467
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimsQuery::ensureMsoMdoc` callees exit 0: vpapp/src/main/kotlin/Catalog.kt:2
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimsQuery::ensureNotMsoMdoc` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:301
- `eu.europa.ec.eudi.openid4vp.dcql::ClaimsQuery::ensureNotMsoMdoc` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:21
- `JsonArray::ensureContainsOnlyPrimitives` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:448
- `JsonArray::ensureContainsOnlyPrimitives` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:21
- `eu.europa.ec.eudi.openid4vp.dcql::MsoMdocDocType::toString` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::MsoMdocDocType::toString` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.dcql::DCQLId::ensureValid` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:178; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:436
- `eu.europa.ec.eudi.openid4vp.dcql::DCQLId::ensureValid` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:573
- `eu.europa.ec.eudi.openid4vp.internal::AbsoluteDIDUrl::toString` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:364; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:342; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:366
- `eu.europa.ec.eudi.openid4vp.internal::AbsoluteDIDUrl::toString` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal::AbsoluteDIDUrl::didPart` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:364
- `eu.europa.ec.eudi.openid4vp.internal::AbsoluteDIDUrl::didPart` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/DID.kt:35
- `eu.europa.ec.eudi.openid4vp.internal::AbsoluteDIDUrl::parse` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/DID.kt:27; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/DID.kt:37; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:250; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:364; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/SignedRequestOps.kt:218; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/DIDTest.kt:34; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/DIDTest.kt:49; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/DIDTest.kt:64; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/DIDTest.kt:78; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:317; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:573
- `eu.europa.ec.eudi.openid4vp.internal::AbsoluteDIDUrl::parse` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Util.kt:20; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/DID.kt:37; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/DID.kt:21
- `eu.europa.ec.eudi.openid4vp.internal::DID::toString` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal::DID::toString` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal::DID::parse` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal::DID::parse` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Util.kt:20; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/DID.kt:46
- `eu.europa.ec.eudi.openid4vp.internal::JWSAlgorithmSerializer::serialize` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal::JWSAlgorithmSerializer::serialize` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal::JWSAlgorithmSerializer::deserialize` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal::JWSAlgorithmSerializer::deserialize` callees exit 0: no indexed relationship anchors
- `JsonObject::requiredString` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:139
- `JsonObject::requiredString` callees exit 0: no indexed relationship anchors
- `JsonObject::requiredStringArray` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:141
- `JsonObject::requiredStringArray` callees exit 0: no indexed relationship anchors
- `JsonObject::optionalStringArray` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:219
- `JsonObject::optionalStringArray` callees exit 0: no indexed relationship anchors
- `Map::toJsonObject` callers exit 0: no indexed relationship anchors
- `Map::toJsonObject` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal::Base64UrlNoPadding::toString` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:364; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:342; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:366
- `eu.europa.ec.eudi.openid4vp.internal::Base64UrlNoPadding::toString` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal::Base64UrlNoPadding::invoke` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal::Base64UrlNoPadding::invoke` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt:34; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:38; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:638; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt:59; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:470; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:488; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:469
- `eu.europa.ec.eudi.openid4vp.internal::JwsJson::fromCompact` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt:78; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt:68
- `eu.europa.ec.eudi.openid4vp.internal::JwsJson::fromCompact` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Util.kt:20; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt:32; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt:31; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt:35; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt:30
- `JwsJson::flatten` callers exit 0: no indexed relationship anchors
- `JwsJson::flatten` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal::JwsJsonSerializer::selectDeserializer` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal::JwsJsonSerializer::selectDeserializer` callees exit 0: vpapp/src/test/kotlin/bench/ClaimBindingTests.kt:36; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt:32; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt:33; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt:30; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt:69
- `eu.europa.ec.eudi.openid4vp.internal::Base64UrlNoPaddingSerializer::deserialize` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal::Base64UrlNoPaddingSerializer::deserialize` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal::Base64UrlNoPaddingSerializer::serialize` callers exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal::Base64UrlNoPaddingSerializer::serialize` callees exit 0: no indexed relationship anchors
- `Base64UrlNoPadding::decodeAs` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt:166; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:242
- `Base64UrlNoPadding::decodeAs` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:134
- `JwsJson::decodePayloadAs` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:466; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:16
- `JwsJson::decodePayloadAs` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt:161
- `Result::mapError` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/UriSupport.kt:27; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/UriSupport.kt:37; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/UriSupport.kt:16
- `Result::mapError` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:180; vpapp/src/test/kotlin/bench/P1PresentationContractsTest.kt:203
- `X509Certificate::sanOfUniformResourceIdentifier` callers exit 0: no indexed relationship anchors
- `X509Certificate::sanOfUniformResourceIdentifier` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/X509SubjectAlternativeName.kt:25; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/X509SubjectAlternativeName.kt:37
- `X509Certificate::sanOfDNSName` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:250
- `X509Certificate::sanOfDNSName` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/X509SubjectAlternativeName.kt:25; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/X509SubjectAlternativeName.kt:37
- `X509Certificate::san` callers exit 0: no indexed relationship anchors
- `X509Certificate::san` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/X509SubjectAlternativeName.kt:25; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/X509SubjectAlternativeName.kt:37
- `X509SubjectAlternativeNameType::asInt` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/X509SubjectAlternativeName.kt:25
- `X509SubjectAlternativeNameType::asInt` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/X509SubjectAlternativeName.kt:37
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationRequestErrorCode::fromError` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:92; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:123; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDCApiResponseBuilder.kt:43; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:97; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:652; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:724; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:803; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:876
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationRequestErrorCode::fromError` callees exit 0: no indexed relationship anchors
- `AuthorizationResponsePayload::asDispatchingMap` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:231
- `AuthorizationResponsePayload::asDispatchingMap` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:254; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationRequestErrorCode.kt:104; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:21; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationRequestErrorCode.kt:24
- `AuthorizationResponsePayload::asJsonObject` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDCApiResponseBuilder.kt:49; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:97; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:250; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:327; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:366
- `AuthorizationResponsePayload::asJsonObject` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:239; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationRequestErrorCode.kt:104; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:21; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationRequestErrorCode.kt:24
- `ResolvedRequestObject::responseWith` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDCApiResponseBuilder.kt:27; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:40; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:148; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponseBuilderTest.kt:105
- `ResolvedRequestObject::responseWith` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:272
- `ResolvedRequestObject::responsePayload` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:264
- `ResolvedRequestObject::responsePayload` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal.response::DefaultDCApiResponseBuilder::assembleResponse` callers exit 0: openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:954; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:999; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:1068; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt:164
- `eu.europa.ec.eudi.openid4vp.internal.response::DefaultDCApiResponseBuilder::assembleResponse` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:264; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDCApiResponseBuilder.kt:49
- `eu.europa.ec.eudi.openid4vp.internal.response::DefaultDCApiResponseBuilder::assembleErrorResponse` callers exit 0: openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:1100; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt:170
- `eu.europa.ec.eudi.openid4vp.internal.response::DefaultDCApiResponseBuilder::assembleErrorResponse` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationRequestErrorCode.kt:104
- `eu.europa.ec.eudi.openid4vp.internal.response::DefaultDCApiResponseBuilder::doAssemble` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDCApiResponseBuilder.kt:27
- `eu.europa.ec.eudi.openid4vp.internal.response::DefaultDCApiResponseBuilder::doAssemble` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:123; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDCApiResponseBuilder.kt:66
- `AuthorizationResponse::encryptData` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDCApiResponseBuilder.kt:49
- `AuthorizationResponse::encryptData` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:42
- `eu.europa.ec.eudi.openid4vp.internal.response::DefaultDispatcherOverHttp::post` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:83; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt:132; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ErrorDispatcher.kt:50
- `eu.europa.ec.eudi.openid4vp.internal.response::DefaultDispatcherOverHttp::post` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:264; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:58
- `eu.europa.ec.eudi.openid4vp.internal.response::DefaultDispatcherOverHttp::doPost` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:40; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:49
- `eu.europa.ec.eudi.openid4vp.internal.response::DefaultDispatcherOverHttp::doPost` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:63; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:83
- `eu.europa.ec.eudi.openid4vp.internal.response::DefaultDispatcherOverHttp::formParameters` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:58
- `eu.europa.ec.eudi.openid4vp.internal.response::DefaultDispatcherOverHttp::formParameters` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:180
- `eu.europa.ec.eudi.openid4vp.internal.response::DefaultDispatcherOverHttp::submitForm` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:201; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:58
- `eu.europa.ec.eudi.openid4vp.internal.response::DefaultDispatcherOverHttp::submitForm` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:40; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:106; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:266; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt:66; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt:77; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt:49
- `HttpResponse::parseRedirectUri` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:83
- `HttpResponse::parseRedirectUri` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Util.kt:20
- `eu.europa.ec.eudi.openid4vp.internal.response::DefaultDispatcherOverHttp::encodeRedirectURI` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:166; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:724; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:876; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt:152; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ErrorDispatcher.kt:70
- `eu.europa.ec.eudi.openid4vp.internal.response::DefaultDispatcherOverHttp::encodeRedirectURI` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:264; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:157
- `Query::encodeRedirectURI` callers exit 0: openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:628; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:652
- `Query::encodeRedirectURI` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:180
- `QueryJwt::encodeRedirectURI` callers exit 0: no indexed relationship anchors
- `QueryJwt::encodeRedirectURI` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:180
- `Parameters::toFragment` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:212; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:219
- `Parameters::toFragment` callees exit 0: no indexed relationship anchors
- `Fragment::encodeRedirectURI` callers exit 0: openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:778; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:803
- `Fragment::encodeRedirectURI` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:209; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:231
- `FragmentJwt::encodeRedirectURI` callers exit 0: no indexed relationship anchors
- `FragmentJwt::encodeRedirectURI` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:209; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:231
- `eu.europa.ec.eudi.openid4vp.internal.response::DirectPostForm::parametersOf` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:180; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:212; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:219
- `eu.europa.ec.eudi.openid4vp.internal.response::DirectPostForm::parametersOf` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:92
- `VerifiablePresentations::asJsonObject` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:123; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:254
- `VerifiablePresentations::asJsonObject` callees exit 0: no indexed relationship anchors
- `VerifiablePresentations::asParam` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:92
- `VerifiablePresentations::asParam` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:239
- `eu.europa.ec.eudi.openid4vp.internal.response::DirectPostJwtForm::parametersOf` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:180
- `eu.europa.ec.eudi.openid4vp.internal.response::DirectPostJwtForm::parametersOf` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal.response::FormData::bytes` callers exit 0: vpapp/src/test/kotlin/bench/P1PresentationProtocolTest.kt:45; vpapp/src/test/kotlin/bench/P1PresentationProtocolTest.kt:144; vpapp/src/test/kotlin/bench/PresentationOperationsTest.kt:190
- `eu.europa.ec.eudi.openid4vp.internal.response::FormData::bytes` callees exit 0: no indexed relationship anchors
- `AuthorizationRequestError::responseWith` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:49; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:157
- `AuthorizationRequestError::responseWith` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ErrorResponse.kt:39
- `ResponseEncryptionSpecification::encrypt` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDCApiResponseBuilder.kt:66; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:180; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcherTest.kt:332
- `ResponseEncryptionSpecification::encrypt` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:51; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:92; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:124
- `eu.europa.ec.eudi.openid4vp.internal.response::JwtPayloadFactory::encryptedJwtClaimSet` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:42
- `eu.europa.ec.eudi.openid4vp.internal.response::JwtPayloadFactory::encryptedJwtClaimSet` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:117; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:97
- `JsonObjectBuilder::payloadClaims` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:92
- `JsonObjectBuilder::payloadClaims` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:123; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationRequestErrorCode.kt:104; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:89; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:90; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:87; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:88; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationRequestErrorCode.kt:24
- `JsonObject::asJWTClaimSet` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:92
- `JsonObject::asJWTClaimSet` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal.response::EncrypterFactory::createEncrypter` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:42
- `eu.europa.ec.eudi.openid4vp.internal.response::EncrypterFactory::createEncrypter` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:131
- `eu.europa.ec.eudi.openid4vp.internal.response::EncrypterFactory::createEncrypterOrNull` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:124
- `eu.europa.ec.eudi.openid4vp.internal.response::EncrypterFactory::createEncrypterOrNull` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:157
- `eu.europa.ec.eudi.openid4vp.internal.response::EncrypterFactory::canBeUsed` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:154
- `eu.europa.ec.eudi.openid4vp.internal.response::EncrypterFactory::canBeUsed` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:157
- `eu.europa.ec.eudi.openid4vp.internal.response::EncrypterFactory::familyOf` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:131; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:143
- `eu.europa.ec.eudi.openid4vp.internal.response::EncrypterFactory::familyOf` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:155
- `eu.europa.ec.eudi.openid4vp::ClientIdPrefix` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/WalletMetaData.kt:39; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/WalletMetaDataTest.kt:154
- `eu.europa.ec.eudi.openid4vp::ClientIdPrefix` callees exit 0: no indexed relationship anchors
- `eu.europa.ec.eudi.openid4vp.internal::X509SubjectAlternativeNameType` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/X509SubjectAlternativeName.kt:25
- `eu.europa.ec.eudi.openid4vp.internal::X509SubjectAlternativeNameType` callees exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/X509SubjectAlternativeName.kt:37
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationRequestErrorCode` callers exit 0: openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:92; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponse.kt:123; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDCApiResponseBuilder.kt:43; openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:97; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:652; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:724; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:803; openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:876
- `eu.europa.ec.eudi.openid4vp.internal.response::AuthorizationRequestErrorCode` callees exit 0: no indexed relationship anchors
