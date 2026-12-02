[Chinese original](RequestResolution.md) · [English document index](../../../../../../DOCUMENTS.en.md)

# RequestResolution

## Responsibility

Recover and validate OpenID4VP authorization requests, converting input from a redirect URI or the Digital Credentials API into an authenticated ResolvedRequestObject constrained by the wallet configuration, while preserving Resolution.Success/Invalid and error-dispatch information for the caller. The public factories assemble both request parsing and response construction/dispatch capabilities; parsing also executes the optional registration-certificate authorization policy. Evidence: `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:50`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:78`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:106`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:191`.

## Key interactions

- The HTTP entry point `OpenId4Vp.overRedirects` constructs DefaultRequestResolverOverHttp and DefaultDispatcherOverHttp; HomeGraph callees confirm these two dependencies. The parser runs fetching, authentication, and request-object validation in order; AuthorizationRequestException at each stage is converted to Invalid, and only errors after successful authentication include dispatch information by default. Evidence: `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:50`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:191`.
- URI parameters support plain requests, inline request JWTs, and request_uri references; request and request_uri are mutually exclusive. RequestFetcher uses GET or POST according to configuration; POST can generate wallet_nonce, wallet metadata, and ephemeral encryption keys. After receiving a request, it checks the signature algorithm, client_id, and nonce, and checks audience when enabled. Evidence: `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:111`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:51`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:69`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:132`.
- The DC API entry point distinguishes unsigned, signed, and multisigned according to the protocol, first checking that the protocol matches the actual request encoding, then performing client authentication and request validation; unsupported protocols or format mismatches return Invalid. Signed requests require expected_origins validation. Evidence: `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt:35`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt:49`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt:96`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:34`.
- RequestAuthenticator combines ClientAuthenticator and JarJwtSignatureVerifier. Client branches cover preregistered clients, redirect_uri, DID, verifier attestation, X509 SAN DNS, and X509 hash; signed requests undergo real signature verification, unsigned redirect URI clients must not submit signed requests, and the X509 hash must match the leaf certificate's SHA-256. Evidence: `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:93`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:125`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:250`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:441`.
- RequestObjectValidator consumes the configuration, authenticated client, and request object, validates vp_token, nonce, response mode, DCQL/scope query sources, transaction_data, verifier_info, and client metadata, and produces a ResolvedRequestObject. HomeGraph callees point to cross-module models such as Scope and VpFormatsSupported; the result is passed to PresentationProtocol for response handling. Evidence: `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:83`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:123`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:354`.
- ClientMetaDataValidator checks kid uniqueness in jwks, encryption requirements, and available keys/algorithms, and computes the intersection of VP formats supported by the wallet and verifier. Configuration objects retain constraints such as signature algorithms, clock skew, encryption requirements, client prefixes, scope queries, and error-dispatch policies, and reject invalid combinations during construction. Evidence: `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:36`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:415`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:538`.
- The optional RegistrationCertificatePolicy runs after successful parsing; authorization failures are converted to AuthorizationPolicyNotMet, while the response mode, nonce, state, client_id, and encryption specification are retained for error dispatch. Evidence: `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:106`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:126`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt:34`.
- BenchConsole's real bindings use this module's public types and functions rather than copying their display text. The HomeGraph usage chain for OpenId4VPConfig locates `vpapp/src/main/kotlin/BenchBindings1.kt`, and exploration of RequestFetcher also returns `vpapp/src/main/kotlin/BenchBindings0.kt:18`. The evidence for this module describes source-code behavior and does not indicate completion of the HarmonyOS protocol implementation or device acceptance.

## Components

The following 331 qualifiedName values are taken verbatim from module_map.json; construction types, error types, internal helper functions, and public entry points all belong to this set of responsibilities:

- `eu.europa.ec.eudi.openid4vp::Client::Preregistered`
- `eu.europa.ec.eudi.openid4vp::Client::RedirectUri`
- `eu.europa.ec.eudi.openid4vp::Client::DecentralizedIdentifier`
- `eu.europa.ec.eudi.openid4vp::Client::VerifierAttestation`
- `eu.europa.ec.eudi.openid4vp::Client::X509SanDns`
- `eu.europa.ec.eudi.openid4vp::Client::X509Hash`
- `eu.europa.ec.eudi.openid4vp::Client::Origin`
- `eu.europa.ec.eudi.openid4vp::TransactionData::SdJwtVc`
- `eu.europa.ec.eudi.openid4vp::TransactionData::MsoMdoc`
- `eu.europa.ec.eudi.openid4vp::VerifierInfo`
- `eu.europa.ec.eudi.openid4vp::VerifierInfo::Attestation`
- `eu.europa.ec.eudi.openid4vp::VerifierInfo::Attestation::Format`
- `eu.europa.ec.eudi.openid4vp::VerifierInfo::Attestation::Data`
- `eu.europa.ec.eudi.openid4vp::ResolvedRequestObject`
- `eu.europa.ec.eudi.openid4vp::HttpError`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidJarJwt`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidUseOfBothRequestAndRequestUri`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::UnsupportedRequestUriMethod`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidRequestUriMethod`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::UnsupportedResponseType`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingResponseType`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::UnsupportedResponseMode`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingQuerySource`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::MultipleQuerySources`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidClientId`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidDigitalCredentialsQuery`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::UnsupportedQueryFormats`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidRedirectUri`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingRedirectUri`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingResponseUri`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidResponseUri`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::ResponseUriMustNotBeProvided`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::RedirectUriMustNotBeProvided`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingNonce`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingScope`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingClientId`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::UnsupportedClientIdPrefix`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::UnsupportedClientMetaData`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidClientMetaData`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingClientMetadataJwks`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::IdTokenSigningAlgMissing`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::IdTokenEncryptionAlgMissing`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::IdTokenEncryptionMethodMissing`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidClientIdPrefix`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidIdTokenType`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::DIDResolutionFailed`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidVerifierInfo`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingExpectedOrigins`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::UnexpectedOrigin`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::MultiSignedRequestsNotSupported`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::NoMatchingClientPrefixInMultiSignedRequest`
- `eu.europa.ec.eudi.openid4vp::ResolutionError::UnknownScope`
- `eu.europa.ec.eudi.openid4vp::ResolutionError::UnableToFetchRequestObject`
- `eu.europa.ec.eudi.openid4vp::ResolutionError::ClientMetadataJwksUnparsable`
- `eu.europa.ec.eudi.openid4vp::ResolutionError::InvalidTransactionData`
- `eu.europa.ec.eudi.openid4vp::ResolutionError::ClientVpFormatsNotSupportedFromWallet`
- `eu.europa.ec.eudi.openid4vp::ResolutionError::UnsupportedDcApiExchangeProtocol`
- `eu.europa.ec.eudi.openid4vp::ResolutionError::DcApiExchangeProtocolNotMatchesReceivedRequest`
- `eu.europa.ec.eudi.openid4vp::AuthorizationPolicyValidationError::AuthorizationPolicyApplicableOnlyForX509HashClient`
- `eu.europa.ec.eudi.openid4vp::AuthorizationPolicyValidationError::MissingRequiredRegistrationCertificate`
- `eu.europa.ec.eudi.openid4vp::AuthorizationPolicyValidationError::MultipleRegistrationCertificates`
- `eu.europa.ec.eudi.openid4vp::AuthorizationPolicyValidationError::MalformedRegistrationCertificate`
- `eu.europa.ec.eudi.openid4vp::AuthorizationPolicyValidationError::AuthorizationPolicyNotMet`
- `eu.europa.ec.eudi.openid4vp::AuthorizationRequestException`
- `eu.europa.ec.eudi.openid4vp::Resolution::Success`
- `eu.europa.ec.eudi.openid4vp::Resolution::Invalid`
- `eu.europa.ec.eudi.openid4vp::ErrorDispatchDetails`
- `eu.europa.ec.eudi.openid4vp::PreregisteredClient`
- `eu.europa.ec.eudi.openid4vp::SupportedClientIdPrefix::Preregistered`
- `eu.europa.ec.eudi.openid4vp::SupportedClientIdPrefix::RedirectUri`
- `eu.europa.ec.eudi.openid4vp::SupportedClientIdPrefix::DecentralizedIdentifier`
- `eu.europa.ec.eudi.openid4vp::SupportedClientIdPrefix::VerifierAttestation`
- `eu.europa.ec.eudi.openid4vp::SupportedClientIdPrefix::X509SanDns`
- `eu.europa.ec.eudi.openid4vp::SupportedClientIdPrefix::X509Hash`
- `eu.europa.ec.eudi.openid4vp::SupportedTransactionDataType::SdJwtVc`
- `eu.europa.ec.eudi.openid4vp::SupportedTransactionDataType::MsoMdoc`
- `eu.europa.ec.eudi.openid4vp::VPConfiguration`
- `eu.europa.ec.eudi.openid4vp::ResponseEncryptionConfiguration::Supported`
- `eu.europa.ec.eudi.openid4vp::ResponseEncryptionConfiguration::NotSupported`
- `eu.europa.ec.eudi.openid4vp::NonceOption::DoNotUse`
- `eu.europa.ec.eudi.openid4vp::NonceOption::Use`
- `eu.europa.ec.eudi.openid4vp::EncryptionRequirement::NotRequired`
- `eu.europa.ec.eudi.openid4vp::EncryptionRequirement::Required`
- `eu.europa.ec.eudi.openid4vp::SupportedRequestUriMethods::Get`
- `eu.europa.ec.eudi.openid4vp::SupportedRequestUriMethods::Post`
- `eu.europa.ec.eudi.openid4vp::SupportedRequestUriMethods::Both`
- `eu.europa.ec.eudi.openid4vp::MultiSignedRequestsPolicy::Expect`
- `eu.europa.ec.eudi.openid4vp::MultiSignedRequestsPolicy::NotSupported`
- `eu.europa.ec.eudi.openid4vp::SignedRequestConfiguration`
- `eu.europa.ec.eudi.openid4vp::RegistrationCertificatePolicy::Authorization::Granted`
- `eu.europa.ec.eudi.openid4vp::RegistrationCertificatePolicy::Authorization::NotGranted`
- `eu.europa.ec.eudi.openid4vp::RegistrationCertificatePolicy::PolicyViolation`
- `eu.europa.ec.eudi.openid4vp::OpenId4VPConfig`
- `eu.europa.ec.eudi.openid4vp.internal.request::UnvalidatedRequestObject`
- `eu.europa.ec.eudi.openid4vp.internal.request::ReceivedRequest::Unsigned`
- `eu.europa.ec.eudi.openid4vp.internal.request::ReceivedRequest::Signed`
- `eu.europa.ec.eudi.openid4vp.internal.request::ReceivedRequest::MultiSigned`
- `eu.europa.ec.eudi.openid4vp.internal.request::ClientMetaDataValidator`
- `eu.europa.ec.eudi.openid4vp.internal.request::DefaultRequestResolverOverDCApi`
- `eu.europa.ec.eudi.openid4vp.internal.request::VerifierInfoTO`
- `eu.europa.ec.eudi.openid4vp.internal.request::TransactionDataTO`
- `eu.europa.ec.eudi.openid4vp.internal.request::UnvalidatedRequest::Plain`
- `eu.europa.ec.eudi.openid4vp.internal.request::UnvalidatedRequest::JwtSecured::PassByValue`
- `eu.europa.ec.eudi.openid4vp.internal.request::UnvalidatedRequest::JwtSecured::PassByReference`
- `eu.europa.ec.eudi.openid4vp.internal.request::DefaultRequestResolverOverHttp`
- `eu.europa.ec.eudi.openid4vp.internal.request::AuthenticatedClient::Preregistered`
- `eu.europa.ec.eudi.openid4vp.internal.request::AuthenticatedClient::RedirectUri`
- `eu.europa.ec.eudi.openid4vp.internal.request::AuthenticatedClient::DecentralizedIdentifier`
- `eu.europa.ec.eudi.openid4vp.internal.request::AuthenticatedClient::VerifierAttestation`
- `eu.europa.ec.eudi.openid4vp.internal.request::AuthenticatedClient::X509SanDns`
- `eu.europa.ec.eudi.openid4vp.internal.request::AuthenticatedClient::X509Hash`
- `eu.europa.ec.eudi.openid4vp.internal.request::AuthenticatedClient::Origin`
- `eu.europa.ec.eudi.openid4vp.internal.request::AuthenticatedRequest`
- `eu.europa.ec.eudi.openid4vp.internal.request::RequestAuthenticator`
- `eu.europa.ec.eudi.openid4vp.internal.request::ClientAuthenticator`
- `eu.europa.ec.eudi.openid4vp.internal.request::JarJwtSignatureVerifier`
- `eu.europa.ec.eudi.openid4vp.internal.request::VerifierAttestationClaims`
- `eu.europa.ec.eudi.openid4vp.internal.request::TimeChecks`
- `eu.europa.ec.eudi.openid4vp.internal.request::RequestFetcher`
- `eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator`
- `eu.europa.ec.eudi.openid4vp.internal.request::UnvalidatedClientMetaData`
- `eu.europa.ec.eudi.openid4vp.internal.request::ValidatedClientMetaData`
- `eu.europa.ec.eudi.openid4vp::Client`
- `eu.europa.ec.eudi.openid4vp::TransactionData`
- `eu.europa.ec.eudi.openid4vp::AuthorizationRequestError`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError`
- `eu.europa.ec.eudi.openid4vp::ResolutionError`
- `eu.europa.ec.eudi.openid4vp::AuthorizationPolicyValidationError`
- `eu.europa.ec.eudi.openid4vp::Resolution`
- `eu.europa.ec.eudi.openid4vp::AuthorizationRequestOverHttpResolver`
- `eu.europa.ec.eudi.openid4vp::AuthorizationRequestOverDCApiResolver`
- `eu.europa.ec.eudi.openid4vp::X509CertificateTrust`
- `eu.europa.ec.eudi.openid4vp::LookupPublicKeyByDIDUrl`
- `eu.europa.ec.eudi.openid4vp::SupportedClientIdPrefix`
- `eu.europa.ec.eudi.openid4vp::SupportedTransactionDataType`
- `eu.europa.ec.eudi.openid4vp::ResponseEncryptionConfiguration`
- `eu.europa.ec.eudi.openid4vp::NonceOption`
- `eu.europa.ec.eudi.openid4vp::EncryptionRequirement`
- `eu.europa.ec.eudi.openid4vp::SupportedRequestUriMethods`
- `eu.europa.ec.eudi.openid4vp::MultiSignedRequestsPolicy`
- `eu.europa.ec.eudi.openid4vp::RegistrationCertificatePolicy`
- `eu.europa.ec.eudi.openid4vp::RegistrationCertificatePolicy::Authorization`
- `eu.europa.ec.eudi.openid4vp::OpenId4Vp`
- `eu.europa.ec.eudi.openid4vp::OpenId4Vp::OverRedirects`
- `eu.europa.ec.eudi.openid4vp::OpenId4Vp::OverDcAPI`
- `eu.europa.ec.eudi.openid4vp.internal.request::ReceivedRequest`
- `eu.europa.ec.eudi.openid4vp.internal.request::UnvalidatedRequest`
- `eu.europa.ec.eudi.openid4vp.internal.request::UnvalidatedRequest::JwtSecured`
- `eu.europa.ec.eudi.openid4vp.internal.request::RegistrationCertificatePolicyEvaluator`
- `eu.europa.ec.eudi.openid4vp.internal.request::AuthenticatedClient`
- `eu.europa.ec.eudi.openid4vp::OpenId4Vp::overRedirects::resolveRequestUri`
- `eu.europa.ec.eudi.openid4vp::OpenId4Vp::overDcApi::resolveRequestObject`
- `eu.europa.ec.eudi.openid4vp.internal.request::jwks`
- `eu.europa.ec.eudi.openid4vp.internal.request::responseEncryptionMethodsSupported`
- `eu.europa.ec.eudi.openid4vp.internal.request::vpFormats`
- `eu.europa.ec.eudi.openid4vp.internal.request::responseEncryptionSpecification`
- `eu.europa.ec.eudi.openid4vp.internal.request::resolveCommonGround`
- `eu.europa.ec.eudi.openid4vp.internal.request::resolveCommonGround::common`
- `eu.europa.ec.eudi.openid4vp.internal.request::asMissMatchException`
- `eu.europa.ec.eudi.openid4vp.internal.request::UnvalidatedRequest::make::clientId`
- `eu.europa.ec.eudi.openid4vp.internal.request::UnvalidatedRequest::notSecured::jsonObject`
- `eu.europa.ec.eudi.openid4vp.internal.request::UnvalidatedRequest::notSecured::jsonArray`
- `eu.europa.ec.eudi.openid4vp.internal.request::uriMatchesClient`
- `eu.europa.ec.eudi.openid4vp.internal.request::dispatchErrorDetailsOrNull`
- `eu.europa.ec.eudi.openid4vp.internal.request::responseMode::responseUri`
- `eu.europa.ec.eudi.openid4vp.internal.request::responseMode::redirectUri`
- `eu.europa.ec.eudi.openid4vp.internal.request::invoke`
- `eu.europa.ec.eudi.openid4vp.internal.request::malformedRegistrationCertificate`
- `eu.europa.ec.eudi.openid4vp.internal.request::lookupKeyByDID`
- `eu.europa.ec.eudi.openid4vp.internal.request::verifierAttestation`
- `eu.europa.ec.eudi.openid4vp.internal.request::verifierAttestation::invalidVerifierAttestationJwt`
- `eu.europa.ec.eudi.openid4vp.internal.request::invalidPrefix`
- `eu.europa.ec.eudi.openid4vp.internal.request::invalidJarJwt`
- `eu.europa.ec.eudi.openid4vp.internal.request::RequestFetcher::fetchJwtWalletNonceAndAudience::useGET`
- `eu.europa.ec.eudi.openid4vp.internal.request::RequestFetcher::fetchJwtWalletNonceAndAudience::usePOST`
- `eu.europa.ec.eudi.openid4vp.internal.request::ensureIsSignedJwt`
- `eu.europa.ec.eudi.openid4vp.internal.request::ensureSameWalletNonce`
- `eu.europa.ec.eudi.openid4vp.internal.request::ensureSameClientId`
- `eu.europa.ec.eudi.openid4vp.internal.request::invalidJwt`
- `eu.europa.ec.eudi.openid4vp.internal.request::unsupportedRequestUriMethod`
- `eu.europa.ec.eudi.openid4vp.internal.request::ensureSameAudience`
- `eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::requiredDcqlQuery::requiredDcqlQuery`
- `eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::requiredDcqlQuery::requiredScope`
- `eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::verifierInfo::invalid`
- `eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::requiredResponseModeOverHttp::requiredRedirectUriAndNotProvidedResponseUri`
- `eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::requiredResponseModeOverHttp::requiredResponseUriAndNotProvidedRedirectUri`
- `eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::optionalClientMetaData::requiredClientMetaData`
- `eu.europa.ec.eudi.openid4vp.internal.request::walletMetaData`
- `X509Certificate::legalName`
- `Client::legalName`
- `eu.europa.ec.eudi.openid4vp::TransactionData::decode`
- `JsonObject::type`
- `JsonObject::credentialIds`
- `JsonObject::typeAndCredentialIds`
- `eu.europa.ec.eudi.openid4vp::TransactionData::parse`
- `eu.europa.ec.eudi.openid4vp::TransactionData::sdJwtVc`
- `eu.europa.ec.eudi.openid4vp::TransactionData::msoMdoc`
- `JsonObject::hashAlgorithms`
- `eu.europa.ec.eudi.openid4vp::TransactionData::SdJwtVc::invoke`
- `eu.europa.ec.eudi.openid4vp::TransactionData::MsoMdoc::invoke`
- `eu.europa.ec.eudi.openid4vp::VerifierInfo::toString`
- `eu.europa.ec.eudi.openid4vp::VerifierInfo::Attestation::Format::toString`
- `eu.europa.ec.eudi.openid4vp::VerifierInfo::Attestation::Data::toString`
- `eu.europa.ec.eudi.openid4vp::VerifierInfo::fromJson`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidUseOfBothRequestAndRequestUri::readResolve`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidRequestUriMethod::readResolve`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingResponseType::readResolve`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingQuerySource::readResolve`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::MultipleQuerySources::readResolve`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidClientId::readResolve`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::UnsupportedQueryFormats::readResolve`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidRedirectUri::readResolve`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingRedirectUri::readResolve`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingResponseUri::readResolve`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidResponseUri::readResolve`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::ResponseUriMustNotBeProvided::readResolve`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::RedirectUriMustNotBeProvided::readResolve`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingNonce::readResolve`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingScope::readResolve`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingClientId::readResolve`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::UnsupportedClientIdPrefix::readResolve`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingClientMetadataJwks::readResolve`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::IdTokenSigningAlgMissing::readResolve`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::IdTokenEncryptionAlgMissing::readResolve`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::IdTokenEncryptionMethodMissing::readResolve`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingExpectedOrigins::readResolve`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::UnexpectedOrigin::readResolve`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::MultiSignedRequestsNotSupported::readResolve`
- `eu.europa.ec.eudi.openid4vp::RequestValidationError::NoMatchingClientPrefixInMultiSignedRequest::readResolve`
- `eu.europa.ec.eudi.openid4vp::ResolutionError::ClientVpFormatsNotSupportedFromWallet::readResolve`
- `eu.europa.ec.eudi.openid4vp::ResolutionError::UnsupportedDcApiExchangeProtocol::readResolve`
- `eu.europa.ec.eudi.openid4vp::AuthorizationPolicyValidationError::AuthorizationPolicyApplicableOnlyForX509HashClient::readResolve`
- `eu.europa.ec.eudi.openid4vp::AuthorizationPolicyValidationError::MissingRequiredRegistrationCertificate::readResolve`
- `eu.europa.ec.eudi.openid4vp::AuthorizationPolicyValidationError::MultipleRegistrationCertificates::readResolve`
- `AuthorizationRequestError::asException`
- `AuthorizationRequestError::asFailure`
- `eu.europa.ec.eudi.openid4vp::Resolution::Invalid::nonDispatchable`
- `Resolution::andThen`
- `eu.europa.ec.eudi.openid4vp::AuthorizationRequestOverHttpResolver::resolveRequestUri`
- `eu.europa.ec.eudi.openid4vp::AuthorizationRequestOverDCApiResolver::resolveRequestObject`
- `eu.europa.ec.eudi.openid4vp::X509CertificateTrust::isTrusted`
- `eu.europa.ec.eudi.openid4vp::LookupPublicKeyByDIDUrl::resolveKey`
- `eu.europa.ec.eudi.openid4vp::SupportedClientIdPrefix::prefix`
- `eu.europa.ec.eudi.openid4vp::SupportedClientIdPrefix::metadataValue`
- `eu.europa.ec.eudi.openid4vp::EncryptionRequirement::NotRequired::readResolve`
- `eu.europa.ec.eudi.openid4vp::SupportedRequestUriMethods::isGetSupported`
- `eu.europa.ec.eudi.openid4vp::SupportedRequestUriMethods::isPostSupported`
- `eu.europa.ec.eudi.openid4vp::RegistrationCertificatePolicy::invoke`
- `OpenId4VPConfig::supportedClientIdPrefix`
- `eu.europa.ec.eudi.openid4vp::OpenId4Vp::overRedirects`
- `eu.europa.ec.eudi.openid4vp::OpenId4Vp::overDcApi`
- `ResolvedRequestObject::applyPolicy`
- `ResolvedRequestObject::errorDispatchDetails`
- `eu.europa.ec.eudi.openid4vp.internal.request::ReceivedRequest::Signed::invoke`
- `JwsJson::from`
- `JwsJson::toSignedJwt`
- `eu.europa.ec.eudi.openid4vp.internal.request::ClientMetaDataValidator::validateClientMetaData`
- `JsonObject::asJWKSet`
- `eu.europa.ec.eudi.openid4vp.internal.request::DCApiExchangeProtocol::from`
- `eu.europa.ec.eudi.openid4vp.internal.request::DefaultRequestResolverOverDCApi::resolveRequestObject`
- `eu.europa.ec.eudi.openid4vp.internal.request::DefaultRequestResolverOverDCApi::makeReceivedRequest`
- `eu.europa.ec.eudi.openid4vp.internal.request::DefaultRequestResolverOverDCApi::invoke`
- `DCApiExchangeProtocol::assertMatches`
- `eu.europa.ec.eudi.openid4vp.internal.request::VerifierInfoTO::toString`
- `eu.europa.ec.eudi.openid4vp.internal.request::TransactionDataTO::toString`
- `eu.europa.ec.eudi.openid4vp.internal.request::UnvalidatedRequest::make`
- `eu.europa.ec.eudi.openid4vp.internal.request::UnvalidatedRequest::notSecured`
- `eu.europa.ec.eudi.openid4vp.internal.request::DefaultRequestResolverOverHttp::resolveRequestUri`
- `HttpClient::resolveRequestUri`
- `eu.europa.ec.eudi.openid4vp.internal.request::DefaultRequestResolverOverHttp::validateRequestObject`
- `HttpClient::fetchRequest`
- `eu.europa.ec.eudi.openid4vp.internal.request::DefaultRequestResolverOverHttp::authenticateRequest`
- `UnvalidatedRequestObject::responseEncryptionSpecification`
- `UnvalidatedRequestObject::responseMode`
- `URI::toKtorUrl`
- `VerifierInfo::registrationCertificate`
- `eu.europa.ec.eudi.openid4vp.internal.request::RequestAuthenticator::authenticateRequestOverDCApi`
- `eu.europa.ec.eudi.openid4vp.internal.request::RequestAuthenticator::authenticateRequestOverHttp`
- `eu.europa.ec.eudi.openid4vp.internal.request::RequestAuthenticator::invoke`
- `eu.europa.ec.eudi.openid4vp.internal.request::ClientAuthenticator::authenticateClientOverDCApi`
- `JwsJson::apply`
- `eu.europa.ec.eudi.openid4vp.internal.request::ClientAuthenticator::authenticateClientOverHttp`
- `JwsJson::matchExpectedClientPrefix`
- `JwsJson::clientIdFromProtectedHeader`
- `eu.europa.ec.eudi.openid4vp.internal.request::ClientAuthenticator::authenticateClientPrefix`
- `eu.europa.ec.eudi.openid4vp.internal.request::ClientAuthenticator::originalClientIdAndPrefix`
- `eu.europa.ec.eudi.openid4vp.internal.request::ClientAuthenticator::x5c`
- `eu.europa.ec.eudi.openid4vp.internal.request::JarJwtSignatureVerifier::verifySignature`
- `eu.europa.ec.eudi.openid4vp.internal.request::JarJwtSignatureVerifier::jwsKeySelector`
- `eu.europa.ec.eudi.openid4vp.internal.request::JarJwtSignatureVerifier::getPreRegisteredClientJwsSelector`
- `SignedJWT::requestObject`
- `UnvalidatedRequestObject::extendWithHeaderAttributes`
- `SignedJWT::verifierAttestationClaims`
- `eu.europa.ec.eudi.openid4vp.internal.request::TimeChecks::verify`
- `eu.europa.ec.eudi.openid4vp.internal.request::RequestFetcher::fetchRequest`
- `eu.europa.ec.eudi.openid4vp.internal.request::RequestFetcher::fetchJwtWalletNonceAndAudience`
- `OpenId4VPConfig::ensureValid`
- `OpenId4VPConfig::ensureSupportedSigningAlgorithm`
- `HttpClient::getJAR`
- `HttpClient::postForJAR`
- `HttpRequestBuilder::addAcceptContentTypeJwt`
- `Jwt::decrypt`
- `EncryptionRequirement::ephemeralEncryptionKey`
- `eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::validateDCApiRequestObject`
- `eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::validateHttpRequestObject`
- `eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::requiredDcqlQuery`
- `eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::lookupKnownDCQLQueries`
- `eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::optionalTransactionData`
- `eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::optionalVerifierInfo`
- `eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::verifierInfo`
- `VerifierInfo::validQueryIds`
- `eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::requiredResponseModeOverHttp`
- `eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::requiredResponseModeOverDCApi`
- `eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::requiredScope`
- `eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::requiredNonce`
- `eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::ensureVpTokenResponseType`
- `eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::optionalClientMetaData`
- `eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::requireExpectedOrigins`
- `AuthenticatedClient::toClient`
- `ResponseMode::uri`
- `TransactionData::ensureSupported`
- `List::ofType`
- `TransactionData::ensureSdJwtVcSupported`
- `TransactionData::ensureMsoMdocSupported`
- `String::asHttpsURL`
- `String::asHttpsURI`
- `URL::requireHttps`
- `URI::requireHttps`
- `eu.europa.ec.eudi.openid4vp::ErrorDispatchPolicy`
- `eu.europa.ec.eudi.openid4vp.internal.request::DCApiExchangeProtocol`
- `eu.europa.ec.eudi.openid4vp.internal.request::RequestUriMethod`

## Evidence

In this round, `homegraph explore/callers/callees -p /Volumes/AndroidDev/Projects/vp-android-HiaGuR-r04 <qualifiedName>` was executed for each component, and all 993 commands exited with 0. A result with no relationships means only that the index found no edges; it does not imply the absence of runtime calls. The location anchors and relationship output from each component's explore run are retained below; no source code or index was modified, and no protocol tests were run.

### `eu.europa.ec.eudi.openid4vp::Client::Preregistered`

- `eu.europa.ec.eudi.openid4vp::Client::Preregistered` (`openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:39`)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `Preregistered`(class:39), `Client`(interface:38), `RedirectUri`(class:44), `DecentralizedIdentifier`(class:48)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::Client::Preregistered" (8):

method      responseEncryptionSpecification
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:359

method      optionalClientMetaData
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:378

function    test
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponseBuilderTest.kt:105

function    test
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponseDispatcherTest.kt:111

method      createOpenId4VPRequest
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:98

method      `client metadata does not match with wallet's supported algorithms`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:222

method      createOpenID4VPRequestWithDCQL
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:573

method      `if response mode is dc_api jwt, positive consensus is assembled as an encrypted response embedded in JsonObject`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:999
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp::Client::Preregistered" (9):

function    jwks
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:86

function    responseEncryptionMethodsSupported
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:109

method      requiresEncryption
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:264

function    ensure
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:27

function    ensureNotNull
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:38

function    responseEncryptionSpecification
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:154

function    vpFormats
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:123

class       ValidatedClientMetaData
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ValidatedClientMetaData.kt:33

class       OpenId4VPSpec
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:21
```

</details>


### `eu.europa.ec.eudi.openid4vp::Client::RedirectUri`

- `eu.europa.ec.eudi.openid4vp::Client::RedirectUri` (`openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:44`)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `RedirectUri`(class:44), `Client`(interface:38), `Preregistered`(class:39), `DecentralizedIdentifier`(class:48)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::Client::RedirectUri" (8):

method      responseEncryptionSpecification
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:359

method      optionalClientMetaData
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:378

function    test
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponseBuilderTest.kt:105

function    test
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponseDispatcherTest.kt:111

method      createOpenId4VPRequest
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:98

method      `client metadata does not match with wallet's supported algorithms`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:222

method      createOpenID4VPRequestWithDCQL
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:573

method      `if response mode is dc_api jwt, positive consensus is assembled as an encrypted response embedded in JsonObject`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:999
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp::Client::RedirectUri" (9):

function    jwks
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:86

function    responseEncryptionMethodsSupported
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:109

method      requiresEncryption
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:264

function    ensure
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:27

function    ensureNotNull
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:38

function    responseEncryptionSpecification
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:154

function    vpFormats
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:123

class       ValidatedClientMetaData
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ValidatedClientMetaData.kt:33

class       OpenId4VPSpec
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:21
```

</details>


### `eu.europa.ec.eudi.openid4vp::Client::DecentralizedIdentifier`

- `eu.europa.ec.eudi.openid4vp::Client::DecentralizedIdentifier` (`openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:48`)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `DecentralizedIdentifier`(class:48), `Client`(interface:38), `Preregistered`(class:39), `RedirectUri`(class:44)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::Client::DecentralizedIdentifier" (2):

method      calls
  vpapp/src/main/kotlin/BenchBindings0.kt:18

method      calls
  vpapp/src/main/kotlin/BenchBindings1.kt:20
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::Client::DecentralizedIdentifier"
```

</details>


### `eu.europa.ec.eudi.openid4vp::Client::VerifierAttestation`

- `eu.europa.ec.eudi.openid4vp::Client::VerifierAttestation` (`openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:52`)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `VerifierAttestation`(class:52), `Attestation`(class:302), `Client`(interface:38), `eu.europa.ec.eudi.openid4vp`(namespace:16)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::Client::VerifierAttestation" (8):

method      responseEncryptionSpecification
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:359

method      optionalClientMetaData
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:378

function    test
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponseBuilderTest.kt:105

function    test
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponseDispatcherTest.kt:111

method      createOpenId4VPRequest
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:98

method      `client metadata does not match with wallet's supported algorithms`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:222

method      createOpenID4VPRequestWithDCQL
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:573

method      `if response mode is dc_api jwt, positive consensus is assembled as an encrypted response embedded in JsonObject`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:999
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp::Client::VerifierAttestation" (9):

function    jwks
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:86

function    responseEncryptionMethodsSupported
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:109

method      requiresEncryption
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:264

function    ensure
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:27

function    ensureNotNull
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:38

function    responseEncryptionSpecification
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:154

function    vpFormats
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:123

class       ValidatedClientMetaData
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ValidatedClientMetaData.kt:33

class       OpenId4VPSpec
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:21
```

</details>


### `eu.europa.ec.eudi.openid4vp::Client::X509SanDns`

- `eu.europa.ec.eudi.openid4vp::Client::X509SanDns` (`openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:56`)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `X509SanDns`(class:56), `Client`(interface:38), `Preregistered`(class:39), `RedirectUri`(class:44)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::Client::X509SanDns" (3):

method      program
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/Example.kt:75

method      calls
  vpapp/src/main/kotlin/BenchBindings0.kt:18

method      calls
  vpapp/src/main/kotlin/BenchBindings1.kt:20
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::Client::X509SanDns"
```

</details>


### `eu.europa.ec.eudi.openid4vp::Client::X509Hash`

- `eu.europa.ec.eudi.openid4vp::Client::X509Hash` (`openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:61`)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `X509Hash`(class:61), `Client`(interface:38), `Preregistered`(class:39), `RedirectUri`(class:44)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::Client::X509Hash" (3):

method      program
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/Example.kt:75

method      calls
  vpapp/src/main/kotlin/BenchBindings0.kt:18

method      calls
  vpapp/src/main/kotlin/BenchBindings1.kt:20
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::Client::X509Hash"
```

</details>


### `eu.europa.ec.eudi.openid4vp::Client::Origin`

- `eu.europa.ec.eudi.openid4vp::Client::Origin` (`openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:66`)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `Origin`(class:66), `Client`(interface:38), `eu.europa.ec.eudi.openid4vp`(namespace:16), `Preregistered`(class:39)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::Client::Origin" (2):

method      authenticateClientOverDCApi
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:163

method      authenticateClientOverHttp
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:201
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp::Client::Origin" (6):

function    ensureNotNull
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:38

method      asException
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:638

method      parse
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:192

function    invalidPrefix
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:510

method      supportedClientIdPrefix
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:623

interface   RequestValidationError
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:378
```

</details>


### `eu.europa.ec.eudi.openid4vp::TransactionData::SdJwtVc`

- `TransactionData` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:127) — 2 callers; tests: `vpapp/src/test/kotlin/bench/FixtureContracts.kt`, `vpapp/src/test/kotlin/bench/P1PresentationContractsTest.kt`
- `SdJwtVc` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:197) — 5 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt`, `vpapp/src/main/kotlin/BenchBindings1.kt`, `vpapp/src/main/kotlin/BenchBindings7.kt`; tests (via callers): `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/Example.kt`, `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/TransactionDataTest.kt.kt`, `vpapp/src/test/kotlin/bench/FixtureContracts.kt`
- `TransactionData` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:127
- `SdJwtVc` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:197
  ← used by `parse` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:146
  ← used by `sdJwtVc` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:178
  ← used by `invoke` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:222
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:18  `import eu.europa.ec.eudi.openid4vp.Client.*`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:19  `import eu.europa.ec.eudi.openid4vp.dcql.CredentialQueryIds`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:20  `import eu.europa.ec.eudi.openid4vp.dcql.DCQL`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:21  `import eu.europa.ec.eudi.openid4vp.dcql.QueryId`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:22  `import eu.europa.ec.eudi.openid4vp.internal.*`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:23  `import eu.europa.ec.eudi.openid4vp.internal.request.RequestUriMethod`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:18  `import eu.europa.ec.eudi.openid4vp.Client.*`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:19  `import eu.europa.ec.eudi.openid4vp.dcql.CredentialQueryIds`

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::TransactionData::SdJwtVc" (11):

method      `if transaction_data contains unsupported type, resolution fails`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/TransactionDataTest.kt.kt:243

method      `if transaction_data contains credential_ids that don't match inputdescriptor ids, resolution fails`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/TransactionDataTest.kt.kt:298

method      `if transaction_data contains credential_ids that don't match query ids, resolution fails`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/TransactionDataTest.kt.kt:316

method      `if transaction_data contains credential_ids that have different format, resolution fails`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/TransactionDataTest.kt.kt:334

method      `if transaction_data contains unsupported transaction_data_hashes_alg, resolution fails`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/TransactionDataTest.kt.kt:396

method      `if transaction_data is valid, when using dcql, resolution succeeds`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/TransactionDataTest.kt.kt:415

method      `if transaction_data is valid, resolution succeeds`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/TransactionDataTest.kt.kt:441

method      `if transaction_data is valid, and contains no transaction_data_hashes_alg, resolution succeeds`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/TransactionDataTest.kt.kt:467

method      `if transaction_data is valid, and contains transaction_data_hashes_alg without sha-256, resolution succeeds`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/TransactionDataTest.kt.kt:492

method      `if sd-jwt-vc transaction_data type is not supported, resolution fails`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/TransactionDataTest.kt.kt:518

method      protocolFixture
  vpapp/src/test/kotlin/bench/FixtureContracts.kt:334
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp::TransactionData::SdJwtVc" (1):

class       SdJwtVc
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:197
```

</details>


### `eu.europa.ec.eudi.openid4vp::TransactionData::MsoMdoc`

- `TransactionData` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:127) — 2 callers; tests: `vpapp/src/test/kotlin/bench/FixtureContracts.kt`, `vpapp/src/test/kotlin/bench/P1PresentationContractsTest.kt`
- `MsoMdoc` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:254) — 5 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt`, `vpapp/src/main/kotlin/BenchBindings1.kt`, `vpapp/src/main/kotlin/BenchBindings7.kt`; tests (via callers): `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/Example.kt`, `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/TransactionDataTest.kt.kt`, `vpapp/src/test/kotlin/bench/FixtureContracts.kt`
- `TransactionData` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:127
- `MsoMdoc` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:254
  ← used by `parse` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:146
  ← used by `msoMdoc` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:185
  ← used by `invoke` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:268
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:18  `import eu.europa.ec.eudi.openid4vp.Client.*`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:19  `import eu.europa.ec.eudi.openid4vp.dcql.CredentialQueryIds`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:20  `import eu.europa.ec.eudi.openid4vp.dcql.DCQL`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:21  `import eu.europa.ec.eudi.openid4vp.dcql.QueryId`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:22  `import eu.europa.ec.eudi.openid4vp.internal.*`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:23  `import eu.europa.ec.eudi.openid4vp.internal.request.RequestUriMethod`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:18  `import eu.europa.ec.eudi.openid4vp.Client.*`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:19  `import eu.europa.ec.eudi.openid4vp.dcql.CredentialQueryIds`

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::TransactionData::MsoMdoc" (2):

method      `if mso-mdoc transaction_data type is not supported, resolution fails`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/TransactionDataTest.kt.kt:536

method      protocolFixture
  vpapp/src/test/kotlin/bench/FixtureContracts.kt:334
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp::TransactionData::MsoMdoc" (1):

class       MsoMdoc
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:254
```

</details>


### `eu.europa.ec.eudi.openid4vp::VerifierInfo`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `VerifierInfo`(class:292), `fromJson`(method:339), `asException`(method:638), `InvalidVerifierInfo`(class:533)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::VerifierInfo" (1):

method      optionalVerifierInfo
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:187
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp::VerifierInfo" (5):

method      fromJson
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:339

function    invalid
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:196

function    ensure
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:27

method      validQueryIds
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:203

class       OpenId4VPSpec
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:21
```

</details>


### `eu.europa.ec.eudi.openid4vp::VerifierInfo::Attestation`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `Attestation`(class:302), `VerifierInfo`(class:292), `fromJson`(method:339), `asException`(method:638)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::VerifierInfo::Attestation" (3):

function    verifierAttestationSigner
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/SignedRequestOps.kt:228

method      `if JAR contains an attestation from a trusted issuer, authentication succeeds`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:432

method      `if JAR contains an attestation from an untrusted issuer, authentication fails`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:453
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp::VerifierInfo::Attestation" (5):

method      toDate
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AttestationIssuer.kt:78

method      expiration
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AttestationIssuer.kt:76

method      claim
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/ClaimPath.kt:74

function    sign
  vpapp/src/test/kotlin/bench/P1PresentationProtocolTest.kt:52

constant    algAndKey
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AttestationIssuer.kt:35
```

</details>


### `eu.europa.ec.eudi.openid4vp::VerifierInfo::Attestation::Format`

- `eu.europa.ec.eudi.openid4vp::VerifierInfo::Attestation::Format` (`openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:308`)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `Attestation`(class:302), `VerifierInfo`(class:292), `Format`(class:308), `fromJson`(method:339)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::VerifierInfo::Attestation::Format"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::VerifierInfo::Attestation::Format"
```

</details>


### `eu.europa.ec.eudi.openid4vp::VerifierInfo::Attestation::Data`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `Attestation`(class:302), `VerifierInfo`(class:292), `Data`(class:325), `fromJson`(method:339)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::VerifierInfo::Attestation::Data"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::VerifierInfo::Attestation::Data"
```

</details>


### `eu.europa.ec.eudi.openid4vp::ResolvedRequestObject`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `ResolvedRequestObject`(class:354), `eu.europa.ec.eudi.openid4vp`(namespace:16), `Client`(interface:38), `legalName`(method:89)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::ResolvedRequestObject" (2):

function    resolveRequestUri
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:61

function    resolveRequestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:85
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp::ResolvedRequestObject" (2):

interface   RegistrationCertificatePolicyEvaluator
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt:34

method      errorDispatchDetails
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:126
```

</details>


### `eu.europa.ec.eudi.openid4vp::HttpError`

- `HttpError` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:371) — 2 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationRequestErrorCode.kt`, `vpapp/src/main/kotlin/BenchBindings0.kt`; ⚠️ no covering tests found
- `HttpError` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:371
  → calls `legalName` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:106
  → calls `Preregistered` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:39
  → calls `RedirectUri` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:44
  → calls `DecentralizedIdentifier` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:48
  → calls `VerifierAttestation` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:52
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:18  `import eu.europa.ec.eudi.openid4vp.Client.*`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:19  `import eu.europa.ec.eudi.openid4vp.dcql.CredentialQueryIds`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:20  `import eu.europa.ec.eudi.openid4vp.dcql.DCQL`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:21  `import eu.europa.ec.eudi.openid4vp.dcql.QueryId`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:22  `import eu.europa.ec.eudi.openid4vp.internal.*`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:23  `import eu.europa.ec.eudi.openid4vp.internal.request.RequestUriMethod`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:18  `import eu.europa.ec.eudi.openid4vp.Client.*`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:19  `import eu.europa.ec.eudi.openid4vp.dcql.CredentialQueryIds`

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::HttpError"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::HttpError"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidJarJwt`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `InvalidJarJwt`(class:379), `RequestValidationError`(interface:378), `Invalid`(class:665), `Jwt`(constant:320)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidJarJwt" (1):

method      calls
  vpapp/src/main/kotlin/BenchBindings0.kt:18
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidJarJwt"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidUseOfBothRequestAndRequestUri`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `RequestValidationError`(interface:378), `InvalidUseOfBothRequestAndRequestUri`(class:383), `Invalid`(class:665), `AuthorizationRequestError`(interface:369)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidUseOfBothRequestAndRequestUri"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidUseOfBothRequestAndRequestUri"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::UnsupportedRequestUriMethod`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `RequestValidationError`(interface:378), `UnsupportedRequestUriMethod`(class:388), `AuthorizationRequestError`(interface:369), `InvalidJarJwt`(class:379)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::RequestValidationError::UnsupportedRequestUriMethod" (1):

method      calls
  vpapp/src/main/kotlin/BenchBindings0.kt:18
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::UnsupportedRequestUriMethod"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidRequestUriMethod`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `RequestValidationError`(interface:378), `InvalidRequestUriMethod`(class:392), `Invalid`(class:665), `AuthorizationRequestError`(interface:369)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidRequestUriMethod"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidRequestUriMethod"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::UnsupportedResponseType`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `UnsupportedResponseType`(class:400), `RequestValidationError`(interface:378), `AuthorizationRequestError`(interface:369), `InvalidJarJwt`(class:379)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::RequestValidationError::UnsupportedResponseType" (2):

method      ensureVpTokenResponseType
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:367

method      calls
  vpapp/src/main/kotlin/BenchBindings0.kt:18
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::UnsupportedResponseType"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingResponseType`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `MissingResponseType`(class:404), `RequestValidationError`(interface:378), `AuthorizationRequestError`(interface:369), `InvalidJarJwt`(class:379)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingResponseType"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingResponseType"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::UnsupportedResponseMode`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `UnsupportedResponseMode`(class:412), `RequestValidationError`(interface:378), `AuthorizationRequestError`(interface:369), `InvalidJarJwt`(class:379)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::RequestValidationError::UnsupportedResponseMode" (3):

method      requiredResponseModeOverHttp
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:214

method      requiredResponseModeOverDCApi
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:329

method      calls
  vpapp/src/main/kotlin/BenchBindings0.kt:18
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::UnsupportedResponseMode"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingQuerySource`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `MissingQuerySource`(class:419), `RequestValidationError`(interface:378), `AuthorizationRequestError`(interface:369), `readResolve`(method:420)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingQuerySource"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingQuerySource"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::MultipleQuerySources`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `MultipleQuerySources`(class:424), `RequestValidationError`(interface:378), `AuthorizationRequestError`(interface:369), `readResolve`(method:425)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::MultipleQuerySources"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::MultipleQuerySources"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidClientId`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `InvalidClientId`(class:429), `RequestValidationError`(interface:378), `Invalid`(class:665), `Client`(interface:38)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidClientId"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidClientId"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidDigitalCredentialsQuery`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `InvalidDigitalCredentialsQuery`(class:434), `RequestValidationError`(interface:378), `Invalid`(class:665), `AuthorizationRequestError`(interface:369)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidDigitalCredentialsQuery" (2):

function    requiredDcqlQuery
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:131

method      calls
  vpapp/src/main/kotlin/BenchBindings0.kt:18
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidDigitalCredentialsQuery"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::UnsupportedQueryFormats`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `UnsupportedQueryFormats`(class:438), `RequestValidationError`(interface:378), `AuthorizationRequestError`(interface:369), `readResolve`(method:439)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::UnsupportedQueryFormats"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::UnsupportedQueryFormats"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidRedirectUri`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `InvalidRedirectUri`(class:443), `RequestValidationError`(interface:378), `Invalid`(class:665), `AuthorizationRequestError`(interface:369)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidRedirectUri"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidRedirectUri"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingRedirectUri`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `MissingRedirectUri`(class:448), `RequestValidationError`(interface:378), `AuthorizationRequestError`(interface:369), `asException`(method:638)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingRedirectUri"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingRedirectUri"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingResponseUri`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `MissingResponseUri`(class:453), `RequestValidationError`(interface:378), `AuthorizationRequestError`(interface:369), `asException`(method:638)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingResponseUri"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingResponseUri"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidResponseUri`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `InvalidResponseUri`(class:458), `RequestValidationError`(interface:378), `Invalid`(class:665), `AuthorizationRequestError`(interface:369)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidResponseUri"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidResponseUri"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::ResponseUriMustNotBeProvided`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `ResponseUriMustNotBeProvided`(class:463), `RequestValidationError`(interface:378), `AuthorizationRequestError`(interface:369), `asException`(method:638)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::ResponseUriMustNotBeProvided"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::ResponseUriMustNotBeProvided"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::RedirectUriMustNotBeProvided`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `RedirectUriMustNotBeProvided`(class:468), `RequestValidationError`(interface:378), `AuthorizationRequestError`(interface:369), `asException`(method:638)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::RedirectUriMustNotBeProvided"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::RedirectUriMustNotBeProvided"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingNonce`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `MissingNonce`(class:473), `RequestValidationError`(interface:378), `AuthorizationRequestError`(interface:369), `InvalidJarJwt`(class:379)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingNonce"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingNonce"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingScope`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `MissingScope`(class:478), `RequestValidationError`(interface:378), `AuthorizationRequestError`(interface:369), `readResolve`(method:479)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingScope"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingScope"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingClientId`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `MissingClientId`(class:483), `RequestValidationError`(interface:378), `Client`(interface:38), `AuthorizationRequestError`(interface:369)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingClientId"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingClientId"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::UnsupportedClientIdPrefix`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `UnsupportedClientIdPrefix`(class:488), `RequestValidationError`(interface:378), `Client`(interface:38), `AuthorizationRequestError`(interface:369)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::UnsupportedClientIdPrefix"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::UnsupportedClientIdPrefix"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::UnsupportedClientMetaData`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `UnsupportedClientMetaData`(class:493), `RequestValidationError`(interface:378), `Data`(class:325), `Client`(interface:38)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::RequestValidationError::UnsupportedClientMetaData" (2):

function    responseEncryptionSpecification
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:154

method      calls
  vpapp/src/main/kotlin/BenchBindings0.kt:18
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::UnsupportedClientMetaData"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidClientMetaData`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `InvalidClientMetaData`(class:497), `RequestValidationError`(interface:378), `Data`(class:325), `Invalid`(class:665)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidClientMetaData" (2):

method      optionalClientMetaData
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:378

method      calls
  vpapp/src/main/kotlin/BenchBindings0.kt:18
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidClientMetaData"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingClientMetadataJwks`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `MissingClientMetadataJwks`(class:501), `RequestValidationError`(interface:378), `Client`(interface:38), `AuthorizationRequestError`(interface:369)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingClientMetadataJwks"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingClientMetadataJwks"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::IdTokenSigningAlgMissing`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `IdTokenSigningAlgMissing`(class:506), `RequestValidationError`(interface:378), `AuthorizationRequestError`(interface:369), `InvalidJarJwt`(class:379)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::IdTokenSigningAlgMissing"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::IdTokenSigningAlgMissing"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::IdTokenEncryptionAlgMissing`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `IdTokenEncryptionAlgMissing`(class:511), `RequestValidationError`(interface:378), `AuthorizationRequestError`(interface:369), `InvalidJarJwt`(class:379)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::IdTokenEncryptionAlgMissing"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::IdTokenEncryptionAlgMissing"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::IdTokenEncryptionMethodMissing`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `IdTokenEncryptionMethodMissing`(class:516), `RequestValidationError`(interface:378), `AuthorizationRequestError`(interface:369), `InvalidJarJwt`(class:379)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::IdTokenEncryptionMethodMissing"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::IdTokenEncryptionMethodMissing"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidClientIdPrefix`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `InvalidClientIdPrefix`(class:521), `RequestValidationError`(interface:378), `Invalid`(class:665), `Client`(interface:38)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidClientIdPrefix" (1):

method      calls
  vpapp/src/main/kotlin/BenchBindings0.kt:18
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidClientIdPrefix"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidIdTokenType`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `InvalidIdTokenType`(class:525), `RequestValidationError`(interface:378), `Invalid`(class:665), `AuthorizationRequestError`(interface:369)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidIdTokenType" (1):

method      calls
  vpapp/src/main/kotlin/BenchBindings0.kt:18
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidIdTokenType"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::DIDResolutionFailed`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `DIDResolutionFailed`(class:529), `RequestValidationError`(interface:378), `Resolution`(interface:650), `AuthorizationRequestError`(interface:369)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::RequestValidationError::DIDResolutionFailed" (1):

method      calls
  vpapp/src/main/kotlin/BenchBindings0.kt:18
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::DIDResolutionFailed"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidVerifierInfo`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `InvalidVerifierInfo`(class:533), `RequestValidationError`(interface:378), `Invalid`(class:665), `AuthorizationRequestError`(interface:369)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidVerifierInfo" (2):

function    invalid
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:196

method      calls
  vpapp/src/main/kotlin/BenchBindings0.kt:18
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidVerifierInfo"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingExpectedOrigins`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `MissingExpectedOrigins`(class:537), `RequestValidationError`(interface:378), `AuthorizationRequestError`(interface:369), `InvalidJarJwt`(class:379)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingExpectedOrigins"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingExpectedOrigins"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::UnexpectedOrigin`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `UnexpectedOrigin`(class:542), `RequestValidationError`(interface:378), `Origin`(class:66), `AuthorizationRequestError`(interface:369)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::UnexpectedOrigin"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::UnexpectedOrigin"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::MultiSignedRequestsNotSupported`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `RequestValidationError`(interface:378), `MultiSignedRequestsNotSupported`(class:547), `AuthorizationRequestError`(interface:369), `InvalidJarJwt`(class:379)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::MultiSignedRequestsNotSupported"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::MultiSignedRequestsNotSupported"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::NoMatchingClientPrefixInMultiSignedRequest`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `RequestValidationError`(interface:378), `NoMatchingClientPrefixInMultiSignedRequest`(class:552), `Client`(interface:38), `AuthorizationRequestError`(interface:369)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::NoMatchingClientPrefixInMultiSignedRequest"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::NoMatchingClientPrefixInMultiSignedRequest"
```

</details>


### `eu.europa.ec.eudi.openid4vp::ResolutionError::UnknownScope`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `UnknownScope`(class:562), `ResolutionError`(interface:561), `Resolution`(interface:650), `AuthorizationRequestError`(interface:369)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::ResolutionError::UnknownScope" (1):

method      calls
  vpapp/src/main/kotlin/BenchBindings0.kt:18
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::ResolutionError::UnknownScope"
```

</details>


### `eu.europa.ec.eudi.openid4vp::ResolutionError::UnableToFetchRequestObject`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `UnableToFetchRequestObject`(class:566), `ResolutionError`(interface:561), `Resolution`(interface:650), `AuthorizationRequestError`(interface:369)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::ResolutionError::UnableToFetchRequestObject" (1):

method      calls
  vpapp/src/main/kotlin/BenchBindings0.kt:18
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::ResolutionError::UnableToFetchRequestObject"
```

</details>


### `eu.europa.ec.eudi.openid4vp::ResolutionError::ClientMetadataJwksUnparsable`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `ClientMetadataJwksUnparsable`(class:570), `ResolutionError`(interface:561), `Resolution`(interface:650), `Client`(interface:38)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::ResolutionError::ClientMetadataJwksUnparsable" (1):

method      calls
  vpapp/src/main/kotlin/BenchBindings0.kt:18
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::ResolutionError::ClientMetadataJwksUnparsable"
```

</details>


### `eu.europa.ec.eudi.openid4vp::ResolutionError::InvalidTransactionData`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `InvalidTransactionData`(class:574), `ResolutionError`(interface:561), `Invalid`(class:665), `Data`(class:325)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::ResolutionError::InvalidTransactionData" (1):

method      calls
  vpapp/src/main/kotlin/BenchBindings0.kt:18
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::ResolutionError::InvalidTransactionData"
```

</details>


### `eu.europa.ec.eudi.openid4vp::ResolutionError::ClientVpFormatsNotSupportedFromWallet`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `ClientVpFormatsNotSupportedFromWallet`(class:578), `ResolutionError`(interface:561), `Resolution`(interface:650), `Client`(interface:38)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::ResolutionError::ClientVpFormatsNotSupportedFromWallet"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::ResolutionError::ClientVpFormatsNotSupportedFromWallet"
```

</details>


### `eu.europa.ec.eudi.openid4vp::ResolutionError::UnsupportedDcApiExchangeProtocol`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `UnsupportedDcApiExchangeProtocol`(class:583), `ResolutionError`(interface:561), `Resolution`(interface:650), `AuthorizationRequestError`(interface:369)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::ResolutionError::UnsupportedDcApiExchangeProtocol"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::ResolutionError::UnsupportedDcApiExchangeProtocol"
```

</details>


### `eu.europa.ec.eudi.openid4vp::ResolutionError::DcApiExchangeProtocolNotMatchesReceivedRequest`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `DcApiExchangeProtocolNotMatchesReceivedRequest`(class:588), `ResolutionError`(interface:561), `Resolution`(interface:650), `AuthorizationRequestError`(interface:369)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::ResolutionError::DcApiExchangeProtocolNotMatchesReceivedRequest" (1):

method      calls
  vpapp/src/main/kotlin/BenchBindings0.kt:18
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::ResolutionError::DcApiExchangeProtocolNotMatchesReceivedRequest"
```

</details>


### `eu.europa.ec.eudi.openid4vp::AuthorizationPolicyValidationError::AuthorizationPolicyApplicableOnlyForX509HashClient`

- `AuthorizationPolicyValidationError` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:597) — 5 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationRequestErrorCode.kt`; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluatorTest.kt`
- `AuthorizationPolicyValidationError` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:597
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:18  `import eu.europa.ec.eudi.openid4vp.Client.*`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:19  `import eu.europa.ec.eudi.openid4vp.dcql.CredentialQueryIds`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:20  `import eu.europa.ec.eudi.openid4vp.dcql.DCQL`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:21  `import eu.europa.ec.eudi.openid4vp.dcql.QueryId`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:22  `import eu.europa.ec.eudi.openid4vp.internal.*`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:23  `import eu.europa.ec.eudi.openid4vp.internal.request.RequestUriMethod`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:18  `import eu.europa.ec.eudi.openid4vp.Client.*`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:19  `import eu.europa.ec.eudi.openid4vp.dcql.CredentialQueryIds`

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::AuthorizationPolicyValidationError::AuthorizationPolicyApplicableOnlyForX509HashClient"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::AuthorizationPolicyValidationError::AuthorizationPolicyApplicableOnlyForX509HashClient"
```

</details>


### `eu.europa.ec.eudi.openid4vp::AuthorizationPolicyValidationError::MissingRequiredRegistrationCertificate`

- `AuthorizationPolicyValidationError` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:597) — 5 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationRequestErrorCode.kt`; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluatorTest.kt`
- `AuthorizationPolicyValidationError` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:597
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:18  `import eu.europa.ec.eudi.openid4vp.Client.*`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:19  `import eu.europa.ec.eudi.openid4vp.dcql.CredentialQueryIds`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:20  `import eu.europa.ec.eudi.openid4vp.dcql.DCQL`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:21  `import eu.europa.ec.eudi.openid4vp.dcql.QueryId`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:22  `import eu.europa.ec.eudi.openid4vp.internal.*`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:23  `import eu.europa.ec.eudi.openid4vp.internal.request.RequestUriMethod`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:18  `import eu.europa.ec.eudi.openid4vp.Client.*`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:19  `import eu.europa.ec.eudi.openid4vp.dcql.CredentialQueryIds`

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::AuthorizationPolicyValidationError::MissingRequiredRegistrationCertificate"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::AuthorizationPolicyValidationError::MissingRequiredRegistrationCertificate"
```

</details>


### `eu.europa.ec.eudi.openid4vp::AuthorizationPolicyValidationError::MultipleRegistrationCertificates`

- `AuthorizationPolicyValidationError` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:597) — 5 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationRequestErrorCode.kt`; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluatorTest.kt`
- `AuthorizationPolicyValidationError` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:597
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:18  `import eu.europa.ec.eudi.openid4vp.Client.*`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:19  `import eu.europa.ec.eudi.openid4vp.dcql.CredentialQueryIds`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:20  `import eu.europa.ec.eudi.openid4vp.dcql.DCQL`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:21  `import eu.europa.ec.eudi.openid4vp.dcql.QueryId`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:22  `import eu.europa.ec.eudi.openid4vp.internal.*`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:23  `import eu.europa.ec.eudi.openid4vp.internal.request.RequestUriMethod`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:18  `import eu.europa.ec.eudi.openid4vp.Client.*`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:19  `import eu.europa.ec.eudi.openid4vp.dcql.CredentialQueryIds`

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::AuthorizationPolicyValidationError::MultipleRegistrationCertificates"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::AuthorizationPolicyValidationError::MultipleRegistrationCertificates"
```

</details>


### `eu.europa.ec.eudi.openid4vp::AuthorizationPolicyValidationError::MalformedRegistrationCertificate`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `MalformedRegistrationCertificate`(class:613), `AuthorizationPolicyValidationError`(interface:597), `AuthorizationPolicyNotMet`(class:621), `AuthorizationRequestError`(interface:369)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::AuthorizationPolicyValidationError::MalformedRegistrationCertificate" (2):

function    malformedRegistrationCertificate
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt:74

method      calls
  vpapp/src/main/kotlin/BenchBindings0.kt:18
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::AuthorizationPolicyValidationError::MalformedRegistrationCertificate"
```

</details>


### `eu.europa.ec.eudi.openid4vp::AuthorizationPolicyValidationError::AuthorizationPolicyNotMet`

- `AuthorizationPolicyNotMet` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:621) — 1 caller in `vpapp/src/main/kotlin/BenchBindings0.kt`; ⚠️ no covering tests found
- `AuthorizationPolicyValidationError` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:597) — 5 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationRequestErrorCode.kt`; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluatorTest.kt`
- `AuthorizationPolicyNotMet` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:621
- `AuthorizationPolicyValidationError` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:597
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:18  `import eu.europa.ec.eudi.openid4vp.Client.*`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:19  `import eu.europa.ec.eudi.openid4vp.dcql.CredentialQueryIds`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:20  `import eu.europa.ec.eudi.openid4vp.dcql.DCQL`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:21  `import eu.europa.ec.eudi.openid4vp.dcql.QueryId`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:22  `import eu.europa.ec.eudi.openid4vp.internal.*`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:23  `import eu.europa.ec.eudi.openid4vp.internal.request.RequestUriMethod`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:18  `import eu.europa.ec.eudi.openid4vp.Client.*`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:19  `import eu.europa.ec.eudi.openid4vp.dcql.CredentialQueryIds`

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::AuthorizationPolicyValidationError::AuthorizationPolicyNotMet" (1):

method      calls
  vpapp/src/main/kotlin/BenchBindings0.kt:18
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::AuthorizationPolicyValidationError::AuthorizationPolicyNotMet"
```

</details>


### `eu.europa.ec.eudi.openid4vp::AuthorizationRequestException`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `AuthorizationRequestException`(class:630), `AuthorizationRequestError`(interface:369), `AuthorizationPolicyNotMet`(class:621), `AuthorizationPolicyValidationError`(interface:597)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::AuthorizationRequestException" (2):

method      asException
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:638

method      calls
  vpapp/src/main/kotlin/BenchBindings0.kt:18
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::AuthorizationRequestException"
```

</details>


### `eu.europa.ec.eudi.openid4vp::Resolution::Success`

- `eu.europa.ec.eudi.openid4vp::Resolution::Success` (`openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:656`)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `Success`(class:656), `Resolution`(interface:650), `ResolutionError`(interface:561), `AuthorizationRequestError`(interface:369)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::Resolution::Success" (1):

method      calls
  vpapp/src/main/kotlin/BenchBindings0.kt:18
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::Resolution::Success"
```

</details>


### `eu.europa.ec.eudi.openid4vp::Resolution::Invalid`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `Invalid`(class:665), `Resolution`(interface:650), `ResolutionError`(interface:561), `AuthorizationRequestError`(interface:369)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::Resolution::Invalid" (1):

method      resolveRequestUri
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:191
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp::Resolution::Invalid" (1):

class       Invalid
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:665
```

</details>


### `eu.europa.ec.eudi.openid4vp::ErrorDispatchDetails`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `ErrorDispatchDetails`(class:686), `resolveRequestUri`(method:706), `asException`(method:638), `eu.europa.ec.eudi.openid4vp`(namespace:16)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::ErrorDispatchDetails" (1):

method      applyPolicy
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:106
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp::ErrorDispatchDetails" (1):

class       ErrorDispatchDetails
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:686
```

</details>


### `eu.europa.ec.eudi.openid4vp::PreregisteredClient`

- `PreregisteredClient` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:44) — 6 callers in `vpapp/src/main/kotlin/BenchBindings1.kt`; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/ConfigTests.kt`, `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcherTest.kt`, `vpapp/src/test/kotlin/bench/P1PresentationProtocolTest.kt`, `vpapp/src/test/kotlin/bench/SignedDcApiBindingTest.kt`
- `PreregisteredClient` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:44
  → calls `PreregisteredClient` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:44
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:26  `import eu.europa.ec.eudi.openid4vp.OpenId4VPConfig.Companion.SelfIssued`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:27  `import eu.europa.ec.eudi.openid4vp.ResponseEncryptionConfiguration.NotSupported`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:28  `import eu.europa.ec.eudi.openid4vp.dcql.DCQL`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:26  `import eu.europa.ec.eudi.openid4vp.OpenId4VPConfig.Companion.SelfIssued`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:27  `import eu.europa.ec.eudi.openid4vp.ResponseEncryptionConfiguration.NotSupported`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:28  `import eu.europa.ec.eudi.openid4vp.dcql.DCQL`
- `ec` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `ec` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:26  `import eu.europa.ec.eudi.openid4vp.OpenId4VPConfig.Companion.SelfIssued`

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::PreregisteredClient" (6):

method      `if jar config for multi-signed requests is MultiSignedRequestsPolicy_ExpectPrefix it must include a supported scheme`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/ConfigTests.kt:72

method      `if pre-registered client's jar config contains private keys configuration fails`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/ConfigTests.kt:105

function    config
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcherTest.kt:285

method      calls
  vpapp/src/main/kotlin/BenchBindings1.kt:20

method      openid4vp_244_fetchesGetAndPostAndRejectsInvalidSignedRequest
  vpapp/src/test/kotlin/bench/P1PresentationProtocolTest.kt:45

method      `openid4vp_245 openid4vp_421 signed DC API validates origins signature and validity`
  vpapp/src/test/kotlin/bench/SignedDcApiBindingTest.kt:42
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::PreregisteredClient"
```

</details>


### `eu.europa.ec.eudi.openid4vp::SupportedClientIdPrefix::Preregistered`

- `eu.europa.ec.eudi.openid4vp::SupportedClientIdPrefix::Preregistered` (`openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:73`)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt` — `supportedClientIdPrefix`(method:623), `Preregistered`(class:73), `prefix`(method:156), `SupportedClientIdPrefix`(interface:69)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::SupportedClientIdPrefix::Preregistered"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::SupportedClientIdPrefix::Preregistered"
```

</details>


### `eu.europa.ec.eudi.openid4vp::SupportedClientIdPrefix::RedirectUri`

- `eu.europa.ec.eudi.openid4vp::SupportedClientIdPrefix::RedirectUri` (`openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:85`)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt` — `RedirectUri`(class:85), `supportedClientIdPrefix`(method:623), `prefix`(method:156), `SupportedClientIdPrefix`(interface:69)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::SupportedClientIdPrefix::RedirectUri"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::SupportedClientIdPrefix::RedirectUri"
```

</details>


### `eu.europa.ec.eudi.openid4vp::SupportedClientIdPrefix::DecentralizedIdentifier`

- `eu.europa.ec.eudi.openid4vp::SupportedClientIdPrefix::DecentralizedIdentifier` (`openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:96`)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt` — `DecentralizedIdentifier`(class:96), `supportedClientIdPrefix`(method:623), `prefix`(method:156), `SupportedClientIdPrefix`(interface:69)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::SupportedClientIdPrefix::DecentralizedIdentifier"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::SupportedClientIdPrefix::DecentralizedIdentifier"
```

</details>


### `eu.europa.ec.eudi.openid4vp::SupportedClientIdPrefix::VerifierAttestation`

- `eu.europa.ec.eudi.openid4vp::SupportedClientIdPrefix::VerifierAttestation` (`openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:110`)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt` — `VerifierAttestation`(class:110), `supportedClientIdPrefix`(method:623), `prefix`(method:156), `SupportedClientIdPrefix`(interface:69)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::SupportedClientIdPrefix::VerifierAttestation"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::SupportedClientIdPrefix::VerifierAttestation"
```

</details>


### `eu.europa.ec.eudi.openid4vp::SupportedClientIdPrefix::X509SanDns`

- `eu.europa.ec.eudi.openid4vp::SupportedClientIdPrefix::X509SanDns` (`openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:135`)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt` — `X509SanDns`(class:135), `supportedClientIdPrefix`(method:623), `prefix`(method:156), `SupportedClientIdPrefix`(interface:69)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::SupportedClientIdPrefix::X509SanDns"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::SupportedClientIdPrefix::X509SanDns"
```

</details>


### `eu.europa.ec.eudi.openid4vp::SupportedClientIdPrefix::X509Hash`

- `eu.europa.ec.eudi.openid4vp::SupportedClientIdPrefix::X509Hash` (`openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:152`)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt` — `supportedClientIdPrefix`(method:623), `X509Hash`(class:152), `prefix`(method:156), `SupportedClientIdPrefix`(interface:69)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::SupportedClientIdPrefix::X509Hash"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::SupportedClientIdPrefix::X509Hash"
```

</details>


### `eu.europa.ec.eudi.openid4vp::SupportedTransactionDataType::SdJwtVc`



<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::SupportedTransactionDataType::SdJwtVc"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::SupportedTransactionDataType::SdJwtVc"
```

</details>


### `eu.europa.ec.eudi.openid4vp::SupportedTransactionDataType::MsoMdoc`



<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::SupportedTransactionDataType::MsoMdoc"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::SupportedTransactionDataType::MsoMdoc"
```

</details>


### `eu.europa.ec.eudi.openid4vp::VPConfiguration`

- `VPConfiguration` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:205) — 2 callers in `vpapp/src/main/kotlin/BenchBindings1.kt`; tests: `vpapp/src/test/kotlin/bench/P1PresentationContractsTest.kt`
- `VPConfiguration` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:205
  → calls `PreregisteredClient` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:44
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:26  `import eu.europa.ec.eudi.openid4vp.OpenId4VPConfig.Companion.SelfIssued`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:27  `import eu.europa.ec.eudi.openid4vp.ResponseEncryptionConfiguration.NotSupported`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:28  `import eu.europa.ec.eudi.openid4vp.dcql.DCQL`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:26  `import eu.europa.ec.eudi.openid4vp.OpenId4VPConfig.Companion.SelfIssued`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:27  `import eu.europa.ec.eudi.openid4vp.ResponseEncryptionConfiguration.NotSupported`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:28  `import eu.europa.ec.eudi.openid4vp.dcql.DCQL`
- `ec` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `ec` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:26  `import eu.europa.ec.eudi.openid4vp.OpenId4VPConfig.Companion.SelfIssued`

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::VPConfiguration" (2):

method      calls
  vpapp/src/main/kotlin/BenchBindings1.kt:20

method      `openid4vp_330 openid4vp_353 openid4vp_383 openid4vp_405 openid4vp_406 openid4vp_412 request and wallet configuration`
  vpapp/src/test/kotlin/bench/P1PresentationContractsTest.kt:114
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::VPConfiguration"
```

</details>


### `eu.europa.ec.eudi.openid4vp::ResponseEncryptionConfiguration::Supported`

- `ResponseEncryptionConfiguration` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:225) — 2 callers; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt`, `vpapp/src/test/kotlin/bench/P1PresentationContractsTest.kt`
- `Supported` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:235) — 1 caller in `vpapp/src/main/kotlin/BenchBindings1.kt`; ⚠️ no covering tests found
- `ResponseEncryptionConfiguration` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:225
- `Supported` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:235

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::ResponseEncryptionConfiguration::Supported" (1):

method      calls
  vpapp/src/main/kotlin/BenchBindings1.kt:20
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::ResponseEncryptionConfiguration::Supported"
```

</details>


### `eu.europa.ec.eudi.openid4vp::ResponseEncryptionConfiguration::NotSupported`

- `ResponseEncryptionConfiguration` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:225) — 2 callers; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt`, `vpapp/src/test/kotlin/bench/P1PresentationContractsTest.kt`
- `ResponseEncryptionConfiguration` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:225

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::ResponseEncryptionConfiguration::NotSupported"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::ResponseEncryptionConfiguration::NotSupported"
```

</details>


### `eu.europa.ec.eudi.openid4vp::NonceOption::DoNotUse`

- `NonceOption` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:265) — 2 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt`; tests: `vpapp/src/test/kotlin/bench/ModelFixtures.kt`
- `NonceOption` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:265
  → calls `NonceOption` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:265
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:26  `import eu.europa.ec.eudi.openid4vp.OpenId4VPConfig.Companion.SelfIssued`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:27  `import eu.europa.ec.eudi.openid4vp.ResponseEncryptionConfiguration.NotSupported`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:28  `import eu.europa.ec.eudi.openid4vp.dcql.DCQL`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:26  `import eu.europa.ec.eudi.openid4vp.OpenId4VPConfig.Companion.SelfIssued`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:27  `import eu.europa.ec.eudi.openid4vp.ResponseEncryptionConfiguration.NotSupported`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:28  `import eu.europa.ec.eudi.openid4vp.dcql.DCQL`
- `ec` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `ec` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:26  `import eu.europa.ec.eudi.openid4vp.OpenId4VPConfig.Companion.SelfIssued`

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::NonceOption::DoNotUse"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::NonceOption::DoNotUse"
```

</details>


### `eu.europa.ec.eudi.openid4vp::NonceOption::Use`

- `NonceOption` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:265) — 2 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt`; tests: `vpapp/src/test/kotlin/bench/ModelFixtures.kt`
- `NonceOption` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:265
  → calls `NonceOption` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:265

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::NonceOption::Use" (1):

method      calls
  vpapp/src/main/kotlin/BenchBindings1.kt:20
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::NonceOption::Use"
```

</details>


### `eu.europa.ec.eudi.openid4vp::EncryptionRequirement::NotRequired`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt` — `NotRequired`(class:289), `Required`(class:301), `EncryptionRequirement`(interface:285), `OpenId4VPConfig`(class:538)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::EncryptionRequirement::NotRequired"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::EncryptionRequirement::NotRequired"
```

</details>


### `eu.europa.ec.eudi.openid4vp::EncryptionRequirement::Required`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt` — `Required`(class:301), `EncryptionRequirement`(interface:285), `OpenId4VPConfig`(class:538), `SUPPORTED_ENCRYPTION_ALGORITHMS`(constant:321)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::EncryptionRequirement::Required" (1):

method      calls
  vpapp/src/main/kotlin/BenchBindings1.kt:20
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp::EncryptionRequirement::Required" (1):

method      containsAll
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:416
```

</details>


### `eu.europa.ec.eudi.openid4vp::SupportedRequestUriMethods::Get`

- `SupportedRequestUriMethods` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:331) — 3 callers; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/ConfigTests.kt`, `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/WalletMetaDataTest.kt`, `vpapp/src/test/kotlin/bench/PresentationOperationsTest.kt`
- `SupportedRequestUriMethods` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:331

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::SupportedRequestUriMethods::Get" (1):

function    useGET
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:78
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp::SupportedRequestUriMethods::Get" (1):

method      addAcceptContentTypeJwt
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:218
```

</details>


### `eu.europa.ec.eudi.openid4vp::SupportedRequestUriMethods::Post`

- `SupportedRequestUriMethods` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:331) — 3 callers; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/ConfigTests.kt`, `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/WalletMetaDataTest.kt`, `vpapp/src/test/kotlin/bench/PresentationOperationsTest.kt`
- `Post` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:345) — 1 caller in `vpapp/src/main/kotlin/BenchBindings1.kt`; ⚠️ no covering tests found
- `SupportedRequestUriMethods` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:331
- `Post` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:345
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:26  `import eu.europa.ec.eudi.openid4vp.OpenId4VPConfig.Companion.SelfIssued`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:27  `import eu.europa.ec.eudi.openid4vp.ResponseEncryptionConfiguration.NotSupported`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:28  `import eu.europa.ec.eudi.openid4vp.dcql.DCQL`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:26  `import eu.europa.ec.eudi.openid4vp.OpenId4VPConfig.Companion.SelfIssued`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:27  `import eu.europa.ec.eudi.openid4vp.ResponseEncryptionConfiguration.NotSupported`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:28  `import eu.europa.ec.eudi.openid4vp.dcql.DCQL`
- `ec` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `ec` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:26  `import eu.europa.ec.eudi.openid4vp.OpenId4VPConfig.Companion.SelfIssued`

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::SupportedRequestUriMethods::Post" (1):

function    usePOST
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:85
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp::SupportedRequestUriMethods::Post" (4):

method      submitForm
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:83

method      toString
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:43

method      addAcceptContentTypeJwt
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:218

class       OpenId4VPSpec
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:21
```

</details>


### `eu.europa.ec.eudi.openid4vp::SupportedRequestUriMethods::Both`

- `SupportedRequestUriMethods` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:331) — 3 callers; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/ConfigTests.kt`, `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/WalletMetaDataTest.kt`, `vpapp/src/test/kotlin/bench/PresentationOperationsTest.kt`
- `Both` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:367) — 1 caller in `vpapp/src/main/kotlin/BenchBindings1.kt`; ⚠️ no covering tests found
- `SupportedRequestUriMethods` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:331
- `Both` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:367

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::SupportedRequestUriMethods::Both" (1):

method      calls
  vpapp/src/main/kotlin/BenchBindings1.kt:20
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::SupportedRequestUriMethods::Both"
```

</details>


### `eu.europa.ec.eudi.openid4vp::MultiSignedRequestsPolicy::Expect`

- `MultiSignedRequestsPolicy` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:398) — 1 caller in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt`; ⚠️ no covering tests found
- `Expect` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:399) — 1 caller in `vpapp/src/main/kotlin/BenchBindings1.kt`; ⚠️ no covering tests found
- `MultiSignedRequestsPolicy` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:398
- `Expect` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:399
  → calls `MultiSignedRequestsPolicy` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:398

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::MultiSignedRequestsPolicy::Expect" (1):

method      calls
  vpapp/src/main/kotlin/BenchBindings1.kt:20
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::MultiSignedRequestsPolicy::Expect"
```

</details>


### `eu.europa.ec.eudi.openid4vp::MultiSignedRequestsPolicy::NotSupported`

- `MultiSignedRequestsPolicy` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:398) — 1 caller in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt`; ⚠️ no covering tests found
- `MultiSignedRequestsPolicy` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:398
  → calls `MultiSignedRequestsPolicy` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:398

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::MultiSignedRequestsPolicy::NotSupported"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::MultiSignedRequestsPolicy::NotSupported"
```

</details>


### `eu.europa.ec.eudi.openid4vp::SignedRequestConfiguration`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt` — `SignedRequestConfiguration`(class:415), `OpenId4VPConfig`(class:538), `MAX_CLOCK_SKEW`(constant:430), `Default`(constant:438)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::SignedRequestConfiguration" (10):

method      `if jar config for multi-signed requests is MultiSignedRequestsPolicy_ExpectPrefix it must include a supported scheme`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/ConfigTests.kt:72

method      `SignedRequestConfiguration clockSkew must not exceed 60 seconds`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/ConfigTests.kt:120

function    walletConfig
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/Example.kt:486

function    config
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcherTest.kt:285

method      `test with jar encryption`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/WalletMetaDataTest.kt:31

method      `test without jar encryption`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/WalletMetaDataTest.kt:63

method      calls
  vpapp/src/main/kotlin/BenchBindings1.kt:20

method      openid4vp_244_fetchesGetAndPostAndRejectsInvalidSignedRequest
  vpapp/src/test/kotlin/bench/P1PresentationProtocolTest.kt:45

method      `openid4vp_245 openid4vp_421 signed DC API validates origins signature and validity`
  vpapp/src/test/kotlin/bench/SignedDcApiBindingTest.kt:42

method      `openid4vp_330 openid4vp_353 openid4vp_383 openid4vp_405 openid4vp_406 openid4vp_412 request and wallet configuration`
  vpapp/src/test/kotlin/bench/P1PresentationContractsTest.kt:114
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::SignedRequestConfiguration"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RegistrationCertificatePolicy::Authorization::Granted`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt` — `Granted`(class:488), `Authorization`(interface:487), `RegistrationCertificatePolicy`(interface:469), `NotGranted`(class:492)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::RegistrationCertificatePolicy::Authorization::Granted" (12):

function    invoke
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt:38

method      `and registration policy is set, requests without WRPRC cannot be resolved`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/WrprcTest.kt:151

method      `and wrprc policy evaluation has violation warnings, resolution succeeds and warnings are reflected in Resolution`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/WrprcTest.kt:177

method      `and registration policy is set, requests without WRPRC cannot be resolved`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/WrprcTest.kt:303

method      `and wrprc policy evaluation has violation warnings, resolution succeeds and warnings are reflected in Resolution`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/WrprcTest.kt:333

method      `evaluate throws MissingRequiredRegistrationCertificate when client is X509Hash and verifierInfo is null`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluatorTest.kt:68

method      `evaluate throws MissingRequiredRegistrationCertificate when client is X509Hash and WRPRC is missing`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluatorTest.kt:81

method      `evaluate throws MultipleRegistrationCertificates when more than one registration certificates are provided`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluatorTest.kt:103

method      `evaluate throws MalformedRegistrationCertificate when WRPRC is passed as Attestation with credentialIds not null`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluatorTest.kt:129

method      `evaluate calls policy and returns its result when everything is valid`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluatorTest.kt:154

method      calls
  vpapp/src/main/kotlin/BenchBindings1.kt:20

method      `openid4vp_254 openid4vp_255 openid4vp_372 openid4vp_774 openid4vp_775 forwards certificate and DID inputs`
  vpapp/src/test/kotlin/bench/PresentationOperationsTest.kt:76
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RegistrationCertificatePolicy::Authorization::Granted"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RegistrationCertificatePolicy::Authorization::NotGranted`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt` — `NotGranted`(class:492), `Granted`(class:488), `Authorization`(interface:487), `RegistrationCertificatePolicy`(interface:469)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::RegistrationCertificatePolicy::Authorization::NotGranted" (4):

method      `and wrprc policy evaluation fails, resolution fails with AuthorizationPolicyNotMet`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/WrprcTest.kt:226

method      `and wrprc policy evaluation fails, resolution fails with AuthorizationPolicyNotMet`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/WrprcTest.kt:384

method      `evaluate returns Granted when client is not X509Hash`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluatorTest.kt:53

method      calls
  vpapp/src/main/kotlin/BenchBindings1.kt:20
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RegistrationCertificatePolicy::Authorization::NotGranted"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RegistrationCertificatePolicy::PolicyViolation`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt` — `PolicyViolation`(class:510), `RegistrationCertificatePolicy`(interface:469), `OpenId4VPConfig`(class:538), `invoke`(method:470)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::RegistrationCertificatePolicy::PolicyViolation" (5):

method      `and wrprc policy evaluation has violation warnings, resolution succeeds and warnings are reflected in Resolution`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/WrprcTest.kt:177

method      `and wrprc policy evaluation fails, resolution fails with AuthorizationPolicyNotMet`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/WrprcTest.kt:226

method      `and wrprc policy evaluation has violation warnings, resolution succeeds and warnings are reflected in Resolution`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/WrprcTest.kt:333

method      `and wrprc policy evaluation fails, resolution fails with AuthorizationPolicyNotMet`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/WrprcTest.kt:384

method      calls
  vpapp/src/main/kotlin/BenchBindings1.kt:20
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RegistrationCertificatePolicy::PolicyViolation"
```

</details>


### `eu.europa.ec.eudi.openid4vp::OpenId4VPConfig`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt` — `OpenId4VPConfig`(class:538), `eu.europa.ec.eudi.openid4vp`(namespace:16), `SelfIssued`(constant:619), `supportedClientIdPrefix`(method:623)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::OpenId4VPConfig" (2):

method      matchExpectedClientPrefix
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:221

method      originalClientIdAndPrefix
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:330
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp::OpenId4VPConfig" (1):

method      prefix
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:156
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::UnvalidatedRequestObject`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt` — `UnvalidatedRequestObject`(class:30), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16), `ReceivedRequest`(interface:47), `from`(method:78)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::UnvalidatedRequestObject" (20):

namespace   eu.europa.ec.eudi.openid4vp
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/SignedRequestOps.kt:16

namespace   eu.europa.ec.eudi.openid4vp
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/TestUtilities.kt:16

namespace   eu.europa.ec.eudi.openid4vp
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:16

method      notSecured
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:157

function    unvalidatedRequestOverRedirects
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/SignedRequestOps.kt:168

function    unvalidatedRequestOverDCApi
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/SignedRequestOps.kt:190

method      `if request is multi-signed, client in resolved request object must match wallet's configuration`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:1152

method      `if request is multi-signed, if no matching client authentication present, resolution fails`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:1183

method      `if request is multi-signed, if no matching expected origin present, resolution fails`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:1213

method      `if client_id is missing, authentication fails`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:59

method      `if 'origin' is used as a client id prefix, authentication fails`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:68

method      `if request is not signed, authentication succeeds`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:99

method      `if  request is signed, authentication fails`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:111

method      `if  redirect_uri is insecure, authentication fails`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:127

method      `if request is signed by a pre-registered client, authentication succeeds`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:174

method      `if client_id contains colon char and is not one of the known prefixes, fallback to pre-registered client prefix`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:187

method      `if kid uses registrable name extension of victim DID, authentication fails`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:317

method      `if request is unsinged the resolved client must be Origin`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:528

method      `if expected scheme is found request client is properly authenticated`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:544

method      `if request expected scheme is not found in request fail`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:558
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp.internal.request::UnvalidatedRequestObject"
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::ReceivedRequest::Unsigned`

- `ReceivedRequest` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt:47) — 3 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt`; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/SignedRequestOps.kt`, `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/TestUtilities.kt`
- `Unsigned` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt:48) — 1 caller in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt`; ⚠️ no covering tests found
- `ReceivedRequest` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt:47
- `Unsigned` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt:48

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::ReceivedRequest::Unsigned" (1):

method      makeReceivedRequest
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt:68
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp.internal.request::ReceivedRequest::Unsigned"
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::ReceivedRequest::Signed`

- `ReceivedRequest` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt:47) — 3 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt`; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/SignedRequestOps.kt`, `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/TestUtilities.kt`
- `Signed` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt:52) — 2 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt`; ⚠️ no covering tests found
- `ReceivedRequest` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt:47
- `Signed` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt:52
  ← used by `invoke` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt:56

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp.internal.request::ReceivedRequest::Signed"
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::ReceivedRequest::Signed" (2):

method      from
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt:78

class       Signed
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt:52
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::ReceivedRequest::MultiSigned`

- `ReceivedRequest` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt:47) — 3 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt`; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/SignedRequestOps.kt`, `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/TestUtilities.kt`
- `MultiSigned` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt:60) — 1 caller in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt`; ⚠️ no covering tests found
- `ReceivedRequest` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt:47
- `MultiSigned` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt:60

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::ReceivedRequest::MultiSigned" (1):

method      makeReceivedRequest
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt:68
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp.internal.request::ReceivedRequest::MultiSigned"
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::ClientMetaDataValidator`

- `ClientMetaDataValidator` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:35) — 3 callers; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponseBuilderTest.kt`, `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponseDispatcherTest.kt`, `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt`
- `ClientMetaDataValidator` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:35
- `request` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:16  `package eu.europa.ec.eudi.openid4vp.internal.request`
- `request` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:31  `import io.ktor.client.request.*`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:16  `package eu.europa.ec.eudi.openid4vp.internal.request`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:22  `import eu.europa.ec.eudi.openid4vp.*`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:23  `import eu.europa.ec.eudi.openid4vp.RequestValidationError.UnsupportedClientMetaData`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:24  `import eu.europa.ec.eudi.openid4vp.dcql.DCQL`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:25  `import eu.europa.ec.eudi.openid4vp.internal.ensure`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:26  `import eu.europa.ec.eudi.openid4vp.internal.ensureNotNull`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:27  `import eu.europa.ec.eudi.openid4vp.internal.jsonSupport`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:28  `import eu.europa.ec.eudi.openid4vp.internal.response.EncrypterFactory`

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::ClientMetaDataValidator" (8):

method      responseEncryptionSpecification
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:359

method      optionalClientMetaData
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:378

function    test
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponseBuilderTest.kt:105

function    test
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponseDispatcherTest.kt:111

method      createOpenId4VPRequest
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:98

method      `client metadata does not match with wallet's supported algorithms`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:222

method      createOpenID4VPRequestWithDCQL
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:573

method      `if response mode is dc_api jwt, positive consensus is assembled as an encrypted response embedded in JsonObject`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:999
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::ClientMetaDataValidator" (9):

function    jwks
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:86

function    responseEncryptionMethodsSupported
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:109

method      requiresEncryption
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:264

function    ensure
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:27

function    ensureNotNull
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:38

function    responseEncryptionSpecification
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:154

function    vpFormats
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:123

class       ValidatedClientMetaData
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ValidatedClientMetaData.kt:33

class       OpenId4VPSpec
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:21
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::DefaultRequestResolverOverDCApi`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt` — `DefaultRequestResolverOverDCApi`(class:45), `resolveRequestObject`(method:49), `makeReceivedRequest`(method:68), `invoke`(method:88)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::DefaultRequestResolverOverDCApi" (1):

method      resolveRequestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:727
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::DefaultRequestResolverOverDCApi" (4):

method      makeReceivedRequest
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt:68

method      from
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt:35

method      authenticateRequestOverDCApi
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:97

method      validateDCApiRequestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:34
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::VerifierInfoTO`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt` — `VerifierInfoTO`(class:33), `toString`(method:43), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16), `notSecured`(method:157)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::VerifierInfoTO" (4):

function    responseUri
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:381

function    redirectUri
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:399

method      toKtorUrl
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:474

method      postForJAR
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:201
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp.internal.request::VerifierInfoTO"
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::TransactionDataTO`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt` — `TransactionDataTO`(class:49), `toString`(method:59), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16), `notSecured`(method:157)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp.internal.request::TransactionDataTO"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp.internal.request::TransactionDataTO"
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::UnvalidatedRequest::Plain`

- `UnvalidatedRequest` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:75) — 6 callers; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcherTest.kt`
- `Plain` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:76) — 1 caller in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt`; ⚠️ no covering tests found
- `UnvalidatedRequest` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:75
- `Plain` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:76
  ← used by `notSecured` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:157

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::UnvalidatedRequest::Plain" (1):

method      notSecured
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:157
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp.internal.request::UnvalidatedRequest::Plain"
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::UnvalidatedRequest::JwtSecured::PassByValue`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt` — `PassByValue`(class:92), `JwtSecured`(interface:83), `UnvalidatedRequest`(interface:75), `make`(method:111)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::UnvalidatedRequest::JwtSecured::PassByValue" (1):

method      make
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:111
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp.internal.request::UnvalidatedRequest::JwtSecured::PassByValue"
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::UnvalidatedRequest::JwtSecured::PassByReference`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt` — `PassByReference`(class:100), `JwtSecured`(interface:83), `UnvalidatedRequest`(interface:75), `make`(method:111)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::UnvalidatedRequest::JwtSecured::PassByReference" (7):

method      make
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:111

method      `request uri method post - fetching fails on error`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcherTest.kt:45

method      `request uri method post - fails on audience mismatch`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcherTest.kt:76

method      `request uri method post - fetch signed request object`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcherTest.kt:117

method      `request uri method post - fetch signed request object on audience mismatch with check disabled`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcherTest.kt:153

method      `request uri method post - decryption fails when jar is not encrypted with jwk in jwks`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcherTest.kt:189

method      `request uri method post - fetch encrypted and signed request object`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcherTest.kt:237
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp.internal.request::UnvalidatedRequest::JwtSecured::PassByReference"
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::DefaultRequestResolverOverHttp`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt` — `DefaultRequestResolverOverHttp`(class:182), `resolveRequestUri`(method:186), `resolveRequestUri`(method:191), `validateRequestObject`(method:223)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::DefaultRequestResolverOverHttp" (5):

method      `error dispatch with non-HTTPS response_uri should be non-dispatchable`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:648

method      `error dispatch with non-HTTPS redirect_uri should be non-dispatchable`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:671

method      `error dispatch with both redirect_uri and response_uri should be non-dispatchable`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:693

method      `error dispatch with valid HTTPS URI should be dispatchable under AllClients policy`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:717

method      resolveRequestUri
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:706
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp.internal.request::DefaultRequestResolverOverHttp"
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::AuthenticatedClient::Preregistered`



<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp.internal.request::AuthenticatedClient::Preregistered"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp.internal.request::AuthenticatedClient::Preregistered"
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::AuthenticatedClient::RedirectUri`



<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp.internal.request::AuthenticatedClient::RedirectUri"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp.internal.request::AuthenticatedClient::RedirectUri"
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::AuthenticatedClient::DecentralizedIdentifier`



<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp.internal.request::AuthenticatedClient::DecentralizedIdentifier"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp.internal.request::AuthenticatedClient::DecentralizedIdentifier"
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::AuthenticatedClient::VerifierAttestation`



<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp.internal.request::AuthenticatedClient::VerifierAttestation"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp.internal.request::AuthenticatedClient::VerifierAttestation"
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::AuthenticatedClient::X509SanDns`



<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp.internal.request::AuthenticatedClient::X509SanDns"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp.internal.request::AuthenticatedClient::X509SanDns"
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::AuthenticatedClient::X509Hash`



<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp.internal.request::AuthenticatedClient::X509Hash"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp.internal.request::AuthenticatedClient::X509Hash"
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::AuthenticatedClient::Origin`



<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp.internal.request::AuthenticatedClient::Origin"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp.internal.request::AuthenticatedClient::Origin"
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::AuthenticatedRequest`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt` — `AuthenticatedRequest`(class:88), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16), `authenticateRequestOverDCApi`(method:97), `authenticateRequestOverHttp`(method:125)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::AuthenticatedRequest" (2):

method      authenticateRequestOverDCApi
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:97

method      authenticateRequestOverHttp
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:125
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp.internal.request::AuthenticatedRequest"
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::RequestAuthenticator`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt` — `RequestAuthenticator`(class:93), `authenticateRequestOverDCApi`(method:97), `authenticateRequestOverHttp`(method:125), `invoke`(method:146)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::RequestAuthenticator" (1):

method      resolveRequestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt:49
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::RequestAuthenticator" (5):

method      authenticateClientOverDCApi
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:163

method      verifySignature
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:444

method      requestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:514

method      extendWithHeaderAttributes
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:517

class       AuthenticatedRequest
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:88
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::ClientAuthenticator`

- `ClientAuthenticator` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:154) — 2 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt`; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt`
- `ClientAuthenticator` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:154
  ← used by `invoke` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:146
- `invoke` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:146
  → calls `RequestAuthenticator` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:93
  → calls `ClientAuthenticator` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:154
  → calls `JarJwtSignatureVerifier` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:441
- `request` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:16  `package eu.europa.ec.eudi.openid4vp.internal.request`
- `request` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:99  `request: ReceivedRequest,`
- `request` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:101  `val (client, signedJwt) = clientAuthenticator.authenticateClientOverDCApi(origin, request)`
- `request` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:102  `return when (request) {`
- `request` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:104  `AuthenticatedRequest(client, request.requestObject)`
- `request` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:109  `"Expected a signed request but was not."`
- `request` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:115  `when (request) {`
- `request` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:125  `suspend fun authenticateRequestOverHttp(request: ReceivedRequest): AuthenticatedRequest =`
- `request` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:127  `val client = clientAuthenticator.authenticateClientOverHttp(request)`
- `request` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:128  `when (request) {`

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::ClientAuthenticator" (4):

method      authenticateRequestOverDCApi
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:97

method      `if request is unsinged the resolved client must be Origin`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:528

method      `if expected scheme is found request client is properly authenticated`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:544

method      `if request expected scheme is not found in request fail`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:558
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::ClientAuthenticator" (4):

method      toSignedJwt
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt:86

method      originalClientIdAndPrefix
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:330

method      requestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:514

method      authenticateClientPrefix
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:250
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::JarJwtSignatureVerifier`

- `JarJwtSignatureVerifier` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:441) — 1 caller in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt`; ⚠️ no covering tests found
- `JarJwtSignatureVerifier` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:441
  ← used by `invoke` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:146
- `invoke` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:146
  → calls `RequestAuthenticator` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:93
  → calls `ClientAuthenticator` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:154
  → calls `JarJwtSignatureVerifier` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:441
- `request` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:16  `package eu.europa.ec.eudi.openid4vp.internal.request`
- `request` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:99  `request: ReceivedRequest,`
- `request` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:101  `val (client, signedJwt) = clientAuthenticator.authenticateClientOverDCApi(origin, request)`
- `request` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:102  `return when (request) {`
- `request` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:104  `AuthenticatedRequest(client, request.requestObject)`
- `request` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:109  `"Expected a signed request but was not."`
- `request` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:115  `when (request) {`
- `request` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:125  `suspend fun authenticateRequestOverHttp(request: ReceivedRequest): AuthenticatedRequest =`
- `request` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:127  `val client = clientAuthenticator.authenticateClientOverHttp(request)`
- `request` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:128  `when (request) {`

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::JarJwtSignatureVerifier" (2):

method      authenticateRequestOverDCApi
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:97

method      authenticateRequestOverHttp
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:125
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::JarJwtSignatureVerifier" (4):

method      jwsKeySelector
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:465

function    invalidJarJwt
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:512

class       TimeChecks
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:565

class       OpenId4VPSpec
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:21
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::VerifierAttestationClaims`

- `VerifierAttestationClaims` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:528) — 1 caller in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt`; ⚠️ no covering tests found
- `verifierAttestationClaims` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:539) — 1 caller in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt`; ⚠️ no covering tests found
- `VerifierAttestationClaims` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:528
  ← used by `verifierAttestationClaims` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:539
- `verifierAttestationClaims` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:539
  ← used by `verifierAttestation` (function) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:390
  → calls `VerifierAttestationClaims` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:528
- `request` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:16  `package eu.europa.ec.eudi.openid4vp.internal.request`
- `request` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:99  `request: ReceivedRequest,`
- `request` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:101  `val (client, signedJwt) = clientAuthenticator.authenticateClientOverDCApi(origin, request)`
- `request` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:102  `return when (request) {`
- `request` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:104  `AuthenticatedRequest(client, request.requestObject)`
- `request` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:109  `"Expected a signed request but was not."`
- `request` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:115  `when (request) {`
- `request` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:125  `suspend fun authenticateRequestOverHttp(request: ReceivedRequest): AuthenticatedRequest =`
- `request` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:127  `val client = clientAuthenticator.authenticateClientOverHttp(request)`
- `request` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:128  `when (request) {`

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::VerifierAttestationClaims" (1):

method      verifierAttestationClaims
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:539
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp.internal.request::VerifierAttestationClaims"
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::TimeChecks`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt` — `TimeChecks`(class:565), `verify`(method:569), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16), `verifierAttestation`(function:390)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::TimeChecks" (3):

function    verifierAttestation
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:390

function    validateChain
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/TestUtilities.kt:69

method      withApiButton
  vpapp/src/androidTest/kotlin/bench/tests/ButtonInstrumentedTest.kt:273
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp.internal.request::TimeChecks"
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::RequestFetcher`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt` — `RequestFetcher`(class:44), `fetchRequest`(method:51), `fetchJwtWalletNonceAndAudience`(method:69), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::RequestFetcher" (7):

method      fetchRequest
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:228

method      `request uri method post - fetching fails on error`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcherTest.kt:45

method      `request uri method post - fails on audience mismatch`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcherTest.kt:76

method      `request uri method post - fetch signed request object`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcherTest.kt:117

method      `request uri method post - fetch signed request object on audience mismatch with check disabled`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcherTest.kt:153

method      `request uri method post - decryption fails when jar is not encrypted with jwk in jwks`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcherTest.kt:189

method      `request uri method post - fetch encrypted and signed request object`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcherTest.kt:237
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::RequestFetcher" (2):

method      fetchJwtWalletNonceAndAudience
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:69

method      ensureValid
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:132
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt` — `RequestObjectValidator`(class:31), `validateDCApiRequestObject`(method:34), `validateHttpRequestObject`(method:83), `requiredDcqlQuery`(method:123)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator" (1):

method      resolveRequestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt:49
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator" (14):

method      ensureVpTokenResponseType
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:367

method      requiredNonce
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:359

method      requiredScope
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:345

method      mergeOrNull
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:53

method      filter
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:425

method      items
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:38

method      requiredDcqlQuery
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:123

method      requiredResponseModeOverDCApi
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:329

method      optionalClientMetaData
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:378

method      optionalTransactionData
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:173

method      optionalVerifierInfo
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:187

method      requireExpectedOrigins
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:412

method      toClient
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:425

class       ResolvedRequestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:354
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::UnvalidatedClientMetaData`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ValidatedClientMetaData.kt` — `UnvalidatedClientMetaData`(class:26), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16), `ValidatedClientMetaData`(class:33)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::UnvalidatedClientMetaData" (11):

namespace   eu.europa.ec.eudi.openid4vp
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/SignedRequestOps.kt:16

namespace   eu.europa.ec.eudi.openid4vp
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/TransactionDataTest.kt.kt:16

namespace   eu.europa.ec.eudi.openid4vp
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:16

namespace   eu.europa.ec.eudi.openid4vp
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/WrprcTest.kt:16

namespace   eu.europa.ec.eudi.openid4vp.internal.response
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponseBuilderTest.kt:16

namespace   eu.europa.ec.eudi.openid4vp.internal.response
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponseDispatcherTest.kt:16

namespace   eu.europa.ec.eudi.openid4vp.internal.response
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:16

function    test
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:240

function    test
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:286

function    test
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:331

method      `error dispatch with client URI mismatch should be non-dispatchable`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:740
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp.internal.request::UnvalidatedClientMetaData"
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::ValidatedClientMetaData`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ValidatedClientMetaData.kt` — `ValidatedClientMetaData`(class:33), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16), `UnvalidatedClientMetaData`(class:26), `ValidatedClientMetaData.kt`(file:1)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::ValidatedClientMetaData" (2):

namespace   eu.europa.ec.eudi.openid4vp.internal.response
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:16

method      validateClientMetaData
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:36
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp.internal.request::ValidatedClientMetaData"
```

</details>


### `eu.europa.ec.eudi.openid4vp::Client`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `Client`(interface:38), `eu.europa.ec.eudi.openid4vp`(namespace:16), `Preregistered`(class:39), `RedirectUri`(class:44)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::Client" (8):

method      responseEncryptionSpecification
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:359

method      optionalClientMetaData
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:378

function    test
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponseBuilderTest.kt:105

function    test
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponseDispatcherTest.kt:111

method      createOpenId4VPRequest
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:98

method      `client metadata does not match with wallet's supported algorithms`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:222

method      createOpenID4VPRequestWithDCQL
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:573

method      `if response mode is dc_api jwt, positive consensus is assembled as an encrypted response embedded in JsonObject`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:999
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp::Client" (9):

function    jwks
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:86

function    responseEncryptionMethodsSupported
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:109

method      requiresEncryption
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:264

function    ensure
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:27

function    ensureNotNull
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:38

function    responseEncryptionSpecification
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:154

function    vpFormats
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:123

class       ValidatedClientMetaData
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ValidatedClientMetaData.kt:33

class       OpenId4VPSpec
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:21
```

</details>


### `eu.europa.ec.eudi.openid4vp::TransactionData`

- `TransactionData` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:127) — 2 callers; tests: `vpapp/src/test/kotlin/bench/FixtureContracts.kt`, `vpapp/src/test/kotlin/bench/P1PresentationContractsTest.kt`
- `TransactionData` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:127
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:18  `import eu.europa.ec.eudi.openid4vp.Client.*`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:19  `import eu.europa.ec.eudi.openid4vp.dcql.CredentialQueryIds`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:20  `import eu.europa.ec.eudi.openid4vp.dcql.DCQL`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:21  `import eu.europa.ec.eudi.openid4vp.dcql.QueryId`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:22  `import eu.europa.ec.eudi.openid4vp.internal.*`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:23  `import eu.europa.ec.eudi.openid4vp.internal.request.RequestUriMethod`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:18  `import eu.europa.ec.eudi.openid4vp.Client.*`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:19  `import eu.europa.ec.eudi.openid4vp.dcql.CredentialQueryIds`

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::TransactionData" (1):

method      optionalTransactionData
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:173
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp::TransactionData" (3):

method      ensureSdJwtVcSupported
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:487

method      ofType
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:484

method      ensureMsoMdocSupported
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:502
```

</details>


### `eu.europa.ec.eudi.openid4vp::AuthorizationRequestError`

- `AuthorizationRequestError` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:369) — 2 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationRequestErrorCode.kt`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/ErrorResponse.kt`; ⚠️ no covering tests found
- `AuthorizationRequestError` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:369

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::AuthorizationRequestError" (20):

method      asFailure
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:644

function    resolveCommonGround
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:198

function    common
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:231

function    common
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:257

method      from
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt:35

function    clientId
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:118

method      make
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:111

function    invoke
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt:38

method      registrationCertificate
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt:59

method      apply
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:185

method      matchExpectedClientPrefix
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:221

method      authenticateClientPrefix
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:250

method      originalClientIdAndPrefix
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:330

method      jwsKeySelector
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:465

method      requiredDcqlQuery
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:123

function    requiredRedirectUriAndNotProvidedResponseUri
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:218

function    requiredResponseUriAndNotProvidedRedirectUri
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:237

method      requiredNonce
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:359

method      ensureVpTokenResponseType
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:367

method      requireExpectedOrigins
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:412
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp::AuthorizationRequestError" (1):

class       AuthorizationRequestException
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:630
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `RequestValidationError`(interface:378), `AuthorizationRequestError`(interface:369), `InvalidJarJwt`(class:379), `InvalidUseOfBothRequestAndRequestUri`(class:383)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError"
```

</details>


### `eu.europa.ec.eudi.openid4vp::ResolutionError`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `ResolutionError`(interface:561), `Resolution`(interface:650), `AuthorizationRequestError`(interface:369), `UnknownScope`(class:562)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::ResolutionError"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::ResolutionError"
```

</details>


### `eu.europa.ec.eudi.openid4vp::AuthorizationPolicyValidationError`

- `AuthorizationPolicyValidationError` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:597) — 5 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationRequestErrorCode.kt`; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluatorTest.kt`
- `AuthorizationPolicyValidationError` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:597
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:18  `import eu.europa.ec.eudi.openid4vp.Client.*`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:19  `import eu.europa.ec.eudi.openid4vp.dcql.CredentialQueryIds`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:20  `import eu.europa.ec.eudi.openid4vp.dcql.DCQL`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:21  `import eu.europa.ec.eudi.openid4vp.dcql.QueryId`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:22  `import eu.europa.ec.eudi.openid4vp.internal.*`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:23  `import eu.europa.ec.eudi.openid4vp.internal.request.RequestUriMethod`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:18  `import eu.europa.ec.eudi.openid4vp.Client.*`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:19  `import eu.europa.ec.eudi.openid4vp.dcql.CredentialQueryIds`

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::AuthorizationPolicyValidationError" (5):

namespace   eu.europa.ec.eudi.openid4vp.internal.request
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt:16

namespace   eu.europa.ec.eudi.openid4vp.internal.response
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationRequestErrorCode.kt:16

method      `evaluate throws MissingRequiredRegistrationCertificate when client is X509Hash and verifierInfo is null`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluatorTest.kt:68

method      `evaluate throws MissingRequiredRegistrationCertificate when client is X509Hash and WRPRC is missing`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluatorTest.kt:81

method      `evaluate throws MultipleRegistrationCertificates when more than one registration certificates are provided`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluatorTest.kt:103
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::AuthorizationPolicyValidationError"
```

</details>


### `eu.europa.ec.eudi.openid4vp::Resolution`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `Resolution`(interface:650), `ResolutionError`(interface:561), `AuthorizationRequestError`(interface:369), `Success`(class:656)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::Resolution" (2):

function    resolveRequestUri
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:61

function    resolveRequestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:85
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::Resolution"
```

</details>


### `eu.europa.ec.eudi.openid4vp::AuthorizationRequestOverHttpResolver`

- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:18  `import eu.europa.ec.eudi.openid4vp.Client.*`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:19  `import eu.europa.ec.eudi.openid4vp.dcql.CredentialQueryIds`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:20  `import eu.europa.ec.eudi.openid4vp.dcql.DCQL`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:21  `import eu.europa.ec.eudi.openid4vp.dcql.QueryId`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:22  `import eu.europa.ec.eudi.openid4vp.internal.*`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:23  `import eu.europa.ec.eudi.openid4vp.internal.request.RequestUriMethod`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:18  `import eu.europa.ec.eudi.openid4vp.Client.*`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:19  `import eu.europa.ec.eudi.openid4vp.dcql.CredentialQueryIds`

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::AuthorizationRequestOverHttpResolver"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::AuthorizationRequestOverHttpResolver"
```

</details>


### `eu.europa.ec.eudi.openid4vp::AuthorizationRequestOverDCApiResolver`

- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:18  `import eu.europa.ec.eudi.openid4vp.Client.*`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:19  `import eu.europa.ec.eudi.openid4vp.dcql.CredentialQueryIds`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:20  `import eu.europa.ec.eudi.openid4vp.dcql.DCQL`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:21  `import eu.europa.ec.eudi.openid4vp.dcql.QueryId`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:22  `import eu.europa.ec.eudi.openid4vp.internal.*`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:23  `import eu.europa.ec.eudi.openid4vp.internal.request.RequestUriMethod`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:18  `import eu.europa.ec.eudi.openid4vp.Client.*`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:19  `import eu.europa.ec.eudi.openid4vp.dcql.CredentialQueryIds`

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::AuthorizationRequestOverDCApiResolver"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::AuthorizationRequestOverDCApiResolver"
```

</details>


### `eu.europa.ec.eudi.openid4vp::X509CertificateTrust`

- `X509CertificateTrust` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:58) — 1 caller; tests: `vpapp/src/test/kotlin/bench/PresentationOperationsTest.kt`
- `X509CertificateTrust` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:58
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:26  `import eu.europa.ec.eudi.openid4vp.OpenId4VPConfig.Companion.SelfIssued`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:27  `import eu.europa.ec.eudi.openid4vp.ResponseEncryptionConfiguration.NotSupported`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:28  `import eu.europa.ec.eudi.openid4vp.dcql.DCQL`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:26  `import eu.europa.ec.eudi.openid4vp.OpenId4VPConfig.Companion.SelfIssued`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:27  `import eu.europa.ec.eudi.openid4vp.ResponseEncryptionConfiguration.NotSupported`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:28  `import eu.europa.ec.eudi.openid4vp.dcql.DCQL`
- `ec` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `ec` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:26  `import eu.europa.ec.eudi.openid4vp.OpenId4VPConfig.Companion.SelfIssued`

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::X509CertificateTrust" (1):

method      `openid4vp_254 openid4vp_255 openid4vp_372 openid4vp_774 openid4vp_775 forwards certificate and DID inputs`
  vpapp/src/test/kotlin/bench/PresentationOperationsTest.kt:76
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::X509CertificateTrust"
```

</details>


### `eu.europa.ec.eudi.openid4vp::LookupPublicKeyByDIDUrl`

- `LookupPublicKeyByDIDUrl` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:62) — 2 callers; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt`, `vpapp/src/test/kotlin/bench/PresentationOperationsTest.kt`
- `LookupPublicKeyByDIDUrl` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:62
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:26  `import eu.europa.ec.eudi.openid4vp.OpenId4VPConfig.Companion.SelfIssued`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:27  `import eu.europa.ec.eudi.openid4vp.ResponseEncryptionConfiguration.NotSupported`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:28  `import eu.europa.ec.eudi.openid4vp.dcql.DCQL`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:26  `import eu.europa.ec.eudi.openid4vp.OpenId4VPConfig.Companion.SelfIssued`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:27  `import eu.europa.ec.eudi.openid4vp.ResponseEncryptionConfiguration.NotSupported`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:28  `import eu.europa.ec.eudi.openid4vp.dcql.DCQL`
- `ec` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `ec` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:26  `import eu.europa.ec.eudi.openid4vp.OpenId4VPConfig.Companion.SelfIssued`

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::LookupPublicKeyByDIDUrl" (2):

method      `if resolution fails, authentication fails`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:342

method      `openid4vp_254 openid4vp_255 openid4vp_372 openid4vp_774 openid4vp_775 forwards certificate and DID inputs`
  vpapp/src/test/kotlin/bench/PresentationOperationsTest.kt:76
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::LookupPublicKeyByDIDUrl"
```

</details>


### `eu.europa.ec.eudi.openid4vp::SupportedClientIdPrefix`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt` — `supportedClientIdPrefix`(method:623), `prefix`(method:156), `SupportedClientIdPrefix`(interface:69), `Supported`(class:235)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::SupportedClientIdPrefix" (2):

method      matchExpectedClientPrefix
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:221

method      originalClientIdAndPrefix
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:330
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp::SupportedClientIdPrefix" (1):

method      prefix
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:156
```

</details>


### `eu.europa.ec.eudi.openid4vp::SupportedTransactionDataType`

- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:26  `import eu.europa.ec.eudi.openid4vp.OpenId4VPConfig.Companion.SelfIssued`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:27  `import eu.europa.ec.eudi.openid4vp.ResponseEncryptionConfiguration.NotSupported`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:28  `import eu.europa.ec.eudi.openid4vp.dcql.DCQL`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:26  `import eu.europa.ec.eudi.openid4vp.OpenId4VPConfig.Companion.SelfIssued`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:27  `import eu.europa.ec.eudi.openid4vp.ResponseEncryptionConfiguration.NotSupported`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:28  `import eu.europa.ec.eudi.openid4vp.dcql.DCQL`
- `ec` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `ec` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:26  `import eu.europa.ec.eudi.openid4vp.OpenId4VPConfig.Companion.SelfIssued`

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::SupportedTransactionDataType"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::SupportedTransactionDataType"
```

</details>


### `eu.europa.ec.eudi.openid4vp::ResponseEncryptionConfiguration`

- `ResponseEncryptionConfiguration` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:225) — 2 callers; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt`, `vpapp/src/test/kotlin/bench/P1PresentationContractsTest.kt`
- `ResponseEncryptionConfiguration` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:225
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:26  `import eu.europa.ec.eudi.openid4vp.OpenId4VPConfig.Companion.SelfIssued`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:27  `import eu.europa.ec.eudi.openid4vp.ResponseEncryptionConfiguration.NotSupported`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:28  `import eu.europa.ec.eudi.openid4vp.dcql.DCQL`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:26  `import eu.europa.ec.eudi.openid4vp.OpenId4VPConfig.Companion.SelfIssued`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:27  `import eu.europa.ec.eudi.openid4vp.ResponseEncryptionConfiguration.NotSupported`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:28  `import eu.europa.ec.eudi.openid4vp.dcql.DCQL`
- `ec` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `ec` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:26  `import eu.europa.ec.eudi.openid4vp.OpenId4VPConfig.Companion.SelfIssued`

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::ResponseEncryptionConfiguration" (2):

method      `client metadata does not match with wallet's supported algorithms`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:222

method      `openid4vp_330 openid4vp_353 openid4vp_383 openid4vp_405 openid4vp_406 openid4vp_412 request and wallet configuration`
  vpapp/src/test/kotlin/bench/P1PresentationContractsTest.kt:114
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::ResponseEncryptionConfiguration"
```

</details>


### `eu.europa.ec.eudi.openid4vp::NonceOption`

- `NonceOption` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:265) — 2 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt`; tests: `vpapp/src/test/kotlin/bench/ModelFixtures.kt`
- `NonceOption` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:265
  → calls `NonceOption` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:265
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:26  `import eu.europa.ec.eudi.openid4vp.OpenId4VPConfig.Companion.SelfIssued`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:27  `import eu.europa.ec.eudi.openid4vp.ResponseEncryptionConfiguration.NotSupported`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:28  `import eu.europa.ec.eudi.openid4vp.dcql.DCQL`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:26  `import eu.europa.ec.eudi.openid4vp.OpenId4VPConfig.Companion.SelfIssued`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:27  `import eu.europa.ec.eudi.openid4vp.ResponseEncryptionConfiguration.NotSupported`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:28  `import eu.europa.ec.eudi.openid4vp.dcql.DCQL`
- `ec` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `ec` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:26  `import eu.europa.ec.eudi.openid4vp.OpenId4VPConfig.Companion.SelfIssued`

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::NonceOption" (2):

namespace   bench
  vpapp/src/test/kotlin/bench/ModelFixtures.kt:1

function    usePOST
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:85
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::NonceOption"
```

</details>


### `eu.europa.ec.eudi.openid4vp::EncryptionRequirement`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt` — `EncryptionRequirement`(interface:285), `OpenId4VPConfig`(class:538), `NotRequired`(class:289), `Required`(class:301)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::EncryptionRequirement" (2):

function    usePOST
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:85

function    assertMetadata
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/WalletMetaDataTest.kt:121
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::EncryptionRequirement"
```

</details>


### `eu.europa.ec.eudi.openid4vp::SupportedRequestUriMethods`

- `SupportedRequestUriMethods` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:331) — 3 callers; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/ConfigTests.kt`, `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/WalletMetaDataTest.kt`, `vpapp/src/test/kotlin/bench/PresentationOperationsTest.kt`
- `SupportedRequestUriMethods` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:331
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:26  `import eu.europa.ec.eudi.openid4vp.OpenId4VPConfig.Companion.SelfIssued`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:27  `import eu.europa.ec.eudi.openid4vp.ResponseEncryptionConfiguration.NotSupported`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:28  `import eu.europa.ec.eudi.openid4vp.dcql.DCQL`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:26  `import eu.europa.ec.eudi.openid4vp.OpenId4VPConfig.Companion.SelfIssued`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:27  `import eu.europa.ec.eudi.openid4vp.ResponseEncryptionConfiguration.NotSupported`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:28  `import eu.europa.ec.eudi.openid4vp.dcql.DCQL`
- `ec` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `ec` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:26  `import eu.europa.ec.eudi.openid4vp.OpenId4VPConfig.Companion.SelfIssued`

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::SupportedRequestUriMethods" (3):

method      `if jar config for multi-signed requests is MultiSignedRequestsPolicy_ExpectPrefix it must include a supported scheme`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/ConfigTests.kt:72

method      `test without jar encryption`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/WalletMetaDataTest.kt:63

method      `openid4vp_282 openid4vp_283 openid4vp_344 openid4vp_345 openid4vp_540 openid4vp_542 openid4vp_552 client and request methods`
  vpapp/src/test/kotlin/bench/PresentationOperationsTest.kt:27
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::SupportedRequestUriMethods"
```

</details>


### `eu.europa.ec.eudi.openid4vp::MultiSignedRequestsPolicy`

- `MultiSignedRequestsPolicy` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:398) — 1 caller in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt`; ⚠️ no covering tests found
- `MultiSignedRequestsPolicy` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:398
  → calls `MultiSignedRequestsPolicy` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:398
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:26  `import eu.europa.ec.eudi.openid4vp.OpenId4VPConfig.Companion.SelfIssued`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:27  `import eu.europa.ec.eudi.openid4vp.ResponseEncryptionConfiguration.NotSupported`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:28  `import eu.europa.ec.eudi.openid4vp.dcql.DCQL`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:26  `import eu.europa.ec.eudi.openid4vp.OpenId4VPConfig.Companion.SelfIssued`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:27  `import eu.europa.ec.eudi.openid4vp.ResponseEncryptionConfiguration.NotSupported`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:28  `import eu.europa.ec.eudi.openid4vp.dcql.DCQL`
- `ec` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `ec` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:26  `import eu.europa.ec.eudi.openid4vp.OpenId4VPConfig.Companion.SelfIssued`

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::MultiSignedRequestsPolicy" (1):

method      apply
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:185
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::MultiSignedRequestsPolicy"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RegistrationCertificatePolicy`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt` — `RegistrationCertificatePolicy`(interface:469), `PolicyViolation`(class:510), `OpenId4VPConfig`(class:538), `invoke`(method:470)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::RegistrationCertificatePolicy" (9):

method      applyPolicy
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:106

function    invoke
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt:38

method      `evaluate returns Granted when client is not X509Hash`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluatorTest.kt:53

method      `evaluate throws MissingRequiredRegistrationCertificate when client is X509Hash and verifierInfo is null`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluatorTest.kt:68

method      `evaluate throws MissingRequiredRegistrationCertificate when client is X509Hash and WRPRC is missing`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluatorTest.kt:81

method      `evaluate throws MultipleRegistrationCertificates when more than one registration certificates are provided`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluatorTest.kt:103

method      `evaluate throws MalformedRegistrationCertificate when WRPRC is passed as Attestation with credentialIds not null`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluatorTest.kt:129

method      `evaluate calls policy and returns its result when everything is valid`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluatorTest.kt:154

namespace   eu.europa.ec.eudi.openid4vp
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:16
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RegistrationCertificatePolicy"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RegistrationCertificatePolicy::Authorization`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt` — `Authorization`(interface:487), `RegistrationCertificatePolicy`(interface:469), `Granted`(class:488), `NotGranted`(class:492)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::RegistrationCertificatePolicy::Authorization" (9):

method      applyPolicy
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:106

function    invoke
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt:38

method      `evaluate returns Granted when client is not X509Hash`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluatorTest.kt:53

method      `evaluate throws MissingRequiredRegistrationCertificate when client is X509Hash and verifierInfo is null`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluatorTest.kt:68

method      `evaluate throws MissingRequiredRegistrationCertificate when client is X509Hash and WRPRC is missing`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluatorTest.kt:81

method      `evaluate throws MultipleRegistrationCertificates when more than one registration certificates are provided`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluatorTest.kt:103

method      `evaluate throws MalformedRegistrationCertificate when WRPRC is passed as Attestation with credentialIds not null`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluatorTest.kt:129

method      `evaluate calls policy and returns its result when everything is valid`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluatorTest.kt:154

namespace   eu.europa.ec.eudi.openid4vp
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:16
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RegistrationCertificatePolicy::Authorization"
```

</details>


### `eu.europa.ec.eudi.openid4vp::OpenId4Vp`

- `OpenId4Vp` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:37) — 1 caller; tests: `vpapp/src/test/kotlin/bench/RequestResolutionBindingTest.kt`
- `OpenId4Vp` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:37
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:18  `import eu.europa.ec.eudi.openid4vp.internal.request.DefaultRequestResolverOverDCApi`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:19  `import eu.europa.ec.eudi.openid4vp.internal.request.DefaultRequestResolverOverHttp`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:20  `import eu.europa.ec.eudi.openid4vp.internal.request.RegistrationCertificatePolicyEvaluator`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:21  `import eu.europa.ec.eudi.openid4vp.internal.response.DefaultDCApiResponseBuilder`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:22  `import eu.europa.ec.eudi.openid4vp.internal.response.DefaultDispatcherOverHttp`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:18  `import eu.europa.ec.eudi.openid4vp.internal.request.DefaultRequestResolverOverDCApi`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:19  `import eu.europa.ec.eudi.openid4vp.internal.request.DefaultRequestResolverOverHttp`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:20  `import eu.europa.ec.eudi.openid4vp.internal.request.RegistrationCertificatePolicyEvaluator`

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::OpenId4Vp"
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp::OpenId4Vp" (5):

class       DefaultRequestResolverOverDCApi
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt:45

class       DefaultRequestResolverOverHttp
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:182

interface   RegistrationCertificatePolicyEvaluator
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt:34

class       DefaultDCApiResponseBuilder
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDCApiResponseBuilder.kt:26

class       DefaultDispatcherOverHttp
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:36
```

</details>


### `eu.europa.ec.eudi.openid4vp::OpenId4Vp::OverRedirects`

- `OpenId4Vp` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:37) — 1 caller; tests: `vpapp/src/test/kotlin/bench/RequestResolutionBindingTest.kt`
- `OpenId4Vp` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:37
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:18  `import eu.europa.ec.eudi.openid4vp.internal.request.DefaultRequestResolverOverDCApi`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:19  `import eu.europa.ec.eudi.openid4vp.internal.request.DefaultRequestResolverOverHttp`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:20  `import eu.europa.ec.eudi.openid4vp.internal.request.RegistrationCertificatePolicyEvaluator`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:21  `import eu.europa.ec.eudi.openid4vp.internal.response.DefaultDCApiResponseBuilder`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:22  `import eu.europa.ec.eudi.openid4vp.internal.response.DefaultDispatcherOverHttp`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:18  `import eu.europa.ec.eudi.openid4vp.internal.request.DefaultRequestResolverOverDCApi`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:19  `import eu.europa.ec.eudi.openid4vp.internal.request.DefaultRequestResolverOverHttp`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:20  `import eu.europa.ec.eudi.openid4vp.internal.request.RegistrationCertificatePolicyEvaluator`

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::OpenId4Vp::OverRedirects" (4):

method      openId4Vp
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/WrprcTest.kt:126

method      openid4vp_244_fetchesGetAndPostAndRejectsInvalidSignedRequest
  vpapp/src/test/kotlin/bench/P1PresentationProtocolTest.kt:45

method      verifyDispatch
  vpapp/src/test/kotlin/bench/P1PresentationProtocolTest.kt:144

method      `openid4vp_409 openid4vp_410 openid4vp_411 openid4vp_439 openid4vp_440 openid4vp_441 openid4vp_442 openid4vp_443 response dispatch`
  vpapp/src/test/kotlin/bench/PresentationOperationsTest.kt:190
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp::OpenId4Vp::OverRedirects" (2):

class       DefaultRequestResolverOverHttp
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:182

class       DefaultDispatcherOverHttp
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:36
```

</details>


### `eu.europa.ec.eudi.openid4vp::OpenId4Vp::OverDcAPI`

- `OpenId4Vp` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:37) — 1 caller; tests: `vpapp/src/test/kotlin/bench/RequestResolutionBindingTest.kt`
- `OpenId4Vp` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:37
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:18  `import eu.europa.ec.eudi.openid4vp.internal.request.DefaultRequestResolverOverDCApi`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:19  `import eu.europa.ec.eudi.openid4vp.internal.request.DefaultRequestResolverOverHttp`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:20  `import eu.europa.ec.eudi.openid4vp.internal.request.RegistrationCertificatePolicyEvaluator`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:21  `import eu.europa.ec.eudi.openid4vp.internal.response.DefaultDCApiResponseBuilder`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:22  `import eu.europa.ec.eudi.openid4vp.internal.response.DefaultDispatcherOverHttp`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:18  `import eu.europa.ec.eudi.openid4vp.internal.request.DefaultRequestResolverOverDCApi`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:19  `import eu.europa.ec.eudi.openid4vp.internal.request.DefaultRequestResolverOverHttp`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:20  `import eu.europa.ec.eudi.openid4vp.internal.request.RegistrationCertificatePolicyEvaluator`

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::OpenId4Vp::OverDcAPI" (3):

method      openId4Vp
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/WrprcTest.kt:273

method      verifyDispatch
  vpapp/src/test/kotlin/bench/P1PresentationProtocolTest.kt:144

method      `openid4vp_409 openid4vp_410 openid4vp_411 openid4vp_439 openid4vp_440 openid4vp_441 openid4vp_442 openid4vp_443 response dispatch`
  vpapp/src/test/kotlin/bench/PresentationOperationsTest.kt:190
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp::OpenId4Vp::OverDcAPI" (2):

class       DefaultRequestResolverOverDCApi
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt:45

class       DefaultDCApiResponseBuilder
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDCApiResponseBuilder.kt:26
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::ReceivedRequest`

- `ReceivedRequest` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt:47) — 3 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt`; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/SignedRequestOps.kt`, `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/TestUtilities.kt`
- `ReceivedRequest` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt:47

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::ReceivedRequest" (3):

namespace   eu.europa.ec.eudi.openid4vp.internal.request
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt:16

namespace   eu.europa.ec.eudi.openid4vp
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/SignedRequestOps.kt:16

namespace   eu.europa.ec.eudi.openid4vp
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/TestUtilities.kt:16
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp.internal.request::ReceivedRequest"
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::UnvalidatedRequest`

- `UnvalidatedRequest` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:75) — 6 callers; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcherTest.kt`
- `UnvalidatedRequest` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:75

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::UnvalidatedRequest" (1):

method      fetchRequest
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:228
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::UnvalidatedRequest" (11):

function    runCatchingCancellable
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Util.kt:20

method      toKtorUrl
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:474

method      asException
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:638

function    ensure
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:27

function    clientId
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:118

method      asHttpsURL
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/UriSupport.kt:27

method      notSecured
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:157

class       PassByValue
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:92

class       PassByReference
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:100

enum        RequestUriMethod
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:65

interface   RequestValidationError
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:378
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::UnvalidatedRequest::JwtSecured`

- `UnvalidatedRequest` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:75) — 6 callers; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcherTest.kt`
- `UnvalidatedRequest` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:75

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp.internal.request::UnvalidatedRequest::JwtSecured"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp.internal.request::UnvalidatedRequest::JwtSecured"
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::RegistrationCertificatePolicyEvaluator`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt` — `RegistrationCertificatePolicyEvaluator`(interface:34), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16), `invoke`(function:38), `registrationCertificate`(method:59)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::RegistrationCertificatePolicyEvaluator" (9):

method      applyPolicy
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:106

function    invoke
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt:38

method      `evaluate returns Granted when client is not X509Hash`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluatorTest.kt:53

method      `evaluate throws MissingRequiredRegistrationCertificate when client is X509Hash and verifierInfo is null`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluatorTest.kt:68

method      `evaluate throws MissingRequiredRegistrationCertificate when client is X509Hash and WRPRC is missing`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluatorTest.kt:81

method      `evaluate throws MultipleRegistrationCertificates when more than one registration certificates are provided`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluatorTest.kt:103

method      `evaluate throws MalformedRegistrationCertificate when WRPRC is passed as Attestation with credentialIds not null`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluatorTest.kt:129

method      `evaluate calls policy and returns its result when everything is valid`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluatorTest.kt:154

namespace   eu.europa.ec.eudi.openid4vp
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:16
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp.internal.request::RegistrationCertificatePolicyEvaluator"
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::AuthenticatedClient`



<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp.internal.request::AuthenticatedClient"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp.internal.request::AuthenticatedClient"
```

</details>


### `eu.europa.ec.eudi.openid4vp::OpenId4Vp::overRedirects::resolveRequestUri`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt` — `resolveRequestUri`(function:61), `overRedirects`(method:50), `OverRedirects`(interface:38), `OpenId4Vp`(interface:37)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::OpenId4Vp::overRedirects::resolveRequestUri"
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp::OpenId4Vp::overRedirects::resolveRequestUri" (3):

method      resolveRequestUri
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:706

method      andThen
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:675

method      applyPolicy
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:106
```

</details>


### `eu.europa.ec.eudi.openid4vp::OpenId4Vp::overDcApi::resolveRequestObject`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt` — `resolveRequestObject`(function:85), `overDcApi`(method:78), `OverDcAPI`(interface:44), `OpenId4Vp`(interface:37)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::OpenId4Vp::overDcApi::resolveRequestObject"
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp::OpenId4Vp::overDcApi::resolveRequestObject" (3):

method      resolveRequestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:727

method      andThen
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:675

method      applyPolicy
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:106
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::jwks`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt` — `jwks`(function:86), `asJWKSet`(method:87), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16), `validateClientMetaData`(method:36)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::jwks" (1):

method      validateClientMetaData
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:36
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::jwks" (3):

method      asJWKSet
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:87

function    ensure
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:27

class       OpenId4VPSpec
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:21
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::responseEncryptionMethodsSupported`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt` — `responseEncryptionMethodsSupported`(function:109), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16), `validateClientMetaData`(method:36), `ClientMetaDataValidator`(class:35)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::responseEncryptionMethodsSupported" (1):

method      validateClientMetaData
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:36
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::responseEncryptionMethodsSupported" (2):

function    ensure
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:27

class       OpenId4VPSpec
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:21
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::vpFormats`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt` — `vpFormats`(function:123), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16), `resolveCommonGround`(function:198), `validateClientMetaData`(method:36)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::vpFormats" (1):

method      validateClientMetaData
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:36
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::vpFormats" (4):

function    ensure
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:27

method      containsAll
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:416

method      filter
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:425

function    resolveCommonGround
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:198
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::responseEncryptionSpecification`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt` — `responseEncryptionSpecification`(function:154), `validateClientMetaData`(method:36), `ClientMetaDataValidator`(class:35), `jwks`(function:86)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::responseEncryptionSpecification" (1):

function    dispatchErrorDetailsOrNull
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:340
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::responseEncryptionSpecification" (2):

function    runCatchingCancellable
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Util.kt:20

method      validateClientMetaData
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:36
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::resolveCommonGround`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt` — `resolveCommonGround`(function:198), `resolveCommonGround`(function:227), `resolveCommonGround`(function:253), `common`(function:231)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::resolveCommonGround" (1):

function    vpFormats
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:123
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::resolveCommonGround" (5):

function    resolveCommonGround
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:227

function    ensure
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:27

method      asException
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:638

class       VpFormatsSupported
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:359

interface   ResolutionError
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:561
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::resolveCommonGround::common`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt` — `resolveCommonGround`(function:198), `resolveCommonGround`(function:227), `resolveCommonGround`(function:253), `common`(function:231)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::resolveCommonGround::common" (1):

function    resolveCommonGround
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:227
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::resolveCommonGround::common" (3):

function    ensureNotNull
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:38

method      asException
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:638

interface   ResolutionError
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:561
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::asMissMatchException`

- `asMissMatchException` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt:125) — 1 caller in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt`; ⚠️ no covering tests found
- `asMissMatchException` (function) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt:125
  ← used by `assertMatches` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt:96
- `assertMatches` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt:96
  → calls `asMissMatchException` (function) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt:125
  → calls `DCApiExchangeProtocol` (enum) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt:28

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::asMissMatchException" (1):

method      assertMatches
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt:96
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp.internal.request::asMissMatchException"
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::UnvalidatedRequest::make::clientId`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt` — `clientId`(function:118), `make`(method:111), `UnvalidatedRequest`(interface:75), `toKtorUrl`(method:474)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::UnvalidatedRequest::make::clientId" (1):

method      make
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:111
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::UnvalidatedRequest::make::clientId" (2):

method      asException
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:638

interface   RequestValidationError
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:378
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::UnvalidatedRequest::notSecured::jsonObject`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt` — `jsonObject`(function:158), `notSecured`(method:157), `UnvalidatedRequest`(interface:75), `jsonArray`(function:160)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::UnvalidatedRequest::notSecured::jsonObject" (1):

method      notSecured
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:157
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp.internal.request::UnvalidatedRequest::notSecured::jsonObject"
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::UnvalidatedRequest::notSecured::jsonArray`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt` — `jsonArray`(function:160), `notSecured`(method:157), `UnvalidatedRequest`(interface:75), `jsonObject`(function:158)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::UnvalidatedRequest::notSecured::jsonArray" (1):

method      notSecured
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:157
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp.internal.request::UnvalidatedRequest::notSecured::jsonArray"
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::uriMatchesClient`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt` — `uriMatchesClient`(function:246), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16), `dispatchErrorDetailsOrNull`(function:340), `VerifierInfoTO`(class:33)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::uriMatchesClient" (1):

function    dispatchErrorDetailsOrNull
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:340
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::uriMatchesClient" (1):

interface   ResponseMode
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:222
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::dispatchErrorDetailsOrNull`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt` — `dispatchErrorDetailsOrNull`(function:318), `dispatchErrorDetailsOrNull`(function:340), `dispatchErrorDetailsOrNull`(function:466), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::dispatchErrorDetailsOrNull" (1):

method      resolveRequestUri
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:191
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp.internal.request::dispatchErrorDetailsOrNull"
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::responseMode::responseUri`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt` — `responseUri`(function:381), `responseMode`(method:380), `toString`(method:43), `redirectUri`(function:399)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::responseMode::responseUri" (1):

method      responseMode
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:380
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::responseMode::responseUri" (2):

method      asHttpsURL
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/UriSupport.kt:27

method      toString
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:43
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::responseMode::redirectUri`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt` — `redirectUri`(function:399), `responseMode`(method:380), `toString`(method:43), `responseUri`(function:381)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::responseMode::redirectUri" (1):

method      responseMode
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:380
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::responseMode::redirectUri" (2):

method      asHttpsURI
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/UriSupport.kt:37

method      toString
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:43
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::invoke`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt` — `invoke`(function:38), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16), `RegistrationCertificatePolicyEvaluator`(interface:34), `registrationCertificate`(method:59)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp.internal.request::invoke"
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::invoke" (3):

class       DefaultRequestResolverOverDCApi
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt:45

class       RequestAuthenticator
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:93

class       RequestObjectValidator
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:31
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::malformedRegistrationCertificate`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt` — `malformedRegistrationCertificate`(function:74), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16), `registrationCertificate`(method:59), `RegistrationCertificatePolicyEvaluator`(interface:34)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::malformedRegistrationCertificate" (1):

method      registrationCertificate
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt:59
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::malformedRegistrationCertificate" (2):

method      asException
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:638

class       MalformedRegistrationCertificate
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:613
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::lookupKeyByDID`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt` — `lookupKeyByDID`(function:364), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16), `invalidJarJwt`(function:512), `authenticateClientPrefix`(method:250)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::lookupKeyByDID" (1):

method      authenticateClientPrefix
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:250
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::lookupKeyByDID" (8):

function    ensureNotNull
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:38

function    invalidJarJwt
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:512

method      parse
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/DID.kt:35

method      didPart
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/DID.kt:27

function    ensure
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:27

function    runCatchingCancellable
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Util.kt:20

method      resolveKey
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:63

method      toString
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/DID.kt:25
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::verifierAttestation`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt` — `verifierAttestation`(function:390), `VerifierAttestation`(class:68), `VerifierAttestationClaims`(class:528), `AuthenticatedClient`(interface:54)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::verifierAttestation" (1):

method      authenticateClientPrefix
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:250
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::verifierAttestation" (9):

function    ensureNotNull
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:38

function    invalidJarJwt
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:512

function    ensure
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:27

function    runCatchingCancellable
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Util.kt:20

function    invalidVerifierAttestationJwt
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:398

method      apply
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:185

method      verify
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:569

method      verifierAttestationClaims
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:539

class       TimeChecks
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:565
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::verifierAttestation::invalidVerifierAttestationJwt`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt` — `invalidVerifierAttestationJwt`(function:398), `verifierAttestation`(function:390), `VerifierAttestation`(class:68), `AuthenticatedClient`(interface:54)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::verifierAttestation::invalidVerifierAttestationJwt" (1):

function    verifierAttestation
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:390
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::verifierAttestation::invalidVerifierAttestationJwt" (1):

function    invalidJarJwt
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:512
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::invalidPrefix`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt` — `invalidPrefix`(function:510), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16), `matchExpectedClientPrefix`(method:221), `authenticateClientPrefix`(method:250)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::invalidPrefix" (3):

method      matchExpectedClientPrefix
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:221

method      authenticateClientPrefix
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:250

method      originalClientIdAndPrefix
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:330
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp.internal.request::invalidPrefix"
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::invalidJarJwt`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt` — `invalidJarJwt`(function:512), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16), `authenticateClientPrefix`(method:250), `x5c`(method:342)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::invalidJarJwt" (6):

method      authenticateClientPrefix
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:250

method      x5c
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:342

function    lookupKeyByDID
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:364

function    invalidVerifierAttestationJwt
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:398

function    verifierAttestation
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:390

method      verifySignature
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:444
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp.internal.request::invalidJarJwt"
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::RequestFetcher::fetchJwtWalletNonceAndAudience::useGET`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt` — `useGET`(function:78), `RequestFetcher`(class:44), `fetchJwtWalletNonceAndAudience`(method:69), `unsupportedRequestUriMethod`(function:189)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::RequestFetcher::fetchJwtWalletNonceAndAudience::useGET" (1):

method      fetchJwtWalletNonceAndAudience
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:69
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::RequestFetcher::fetchJwtWalletNonceAndAudience::useGET" (5):

function    ensure
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:27

method      isGetSupported
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:371

function    unsupportedRequestUriMethod
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:189

method      getJAR
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:194

enum        RequestUriMethod
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:65
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::RequestFetcher::fetchJwtWalletNonceAndAudience::usePOST`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt` — `usePOST`(function:85), `RequestFetcher`(class:44), `fetchJwtWalletNonceAndAudience`(method:69), `unsupportedRequestUriMethod`(function:189)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::RequestFetcher::fetchJwtWalletNonceAndAudience::usePOST" (1):

method      fetchJwtWalletNonceAndAudience
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:69
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::RequestFetcher::fetchJwtWalletNonceAndAudience::usePOST" (10):

function    ensureNotNull
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:38

function    unsupportedRequestUriMethod
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:189

method      ephemeralEncryptionKey
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:247

function    walletMetaData
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/WalletMetaData.kt:39

method      postForJAR
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:201

method      decrypt
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:224

enum        RequestUriMethod
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:65

interface   NonceOption
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:265

interface   EncryptionRequirement
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:285

class       RFC8414
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:119
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::ensureIsSignedJwt`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt` — `ensureIsSignedJwt`(function:149), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16), `invalidJwt`(function:187), `ensureValid`(method:132)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::ensureIsSignedJwt" (1):

method      ensureValid
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:132
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::ensureIsSignedJwt" (1):

function    invalidJwt
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:187
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::ensureSameWalletNonce`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt` — `ensureSameWalletNonce`(function:156), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16), `invalidJwt`(function:187), `ensureValid`(method:132)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::ensureSameWalletNonce" (1):

method      ensureValid
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:132
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::ensureSameWalletNonce" (3):

function    ensure
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:27

function    invalidJwt
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:187

class       OpenId4VPSpec
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:21
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::ensureSameClientId`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt` — `ensureSameClientId`(function:176), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16), `invalidJwt`(function:187), `ensureValid`(method:132)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::ensureSameClientId" (1):

method      ensureValid
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:132
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::ensureSameClientId" (2):

function    ensure
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:27

function    invalidJwt
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:187
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::invalidJwt`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt` — `invalidJwt`(function:187), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16), `ensureIsSignedJwt`(function:149), `ensureSameWalletNonce`(function:156)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::invalidJwt" (5):

function    ensureIsSignedJwt
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:149

function    ensureSameWalletNonce
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:156

method      ensureSupportedSigningAlgorithm
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:166

function    ensureSameClientId
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:176

function    ensureSameAudience
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:254
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp.internal.request::invalidJwt"
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::unsupportedRequestUriMethod`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt` — `unsupportedRequestUriMethod`(function:189), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16), `useGET`(function:78), `usePOST`(function:85)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::unsupportedRequestUriMethod" (2):

function    useGET
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:78

function    usePOST
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:85
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp.internal.request::unsupportedRequestUriMethod"
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::ensureSameAudience`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt` — `ensureSameAudience`(function:254), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16), `invalidJwt`(function:187), `ensureValid`(method:132)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::ensureSameAudience" (1):

method      ensureValid
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:132
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::ensureSameAudience" (3):

function    ensure
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:27

function    invalidJwt
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:187

class       RFC7519
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:126
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::requiredDcqlQuery::requiredDcqlQuery`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt` — `requiredDcqlQuery`(function:131), `requiredDcqlQuery`(method:123), `RequestObjectValidator`(class:31), `requiredScope`(function:139)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::requiredDcqlQuery::requiredDcqlQuery" (1):

method      requiredDcqlQuery
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:123
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::requiredDcqlQuery::requiredDcqlQuery" (2):

method      asException
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:638

class       InvalidDigitalCredentialsQuery
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:434
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::requiredDcqlQuery::requiredScope`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt` — `requiredScope`(method:345), `requiredScope`(function:139), `requiredDcqlQuery`(function:131), `requiredDcqlQuery`(method:123)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::requiredDcqlQuery::requiredScope" (1):

method      requiredDcqlQuery
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:123
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::requiredDcqlQuery::requiredScope" (1):

method      lookupKnownDCQLQueries
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:165
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::verifierInfo::invalid`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt` — `verifierInfo`(method:192), `invalid`(function:196), `RequestObjectValidator`(class:31), `validQueryIds`(method:203)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::verifierInfo::invalid" (1):

method      verifierInfo
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:192
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::verifierInfo::invalid" (2):

method      asException
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:638

class       InvalidVerifierInfo
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:533
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::requiredResponseModeOverHttp::requiredRedirectUriAndNotProvidedResponseUri`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt` — `requiredResponseModeOverHttp`(method:214), `requiredRedirectUriAndNotProvidedResponseUri`(function:218), `uri`(method:459), `RequestObjectValidator`(class:31)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::requiredResponseModeOverHttp::requiredRedirectUriAndNotProvidedResponseUri" (1):

method      requiredResponseModeOverHttp
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:214
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::requiredResponseModeOverHttp::requiredRedirectUriAndNotProvidedResponseUri" (4):

function    ensure
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:27

method      asException
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:638

method      asHttpsURI
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/UriSupport.kt:37

function    ensureNotNull
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:38
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::requiredResponseModeOverHttp::requiredResponseUriAndNotProvidedRedirectUri`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt` — `requiredResponseModeOverHttp`(method:214), `requiredResponseUriAndNotProvidedRedirectUri`(function:237), `uri`(method:459), `RequestObjectValidator`(class:31)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::requiredResponseModeOverHttp::requiredResponseUriAndNotProvidedRedirectUri" (1):

method      requiredResponseModeOverHttp
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:214
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::requiredResponseModeOverHttp::requiredResponseUriAndNotProvidedRedirectUri" (5):

function    ensure
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:27

method      asException
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:638

method      asHttpsURL
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/UriSupport.kt:27

method      toString
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:300

function    ensureNotNull
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:38
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::optionalClientMetaData::requiredClientMetaData`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt` — `optionalClientMetaData`(method:378), `requiredClientMetaData`(function:385), `RequestObjectValidator`(class:31), `validateDCApiRequestObject`(method:34)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::optionalClientMetaData::requiredClientMetaData" (1):

method      optionalClientMetaData
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:378
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::optionalClientMetaData::requiredClientMetaData"
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::walletMetaData`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/WalletMetaData.kt` — `walletMetaData`(function:39), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16), `REQUEST_OBJECT_SIGNING_ALG_VALUES_SUPPORTED`(constant:25), `JWKS`(constant:26)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::walletMetaData" (4):

function    usePOST
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:85

method      `when clientId permits signed Request Objects, request_object_signing_alg_values_supported MUST be included`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/WalletMetaDataTest.kt:86

method      `when clientId does not permit signed Request Objects, request_object_signing_alg_values_supported MUST NOT be included`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/WalletMetaDataTest.kt:101

function    assertMetadata
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/WalletMetaDataTest.kt:121
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::walletMetaData" (6):

method      isPostSupported
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:377

method      permitsSignedRequestObjects
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:131

method      parse
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:192

method      metadataValue
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:166

class       RFC8414
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:119

class       OpenId4VPSpec
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:21
```

</details>


### `X509Certificate::legalName`

- `toString` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:300) — 20 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt`, `vpapp/src/main/kotlin/Activities.kt`, `vpapp/src/main/kotlin/Runtime.kt`; tests: `vpapp/src/androidTest/kotlin/bench/tests/ButtonInstrumentedTest.kt`, `vpapp/src/test/kotlin/bench/P1PresentationProtocolTest.kt`, `vpapp/src/test/kotlin/bench/PresentationOperationsTest.kt`, `vpapp/src/test/kotlin/bench/PublicSurfaceTest.kt` +2
- `legalName` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:89
  → calls `toString` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:300
- `toString` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:300
  ← used by `legalName` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:89
- `legalName` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:41  `val legalName: String,`
- `legalName` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:104  `* @param legalName a function to extract a legal name from a [X509Certificate]. Defaults to [X509Certificate.legalName].`
- `legalName` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:106  `fun Client.legalName(legalName: X509Certificate.() -> String? = X509Certificate::legalName): String? =`
- `legalName` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:108  `is Preregistered -> this.legalName`
- `legalName` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:112  `is X509SanDns -> cert.legalName()`
- `legalName` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:113  `is X509Hash -> cert.legalName()`

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "X509Certificate::legalName"
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "X509Certificate::legalName" (1):

method      toString
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:300
```

</details>


### `Client::legalName`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `legalName`(method:106), `legalName`(method:89), `Client`(interface:38), `eu.europa.ec.eudi.openid4vp`(namespace:16)

<details><summary>callers，exit 0</summary>

```text
Callers of "Client::legalName" (2):

method      `legal name`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/ClientTest.kt:27

method      calls
  vpapp/src/main/kotlin/BenchBindings0.kt:18
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "Client::legalName"
```

</details>


### `eu.europa.ec.eudi.openid4vp::TransactionData::decode`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `decode`(method:134), `TransactionData`(interface:127), `Data`(class:325), `parse`(method:146)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::TransactionData::decode" (5):

method      parse
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:146

method      invoke
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt:46

method      decodeAs
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt:161

method      x5c
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:342

method      prepareMsoMdocVerifiablePresentation
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/Example.kt:391
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::TransactionData::decode"
```

</details>


### `JsonObject::type`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `type`(method:139), `typeAndCredentialIds`(method:144), `asException`(method:638), `credentialIds`(method:141)

<details><summary>callers，exit 0</summary>

```text
Callers of "JsonObject::type" (1):

method      type
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:139
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "JsonObject::type"
```

</details>


### `JsonObject::credentialIds`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `credentialIds`(method:141), `TransactionData`(interface:127), `typeAndCredentialIds`(method:144), `decode`(method:134)

<details><summary>callers，exit 0</summary>

```text
Callers of "JsonObject::credentialIds" (1):

method      typeAndCredentialIds
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:144
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "JsonObject::credentialIds" (2):

method      requiredStringArray
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/Json.kt:34

class       OpenId4VPSpec
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:21
```

</details>


### `JsonObject::typeAndCredentialIds`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `typeAndCredentialIds`(method:144), `credentialIds`(method:141), `TransactionData`(interface:127), `type`(method:139)

<details><summary>callers，exit 0</summary>

```text
Callers of "JsonObject::typeAndCredentialIds" (1):

method      parse
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:146
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "JsonObject::typeAndCredentialIds" (2):

method      type
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:139

method      credentialIds
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:141
```

</details>


### `eu.europa.ec.eudi.openid4vp::TransactionData::parse`

- `TransactionData` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:127) — 2 callers; tests: `vpapp/src/test/kotlin/bench/FixtureContracts.kt`, `vpapp/src/test/kotlin/bench/P1PresentationContractsTest.kt`
- `TransactionData` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:127
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:18  `import eu.europa.ec.eudi.openid4vp.Client.*`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:19  `import eu.europa.ec.eudi.openid4vp.dcql.CredentialQueryIds`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:20  `import eu.europa.ec.eudi.openid4vp.dcql.DCQL`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:21  `import eu.europa.ec.eudi.openid4vp.dcql.QueryId`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:22  `import eu.europa.ec.eudi.openid4vp.internal.*`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:23  `import eu.europa.ec.eudi.openid4vp.internal.request.RequestUriMethod`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:18  `import eu.europa.ec.eudi.openid4vp.Client.*`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:19  `import eu.europa.ec.eudi.openid4vp.dcql.CredentialQueryIds`

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::TransactionData::parse" (3):

method      optionalTransactionData
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:173

method      prepareSdJwtVcVerifiablePresentation
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/Example.kt:336

method      prepareMsoMdocVerifiablePresentation
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/Example.kt:391
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp::TransactionData::parse" (9):

function    runCatchingCancellable
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Util.kt:20

method      decode
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:134

method      typeAndCredentialIds
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:144

method      containsAll
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:416

method      filter
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:425

class       SdJwtVc
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:197

class       MsoMdoc
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:254

class       OpenId4VPSpec
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:21

class       Format
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:308
```

</details>


### `eu.europa.ec.eudi.openid4vp::TransactionData::sdJwtVc`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `sdJwtVc`(method:178), `TransactionData`(interface:127), `SdJwtVc`(class:197), `Data`(class:325)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::TransactionData::sdJwtVc" (11):

method      `if transaction_data contains unsupported type, resolution fails`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/TransactionDataTest.kt.kt:243

method      `if transaction_data contains credential_ids that don't match inputdescriptor ids, resolution fails`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/TransactionDataTest.kt.kt:298

method      `if transaction_data contains credential_ids that don't match query ids, resolution fails`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/TransactionDataTest.kt.kt:316

method      `if transaction_data contains credential_ids that have different format, resolution fails`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/TransactionDataTest.kt.kt:334

method      `if transaction_data contains unsupported transaction_data_hashes_alg, resolution fails`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/TransactionDataTest.kt.kt:396

method      `if transaction_data is valid, when using dcql, resolution succeeds`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/TransactionDataTest.kt.kt:415

method      `if transaction_data is valid, resolution succeeds`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/TransactionDataTest.kt.kt:441

method      `if transaction_data is valid, and contains no transaction_data_hashes_alg, resolution succeeds`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/TransactionDataTest.kt.kt:467

method      `if transaction_data is valid, and contains transaction_data_hashes_alg without sha-256, resolution succeeds`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/TransactionDataTest.kt.kt:492

method      `if sd-jwt-vc transaction_data type is not supported, resolution fails`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/TransactionDataTest.kt.kt:518

method      protocolFixture
  vpapp/src/test/kotlin/bench/FixtureContracts.kt:334
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp::TransactionData::sdJwtVc" (1):

class       SdJwtVc
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:197
```

</details>


### `eu.europa.ec.eudi.openid4vp::TransactionData::msoMdoc`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `msoMdoc`(method:185), `MsoMdoc`(class:254), `TransactionData`(interface:127), `decode`(method:134)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::TransactionData::msoMdoc" (2):

method      `if mso-mdoc transaction_data type is not supported, resolution fails`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/TransactionDataTest.kt.kt:536

method      protocolFixture
  vpapp/src/test/kotlin/bench/FixtureContracts.kt:334
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp::TransactionData::msoMdoc" (1):

class       MsoMdoc
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:254
```

</details>


### `JsonObject::hashAlgorithms`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `hashAlgorithms`(method:219), `SdJwtVc`(class:197), `DefaultHashAlgorithm`(constant:217), `invoke`(method:222)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "JsonObject::hashAlgorithms"
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "JsonObject::hashAlgorithms" (2):

method      optionalStringArray
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/Json.kt:43

class       OpenId4VPSpec
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:21
```

</details>


### `eu.europa.ec.eudi.openid4vp::TransactionData::SdJwtVc::invoke`

- `TransactionData` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:127) — 2 callers; tests: `vpapp/src/test/kotlin/bench/FixtureContracts.kt`, `vpapp/src/test/kotlin/bench/P1PresentationContractsTest.kt`
- `SdJwtVc` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:197) — 5 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt`, `vpapp/src/main/kotlin/BenchBindings1.kt`, `vpapp/src/main/kotlin/BenchBindings7.kt`; tests (via callers): `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/Example.kt`, `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/TransactionDataTest.kt.kt`, `vpapp/src/test/kotlin/bench/FixtureContracts.kt`
- `TransactionData` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:127
- `SdJwtVc` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:197
  ← used by `parse` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:146
  ← used by `sdJwtVc` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:178
  ← used by `invoke` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:222
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:18  `import eu.europa.ec.eudi.openid4vp.Client.*`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:19  `import eu.europa.ec.eudi.openid4vp.dcql.CredentialQueryIds`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:20  `import eu.europa.ec.eudi.openid4vp.dcql.DCQL`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:21  `import eu.europa.ec.eudi.openid4vp.dcql.QueryId`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:22  `import eu.europa.ec.eudi.openid4vp.internal.*`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:23  `import eu.europa.ec.eudi.openid4vp.internal.request.RequestUriMethod`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:18  `import eu.europa.ec.eudi.openid4vp.Client.*`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:19  `import eu.europa.ec.eudi.openid4vp.dcql.CredentialQueryIds`

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::TransactionData::SdJwtVc::invoke"
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp::TransactionData::SdJwtVc::invoke" (3):

method      encode
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/Example.kt:203

class       SdJwtVc
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:197

class       OpenId4VPSpec
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:21
```

</details>


### `eu.europa.ec.eudi.openid4vp::TransactionData::MsoMdoc::invoke`

- `TransactionData` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:127) — 2 callers; tests: `vpapp/src/test/kotlin/bench/FixtureContracts.kt`, `vpapp/src/test/kotlin/bench/P1PresentationContractsTest.kt`
- `MsoMdoc` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:254) — 5 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt`, `vpapp/src/main/kotlin/BenchBindings1.kt`, `vpapp/src/main/kotlin/BenchBindings7.kt`; tests (via callers): `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/Example.kt`, `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/TransactionDataTest.kt.kt`, `vpapp/src/test/kotlin/bench/FixtureContracts.kt`
- `TransactionData` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:127
- `MsoMdoc` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:254
  ← used by `parse` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:146
  ← used by `msoMdoc` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:185
  ← used by `invoke` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:268
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:18  `import eu.europa.ec.eudi.openid4vp.Client.*`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:19  `import eu.europa.ec.eudi.openid4vp.dcql.CredentialQueryIds`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:20  `import eu.europa.ec.eudi.openid4vp.dcql.DCQL`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:21  `import eu.europa.ec.eudi.openid4vp.dcql.QueryId`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:22  `import eu.europa.ec.eudi.openid4vp.internal.*`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:23  `import eu.europa.ec.eudi.openid4vp.internal.request.RequestUriMethod`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:18  `import eu.europa.ec.eudi.openid4vp.Client.*`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:19  `import eu.europa.ec.eudi.openid4vp.dcql.CredentialQueryIds`

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::TransactionData::MsoMdoc::invoke"
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp::TransactionData::MsoMdoc::invoke" (3):

method      encode
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/Example.kt:203

class       MsoMdoc
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:254

class       OpenId4VPSpec
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:21
```

</details>


### `eu.europa.ec.eudi.openid4vp::VerifierInfo::toString`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `toString`(method:300), `VerifierInfo`(class:292), `legalName`(method:89), `Attestation`(class:302)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::VerifierInfo::toString" (20):

method      legalName
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:89

function    requiredResponseUriAndNotProvidedRedirectUri
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:237

method      everyCatalogEntryAppearsAsButton
  vpapp/src/androidTest/kotlin/bench/tests/ButtonInstrumentedTest.kt:49

method      runButtonInvokesLibraryConstructor
  vpapp/src/androidTest/kotlin/bench/tests/ButtonInstrumentedTest.kt:60

method      dcqlSerializerButtonDisplaysReferenceAndSyntaxErrors
  vpapp/src/androidTest/kotlin/bench/tests/ButtonInstrumentedTest.kt:92

function    request
  vpapp/src/androidTest/kotlin/bench/tests/ButtonInstrumentedTest.kt:144

method      catalogRestoresSearchOnNextLaunch
  vpapp/src/androidTest/kotlin/bench/tests/ButtonInstrumentedTest.kt:223

method      verifyRoundTrip
  vpapp/src/androidTest/kotlin/bench/tests/ButtonInstrumentedTest.kt:255

method      withApiButton
  vpapp/src/androidTest/kotlin/bench/tests/ButtonInstrumentedTest.kt:273

method      runFromButton
  vpapp/src/androidTest/kotlin/bench/tests/ButtonInstrumentedTest.kt:302

function    refresh
  vpapp/src/main/kotlin/Activities.kt:49

method      onCreate
  vpapp/src/main/kotlin/Activities.kt:79

function    decode
  vpapp/src/main/kotlin/Runtime.kt:53

method      openid4vp_244_fetchesGetAndPostAndRejectsInvalidSignedRequest
  vpapp/src/test/kotlin/bench/P1PresentationProtocolTest.kt:45

method      verifyDispatch
  vpapp/src/test/kotlin/bench/P1PresentationProtocolTest.kt:144

method      decrypt
  vpapp/src/test/kotlin/bench/P1PresentationProtocolTest.kt:242

method      `openid4vp_409 openid4vp_410 openid4vp_411 openid4vp_439 openid4vp_440 openid4vp_441 openid4vp_442 openid4vp_443 response dispatch`
  vpapp/src/test/kotlin/bench/PresentationOperationsTest.kt:190

method      exercisesPublicDeclaration
  vpapp/src/test/kotlin/bench/PublicSurfaceTest.kt:61

method      `openid4vp_420 openid4vp_244 resolves local presentation request`
  vpapp/src/test/kotlin/bench/RequestResolutionBindingTest.kt:27

method      `openid4vp_245 openid4vp_421 signed DC API validates origins signature and validity`
  vpapp/src/test/kotlin/bench/SignedDcApiBindingTest.kt:42
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::VerifierInfo::toString"
```

</details>


### `eu.europa.ec.eudi.openid4vp::VerifierInfo::Attestation::Format::toString`

- `eu.europa.ec.eudi.openid4vp::VerifierInfo::Attestation::Format` (`openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:308`)
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `toString`(method:300), `Attestation`(class:302), `VerifierInfo`(class:292), `Format`(class:308)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::VerifierInfo::Attestation::Format::toString"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::VerifierInfo::Attestation::Format::toString"
```

</details>


### `eu.europa.ec.eudi.openid4vp::VerifierInfo::Attestation::Data::toString`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `toString`(method:300), `Attestation`(class:302), `VerifierInfo`(class:292), `Data`(class:325)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::VerifierInfo::Attestation::Data::toString"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::VerifierInfo::Attestation::Data::toString"
```

</details>


### `eu.europa.ec.eudi.openid4vp::VerifierInfo::fromJson`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `fromJson`(method:339), `VerifierInfo`(class:292), `toString`(method:300), `Attestation`(class:302)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::VerifierInfo::fromJson" (2):

method      verifierInfo
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:192

method      testParsing
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/VerifierInfoTest.kt:155
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp::VerifierInfo::fromJson" (2):

function    runCatchingCancellable
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Util.kt:20

class       VerifierInfo
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:292
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidUseOfBothRequestAndRequestUri::readResolve`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `readResolve`(method:384), `readResolve`(method:393), `readResolve`(method:405), `readResolve`(method:420)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidUseOfBothRequestAndRequestUri::readResolve"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidUseOfBothRequestAndRequestUri::readResolve"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidRequestUriMethod::readResolve`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `readResolve`(method:393), `readResolve`(method:384), `readResolve`(method:405), `readResolve`(method:420)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidRequestUriMethod::readResolve"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidRequestUriMethod::readResolve"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingResponseType::readResolve`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `readResolve`(method:405), `readResolve`(method:420), `readResolve`(method:449), `readResolve`(method:454)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingResponseType::readResolve"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingResponseType::readResolve"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingQuerySource::readResolve`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `readResolve`(method:420), `MissingQuerySource`(class:419), `readResolve`(method:405), `readResolve`(method:449)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingQuerySource::readResolve"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingQuerySource::readResolve"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::MultipleQuerySources::readResolve`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `readResolve`(method:425), `MultipleQuerySources`(class:424), `readResolve`(method:384), `readResolve`(method:393)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::MultipleQuerySources::readResolve"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::MultipleQuerySources::readResolve"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidClientId::readResolve`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `readResolve`(method:430), `readResolve`(method:384), `readResolve`(method:393), `readResolve`(method:405)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidClientId::readResolve"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidClientId::readResolve"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::UnsupportedQueryFormats::readResolve`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `readResolve`(method:439), `readResolve`(method:384), `readResolve`(method:393), `readResolve`(method:405)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::UnsupportedQueryFormats::readResolve"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::UnsupportedQueryFormats::readResolve"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidRedirectUri::readResolve`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `readResolve`(method:444), `readResolve`(method:469), `readResolve`(method:384), `readResolve`(method:393)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidRedirectUri::readResolve"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidRedirectUri::readResolve"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingRedirectUri::readResolve`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `readResolve`(method:449), `readResolve`(method:405), `readResolve`(method:420), `readResolve`(method:454)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingRedirectUri::readResolve"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingRedirectUri::readResolve"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingResponseUri::readResolve`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `readResolve`(method:454), `readResolve`(method:405), `readResolve`(method:420), `readResolve`(method:449)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingResponseUri::readResolve"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingResponseUri::readResolve"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidResponseUri::readResolve`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `readResolve`(method:459), `readResolve`(method:384), `readResolve`(method:393), `readResolve`(method:405)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidResponseUri::readResolve"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::InvalidResponseUri::readResolve"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::ResponseUriMustNotBeProvided::readResolve`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `readResolve`(method:464), `readResolve`(method:384), `readResolve`(method:393), `readResolve`(method:405)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::ResponseUriMustNotBeProvided::readResolve"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::ResponseUriMustNotBeProvided::readResolve"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::RedirectUriMustNotBeProvided::readResolve`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `readResolve`(method:469), `readResolve`(method:384), `readResolve`(method:393), `readResolve`(method:405)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::RedirectUriMustNotBeProvided::readResolve"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::RedirectUriMustNotBeProvided::readResolve"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingNonce::readResolve`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `readResolve`(method:474), `readResolve`(method:405), `readResolve`(method:420), `readResolve`(method:449)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingNonce::readResolve"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingNonce::readResolve"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingScope::readResolve`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `readResolve`(method:479), `readResolve`(method:405), `readResolve`(method:420), `readResolve`(method:449)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingScope::readResolve"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingScope::readResolve"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingClientId::readResolve`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `readResolve`(method:405), `readResolve`(method:420), `readResolve`(method:449), `readResolve`(method:454)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingClientId::readResolve"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingClientId::readResolve"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::UnsupportedClientIdPrefix::readResolve`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `readResolve`(method:439), `readResolve`(method:384), `readResolve`(method:393), `readResolve`(method:405)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::UnsupportedClientIdPrefix::readResolve"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::UnsupportedClientIdPrefix::readResolve"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingClientMetadataJwks::readResolve`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `readResolve`(method:405), `readResolve`(method:420), `readResolve`(method:449), `readResolve`(method:454)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingClientMetadataJwks::readResolve"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingClientMetadataJwks::readResolve"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::IdTokenSigningAlgMissing::readResolve`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `readResolve`(method:405), `readResolve`(method:420), `readResolve`(method:449), `readResolve`(method:454)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::IdTokenSigningAlgMissing::readResolve"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::IdTokenSigningAlgMissing::readResolve"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::IdTokenEncryptionAlgMissing::readResolve`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `readResolve`(method:405), `readResolve`(method:420), `readResolve`(method:449), `readResolve`(method:454)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::IdTokenEncryptionAlgMissing::readResolve"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::IdTokenEncryptionAlgMissing::readResolve"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::IdTokenEncryptionMethodMissing::readResolve`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `readResolve`(method:405), `readResolve`(method:420), `readResolve`(method:449), `readResolve`(method:454)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::IdTokenEncryptionMethodMissing::readResolve"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::IdTokenEncryptionMethodMissing::readResolve"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingExpectedOrigins::readResolve`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `readResolve`(method:405), `readResolve`(method:420), `readResolve`(method:449), `readResolve`(method:454)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingExpectedOrigins::readResolve"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::MissingExpectedOrigins::readResolve"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::UnexpectedOrigin::readResolve`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `readResolve`(method:384), `readResolve`(method:393), `readResolve`(method:405), `readResolve`(method:420)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::UnexpectedOrigin::readResolve"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::UnexpectedOrigin::readResolve"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::MultiSignedRequestsNotSupported::readResolve`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `readResolve`(method:425), `readResolve`(method:384), `readResolve`(method:393), `readResolve`(method:405)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::MultiSignedRequestsNotSupported::readResolve"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::MultiSignedRequestsNotSupported::readResolve"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RequestValidationError::NoMatchingClientPrefixInMultiSignedRequest::readResolve`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `readResolve`(method:425), `readResolve`(method:384), `readResolve`(method:393), `readResolve`(method:405)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::NoMatchingClientPrefixInMultiSignedRequest::readResolve"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::RequestValidationError::NoMatchingClientPrefixInMultiSignedRequest::readResolve"
```

</details>


### `eu.europa.ec.eudi.openid4vp::ResolutionError::ClientVpFormatsNotSupportedFromWallet::readResolve`

- `ResolutionError` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:561) — 6 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationRequestErrorCode.kt`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt`; tests: `vpapp/src/test/kotlin/bench/P1PresentationProtocolTest.kt`
- `ResolutionError` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:561
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:18  `import eu.europa.ec.eudi.openid4vp.Client.*`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:19  `import eu.europa.ec.eudi.openid4vp.dcql.CredentialQueryIds`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:20  `import eu.europa.ec.eudi.openid4vp.dcql.DCQL`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:21  `import eu.europa.ec.eudi.openid4vp.dcql.QueryId`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:22  `import eu.europa.ec.eudi.openid4vp.internal.*`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:23  `import eu.europa.ec.eudi.openid4vp.internal.request.RequestUriMethod`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:18  `import eu.europa.ec.eudi.openid4vp.Client.*`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:19  `import eu.europa.ec.eudi.openid4vp.dcql.CredentialQueryIds`

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::ResolutionError::ClientVpFormatsNotSupportedFromWallet::readResolve"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::ResolutionError::ClientVpFormatsNotSupportedFromWallet::readResolve"
```

</details>


### `eu.europa.ec.eudi.openid4vp::ResolutionError::UnsupportedDcApiExchangeProtocol::readResolve`

- `ResolutionError` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:561) — 6 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationRequestErrorCode.kt`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt`; tests: `vpapp/src/test/kotlin/bench/P1PresentationProtocolTest.kt`
- `ResolutionError` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:561
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:18  `import eu.europa.ec.eudi.openid4vp.Client.*`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:19  `import eu.europa.ec.eudi.openid4vp.dcql.CredentialQueryIds`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:20  `import eu.europa.ec.eudi.openid4vp.dcql.DCQL`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:21  `import eu.europa.ec.eudi.openid4vp.dcql.QueryId`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:22  `import eu.europa.ec.eudi.openid4vp.internal.*`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:23  `import eu.europa.ec.eudi.openid4vp.internal.request.RequestUriMethod`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:18  `import eu.europa.ec.eudi.openid4vp.Client.*`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:19  `import eu.europa.ec.eudi.openid4vp.dcql.CredentialQueryIds`

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::ResolutionError::UnsupportedDcApiExchangeProtocol::readResolve"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::ResolutionError::UnsupportedDcApiExchangeProtocol::readResolve"
```

</details>


### `eu.europa.ec.eudi.openid4vp::AuthorizationPolicyValidationError::AuthorizationPolicyApplicableOnlyForX509HashClient::readResolve`

- `AuthorizationPolicyValidationError` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:597) — 5 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationRequestErrorCode.kt`; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluatorTest.kt`
- `AuthorizationPolicyValidationError` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:597
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:18  `import eu.europa.ec.eudi.openid4vp.Client.*`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:19  `import eu.europa.ec.eudi.openid4vp.dcql.CredentialQueryIds`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:20  `import eu.europa.ec.eudi.openid4vp.dcql.DCQL`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:21  `import eu.europa.ec.eudi.openid4vp.dcql.QueryId`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:22  `import eu.europa.ec.eudi.openid4vp.internal.*`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:23  `import eu.europa.ec.eudi.openid4vp.internal.request.RequestUriMethod`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:18  `import eu.europa.ec.eudi.openid4vp.Client.*`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:19  `import eu.europa.ec.eudi.openid4vp.dcql.CredentialQueryIds`

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::AuthorizationPolicyValidationError::AuthorizationPolicyApplicableOnlyForX509HashClient::readResolve"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::AuthorizationPolicyValidationError::AuthorizationPolicyApplicableOnlyForX509HashClient::readResolve"
```

</details>


### `eu.europa.ec.eudi.openid4vp::AuthorizationPolicyValidationError::MissingRequiredRegistrationCertificate::readResolve`

- `AuthorizationPolicyValidationError` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:597) — 5 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationRequestErrorCode.kt`; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluatorTest.kt`
- `AuthorizationPolicyValidationError` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:597
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:18  `import eu.europa.ec.eudi.openid4vp.Client.*`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:19  `import eu.europa.ec.eudi.openid4vp.dcql.CredentialQueryIds`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:20  `import eu.europa.ec.eudi.openid4vp.dcql.DCQL`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:21  `import eu.europa.ec.eudi.openid4vp.dcql.QueryId`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:22  `import eu.europa.ec.eudi.openid4vp.internal.*`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:23  `import eu.europa.ec.eudi.openid4vp.internal.request.RequestUriMethod`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:18  `import eu.europa.ec.eudi.openid4vp.Client.*`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:19  `import eu.europa.ec.eudi.openid4vp.dcql.CredentialQueryIds`

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::AuthorizationPolicyValidationError::MissingRequiredRegistrationCertificate::readResolve"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::AuthorizationPolicyValidationError::MissingRequiredRegistrationCertificate::readResolve"
```

</details>


### `eu.europa.ec.eudi.openid4vp::AuthorizationPolicyValidationError::MultipleRegistrationCertificates::readResolve`

- `AuthorizationPolicyValidationError` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:597) — 5 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationRequestErrorCode.kt`; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluatorTest.kt`
- `AuthorizationPolicyValidationError` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:597
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:18  `import eu.europa.ec.eudi.openid4vp.Client.*`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:19  `import eu.europa.ec.eudi.openid4vp.dcql.CredentialQueryIds`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:20  `import eu.europa.ec.eudi.openid4vp.dcql.DCQL`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:21  `import eu.europa.ec.eudi.openid4vp.dcql.QueryId`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:22  `import eu.europa.ec.eudi.openid4vp.internal.*`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:23  `import eu.europa.ec.eudi.openid4vp.internal.request.RequestUriMethod`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:18  `import eu.europa.ec.eudi.openid4vp.Client.*`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:19  `import eu.europa.ec.eudi.openid4vp.dcql.CredentialQueryIds`

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::AuthorizationPolicyValidationError::MultipleRegistrationCertificates::readResolve"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::AuthorizationPolicyValidationError::MultipleRegistrationCertificates::readResolve"
```

</details>


### `AuthorizationRequestError::asException`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `asException`(method:638), `AuthorizationRequestException`(class:630), `AuthorizationRequestError`(interface:369), `AuthorizationPolicyNotMet`(class:621)

<details><summary>callers，exit 0</summary>

```text
Callers of "AuthorizationRequestError::asException" (20):

method      asFailure
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:644

function    resolveCommonGround
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:198

function    common
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:231

function    common
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:257

method      from
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt:35

function    clientId
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:118

method      make
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:111

function    invoke
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt:38

method      registrationCertificate
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt:59

method      apply
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:185

method      matchExpectedClientPrefix
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:221

method      authenticateClientPrefix
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:250

method      originalClientIdAndPrefix
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:330

method      jwsKeySelector
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:465

method      requiredDcqlQuery
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:123

function    requiredRedirectUriAndNotProvidedResponseUri
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:218

function    requiredResponseUriAndNotProvidedRedirectUri
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:237

method      requiredNonce
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:359

method      ensureVpTokenResponseType
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:367

method      requireExpectedOrigins
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:412
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "AuthorizationRequestError::asException" (1):

class       AuthorizationRequestException
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:630
```

</details>


### `AuthorizationRequestError::asFailure`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `asFailure`(method:644), `AuthorizationRequestError`(interface:369), `AuthorizationPolicyNotMet`(class:621), `AuthorizationRequestException`(class:630)

<details><summary>callers，exit 0</summary>

```text
Callers of "AuthorizationRequestError::asFailure" (1):

method      requiredScope
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:345
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "AuthorizationRequestError::asFailure" (2):

method      failure
  vpapp/src/test/kotlin/bench/P1PresentationContractsTest.kt:203

method      asException
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:638
```

</details>


### `eu.europa.ec.eudi.openid4vp::Resolution::Invalid::nonDispatchable`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `nonDispatchable`(method:670), `Invalid`(class:665), `Resolution`(interface:650), `ResolutionError`(interface:561)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::Resolution::Invalid::nonDispatchable" (1):

method      resolveRequestUri
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:191
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp::Resolution::Invalid::nonDispatchable" (1):

class       Invalid
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:665
```

</details>


### `Resolution::andThen`

- `Resolution` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:650) — 2 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt`; tests: `vpapp/src/test/kotlin/bench/RequestResolutionBindingTest.kt`
- `andThen` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:675) — 2 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt`; ⚠️ no covering tests found
- `Resolution` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:650
- `andThen` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:675
  → calls `resolveRequestUri` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:706
  → calls `andThen` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:675
  → calls `resolveRequestObject` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:727
  → calls `andThen` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:675

<details><summary>callers，exit 0</summary>

```text
Callers of "Resolution::andThen" (2):

function    resolveRequestUri
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:61

function    resolveRequestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:85
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "Resolution::andThen"
```

</details>


### `eu.europa.ec.eudi.openid4vp::AuthorizationRequestOverHttpResolver::resolveRequestUri`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `resolveRequestUri`(method:706), `AuthorizationRequestOverHttpResolver`(interface:702), `nonDispatchable`(method:670), `Resolution`(interface:650)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::AuthorizationRequestOverHttpResolver::resolveRequestUri" (20):

function    resolveRequestUri
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:61

method      handle
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/Example.kt:284

method      testAndThen
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/TransactionDataTest.kt.kt:144

function    test
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:195

function    test
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:217

function    test
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:240

function    test
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:286

function    test
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:331

method      `invalid client metadata - no vp_formats`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:374

method      `if no common ground on wallet and verifier vp_formats resolution fails with ClientVpFormatsNotSupportedFromWallet`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:400

method      `if no common ground between wallet and verifier on non query requested vp_formats resolution succeeds`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:431

method      `if no client metadata provided no vpFormats are included in the resolved authorization request`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:473

method      `common ground on dc+sd-jwt vp_format includes only common algorithms`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:490

method      `common ground on msoMdoc vp_format includes only common algorithms`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:534

function    test
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:587

function    test
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:609

function    test
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:630

method      `error dispatch with client URI mismatch should be non-dispatchable`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:740

function    test
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:772

function    test
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:797
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp::AuthorizationRequestOverHttpResolver::resolveRequestUri" (2):

method      resolveRequestUri
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:186

method      resolveRequestUri
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:191
```

</details>


### `eu.europa.ec.eudi.openid4vp::AuthorizationRequestOverDCApiResolver::resolveRequestObject`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt` — `resolveRequestObject`(method:727), `AuthorizationRequestOverDCApiResolver`(interface:715), `resolveRequestUri`(method:706), `eu.europa.ec.eudi.openid4vp`(namespace:16)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::AuthorizationRequestOverDCApiResolver::resolveRequestObject" (15):

function    resolveRequestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:85

method      `nonce is mandatory to exist`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:884

method      `response_mode must be dc_api or dc_api jwt`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:904

method      `and no presentation query passed, resolution fails`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:925

method      `if response_mode is dc_api jwt, client metadata must be included in request`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:944

method      `if exchange protocol is not supported, resolution fails`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:964

method      `client_id is ignored if provided in unsigned request`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:985

method      `client_id is not mandatory to exist in unsigned request over DC API`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:1008

method      `verifier attestations are parsed correctly`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:1030

method      `when request is of JWS compact serialization form, it is parsed properly`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:1073

method      `if request is signed and expected_origins is missing, fail resolution with MissingExpectedOrigins`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:1099

method      `if request is signed, caller info's origin must be one of the expected_origins`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:1125

method      `if request is multi-signed, client in resolved request object must match wallet's configuration`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:1152

method      `if request is multi-signed, if no matching client authentication present, resolution fails`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:1183

method      `if request is multi-signed, if no matching expected origin present, resolution fails`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:1213
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp::AuthorizationRequestOverDCApiResolver::resolveRequestObject" (1):

method      resolveRequestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt:49
```

</details>


### `eu.europa.ec.eudi.openid4vp::X509CertificateTrust::isTrusted`

- `X509CertificateTrust` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:58) — 1 caller; tests: `vpapp/src/test/kotlin/bench/PresentationOperationsTest.kt`
- `isTrusted` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:59) — 1 caller in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt`; ⚠️ no covering tests found
- `X509CertificateTrust` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:58
- `isTrusted` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:59
  → calls `isTrusted` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:59
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:26  `import eu.europa.ec.eudi.openid4vp.OpenId4VPConfig.Companion.SelfIssued`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:27  `import eu.europa.ec.eudi.openid4vp.ResponseEncryptionConfiguration.NotSupported`
- `openid4vp` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:28  `import eu.europa.ec.eudi.openid4vp.dcql.DCQL`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:26  `import eu.europa.ec.eudi.openid4vp.OpenId4VPConfig.Companion.SelfIssued`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:27  `import eu.europa.ec.eudi.openid4vp.ResponseEncryptionConfiguration.NotSupported`
- `europa` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:28  `import eu.europa.ec.eudi.openid4vp.dcql.DCQL`
- `ec` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:16  `package eu.europa.ec.eudi.openid4vp`
- `ec` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:26  `import eu.europa.ec.eudi.openid4vp.OpenId4VPConfig.Companion.SelfIssued`

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::X509CertificateTrust::isTrusted" (1):

method      x5c
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:342
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::X509CertificateTrust::isTrusted"
```

</details>


### `eu.europa.ec.eudi.openid4vp::LookupPublicKeyByDIDUrl::resolveKey`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt` — `resolveKey`(method:63), `LookupPublicKeyByDIDUrl`(interface:62), `eu.europa.ec.eudi.openid4vp`(namespace:16), `PreregisteredClient`(class:44)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::LookupPublicKeyByDIDUrl::resolveKey" (1):

function    lookupKeyByDID
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:364
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::LookupPublicKeyByDIDUrl::resolveKey"
```

</details>


### `eu.europa.ec.eudi.openid4vp::SupportedClientIdPrefix::prefix`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt` — `supportedClientIdPrefix`(method:623), `prefix`(method:156), `SupportedClientIdPrefix`(interface:69), `Supported`(class:235)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::SupportedClientIdPrefix::prefix" (2):

method      supportedClientIdPrefix
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:623

method      authenticateClientPrefix
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:250
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp::SupportedClientIdPrefix::prefix" (1):

enum        ClientIdPrefix
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:71
```

</details>


### `eu.europa.ec.eudi.openid4vp::SupportedClientIdPrefix::metadataValue`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt` — `metadataValue`(method:166), `supportedClientIdPrefix`(method:623), `prefix`(method:156), `SupportedClientIdPrefix`(interface:69)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::SupportedClientIdPrefix::metadataValue" (2):

function    walletMetaData
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/WalletMetaData.kt:39

function    assertClientIdPrefix
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/WalletMetaDataTest.kt:219
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp::SupportedClientIdPrefix::metadataValue" (1):

class       OpenId4VPSpec
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:21
```

</details>


### `eu.europa.ec.eudi.openid4vp::EncryptionRequirement::NotRequired::readResolve`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt` — `NotRequired`(class:289), `Required`(class:301), `EncryptionRequirement`(interface:285), `readResolve`(method:290)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::EncryptionRequirement::NotRequired::readResolve"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::EncryptionRequirement::NotRequired::readResolve"
```

</details>


### `eu.europa.ec.eudi.openid4vp::SupportedRequestUriMethods::isGetSupported`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt` — `isGetSupported`(method:371), `SupportedRequestUriMethods`(interface:331), `Get`(class:335), `Supported`(class:235)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::SupportedRequestUriMethods::isGetSupported" (1):

function    useGET
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:78
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::SupportedRequestUriMethods::isGetSupported"
```

</details>


### `eu.europa.ec.eudi.openid4vp::SupportedRequestUriMethods::isPostSupported`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt` — `isPostSupported`(method:377), `SupportedRequestUriMethods`(interface:331), `Post`(class:345), `Get`(class:335)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::SupportedRequestUriMethods::isPostSupported" (3):

method      fetchJwtWalletNonceAndAudience
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:69

function    walletMetaData
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/WalletMetaData.kt:39

function    assertMetadata
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/WalletMetaDataTest.kt:121
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::SupportedRequestUriMethods::isPostSupported"
```

</details>


### `eu.europa.ec.eudi.openid4vp::RegistrationCertificatePolicy::invoke`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt` — `invoke`(method:470), `RegistrationCertificatePolicy`(interface:469), `Authorization`(interface:487), `PolicyViolation`(class:510)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp::RegistrationCertificatePolicy::invoke"
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp::RegistrationCertificatePolicy::invoke" (7):

interface   RegistrationCertificatePolicyEvaluator
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt:34

function    ensureNotNull
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:38

method      asException
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:638

method      registrationCertificate
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt:59

method      invoke
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:470

class       Granted
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:488

interface   RegistrationCertificatePolicy
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:469
```

</details>


### `OpenId4VPConfig::supportedClientIdPrefix`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt` — `supportedClientIdPrefix`(method:623), `OpenId4VPConfig`(class:538), `SupportedClientIdPrefix`(interface:69), `prefix`(method:156)

<details><summary>callers，exit 0</summary>

```text
Callers of "OpenId4VPConfig::supportedClientIdPrefix" (2):

method      matchExpectedClientPrefix
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:221

method      originalClientIdAndPrefix
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:330
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "OpenId4VPConfig::supportedClientIdPrefix" (1):

method      prefix
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:156
```

</details>


### `eu.europa.ec.eudi.openid4vp::OpenId4Vp::overRedirects`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt` — `overRedirects`(method:50), `OverRedirects`(interface:38), `OpenId4Vp`(interface:37), `resolveRequestUri`(function:61)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::OpenId4Vp::overRedirects" (4):

method      openId4Vp
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/WrprcTest.kt:126

method      openid4vp_244_fetchesGetAndPostAndRejectsInvalidSignedRequest
  vpapp/src/test/kotlin/bench/P1PresentationProtocolTest.kt:45

method      verifyDispatch
  vpapp/src/test/kotlin/bench/P1PresentationProtocolTest.kt:144

method      `openid4vp_409 openid4vp_410 openid4vp_411 openid4vp_439 openid4vp_440 openid4vp_441 openid4vp_442 openid4vp_443 response dispatch`
  vpapp/src/test/kotlin/bench/PresentationOperationsTest.kt:190
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp::OpenId4Vp::overRedirects" (2):

class       DefaultRequestResolverOverHttp
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:182

class       DefaultDispatcherOverHttp
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:36
```

</details>


### `eu.europa.ec.eudi.openid4vp::OpenId4Vp::overDcApi`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt` — `overDcApi`(method:78), `OverDcAPI`(interface:44), `OpenId4Vp`(interface:37), `resolveRequestObject`(function:85)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::OpenId4Vp::overDcApi" (3):

method      openId4Vp
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/WrprcTest.kt:273

method      verifyDispatch
  vpapp/src/test/kotlin/bench/P1PresentationProtocolTest.kt:144

method      `openid4vp_409 openid4vp_410 openid4vp_411 openid4vp_439 openid4vp_440 openid4vp_441 openid4vp_442 openid4vp_443 response dispatch`
  vpapp/src/test/kotlin/bench/PresentationOperationsTest.kt:190
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp::OpenId4Vp::overDcApi" (2):

class       DefaultRequestResolverOverDCApi
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt:45

class       DefaultDCApiResponseBuilder
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDCApiResponseBuilder.kt:26
```

</details>


### `ResolvedRequestObject::applyPolicy`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt` — `applyPolicy`(method:106), `OpenId4Vp`(interface:37), `errorDispatchDetails`(method:126), `resolveRequestUri`(function:61)

<details><summary>callers，exit 0</summary>

```text
Callers of "ResolvedRequestObject::applyPolicy" (2):

function    resolveRequestUri
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:61

function    resolveRequestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:85
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "ResolvedRequestObject::applyPolicy" (2):

interface   RegistrationCertificatePolicyEvaluator
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt:34

method      errorDispatchDetails
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:126
```

</details>


### `ResolvedRequestObject::errorDispatchDetails`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt` — `errorDispatchDetails`(method:126), `OpenId4Vp`(interface:37), `applyPolicy`(method:106), `OverRedirects`(interface:38)

<details><summary>callers，exit 0</summary>

```text
Callers of "ResolvedRequestObject::errorDispatchDetails" (1):

method      applyPolicy
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/OpenId4Vp.kt:106
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "ResolvedRequestObject::errorDispatchDetails" (1):

class       ErrorDispatchDetails
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:686
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::ReceivedRequest::Signed::invoke`

- `ReceivedRequest` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt:47) — 3 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt`; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/SignedRequestOps.kt`, `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/TestUtilities.kt`
- `Signed` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt:52) — 2 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt`; ⚠️ no covering tests found
- `ReceivedRequest` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt:47
- `Signed` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt:52
  ← used by `invoke` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt:56

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp.internal.request::ReceivedRequest::Signed::invoke"
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::ReceivedRequest::Signed::invoke" (2):

method      from
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt:78

class       Signed
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt:52
```

</details>


### `JwsJson::from`

- `JwsJson` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt:69) — 5 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt`; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt`
  ← used by `eu.europa.ec.eudi.openid4vp.internal.request` (namespace) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt:16
- `from` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt:56  `operator fun invoke(signedJwt: SignedJWT): Signed = Signed(JwsJson.from(signedJwt).getOrThrow())`
- `from` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt:78  `private fun JwsJson.Companion.from(signedJwt: SignedJWT): Result<JwsJson.Flattened> =`

<details><summary>callers，exit 0</summary>

```text
Callers of "JwsJson::from" (2):

method      invoke
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt:56

method      jwt
  vpapp/src/test/kotlin/bench/FixtureContracts.kt:316
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "JwsJson::from" (2):

function    runCatchingCancellable
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Util.kt:20

method      fromCompact
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt:101
```

</details>


### `JwsJson::toSignedJwt`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt` — `toSignedJwt`(method:86), `Signed`(class:52), `ReceivedRequest`(interface:47), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16)

<details><summary>callers，exit 0</summary>

```text
Callers of "JwsJson::toSignedJwt" (4):

method      authenticateRequestOverHttp
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:125

method      authenticateClientOverDCApi
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:163

method      authenticateClientOverHttp
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:201

method      matchExpectedClientPrefix
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:221
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "JwsJson::toSignedJwt"
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::ClientMetaDataValidator::validateClientMetaData`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt` — `validateClientMetaData`(method:36), `ClientMetaDataValidator`(class:35), `jwks`(function:86), `responseEncryptionMethodsSupported`(function:109)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::ClientMetaDataValidator::validateClientMetaData" (8):

method      responseEncryptionSpecification
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:359

method      optionalClientMetaData
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:378

function    test
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponseBuilderTest.kt:105

function    test
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponseDispatcherTest.kt:111

method      createOpenId4VPRequest
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:98

method      `client metadata does not match with wallet's supported algorithms`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:222

method      createOpenID4VPRequestWithDCQL
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:573

method      `if response mode is dc_api jwt, positive consensus is assembled as an encrypted response embedded in JsonObject`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:999
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::ClientMetaDataValidator::validateClientMetaData" (9):

function    jwks
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:86

function    responseEncryptionMethodsSupported
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:109

method      requiresEncryption
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:264

function    ensure
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:27

function    ensureNotNull
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:38

function    responseEncryptionSpecification
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:154

function    vpFormats
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:123

class       ValidatedClientMetaData
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ValidatedClientMetaData.kt:33

class       OpenId4VPSpec
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:21
```

</details>


### `JsonObject::asJWKSet`

- `asJWKSet` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:87) — 1 caller in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt`; ⚠️ no covering tests found
- `jwks` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:86) — 1 caller in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt`; tests (via callers): `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponseBuilderTest.kt`, `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponseDispatcherTest.kt`, `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt`
- `asJWKSet` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:87
  ← used by `jwks` (function) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:86
- `jwks` (function) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:86
  ← used by `validateClientMetaData` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:36
  → calls `asJWKSet` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:87
- `asJWKSet` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:94  `val jwkSet = unvalidated.jwks?.asJWKSet()`

<details><summary>callers，exit 0</summary>

```text
Callers of "JsonObject::asJWKSet" (1):

function    jwks
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:86
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "JsonObject::asJWKSet"
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::DCApiExchangeProtocol::from`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt` — `DCApiExchangeProtocol`(enum:28), `from`(method:35), `assertMatches`(method:96), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::DCApiExchangeProtocol::from" (1):

method      resolveRequestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt:49
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::DCApiExchangeProtocol::from" (3):

method      asException
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:638

class       OpenId4VPSpec
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:21

interface   ResolutionError
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:561
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::DefaultRequestResolverOverDCApi::resolveRequestObject`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt` — `resolveRequestObject`(method:49), `DefaultRequestResolverOverDCApi`(class:45), `makeReceivedRequest`(method:68), `from`(method:35)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::DefaultRequestResolverOverDCApi::resolveRequestObject" (1):

method      resolveRequestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:727
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::DefaultRequestResolverOverDCApi::resolveRequestObject" (4):

method      makeReceivedRequest
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt:68

method      from
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt:35

method      authenticateRequestOverDCApi
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:97

method      validateDCApiRequestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:34
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::DefaultRequestResolverOverDCApi::makeReceivedRequest`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt` — `makeReceivedRequest`(method:68), `DefaultRequestResolverOverDCApi`(class:45), `resolveRequestObject`(method:49), `invoke`(method:88)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::DefaultRequestResolverOverDCApi::makeReceivedRequest" (1):

method      resolveRequestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt:49
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::DefaultRequestResolverOverDCApi::makeReceivedRequest" (4):

method      fromCompact
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt:101

class       MultiSigned
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt:60

class       Signed
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt:52

class       Unsigned
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt:48
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::DefaultRequestResolverOverDCApi::invoke`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt` — `invoke`(method:88), `DefaultRequestResolverOverDCApi`(class:45), `resolveRequestObject`(method:49), `makeReceivedRequest`(method:68)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp.internal.request::DefaultRequestResolverOverDCApi::invoke"
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::DefaultRequestResolverOverDCApi::invoke" (3):

class       DefaultRequestResolverOverDCApi
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt:45

class       RequestAuthenticator
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:93

class       RequestObjectValidator
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:31
```

</details>


### `DCApiExchangeProtocol::assertMatches`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt` — `assertMatches`(method:96), `DCApiExchangeProtocol`(enum:28), `from`(method:35), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "DCApiExchangeProtocol::assertMatches"
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "DCApiExchangeProtocol::assertMatches" (4):

function    ensure
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:27

function    asMissMatchException
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt:125

enum        DCApiExchangeProtocol
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt:28

class       OpenId4VPSpec
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:21
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::VerifierInfoTO::toString`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt` — `VerifierInfoTO`(class:33), `toString`(method:43), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16), `notSecured`(method:157)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::VerifierInfoTO::toString" (4):

function    responseUri
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:381

function    redirectUri
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:399

method      toKtorUrl
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:474

method      postForJAR
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:201
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp.internal.request::VerifierInfoTO::toString"
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::TransactionDataTO::toString`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt` — `TransactionDataTO`(class:49), `toString`(method:59), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16), `notSecured`(method:157)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp.internal.request::TransactionDataTO::toString"
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp.internal.request::TransactionDataTO::toString"
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::UnvalidatedRequest::make`

- `UnvalidatedRequest` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:75) — 6 callers; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcherTest.kt`
- `UnvalidatedRequest` (interface) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:75

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::UnvalidatedRequest::make" (1):

method      fetchRequest
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:228
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::UnvalidatedRequest::make" (11):

function    runCatchingCancellable
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Util.kt:20

method      toKtorUrl
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:474

method      asException
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:638

function    ensure
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:27

function    clientId
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:118

method      asHttpsURL
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/UriSupport.kt:27

method      notSecured
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:157

class       PassByValue
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:92

class       PassByReference
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:100

enum        RequestUriMethod
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:65

interface   RequestValidationError
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:378
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::UnvalidatedRequest::notSecured`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt` — `notSecured`(method:157), `UnvalidatedRequest`(interface:75), `jsonObject`(function:158), `jsonArray`(function:160)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::UnvalidatedRequest::notSecured" (1):

method      make
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:111
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::UnvalidatedRequest::notSecured" (7):

function    jsonObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:158

function    jsonArray
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:160

class       Plain
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:76

class       UnvalidatedRequestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt:30

class       TransactionDataTO
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:49

class       VerifierInfoTO
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:33

class       OpenId4VPSpec
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:21
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::DefaultRequestResolverOverHttp::resolveRequestUri`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt` — `resolveRequestUri`(method:186), `resolveRequestUri`(method:191), `DefaultRequestResolverOverHttp`(class:182), `validateRequestObject`(method:223)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::DefaultRequestResolverOverHttp::resolveRequestUri" (5):

method      `error dispatch with non-HTTPS response_uri should be non-dispatchable`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:648

method      `error dispatch with non-HTTPS redirect_uri should be non-dispatchable`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:671

method      `error dispatch with both redirect_uri and response_uri should be non-dispatchable`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:693

method      `error dispatch with valid HTTPS URI should be dispatchable under AllClients policy`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:717

method      resolveRequestUri
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:706
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp.internal.request::DefaultRequestResolverOverHttp::resolveRequestUri"
```

</details>


### `HttpClient::resolveRequestUri`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt` — `resolveRequestUri`(method:191), `resolveRequestUri`(method:186), `DefaultRequestResolverOverHttp`(class:182), `fetchRequest`(method:228)

<details><summary>callers，exit 0</summary>

```text
Callers of "HttpClient::resolveRequestUri" (1):

method      resolveRequestUri
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:706
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "HttpClient::resolveRequestUri" (7):

method      fetchRequest
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:228

method      nonDispatchable
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:670

method      authenticateRequest
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:234

function    dispatchErrorDetailsOrNull
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:318

method      validateRequestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:223

interface   Resolution
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:650

enum        ErrorDispatchPolicy
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:450
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::DefaultRequestResolverOverHttp::validateRequestObject`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt` — `validateRequestObject`(method:223), `DefaultRequestResolverOverHttp`(class:182), `resolveRequestUri`(method:191), `resolveRequestUri`(method:186)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::DefaultRequestResolverOverHttp::validateRequestObject" (1):

method      resolveRequestUri
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:191
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::DefaultRequestResolverOverHttp::validateRequestObject" (2):

method      validateHttpRequestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:83

class       RequestObjectValidator
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:31
```

</details>


### `HttpClient::fetchRequest`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt` — `fetchRequest`(method:228), `clientId`(function:118), `DefaultRequestResolverOverHttp`(class:182), `make`(method:111)

<details><summary>callers，exit 0</summary>

```text
Callers of "HttpClient::fetchRequest" (1):

method      resolveRequestUri
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:191
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "HttpClient::fetchRequest" (3):

method      make
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:111

method      fetchRequest
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:51

class       RequestFetcher
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:44
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::DefaultRequestResolverOverHttp::authenticateRequest`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt` — `authenticateRequest`(method:234), `DefaultRequestResolverOverHttp`(class:182), `resolveRequestUri`(method:191), `resolveRequestUri`(method:186)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::DefaultRequestResolverOverHttp::authenticateRequest" (1):

method      resolveRequestUri
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:191
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::DefaultRequestResolverOverHttp::authenticateRequest" (2):

method      authenticateRequestOverHttp
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:125

class       RequestAuthenticator
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:93
```

</details>


### `UnvalidatedRequestObject::responseEncryptionSpecification`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt` — `responseEncryptionSpecification`(method:359), `responseMode`(method:380), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16), `dispatchErrorDetailsOrNull`(function:340)

<details><summary>callers，exit 0</summary>

```text
Callers of "UnvalidatedRequestObject::responseEncryptionSpecification" (1):

function    dispatchErrorDetailsOrNull
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:340
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "UnvalidatedRequestObject::responseEncryptionSpecification" (2):

function    runCatchingCancellable
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Util.kt:20

method      validateClientMetaData
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:36
```

</details>


### `UnvalidatedRequestObject::responseMode`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt` — `responseMode`(method:380), `responseUri`(function:381), `redirectUri`(function:399), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16)

<details><summary>callers，exit 0</summary>

```text
Callers of "UnvalidatedRequestObject::responseMode" (1):

function    dispatchErrorDetailsOrNull
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:340
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "UnvalidatedRequestObject::responseMode" (2):

function    responseUri
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:381

function    redirectUri
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:399
```

</details>


### `URI::toKtorUrl`

- `toKtorUrl` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:474) — 1 caller in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt`; ⚠️ no covering tests found
- `make` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:111) — 1 caller in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt`; ⚠️ no covering tests found
- `toString` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:43) — 4 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt`, `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt`; ⚠️ no covering tests found
- `toKtorUrl` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:474
  ← used by `make` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:111
  → calls `toString` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:43
- `make` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:111
  ← used by `fetchRequest` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:228
  → calls `toKtorUrl` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:474
  → calls `clientId` (function) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:118
  → calls `notSecured` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:157
  → calls `PassByValue` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:92
- `toString` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:43
  ← used by `responseUri` (function) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:381
  ← used by `redirectUri` (function) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:399
  ← used by `toKtorUrl` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:474

<details><summary>callers，exit 0</summary>

```text
Callers of "URI::toKtorUrl" (1):

method      make
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:111
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "URI::toKtorUrl" (1):

method      toString
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:43
```

</details>


### `VerifierInfo::registrationCertificate`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt` — `registrationCertificate`(method:59), `malformedRegistrationCertificate`(function:74), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16), `invoke`(function:38)

<details><summary>callers，exit 0</summary>

```text
Callers of "VerifierInfo::registrationCertificate" (1):

function    invoke
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt:38
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "VerifierInfo::registrationCertificate" (5):

method      filter
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:425

function    ensure
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:27

method      asException
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:638

function    malformedRegistrationCertificate
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RegistrationCertificatePolicyEvaluator.kt:74

class       Attestation
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:302
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::RequestAuthenticator::authenticateRequestOverDCApi`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt` — `RequestAuthenticator`(class:93), `authenticateRequestOverDCApi`(method:97), `authenticateRequestOverHttp`(method:125), `invoke`(method:146)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::RequestAuthenticator::authenticateRequestOverDCApi" (1):

method      resolveRequestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt:49
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::RequestAuthenticator::authenticateRequestOverDCApi" (5):

method      authenticateClientOverDCApi
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:163

method      verifySignature
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:444

method      requestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:514

method      extendWithHeaderAttributes
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:517

class       AuthenticatedRequest
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:88
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::RequestAuthenticator::authenticateRequestOverHttp`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt` — `RequestAuthenticator`(class:93), `authenticateRequestOverHttp`(method:125), `authenticateRequestOverDCApi`(method:97), `invoke`(method:146)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::RequestAuthenticator::authenticateRequestOverHttp" (1):

method      authenticateRequest
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:234
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::RequestAuthenticator::authenticateRequestOverHttp" (5):

method      authenticateClientOverHttp
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:201

method      toSignedJwt
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt:86

method      verifySignature
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:444

method      requestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:514

class       AuthenticatedRequest
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:88
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::RequestAuthenticator::invoke`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt` — `invoke`(method:146), `RequestAuthenticator`(class:93), `ClientAuthenticator`(class:154), `JarJwtSignatureVerifier`(class:441)

<details><summary>callers，exit 0</summary>

```text
ℹ No callers found for "eu.europa.ec.eudi.openid4vp.internal.request::RequestAuthenticator::invoke"
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::RequestAuthenticator::invoke" (3):

class       RequestAuthenticator
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:93

class       ClientAuthenticator
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:154

class       JarJwtSignatureVerifier
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:441
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::ClientAuthenticator::authenticateClientOverDCApi`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt` — `ClientAuthenticator`(class:154), `authenticateClientOverDCApi`(method:163), `apply`(method:185), `authenticateClientOverHttp`(method:201)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::ClientAuthenticator::authenticateClientOverDCApi" (4):

method      authenticateRequestOverDCApi
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:97

method      `if request is unsinged the resolved client must be Origin`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:528

method      `if expected scheme is found request client is properly authenticated`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:544

method      `if request expected scheme is not found in request fail`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:558
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::ClientAuthenticator::authenticateClientOverDCApi" (4):

method      toSignedJwt
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt:86

method      originalClientIdAndPrefix
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:330

method      requestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:514

method      authenticateClientPrefix
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:250
```

</details>


### `JwsJson::apply`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt` — `apply`(method:185), `ClientAuthenticator`(class:154), `matchExpectedClientPrefix`(method:221), `verifierAttestation`(function:390)

<details><summary>callers，exit 0</summary>

```text
Callers of "JwsJson::apply" (3):

method      ensureKnownIds
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:96

function    verifierAttestation
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:390

function    afterTextChanged
  vpapp/src/main/kotlin/Activities.kt:67
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "JwsJson::apply" (4):

method      matchExpectedClientPrefix
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:221

method      asException
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:638

interface   MultiSignedRequestsPolicy
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:398

interface   RequestValidationError
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:378
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::ClientAuthenticator::authenticateClientOverHttp`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt` — `ClientAuthenticator`(class:154), `authenticateClientOverHttp`(method:201), `authenticateClientOverDCApi`(method:163), `apply`(method:185)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::ClientAuthenticator::authenticateClientOverHttp" (20):

method      authenticateRequestOverHttp
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:125

method      `if client_id is missing, authentication fails`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:59

method      `if 'origin' is used as a client id prefix, authentication fails`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:68

method      `if request is not signed, authentication succeeds`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:99

method      `if  request is signed, authentication fails`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:111

method      `if  redirect_uri is insecure, authentication fails`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:127

method      `if request is signed by a pre-registered client, authentication succeeds`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:174

method      `if client_id contains colon char and is not one of the known prefixes, fallback to pre-registered client prefix`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:187

method      `if request is not signed, authentication fails`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:233

method      `if kid JOSE HEADER is missing, authentication fails`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:247

method      `if kid JOSE HEADER is not a DID URL, authentication fails`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:264

method      `if kid JOSE HEADER is DID URL but not a sub-resource of client_id, authentication fails`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:280

method      `if kid extends victim DID identifier, authentication fails`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:297

method      `if kid uses registrable name extension of victim DID, authentication fails`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:317

method      `if resolution fails, authentication fails`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:342

method      `if resolution succeeds, authentication succeeds`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:366

method      `if request is unsigned, authentication fails`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:404

method      `if JAR is missing the jwt JOSE header, authentication fails`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:418

method      `if JAR contains an attestation from a trusted issuer, authentication succeeds`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:432

method      `if JAR contains an attestation from an untrusted issuer, authentication fails`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt:453
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::ClientAuthenticator::authenticateClientOverHttp" (4):

method      toSignedJwt
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt:86

method      requestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:514

method      originalClientIdAndPrefix
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:330

method      authenticateClientPrefix
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:250
```

</details>


### `JwsJson::matchExpectedClientPrefix`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt` — `matchExpectedClientPrefix`(method:221), `ClientAuthenticator`(class:154), `clientIdFromProtectedHeader`(method:242), `invalidPrefix`(function:510)

<details><summary>callers，exit 0</summary>

```text
Callers of "JwsJson::matchExpectedClientPrefix" (1):

method      apply
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:185
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "JwsJson::matchExpectedClientPrefix" (9):

method      flatten
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt:116

method      clientIdFromProtectedHeader
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:242

method      parse
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:192

function    invalidPrefix
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:510

method      supportedClientIdPrefix
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:623

function    ensureNotNull
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:38

method      asException
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:638

method      toSignedJwt
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/AuthorizationRequest.kt:86

interface   RequestValidationError
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:378
```

</details>


### `JwsJson::clientIdFromProtectedHeader`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt` — `clientIdFromProtectedHeader`(method:242), `ClientAuthenticator`(class:154), `matchExpectedClientPrefix`(method:221), `authenticateClientOverDCApi`(method:163)

<details><summary>callers，exit 0</summary>

```text
Callers of "JwsJson::clientIdFromProtectedHeader" (1):

method      matchExpectedClientPrefix
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:221
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "JwsJson::clientIdFromProtectedHeader" (2):

method      decodeAs
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/RFC7515Spec.kt:161

function    ensure
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:27
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::ClientAuthenticator::authenticateClientPrefix`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt` — `ClientAuthenticator`(class:154), `authenticateClientPrefix`(method:250), `authenticateClientOverDCApi`(method:163), `apply`(method:185)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::ClientAuthenticator::authenticateClientPrefix" (2):

method      authenticateClientOverDCApi
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:163

method      authenticateClientOverHttp
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:201
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::ClientAuthenticator::authenticateClientPrefix" (15):

function    ensureNotNull
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:38

method      asException
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:638

function    invalidPrefix
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:510

function    ensure
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:27

method      prefix
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:156

method      asHttpsURI
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/UriSupport.kt:37

method      x5c
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:342

method      sanOfDNSName
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/X509SubjectAlternativeName.kt:23

function    invalidJarJwt
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:512

method      parse
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/DID.kt:35

function    lookupKeyByDID
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:364

function    verifierAttestation
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:390

method      encode
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/Example.kt:203

interface   RequestValidationError
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:378

interface   SupportedClientIdPrefix
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:69
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::ClientAuthenticator::originalClientIdAndPrefix`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt` — `ClientAuthenticator`(class:154), `originalClientIdAndPrefix`(method:330), `authenticateClientOverDCApi`(method:163), `apply`(method:185)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::ClientAuthenticator::originalClientIdAndPrefix" (2):

method      authenticateClientOverDCApi
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:163

method      authenticateClientOverHttp
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:201
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::ClientAuthenticator::originalClientIdAndPrefix" (6):

function    ensureNotNull
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:38

method      asException
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:638

method      parse
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:192

function    invalidPrefix
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:510

method      supportedClientIdPrefix
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:623

interface   RequestValidationError
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:378
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::ClientAuthenticator::x5c`

- `ClientAuthenticator` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:154) — 2 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt`; tests: `openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticatorTest.kt`
- `ClientAuthenticator` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:154
  ← used by `invoke` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:146
- `invoke` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:146
  → calls `RequestAuthenticator` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:93
  → calls `ClientAuthenticator` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:154
  → calls `JarJwtSignatureVerifier` (class) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:441
- `request` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:16  `package eu.europa.ec.eudi.openid4vp.internal.request`
- `request` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:99  `request: ReceivedRequest,`
- `request` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:101  `val (client, signedJwt) = clientAuthenticator.authenticateClientOverDCApi(origin, request)`
- `request` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:102  `return when (request) {`
- `request` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:104  `AuthenticatedRequest(client, request.requestObject)`
- `request` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:109  `"Expected a signed request but was not."`
- `request` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:115  `when (request) {`
- `request` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:125  `suspend fun authenticateRequestOverHttp(request: ReceivedRequest): AuthenticatedRequest =`
- `request` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:127  `val client = clientAuthenticator.authenticateClientOverHttp(request)`
- `request` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:128  `when (request) {`

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::ClientAuthenticator::x5c" (1):

method      authenticateClientPrefix
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:250
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::ClientAuthenticator::x5c" (6):

function    ensureNotNull
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:38

function    invalidJarJwt
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:512

function    runCatchingCancellable
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Util.kt:20

method      decode
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:134

function    ensure
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:27

method      isTrusted
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:59
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::JarJwtSignatureVerifier::verifySignature`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt` — `verifySignature`(method:444), `JarJwtSignatureVerifier`(class:441), `verify`(method:569), `jwsKeySelector`(method:465)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::JarJwtSignatureVerifier::verifySignature" (2):

method      authenticateRequestOverDCApi
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:97

method      authenticateRequestOverHttp
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:125
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::JarJwtSignatureVerifier::verifySignature" (4):

method      jwsKeySelector
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:465

function    invalidJarJwt
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:512

class       TimeChecks
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:565

class       OpenId4VPSpec
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:21
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::JarJwtSignatureVerifier::jwsKeySelector`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt` — `jwsKeySelector`(method:465), `JarJwtSignatureVerifier`(class:441), `getPreRegisteredClientJwsSelector`(method:497), `verifySignature`(method:444)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::JarJwtSignatureVerifier::jwsKeySelector" (1):

method      verifySignature
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:444
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::JarJwtSignatureVerifier::jwsKeySelector" (3):

method      getPreRegisteredClientJwsSelector
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:497

method      asException
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:638

interface   RequestValidationError
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:378
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::JarJwtSignatureVerifier::getPreRegisteredClientJwsSelector`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt` — `getPreRegisteredClientJwsSelector`(method:497), `JarJwtSignatureVerifier`(class:441), `jwsKeySelector`(method:465), `verifySignature`(method:444)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::JarJwtSignatureVerifier::getPreRegisteredClientJwsSelector" (1):

method      jwsKeySelector
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:465
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp.internal.request::JarJwtSignatureVerifier::getPreRegisteredClientJwsSelector"
```

</details>


### `SignedJWT::requestObject`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt` — `requestObject`(method:514), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16), `authenticateRequestOverDCApi`(method:97), `authenticateRequestOverHttp`(method:125)

<details><summary>callers，exit 0</summary>

```text
Callers of "SignedJWT::requestObject" (6):

method      authenticateRequestOverDCApi
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:97

method      authenticateRequestOverHttp
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:125

method      authenticateClientOverDCApi
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:163

method      authenticateClientOverHttp
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:201

method      testParsing
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/VerifierInfoTest.kt:155

namespace   eu.europa.ec.eudi.openid4vp
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/VerifierInfoTest.kt:16
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "SignedJWT::requestObject"
```

</details>


### `UnvalidatedRequestObject::extendWithHeaderAttributes`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt` — `extendWithHeaderAttributes`(method:517), `requestObject`(method:514), `RequestAuthenticator`(class:93), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16)

<details><summary>callers，exit 0</summary>

```text
Callers of "UnvalidatedRequestObject::extendWithHeaderAttributes" (1):

method      authenticateRequestOverDCApi
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:97
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "UnvalidatedRequestObject::extendWithHeaderAttributes" (2):

function    ensure
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:27

class       OpenId4VPSpec
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:21
```

</details>


### `SignedJWT::verifierAttestationClaims`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt` — `verifierAttestationClaims`(method:539), `VerifierAttestationClaims`(class:528), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16), `verifierAttestation`(function:390)

<details><summary>callers，exit 0</summary>

```text
Callers of "SignedJWT::verifierAttestationClaims" (1):

function    verifierAttestation
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:390
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "SignedJWT::verifierAttestationClaims" (2):

function    runCatchingCancellable
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Util.kt:20

class       VerifierAttestationClaims
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:528
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::TimeChecks::verify`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt` — `verify`(method:569), `TimeChecks`(class:565), `verifierAttestation`(function:390), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::TimeChecks::verify" (3):

function    verifierAttestation
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:390

function    validateChain
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/TestUtilities.kt:69

method      withApiButton
  vpapp/src/androidTest/kotlin/bench/tests/ButtonInstrumentedTest.kt:273
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp.internal.request::TimeChecks::verify"
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::RequestFetcher::fetchRequest`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt` — `fetchRequest`(method:51), `RequestFetcher`(class:44), `fetchJwtWalletNonceAndAudience`(method:69), `ensureValid`(method:132)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::RequestFetcher::fetchRequest" (7):

method      fetchRequest
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:228

method      `request uri method post - fetching fails on error`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcherTest.kt:45

method      `request uri method post - fails on audience mismatch`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcherTest.kt:76

method      `request uri method post - fetch signed request object`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcherTest.kt:117

method      `request uri method post - fetch signed request object on audience mismatch with check disabled`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcherTest.kt:153

method      `request uri method post - decryption fails when jar is not encrypted with jwk in jwks`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcherTest.kt:189

method      `request uri method post - fetch encrypted and signed request object`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcherTest.kt:237
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::RequestFetcher::fetchRequest" (2):

method      fetchJwtWalletNonceAndAudience
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:69

method      ensureValid
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:132
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::RequestFetcher::fetchJwtWalletNonceAndAudience`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt` — `RequestFetcher`(class:44), `fetchJwtWalletNonceAndAudience`(method:69), `fetchRequest`(method:51), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::RequestFetcher::fetchJwtWalletNonceAndAudience" (1):

method      fetchRequest
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:51
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::RequestFetcher::fetchJwtWalletNonceAndAudience" (4):

method      isPostSupported
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt:377

function    useGET
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:78

function    usePOST
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:85

enum        RequestUriMethod
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:65
```

</details>


### `OpenId4VPConfig::ensureValid`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt` — `ensureValid`(method:132), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16), `ensureIsSignedJwt`(function:149), `ensureSameClientId`(function:176)

<details><summary>callers，exit 0</summary>

```text
Callers of "OpenId4VPConfig::ensureValid" (1):

method      fetchRequest
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:51
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "OpenId4VPConfig::ensureValid" (5):

function    ensureIsSignedJwt
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:149

function    ensureSameClientId
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:176

function    ensureSameWalletNonce
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:156

function    ensureSameAudience
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:254

method      ensureSupportedSigningAlgorithm
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:166
```

</details>


### `OpenId4VPConfig::ensureSupportedSigningAlgorithm`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt` — `ensureSupportedSigningAlgorithm`(method:166), `ensureValid`(method:132), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16), `invalidJwt`(function:187)

<details><summary>callers，exit 0</summary>

```text
Callers of "OpenId4VPConfig::ensureSupportedSigningAlgorithm" (1):

method      ensureValid
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:132
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "OpenId4VPConfig::ensureSupportedSigningAlgorithm" (3):

function    ensureNotNull
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:38

function    invalidJwt
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:187

function    ensure
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:27
```

</details>


### `HttpClient::getJAR`

- `getJAR` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:194) — 1 caller in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt`; ⚠️ no covering tests found
- `useGET` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:78) — 1 caller in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt`; ⚠️ no covering tests found
- `addAcceptContentTypeJwt` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:218) — 2 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt`; ⚠️ no covering tests found
- `getJAR` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:194
  ← used by `useGET` (function) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:78
  → calls `addAcceptContentTypeJwt` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:218
- `useGET` (function) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:78
  ← used by `fetchJwtWalletNonceAndAudience` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:69
  → calls `unsupportedRequestUriMethod` (function) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:189
  → calls `getJAR` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:194
- `addAcceptContentTypeJwt` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:218
  ← used by `getJAR` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:194
  ← used by `postForJAR` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:201
- `getJAR` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:82  `return Triple(httpClient.getJAR(requestUri), null, Audience(SelfIssued))`

<details><summary>callers，exit 0</summary>

```text
Callers of "HttpClient::getJAR" (1):

function    useGET
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:78
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "HttpClient::getJAR" (1):

method      addAcceptContentTypeJwt
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:218
```

</details>


### `HttpClient::postForJAR`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt` — `postForJAR`(method:201), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16), `addAcceptContentTypeJwt`(method:218), `usePOST`(function:85)

<details><summary>callers，exit 0</summary>

```text
Callers of "HttpClient::postForJAR" (1):

function    usePOST
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:85
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "HttpClient::postForJAR" (4):

method      submitForm
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherOverHttp.kt:83

method      toString
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:43

method      addAcceptContentTypeJwt
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:218

class       OpenId4VPSpec
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:21
```

</details>


### `HttpRequestBuilder::addAcceptContentTypeJwt`

- `addAcceptContentTypeJwt` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:218) — 2 callers in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt`; ⚠️ no covering tests found
- `getJAR` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:194) — 1 caller in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt`; ⚠️ no covering tests found
- `postForJAR` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:201) — 1 caller in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt`; ⚠️ no covering tests found
- `addAcceptContentTypeJwt` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:218
  ← used by `getJAR` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:194
  ← used by `postForJAR` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:201
- `getJAR` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:194
  ← used by `useGET` (function) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:78
  → calls `addAcceptContentTypeJwt` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:218
- `postForJAR` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:201
  ← used by `usePOST` (function) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:85
  → calls `addAcceptContentTypeJwt` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:218
- `addAcceptContentTypeJwt` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:196  `get(requestUri) { addAcceptContentTypeJwt() }.body()`
- `addAcceptContentTypeJwt` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:212  `submitForm(requestUri.toString(), form) { addAcceptContentTypeJwt() }.body<Jwt>()`

<details><summary>callers，exit 0</summary>

```text
Callers of "HttpRequestBuilder::addAcceptContentTypeJwt" (2):

method      getJAR
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:194

method      postForJAR
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:201
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "HttpRequestBuilder::addAcceptContentTypeJwt"
```

</details>


### `Jwt::decrypt`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:19` — `import com.nimbusds.jose.crypto.factories.DefaultJWEDecrypterFactory`
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt` — `decrypt`(method:224), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16), `usePOST`(function:85), `RequestFetcher`(class:44)

<details><summary>callers，exit 0</summary>

```text
Callers of "Jwt::decrypt" (3):

function    usePOST
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:85

method      parseJwt
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponseDispatcherTest.kt:518

method      assertIsJwtEncryptedWithVerifiersPublicKey
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:91
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "Jwt::decrypt" (2):

function    runCatchingCancellable
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Util.kt:20

method      contains
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:46
```

</details>


### `EncryptionRequirement::ephemeralEncryptionKey`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt` — `ephemeralEncryptionKey`(method:247), `usePOST`(function:85), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16), `RequestFetcher`(class:44)

<details><summary>callers，exit 0</summary>

```text
Callers of "EncryptionRequirement::ephemeralEncryptionKey" (2):

function    usePOST
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:85

function    assertMetadata
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/WalletMetaDataTest.kt:121
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "EncryptionRequirement::ephemeralEncryptionKey"
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::validateDCApiRequestObject`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt` — `RequestObjectValidator`(class:31), `validateDCApiRequestObject`(method:34), `validateHttpRequestObject`(method:83), `requiredDcqlQuery`(method:123)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::validateDCApiRequestObject" (1):

method      resolveRequestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt:49
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::validateDCApiRequestObject" (14):

method      ensureVpTokenResponseType
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:367

method      requiredNonce
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:359

method      requiredScope
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:345

method      mergeOrNull
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:53

method      filter
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:425

method      items
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:38

method      requiredDcqlQuery
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:123

method      requiredResponseModeOverDCApi
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:329

method      optionalClientMetaData
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:378

method      optionalTransactionData
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:173

method      optionalVerifierInfo
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:187

method      requireExpectedOrigins
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:412

method      toClient
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:425

class       ResolvedRequestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:354
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::validateHttpRequestObject`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt` — `RequestObjectValidator`(class:31), `validateHttpRequestObject`(method:83), `validateDCApiRequestObject`(method:34), `requiredDcqlQuery`(method:123)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::validateHttpRequestObject" (1):

method      validateRequestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:223
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::validateHttpRequestObject" (13):

method      ensureVpTokenResponseType
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:367

method      requiredScope
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:345

method      mergeOrNull
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:53

method      filter
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:425

method      items
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:38

method      requiredNonce
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:359

method      requiredResponseModeOverHttp
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:214

method      requiredDcqlQuery
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:123

method      optionalTransactionData
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:173

method      optionalVerifierInfo
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:187

method      optionalClientMetaData
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:378

method      toClient
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:425

class       ResolvedRequestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:354
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::requiredDcqlQuery`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt` — `requiredDcqlQuery`(function:131), `requiredDcqlQuery`(method:123), `RequestObjectValidator`(class:31), `requiredScope`(function:139)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::requiredDcqlQuery" (2):

method      validateDCApiRequestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:34

method      validateHttpRequestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:83
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::requiredDcqlQuery" (5):

method      asException
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:638

function    requiredDcqlQuery
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:131

function    requiredScope
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:139

function    ensure
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:27

method      containsAll
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:416
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::lookupKnownDCQLQueries`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt` — `lookupKnownDCQLQueries`(method:165), `RequestObjectValidator`(class:31), `requiredScope`(function:139), `validateDCApiRequestObject`(method:34)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::lookupKnownDCQLQueries" (1):

function    requiredScope
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:139
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::lookupKnownDCQLQueries" (1):

method      items
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:38
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::optionalTransactionData`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt` — `optionalTransactionData`(method:173), `RequestObjectValidator`(class:31), `ensureSupported`(method:478), `validateDCApiRequestObject`(method:34)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::optionalTransactionData" (2):

method      validateDCApiRequestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:34

method      validateHttpRequestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:83
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::optionalTransactionData" (3):

function    runCatchingCancellable
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Util.kt:20

method      parse
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:146

method      ensureSupported
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:478
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::optionalVerifierInfo`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt` — `optionalVerifierInfo`(method:187), `RequestObjectValidator`(class:31), `verifierInfo`(method:192), `validateDCApiRequestObject`(method:34)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::optionalVerifierInfo" (2):

method      validateDCApiRequestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:34

method      validateHttpRequestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:83
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::optionalVerifierInfo" (1):

method      verifierInfo
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:192
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::verifierInfo`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt` — `verifierInfo`(method:192), `RequestObjectValidator`(class:31), `invalid`(function:196), `validQueryIds`(method:203)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::verifierInfo" (1):

method      optionalVerifierInfo
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:187
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::verifierInfo" (5):

method      fromJson
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:339

function    invalid
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:196

function    ensure
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:27

method      validQueryIds
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:203

class       OpenId4VPSpec
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:21
```

</details>


### `VerifierInfo::validQueryIds`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt` — `validQueryIds`(method:203), `verifierInfo`(method:192), `optionalVerifierInfo`(method:187), `invalid`(function:196)

<details><summary>callers，exit 0</summary>

```text
Callers of "VerifierInfo::validQueryIds" (1):

method      verifierInfo
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:192
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "VerifierInfo::validQueryIds" (1):

method      unknownIds
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/dcql/DCQL.kt:413
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::requiredResponseModeOverHttp`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt` — `requiredResponseModeOverHttp`(method:214), `RequestObjectValidator`(class:31), `requiredRedirectUriAndNotProvidedResponseUri`(function:218), `requiredResponseUriAndNotProvidedRedirectUri`(function:237)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::requiredResponseModeOverHttp" (1):

method      validateHttpRequestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:83
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::requiredResponseModeOverHttp" (7):

function    requiredResponseUriAndNotProvidedRedirectUri
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:237

function    requiredRedirectUriAndNotProvidedResponseUri
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:218

method      uri
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:459

function    ensure
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:27

method      asException
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:638

class       UnsupportedResponseMode
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:412

interface   ResponseMode
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:222
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::requiredResponseModeOverDCApi`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt` — `requiredResponseModeOverDCApi`(method:329), `RequestObjectValidator`(class:31), `validateDCApiRequestObject`(method:34), `validateHttpRequestObject`(method:83)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::requiredResponseModeOverDCApi" (1):

method      validateDCApiRequestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:34
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::requiredResponseModeOverDCApi" (3):

method      asException
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:638

class       UnsupportedResponseMode
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:412

interface   ResponseMode
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:222
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::requiredScope`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt` — `requiredScope`(method:345), `requiredScope`(function:139), `RequestObjectValidator`(class:31), `validateDCApiRequestObject`(method:34)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::requiredScope" (2):

method      validateDCApiRequestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:34

method      validateHttpRequestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:83
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::requiredScope" (2):

method      make
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:63

method      asFailure
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:644
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::requiredNonce`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt` — `requiredNonce`(method:359), `RequestObjectValidator`(class:31), `validateDCApiRequestObject`(method:34), `validateHttpRequestObject`(method:83)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::requiredNonce" (2):

method      validateDCApiRequestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:34

method      validateHttpRequestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:83
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::requiredNonce" (2):

function    ensureNotNull
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:38

method      asException
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:638
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::ensureVpTokenResponseType`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt` — `ensureVpTokenResponseType`(method:367), `RequestObjectValidator`(class:31), `validateDCApiRequestObject`(method:34), `validateHttpRequestObject`(method:83)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::ensureVpTokenResponseType" (2):

method      validateDCApiRequestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:34

method      validateHttpRequestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:83
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::ensureVpTokenResponseType" (3):

method      asException
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:638

class       UnsupportedResponseType
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:400

class       OpenId4VPSpec
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:21
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::optionalClientMetaData`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt` — `optionalClientMetaData`(method:378), `RequestObjectValidator`(class:31), `requiredClientMetaData`(function:385), `validateDCApiRequestObject`(method:34)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::optionalClientMetaData" (2):

method      validateDCApiRequestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:34

method      validateHttpRequestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:83
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::optionalClientMetaData" (6):

function    requiredClientMetaData
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:385

method      validateClientMetaData
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/ClientMetaDataValidator.kt:36

function    ensure
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:27

method      requiresEncryption
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Types.kt:264

method      asException
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:638

class       InvalidClientMetaData
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:497
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::requireExpectedOrigins`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt` — `requireExpectedOrigins`(method:412), `RequestObjectValidator`(class:31), `validateDCApiRequestObject`(method:34), `validateHttpRequestObject`(method:83)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::requireExpectedOrigins" (1):

method      validateDCApiRequestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:34
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::RequestObjectValidator::requireExpectedOrigins" (2):

function    ensure
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:27

method      asException
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:638
```

</details>


### `AuthenticatedClient::toClient`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt` — `toClient`(method:425), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16), `validateDCApiRequestObject`(method:34), `validateHttpRequestObject`(method:83)

<details><summary>callers，exit 0</summary>

```text
Callers of "AuthenticatedClient::toClient" (2):

method      validateDCApiRequestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:34

method      validateHttpRequestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:83
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "AuthenticatedClient::toClient"
```

</details>


### `ResponseMode::uri`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:28` — `import java.net.URI`
- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt` — `uri`(method:459), `requiredResponseUriAndNotProvidedRedirectUri`(function:237), `requiredResponseModeOverHttp`(method:214), `requiredResponseModeOverDCApi`(method:329)

<details><summary>callers，exit 0</summary>

```text
Callers of "ResponseMode::uri" (1):

method      asHttpsURI
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/UriSupport.kt:37
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "ResponseMode::uri" (1):

method      failure
  vpapp/src/test/kotlin/bench/P1PresentationContractsTest.kt:203
```

</details>


### `TransactionData::ensureSupported`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt` — `ensureSupported`(method:478), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16), `ensureSdJwtVcSupported`(method:487), `ofType`(method:484)

<details><summary>callers，exit 0</summary>

```text
Callers of "TransactionData::ensureSupported" (1):

method      optionalTransactionData
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:173
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "TransactionData::ensureSupported" (3):

method      ensureSdJwtVcSupported
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:487

method      ofType
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:484

method      ensureMsoMdocSupported
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:502
```

</details>


### `List::ofType`

- `ofType` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:484) — 1 caller in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt`; ⚠️ no covering tests found
- `ensureSupported` (openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:478) — 1 caller in `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt`; ⚠️ no covering tests found
- `ofType` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:484
  ← used by `ensureSupported` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:478
- `ensureSupported` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:478
  ← used by `optionalTransactionData` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:173
  → calls `ensureSdJwtVcSupported` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:487
  → calls `ofType` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:484
  → calls `ensureMsoMdocSupported` (method) — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:502
- `ofType` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:480  `is TransactionData.SdJwtVc -> ensureSdJwtVcSupported(supportedTransactionDataTypes.ofType<SdJwtVc>())`
- `ofType` — openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:481  `is TransactionData.MsoMdoc -> ensureMsoMdocSupported(supportedTransactionDataTypes.ofType<MsoMdoc>())`

<details><summary>callers，exit 0</summary>

```text
Callers of "List::ofType" (1):

method      ensureSupported
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:478
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "List::ofType"
```

</details>


### `TransactionData::ensureSdJwtVcSupported`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt` — `ensureSdJwtVcSupported`(method:487), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16), `ensureSupported`(method:478), `RequestObjectValidator`(class:31)

<details><summary>callers，exit 0</summary>

```text
Callers of "TransactionData::ensureSdJwtVcSupported" (1):

method      ensureSupported
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:478
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "TransactionData::ensureSdJwtVcSupported" (1):

class       OpenId4VPSpec
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:21
```

</details>


### `TransactionData::ensureMsoMdocSupported`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt` — `ensureMsoMdocSupported`(method:502), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16), `ensureSupported`(method:478), `RequestObjectValidator`(class:31)

<details><summary>callers，exit 0</summary>

```text
Callers of "TransactionData::ensureMsoMdocSupported" (1):

method      ensureSupported
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:478
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "TransactionData::ensureMsoMdocSupported" (1):

class       OpenId4VPSpec
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:21
```

</details>


### `String::asHttpsURL`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/UriSupport.kt` — `asHttpsURL`(method:27), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16), `requireHttps`(method:43), `asHttpsURI`(method:37)

<details><summary>callers，exit 0</summary>

```text
Callers of "String::asHttpsURL" (6):

method      make
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:111

function    responseUri
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:381

function    requiredResponseUriAndNotProvidedRedirectUri
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:237

namespace   eu.europa.ec.eudi.openid4vp.internal.response
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponseBuilderTest.kt:16

namespace   eu.europa.ec.eudi.openid4vp.internal.response
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponseDispatcherTest.kt:16

namespace   eu.europa.ec.eudi.openid4vp.internal.response
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/DefaultDispatcherTest.kt:16
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "String::asHttpsURL" (3):

method      mapError
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:24

function    runCatchingCancellable
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Util.kt:20

method      requireHttps
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/UriSupport.kt:43
```

</details>


### `String::asHttpsURI`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/UriSupport.kt` — `asHttpsURI`(method:37), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16), `requireHttps`(method:50), `asHttpsURL`(method:27)

<details><summary>callers，exit 0</summary>

```text
Callers of "String::asHttpsURI" (4):

function    redirectUri
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:399

method      authenticateClientPrefix
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestAuthenticator.kt:250

function    requiredRedirectUriAndNotProvidedResponseUri
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestObjectValidator.kt:218

namespace   eu.europa.ec.eudi.openid4vp.internal.response
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/response/AuthorizationResponseDispatcherTest.kt:16
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "String::asHttpsURI" (3):

method      mapError
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/ResultOps.kt:24

function    runCatchingCancellable
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Util.kt:20

method      requireHttps
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/UriSupport.kt:50
```

</details>


### `URL::requireHttps`



<details><summary>callers，exit 0</summary>

```text
Callers of "URL::requireHttps" (1):

method      asHttpsURL
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/UriSupport.kt:27
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "URL::requireHttps" (1):

method      failure
  vpapp/src/test/kotlin/bench/P1PresentationContractsTest.kt:203
```

</details>


### `URI::requireHttps`



<details><summary>callers，exit 0</summary>

```text
Callers of "URI::requireHttps" (1):

method      asHttpsURI
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/UriSupport.kt:37
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "URI::requireHttps" (1):

method      failure
  vpapp/src/test/kotlin/bench/P1PresentationContractsTest.kt:203
```

</details>


### `eu.europa.ec.eudi.openid4vp::ErrorDispatchPolicy`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Config.kt` — `ErrorDispatchPolicy`(enum:450), `OpenId4VPConfig`(class:538), `eu.europa.ec.eudi.openid4vp`(namespace:16), `PreregisteredClient`(class:44)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp::ErrorDispatchPolicy" (6):

method      resolveRequestUri
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:191

method      `error dispatch with non-HTTPS response_uri should be non-dispatchable`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:648

method      `error dispatch with non-HTTPS redirect_uri should be non-dispatchable`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:671

method      `error dispatch with both redirect_uri and response_uri should be non-dispatchable`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:693

method      `error dispatch with valid HTTPS URI should be dispatchable under AllClients policy`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/UnvalidatedRequestResolverTest.kt:717

method      `openid4vp_330 openid4vp_353 openid4vp_383 openid4vp_405 openid4vp_406 openid4vp_412 request and wallet configuration`
  vpapp/src/test/kotlin/bench/P1PresentationContractsTest.kt:114
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp::ErrorDispatchPolicy"
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::DCApiExchangeProtocol`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt` — `DCApiExchangeProtocol`(enum:28), `from`(method:35), `assertMatches`(method:96), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::DCApiExchangeProtocol" (1):

method      resolveRequestObject
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverDCApi.kt:49
```

</details>

<details><summary>callees，exit 0</summary>

```text
Callees of "eu.europa.ec.eudi.openid4vp.internal.request::DCApiExchangeProtocol" (3):

method      asException
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:638

class       OpenId4VPSpec
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/Specs.kt:21

interface   ResolutionError
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:561
```

</details>


### `eu.europa.ec.eudi.openid4vp.internal.request::RequestUriMethod`

- `openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt` — `RequestUriMethod`(enum:65), `eu.europa.ec.eudi.openid4vp.internal.request`(namespace:16), `make`(method:111), `VerifierInfoTO`(class:33)

<details><summary>callers，exit 0</summary>

```text
Callers of "eu.europa.ec.eudi.openid4vp.internal.request::RequestUriMethod" (12):

namespace   eu.europa.ec.eudi.openid4vp
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/AuthorizationRequestResolver.kt:16

namespace   eu.europa.ec.eudi.openid4vp
  vpapp/src/main/kotlin/BenchBindings0.kt:2

method      make
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/DefaultRequestResolverOverHttp.kt:111

function    useGET
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:78

function    usePOST
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:85

method      fetchJwtWalletNonceAndAudience
  openid4vp/src/main/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcher.kt:69

method      `request uri method post - fetching fails on error`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcherTest.kt:45

method      `request uri method post - fails on audience mismatch`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcherTest.kt:76

method      `request uri method post - fetch signed request object`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcherTest.kt:117

method      `request uri method post - fetch signed request object on audience mismatch with check disabled`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcherTest.kt:153

method      `request uri method post - decryption fails when jar is not encrypted with jwk in jwks`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcherTest.kt:189

method      `request uri method post - fetch encrypted and signed request object`
  openid4vp/src/test/kotlin/eu/europa/ec/eudi/openid4vp/internal/request/RequestFetcherTest.kt:237
```

</details>

<details><summary>callees，exit 0</summary>

```text
ℹ No callees found for "eu.europa.ec.eudi.openid4vp.internal.request::RequestUriMethod"
```

</details>

