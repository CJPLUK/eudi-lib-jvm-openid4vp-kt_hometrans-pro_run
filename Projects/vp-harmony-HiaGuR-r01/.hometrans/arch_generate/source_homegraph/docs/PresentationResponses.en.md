[Chinese original](PresentationResponses.md) · [English document index](../../../../../../DOCUMENTS.en.md)

# PresentationResponses

## Responsibility

Converts a parsed authorization request and the holder's consent or rejection into a protocol response, then generates a redirect URI, performs a real HTTP form submission, or assembles DC API JSON according to the response mode. JWT mode uses the negotiated encryption parameters to generate an encrypted response, preserving three observable outcomes: success, rejection, and request error. The public dispatch entry point is `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt:88`, the HTTP implementation is `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:36`, and the DC API implementation is `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDCApiResponseBuilder.kt:26`.

## Key interactions

- `OpenId4Vp.overRedirects` creates `DefaultDispatcherOverHttp`, and `OpenId4Vp.overDcApi` creates `DefaultDCApiResponseBuilder`. Subsequent calls follow the actual implementation chain rather than returning constants through a button mapping. Anchors: `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:50`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:78`; HomeGraph: `query_response_evidence/DefaultDispatcherOverHttp.txt`, `query_response_evidence/DefaultDCApiResponseBuilder.txt`.
- HTTP `post` passes the request and consensus to `responseWith`, selects a plain or JWT form through `formParameters`, and then calls the HTTP client `post`. 2xx returns Accepted; other statuses return Rejected. Both carry an optional redirect URI. Anchors: `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:40`, `:58`, `:63`, `:84`.
- DC API `assembleResponse` requires the response to be DCApi or DCApiJwt. Plain mode generates data JSON directly, while encrypted mode places the ciphertext in the response field. `assembleErrorResponse` converts authorization request errors into error codes. Anchors: `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDCApiResponseBuilder.kt:27`, `:43`, `:49`, `:66`.
- The consensus model distinguishes NegativeConsensus from PositiveConsensus containing a verifiable presentation, driving success or rejection responses. The output model distinguishes RedirectURI, Accepted, and Rejected. Anchors: `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/ResponseDispatching.kt:25`, `:40`, `:49`.
- Response encryption depends on the specification negotiated during the request phase. `ClientMetaDataValidator` selects available algorithms and keys through `EncrypterFactory`, and the response phase consumes the same specification. Anchors: `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:28`, `:68`; `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ResponseEncryption.kt:123`.

## Evidence

`homegraph explore` and `homegraph callers` have been executed for every component, with raw results saved in `query_response_evidence/PresentationResponses-NNN-explore.json` and the corresponding numbered `-callers.json`. Numbering follows the 0-based order of the Components below. Additional exact short-name explore and callers/callees checks were performed for the core implementations; see the named txt files in the same directory. Qualified-name caller queries sometimes return no edges. This means that the index did not find call relationships for that qualified name, not that the public API has no implementation. The key chains above are confirmed by source code and call anchors from short-name queries. This description provides static source evidence, not a record of passed device interaction or protocol tests.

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
