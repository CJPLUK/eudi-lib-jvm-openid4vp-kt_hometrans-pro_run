import { PublicValue, PublicValues } from './PublicValues.ts';
import { PUBLIC_SCHEMAS, PublicSchema } from './PublicSchemas.ts';
import { PUBLIC_TYPE_NAMES } from './PublicTypeNames.ts';
import { PUBLIC_SINGLETONS } from './PublicConstants.ts';
import { PublicPlatform } from './PublicPlatform.ts';
import { PublicDefaults } from './PublicDefaults.ts';

export class PublicTypes {
  static short(type: string): string {
    return type.trim().replace(' (optional in library)', '').replace(/^eu\.europa\.ec\.eudi\.openid4vp\.(dcql\.)?/, '').replace(/^kotlin\./, '').replace(/^java\.(net|time|security)\./, '').replace(/^com\.nimbusds\.(jose\.(jwk\.|util\.)?|oauth2\.sdk\.id\.)/, '');
  }
  static schema(type: string): PublicSchema | undefined {
    const aliases = new Map<string,string>([['Attestation','VerifierInfo.Attestation'],['PolicyViolation','RegistrationCertificatePolicy.PolicyViolation'],['Authorization','RegistrationCertificatePolicy.Authorization'],['SdJwtVc','VpFormatsSupported.SdJwtVc'],['MsoMdoc','VpFormatsSupported.MsoMdoc']]); type = aliases.get(type) ?? type;
    return PUBLIC_SCHEMAS.find((row: PublicSchema) => row.name === type || row.fullName === type);
  }
  static compatible(value: PublicValue, expected: string): boolean {
    const type = PublicTypes.short(expected).replace(/\?$/, '');
    if (type === 'Any' || type === 'JsonElement') { return true; }
    if (PublicTypes.short(value.type) === type) { return true; }
    if (PublicTypes.parents(PublicTypes.short(value.type)).includes(type)) { return true; }
    if (type.startsWith('Map<') && value.kind === 'map') { return true; }
    if (type === 'OriginalClientId' && value.type === 'string') { return true; }
    if (type.includes('->') && value.kind === 'callback') { return true; }
    if (/^(List|Collection|Iterable|Set)</.test(type) && value.kind === 'array') { return true; }
    if (type === 'String' && value.type === 'string') { return true; }
    if (type === 'Boolean' && value.type === 'boolean') { return true; }
    if (/^(Int|Long|Short|Byte|Double|Float)$/.test(type) && value.type === 'number') { return true; }
    return false;
  }
  static convert(typeText: string, value: PublicValue, label: string, depth: number = 0): PublicValue {
    if (depth >= 16) { throw new Error(`Input nesting too deep at ${label}. Use an object reference from an earlier API call.`); }
    let type = PublicTypes.short(typeText);
    if (value.fields.has('$ref')) {
      const id = value.field('$ref').text(); const found = PublicValues.get(id);
      if (!PublicTypes.compatible(found, type)) { throw new Error(`${id} has type ${found.type}, expected ${typeText}`); }
      return found;
    }
    if (type.endsWith('?')) { if (value.kind === 'null') { return value; } type = type.slice(0, -1); }
    if (PublicTypes.compatible(value, type) && value.type !== 'JsonObject' && value.kind !== 'null' && value.kind !== 'scalar' && value.kind !== 'array') { return value; }
    if (PublicTypes.enums().has(type)) {
      const names = PublicTypes.enums().get(type) ?? [];
      return PublicDefaults.enumeration(type,names.includes(value.text()) ? value.text() : names[0]);
    }
    if (PUBLIC_SINGLETONS.includes(type)) { return new PublicValue(type); }
    const platform = PublicPlatform.convert(type,value); if (platform !== undefined) { return platform; }
    if (type === 'Base64UrlSafe' || type === 'Jwt') { return PublicValue.primitive(value.kind === 'scalar' ? value.text() : ''); }
    if (type === 'String' || type === 'Char') {
      const text = value.kind === 'scalar' ? value.text() : '';
      return PublicValue.primitive(type === 'Char' ? text.charAt(0) || 'a' : text);
    }
    if (type === 'Boolean') { return PublicValue.primitive(value.scalar === true || value.scalar === 'true'); }
    if (/^(Int|Long|Short|Byte|Double|Float)$/.test(type)) {
      let number = value.kind === 'scalar' ? Number(value.scalar) : NaN;
      if (!Number.isFinite(number) || (value.scalar === '' || value.scalar === null)) { number = 1; }
      if (/^(Int|Long|Short|Byte)$/.test(type) && !Number.isInteger(number)) { number = 1; }
      if ((type === 'Byte' && (number < -128 || number > 127)) || (type === 'Short' && (number < -32768 || number > 32767)) || (type === 'Int' && (number < -2147483648 || number > 2147483647))) { number = 1; }
      if (type === 'Float') { number = Math.fround(number); }
      const primitive = PublicValue.primitive(number); primitive.type = type; return primitive;
    }
    if (['Any', 'JsonElement'].includes(type)) { return value; }
    if (type === 'JsonObject') { return value.kind === 'object' ? value : new PublicValue('JsonObject'); }
    if (type === 'JsonArray') { return value.kind === 'array' ? value : PublicValue.array([]); }
    if (type === 'JsonPrimitive') { return value.kind === 'scalar' || value.kind === 'null' ? value : PublicValue.primitive(''); }
    const generic = /^(List|Collection|Iterable|Set)<(.+)>$/.exec(type);
    if (generic !== null) {
      const values = value.kind === 'array' ? value.elements.map((entry: PublicValue, index: number) => PublicTypes.convert(generic[2], entry, `${label}[${index}]`, depth + 1)) : [];
      return PublicValue.array(generic[1] === 'Set' ? values.filter((entry: PublicValue, index: number) => values.findIndex((candidate: PublicValue) => entry.equals(candidate)) === index) : values);
    }
    if (type.startsWith('Map<')) {
      const types = PublicTypes.arguments(type.slice(4,-1)); const result = new PublicValue('Map','map');
      value.fields.forEach((entry: PublicValue,key: string) => {
        let rawKey = PublicValue.primitive(key);
        if (types[0] === 'QueryId' || types[0] === 'ClaimId') { rawKey = new PublicValue('JsonObject'); rawKey.fields.set('value',PublicValue.primitive(key)); }
        const converted = PublicTypes.convert(types[0],rawKey,label+'.key',depth+1);
        result.fields.set(PublicTypes.scalar(converted),PublicTypes.convert(types[1],entry,label+'.'+key,depth+1));
      }); return result;
    }
    if (type.startsWith('Pair<')) {
      if (value.kind !== 'array' || value.elements.length < 2) { throw new Error(`${label} expects [first, second]`); }
      const argumentsText = type.slice(5, -1); const types = PublicTypes.arguments(argumentsText);
      const pair = new PublicValue('Pair', 'pair');
      pair.fields.set('first', PublicTypes.convert(types[0], value.elements[0], label + '.first', depth + 1));
      pair.fields.set('second', PublicTypes.convert(types[1], value.elements[1], label + '.second', depth + 1)); return pair;
    }
    if (value.fields.has('$type')) {
      const requested = value.field('$type').text(); const selected = PublicTypes.short(requested); const schema = PublicTypes.schema(selected);
      if (PUBLIC_SINGLETONS.includes(selected)) {
        const singleton = new PublicValue(selected);
        PublicTypes.require(PublicTypes.compatible(singleton,type), `${requested} is not a ${typeText}`); return singleton;
      }
      if (schema === undefined) {
        if (requested === 'ClaimPathElement.AllArrayElements' || requested === 'eu.europa.ec.eudi.openid4vp.dcql.ClaimPathElement.AllArrayElements') {
          const wildcard = new PublicValue('ClaimPathElement.AllArrayElements');
          PublicTypes.require(PublicTypes.compatible(wildcard,type), `${requested} is not a ${typeText}`); return wildcard;
        }
        if (PUBLIC_TYPE_NAMES.includes(requested)) { throw new Error(`Public type ${requested} is registered but its native constructor is not implemented`); }
        throw new Error(`Unknown public type ${requested}; select a type from the catalog`);
      }
      const created = PublicTypes.construct(schema, value, depth + 1, label);
      if (!PublicTypes.compatible(created, type)) { throw new Error(`${requested} is not a ${typeText}`); }
      return created;
    }
    if (type === 'ClaimPathElement.AllArrayElements') { return new PublicValue('ClaimPathElement.AllArrayElements'); }
    const schema = PublicTypes.schema(type);
    if (schema !== undefined) { return PublicTypes.construct(schema, value, depth + 1, label); }
    if (PublicTypes.interfaces().includes(type)) {
      PublicTypes.require(value.fields.has('$return'), `${label} is interface ${type}. Supply an existing {"$ref":"@1"}, a concrete $type, or {"$return":...} for a callback.`);
      const callback = new PublicValue(type,'callback'); callback.fields.set('$return',value.field('$return')); return callback;
    }
    // Fail closed. Unsupported operations may never become successful synthetic objects.
    throw new Error(`Public type ${typeText} has no implemented native constructor or callback at ${label}`);
  }
  static arguments(text: string): string[] {
    const result: string[] = []; let depth = 0; let start = 0;
    for (let i = 0; i < text.length; i++) { const c = text.charAt(i); if (c === '<') { depth++; } if (c === '>') { depth--; } if (c === ',' && depth === 0) { result.push(text.slice(start, i).trim()); start = i + 1; } }
    result.push(text.slice(start).trim()); return result;
  }
  static construct(schema: PublicSchema, input: PublicValue, depth: number = 0, label: string = '$'): PublicValue {
    const value = new PublicValue(schema.fullName);
    schema.fields.forEach(field => {
      const supplied = input.fields.get(field.name);
      if (field.optional && supplied === undefined) { value.fields.set(field.name, PublicDefaults.make(schema.name,field.name)); }
      else { value.fields.set(field.name, PublicTypes.convert(field.type, supplied ?? PublicValue.nil(), `${label}.${field.name}`, depth + 1)); }
    });
    PublicTypes.validate(value); return value;
  }
  static enums(): Map<string,string[]> {
    return new Map<string,string[]>([['ErrorDispatchPolicy',['AllClients','OnlyAuthenticatedClients']],['RequestUriMethod',['GET','POST']],['ClientIdPrefix',['PreRegistered','RedirectUri','OpenIdFederation','DecentralizedIdentifier','VerifierAttestation','X509SanDns','X509Hash','ORIGIN']]]);
  }
  static interfaces(): string[] { return ['X509CertificateTrust','LookupPublicKeyByDIDUrl','RegistrationCertificatePolicy','JWSVerifier','Encoder','Decoder']; }
  static parents(name: string): string[] {
    const parent = name.slice(0,name.lastIndexOf('.')); const result: string[] = [];
    if (parent !== '') { result.push(parent); }
    if (name.startsWith('RequestValidationError.') || name.startsWith('ResolutionError.') || name.startsWith('AuthorizationPolicyValidationError.') || name === 'HttpError') { result.push('AuthorizationRequestError'); }
    if (name.startsWith('DispatchOutcome.VerifierResponse.')) { result.push('DispatchOutcome'); }
    if (name === 'OpenId4Vp.OverRedirects') { result.push('OpenId4Vp','AuthorizationRequestOverHttpResolver','DispatcherOverHttp','ErrorDispatcher'); }
    if (name === 'OpenId4Vp.OverDcAPI') { result.push('OpenId4Vp','AuthorizationRequestOverDCApiResolver','DCApiResponseBuilder'); }
    if (name === 'ECKey' || name === 'RSAKey' || name === 'OctetKeyPair' || name === 'OctetSequenceKey') { result.push('JWK'); }
    return result;
  }
  static callback(callback: PublicValue, resultType: string): PublicValue {
    PublicTypes.require(callback.kind === 'callback', `Expected callable object, found ${callback.type}`);
    return PublicTypes.convert(resultType,callback.field('$return'),'callback result');
  }
  static require(ok: boolean, message: string): void { if (!ok) { throw new Error(message); } }
  static list(value: PublicValue): PublicValue[] { return value.kind === 'array' ? value.elements : value.field('value').elements; }
  static scalar(value: PublicValue): string { return value.kind === 'scalar' ? value.text() : value.field('value').text(); }
  static validate(value: PublicValue): void {
    const name = PublicTypes.short(value.type); const field = value.field('value'); const list = PublicTypes.list(value);
    if (name === 'QueryId' || name === 'ClaimId') { PublicTypes.require(/^[a-zA-Z0-9_-]+$/.test(field.text()), 'The value must be a non-empty string consisting of alphanumeric, underscore (_) or hyphen (-) characters'); }
    if (name === 'Format' || name === 'MsoMdocDocType' || name === 'TrustedAuthorityType') { PublicTypes.require(field.text().trim().length > 0, `${name} cannot be blank`); }
    if (['ClaimPath', 'Credentials', 'CredentialSets', 'CredentialQueryIds', 'ClaimSet'].includes(name)) { PublicTypes.require(list.length > 0, `${name} cannot be empty`); }
    if (name === 'Credentials' || name === 'CredentialQueryIds' || name === 'ClaimSet') {
      const ids = list.map((item: PublicValue) => PublicTypes.scalar(name === 'Credentials' ? item.field('id') : item));
      PublicTypes.require(new Set<string>(ids).size === ids.length, `${name}: the same id MUST NOT be present more than once`);
    }
    if (name === 'ClaimPathElement.ArrayElement') { const index = value.field('index').scalar; PublicTypes.require(typeof index === 'number' && index >= 0 && Number.isInteger(index), 'Index should be non-negative'); }
    if (name === 'ClaimsQuery') {
      const values = value.field('values');
      if (values.kind !== 'null') { const bad: number[] = []; values.elements.forEach((v: PublicValue, i: number) => { if (v.kind !== 'scalar') { bad.push(i); } }); PublicTypes.require(bad.length === 0, `values should contain only primitive, non-null, elements. Violations at [${bad.join(',')}]`); }
    }
    if (name === 'CredentialSetQuery') {
      const options = value.field('options').elements; PublicTypes.require(options.length > 0, 'options cannot be empty');
      options.forEach((option: PublicValue, index: number) => PublicTypes.require(PublicTypes.list(option).length > 0, `options must contain non-empty arrays. Violations at [${index}]`));
    }
    if (name === 'TrustedAuthority' || name === 'DCQLMetaSdJwtVcExtensions') {
      const entries = value.field(name === 'TrustedAuthority' ? 'values' : 'vctValues').elements;
      PublicTypes.require(entries.length > 0, 'values cannot be empty'); PublicTypes.require(entries.every((v: PublicValue) => v.text().trim().length > 0), 'values cannot contain blank values');
    }
    if (name === 'CredentialQuery') { PublicTypes.validateCredential(value); }
    if (name === 'DCQL') { PublicTypes.validateKnownIds(value.field('credentialSets'), value.field('credentials')); }
    PublicTypes.validateConfiguration(value);
  }
  static validateConfiguration(value: PublicValue): void {
    const name = PublicTypes.short(value.type);
    if (name === 'SupportedTransactionDataType.SdJwtVc') { const algorithms = value.field('hashAlgorithms').elements; PublicTypes.require(algorithms.length > 0 && algorithms.some((entry: PublicValue) => entry.field('name').text() === 'sha-256'), 'sha-256 must be a supported hash algorithm'); }
    if (name === 'VerifierInfo.Attestation.Format') { PublicTypes.require(value.field('value').text().length > 0,'Verifier format cannot be empty'); }
    if (name === 'VerifierInfo.Attestation.Data') { const raw = value.field('value'); PublicTypes.require(raw.kind === 'object' || (raw.kind === 'scalar' && typeof raw.scalar === 'string'),'Verifier data can only be String or JsonObject'); }
    if (name === 'RegistrationCertificatePolicy.PolicyViolation') { PublicTypes.require(value.field('violation').text().length > 0,'violation must not be empty'); }
    if (name === 'TransactionDataType' || name === 'HashAlgorithm') { PublicTypes.require(value.field(name === 'HashAlgorithm' ? 'name' : 'value').text().length > 0,`${name} cannot be empty`); }
    if (name === 'VerifiablePresentations') {
      const entries = value.field('value'); PublicTypes.require(entries.fields.size > 0,'Presentations cannot be empty');
      entries.fields.forEach((items: PublicValue) => PublicTypes.require(items.elements.length > 0,'Presentation list cannot be empty'));
    }
    if (name === 'VpFormatsSupported') { PublicTypes.require(value.field('sdJwtVc').kind !== 'null' || value.field('msoMdoc').kind !== 'null','At least one format must be specified.'); }
    if (name === 'VpFormatsSupported.SdJwtVc' || name === 'VpFormatsSupported.MsoMdoc') {
      value.fields.forEach((entries: PublicValue,key: string) => PublicTypes.require(entries.kind === 'null' || entries.elements.length > 0,`${key} cannot be empty`));
    }
    if (name === 'NonceOption.Use') { PublicTypes.require(Number(value.field('byteLength').scalar) >= 32,'Byte length should be at least 32'); }
    if (name === 'SignedRequestConfiguration' || name === 'SupportedClientIdPrefix.VerifierAttestation') {
      PublicTypes.require(Number(value.field('clockSkew').field('seconds').scalar) <= 60,'clockSkew must not exceed 60 seconds');
      if (name === 'SignedRequestConfiguration') { PublicTypes.require(value.field('supportedAlgorithms').elements.length > 0,'JAR signing algorithms cannot be empty'); }
    }
    if (name === 'ResponseEncryptionConfiguration.Supported' || name === 'EncryptionRequirement.Required') {
      const algorithms = value.field(name === 'EncryptionRequirement.Required' ? 'supportedEncryptionAlgorithms' : 'supportedAlgorithms').elements;
      const methods = value.field(name === 'EncryptionRequirement.Required' ? 'supportedEncryptionMethods' : 'supportedMethods').elements;
      PublicTypes.require(algorithms.length > 0 && methods.length > 0,'Encryption algorithms and methods cannot be empty');
      PublicTypes.require(algorithms.every((v: PublicValue) => !['RSA1_5','RSA-OAEP'].includes(PublicTypes.scalar(v))),'Deprecated JWE algorithm is not supported');
      if (name === 'EncryptionRequirement.Required') {
        PublicTypes.require(algorithms.every((v: PublicValue) => ['ECDH-ES','ECDH-ES+A128KW','ECDH-ES+A192KW','ECDH-ES+A256KW'].includes(PublicTypes.scalar(v))),'Unsupported request encryption algorithm');
        PublicTypes.require(methods.every((v: PublicValue) => ['A128CBC-HS256','A192CBC-HS384','A256CBC-HS512','A128GCM','A192GCM','A256GCM','A128CBC+HS256','A256CBC+HS512','XC20P'].includes(PublicTypes.scalar(v))),'Unsupported request encryption method');
        PublicTypes.require(['P-256','P-384','P-521'].includes(PublicTypes.scalar(value.field('ephemeralEncryptionKeyCurve'))),'Unsupported ephemeral encryption curve');
      }
    }
    if (name === 'SupportedRequestUriMethods.Post') {
      const metadata = value.field('includeWalletMetadata').scalar === true;
      PublicTypes.require(PublicTypes.short(value.field('jarEncryption').type) === 'EncryptionRequirement.NotRequired' || metadata,'Wallet Metadata must be included when JAR encryption is required');
      PublicTypes.require(!metadata || value.field('issuer').kind !== 'null','Issuer must be provided when Wallet Metadata is sent');
    }
    if (name === 'OpenId4VPConfig') {
      const prefixes = value.field('supportedClientIdPrefixes').elements;
      PublicTypes.require(prefixes.length > 0,'At least a supported client id prefix must be provided');
      const policy = value.field('signedRequestConfiguration').field('multiSignedRequestsPolicy');
      if (PublicTypes.short(policy.type) === 'MultiSignedRequestsPolicy.Expect') {
        const wanted = policy.field('clientPrefix').field('name').text();
        PublicTypes.require(prefixes.some((entry: PublicValue) => PublicTypes.short(entry.type).split('.').pop() === wanted),'Multi-signed requests policy must declare a supported client id prefix');
      }
    }
    if (name === 'PreregisteredClient') {
      const jar = value.field('jarConfig');
      if (jar.kind !== 'null') {
        const keys = jar.field('second').field('keys').elements;
        PublicTypes.require(keys.length > 0,'JWKSet cannot be empty');
        PublicTypes.require(keys.every((key: PublicValue) => !key.fields.has('d') && !key.fields.has('k')),'JWKSet must contain only public keys');
      }
    }
    if (name === 'ResponseEncryptionSpecification') {
      const key = value.field('recipientKey'); PublicTypes.require(key.field('alg').text() === PublicTypes.scalar(value.field('encryptionAlgorithm')),'Recipient key algorithm mismatch');
      PublicTypes.require(key.field('kid').kind !== 'null','Recipient key kid is required');
    }
  }
  static validateKnownIds(sets: PublicValue, credentials: PublicValue): void {
    const known = PublicTypes.list(credentials).map((item: PublicValue) => PublicTypes.scalar(item.field('id'))); const errors: string[] = [];
    PublicTypes.list(sets).forEach((set: PublicValue, index: number) => set.field('options').elements.forEach((option: PublicValue, optionIndex: number) => {
      const unknown = PublicTypes.list(option).filter((id: PublicValue) => !known.includes(PublicTypes.scalar(id)));
      if (unknown.length > 0) { errors.push(`[${index}]:\n[${optionIndex}]:\n  Unknown credential query ids: ${unknown.map((id: PublicValue) => id.text()).join(',')}`); }
    }));
    PublicTypes.require(errors.length === 0, 'The following credential set queries have invalid options:\n' + errors.join('\n'));
  }
  static validateCredential(value: PublicValue): void {
    const claims = value.field('claims'); const sets = value.field('claimSets');
    if (claims.kind === 'null') { PublicTypes.require(sets.kind === 'null', 'Cannot provide claim_sets without claims'); }
    else {
      PublicTypes.require(claims.elements.length > 0, 'At least one claim must be defined');
      const ids = claims.elements.map((claim: PublicValue) => claim.field('id')).filter((id: PublicValue) => id.kind !== 'null').map((id: PublicValue) => PublicTypes.scalar(id));
      PublicTypes.require(new Set<string>(ids).size === ids.length, 'Within a CredentialQuery, the same id of claims MUST NOT be present more than once');
      claims.elements.forEach((claim: PublicValue) => {
        const path = PublicTypes.list(claim.field('path'));
        if (PublicTypes.scalar(value.field('format')) === 'mso_mdoc') { PublicTypes.require(path.length === 2 && path.every((p: PublicValue) => PublicTypes.short(p.type) === 'ClaimPathElement.Claim'), 'ClaimPaths for MSO MDoc based formats must have exactly two Claim elements'); }
        else { PublicTypes.require(claim.field('intentToRetain').kind === 'null', 'intent_to_retain can be used only with MSO MDoc based formats'); }
      });
      if (sets.kind !== 'null') {
        PublicTypes.require(sets.elements.length > 0 && ids.length === claims.elements.length, 'Each claim must have an id when claim_sets is present');
        sets.elements.forEach((set: PublicValue) => PublicTypes.require(PublicTypes.list(set).every((id: PublicValue) => ids.includes(PublicTypes.scalar(id))), 'Unknown claim ids'));
      }
    }
    const authorities = value.field('trustedAuthorities'); if (authorities.kind !== 'null') { PublicTypes.require(authorities.elements.length > 0, 'trusted_authorities cannot be empty'); }
  }
}
