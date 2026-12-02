import { PublicValue } from './PublicValues.ts';
import { PublicTypes } from './PublicTypes.ts';
import { PublicCodec } from './PublicCodec.ts';
import { PublicPlatform } from './PublicPlatform.ts';
import { PublicDefaults } from './PublicDefaults.ts';
import { PublicHttp, InvocationTask } from './PublicHttp.ts';
import { PublicJose, JoseToken } from './PublicJose.ts';

class ProtocolFailure extends Error {
  errorValue: PublicValue;
  constructor(name: string, detail: string = '') {
    super(detail || name); this.name = 'AuthorizationRequestException';
    this.errorValue = new PublicValue(name);
    if (detail !== '') { this.errorValue.fields.set('cause',PublicValue.primitive(detail)); }
  }
}
export class PublicProtocol {
  static create(config: PublicValue, client: PublicValue | undefined): PublicValue {
    const value = new PublicValue(client === undefined ? 'OpenId4Vp.OverDcAPI' : 'OpenId4Vp.OverRedirects');
    value.fields.set('config',config); if (client !== undefined) { value.fields.set('httpClient',client); } return value;
  }
  static fail(name: string, detail: string = ''): never { throw new ProtocolFailure(name,detail); }
  static invalid(error: PublicValue, details: PublicValue = PublicValue.nil()): PublicValue {
    return PublicDefaults.object('Resolution.Invalid',new Map<string,PublicValue>([['error',error],['dispatchDetails',details]]));
  }
  static object(type: string, fields: Map<string,PublicValue>): PublicValue { return PublicDefaults.object(type,fields); }
  static parseQuery(uri: string): PublicValue {
    PublicPlatform.uri(uri); const result = new PublicValue('JsonObject');
    const end = uri.indexOf('#'); const target = end === -1 ? uri : uri.slice(0,end); const start = target.indexOf('?');
    if (start === -1) { return result; }
    target.slice(start+1).split('&').forEach((part: string) => {
      const split = part.indexOf('='); const key = decodeURIComponent((split === -1 ? part : part.slice(0,split)).replace(/\+/g,' '));
      if (!result.fields.has(key)) { result.fields.set(key,PublicValue.primitive(decodeURIComponent((split === -1 ? '' : part.slice(split+1)).replace(/\+/g,' ')))); }
    }); return result;
  }
  static requestData(parameters: PublicValue): PublicValue {
    const data = new PublicValue('JsonObject'); parameters.fields.forEach((value: PublicValue,key: string) => data.fields.set(key,value));
    ['dcql_query','client_metadata','transaction_data','verifier_info'].forEach((key: string) => {
      const raw = parameters.fields.get(key);
      if (raw !== undefined) { data.fields.set(key,PublicValue.fromJSON(JSON.parse(raw.text()) as Object)); }
    }); return data;
  }
  static async resolveHttp(receiver: PublicValue, uri: string, task: InvocationTask): Promise<PublicValue> {
    const config = receiver.field('config'); let data = PublicValue.nil(); let client = PublicValue.nil();
    try {
      const parameters = PublicProtocol.parseQuery(uri); const request = parameters.field('request'); const remote = parameters.field('request_uri');
      const method = parameters.field('request_uri_method');
      if (method.kind !== 'null' && !['get','post'].includes(method.text())) { PublicProtocol.fail('RequestValidationError.InvalidRequestUriMethod'); }
      if (request.kind !== 'null' && request.text() !== '') {
        if (remote.kind !== 'null') { PublicProtocol.fail('RequestValidationError.InvalidUseOfBothRequestAndRequestUri'); }
        if (method.kind !== 'null') { PublicProtocol.fail('RequestValidationError.InvalidRequestUriMethod'); }
        if (parameters.field('client_id').kind === 'null') { PublicProtocol.fail('RequestValidationError.MissingClientId'); }
        const authenticated = await PublicProtocol.signed(config,request.text(),parameters.field('client_id').text(),'https://self-issued.me/v2',undefined,task);
        data = authenticated.field('data'); client = authenticated.field('client');
        return PublicProtocol.success(PublicProtocol.validate(config,client,data,false));
      }
      if (remote.kind !== 'null' && remote.text() !== '') {
        PublicPlatform.https(remote.text());
        const methods = config.field('signedRequestConfiguration').field('supportedRequestUriMethods');
        const type = PublicTypes.short(methods.type); const post = type === 'SupportedRequestUriMethods.Both' ? methods.field('post') : methods;
        const usePost = method.text() === 'post' && ['SupportedRequestUriMethods.Post','SupportedRequestUriMethods.Both'].includes(type);
        if (!usePost && type === 'SupportedRequestUriMethods.Post') { PublicProtocol.fail('RequestValidationError.UnsupportedRequestUriMethod','GET'); }
        let form: string | undefined = undefined; let nonce: string | undefined = undefined; let audience = 'https://self-issued.me/v2';
        if (usePost) {
          const fields = new PublicValue('JsonObject');
          if (PublicTypes.short(post.field('useWalletNonce').type) === 'NonceOption.Use') {
            nonce = PublicPlatform.random(Number(post.field('useWalletNonce').field('byteLength').scalar)); fields.fields.set('wallet_nonce',PublicValue.primitive(nonce));
          }
          if (post.field('includeWalletMetadata').scalar === true) { const metadata = PublicProtocol.walletMetadata(config,post); fields.fields.set('wallet_metadata',PublicValue.primitive(metadata.json())); audience = metadata.field('issuer').text(); }
          if (PublicTypes.short(post.field('jarEncryption').type) !== 'EncryptionRequirement.NotRequired') { throw new Error('Native encrypted request ephemeral-key/decryption chain is not implemented'); }
          form = PublicHttp.form(fields);
        }
        let response: string;
        try { const fetched = await PublicHttp.request(receiver.field('httpClient'),remote.text(),usePost ? 'POST' : 'GET','application/oauth-authz-req+jwt',form,task); if (fetched.status < 200 || fetched.status >= 300) { throw new Error(`JAR endpoint returned ${fetched.status}`); } response = fetched.body; }
        catch (failure) { task.check(); PublicProtocol.fail('ResolutionError.UnableToFetchRequestObject',(failure as Error).message); }
        if (parameters.field('client_id').kind === 'null') { PublicProtocol.fail('RequestValidationError.MissingClientId'); }
        const authenticated = await PublicProtocol.signed(config,response,parameters.field('client_id').text(),audience,nonce,task);
        data = authenticated.field('data'); client = authenticated.field('client');
        return PublicProtocol.success(PublicProtocol.validate(config,client,data,false));
      }
      data = PublicProtocol.requestData(parameters); client = PublicProtocol.authenticatePlain(config,data);
      return PublicProtocol.success(PublicProtocol.validate(config,client,data,false));
    } catch (failure) {
      if (!(failure instanceof ProtocolFailure)) { throw failure; }
      let details = PublicValue.nil();
      if (data.kind !== 'null' && (client.kind !== 'null' || config.field('errorDispatchPolicy').field('name').text() === 'AllClients')) {
        try { details = PublicProtocol.details(PublicProtocol.responseMode(client,data,false),data,client); } catch (_) { details = PublicValue.nil(); }
      }
      return PublicProtocol.invalid(failure.errorValue,details);
    }
  }
  static walletMetadata(config: PublicValue, post: PublicValue): PublicValue {
    const metadata = new PublicValue('JsonObject');
    metadata.fields.set('issuer',PublicValue.primitive(PublicTypes.scalar(post.field('issuer'))));
    metadata.fields.set('vp_formats_supported',PublicCodec.encode(config.field('vpFormatsSupported')));
    metadata.fields.set('client_id_prefixes_supported',PublicValue.array(config.field('supportedClientIdPrefixes').elements.map((prefix: PublicValue) => PublicValue.primitive(PublicProtocol.prefixText(PublicTypes.short(prefix.type).split('.').pop() ?? '')))));
    metadata.fields.set('response_types_supported',PublicValue.array([PublicValue.primitive('vp_token')]));
    metadata.fields.set('response_modes_supported',PublicValue.array([PublicValue.primitive('direct_post'),PublicValue.primitive('direct_post.jwt')]));
    if (config.field('supportedClientIdPrefixes').elements.some((prefix: PublicValue) => PublicTypes.short(prefix.type) !== 'SupportedClientIdPrefix.RedirectUri')) {
      metadata.fields.set('request_object_signing_alg_values_supported',PublicValue.array(config.field('signedRequestConfiguration').field('supportedAlgorithms').elements.map((value: PublicValue) => PublicValue.primitive(PublicTypes.scalar(value)))));
    }
    const encryption = config.field('responseEncryptionConfiguration');
    if (PublicTypes.short(encryption.type) === 'ResponseEncryptionConfiguration.Supported') {
      metadata.fields.set('authorization_encryption_alg_values_supported',PublicValue.array(encryption.field('supportedAlgorithms').elements.map((value: PublicValue) => PublicValue.primitive(PublicTypes.scalar(value)))));
      metadata.fields.set('authorization_encryption_enc_values_supported',PublicValue.array(encryption.field('supportedMethods').elements.map((value: PublicValue) => PublicValue.primitive(PublicTypes.scalar(value)))));
    } return metadata;
  }
  static async resolveDc(receiver: PublicValue, protocol: string, origin: string, data: PublicValue, task: InvocationTask): Promise<PublicValue> {
    try {
      const signed = data.fields.has('request'); const request = data.field('request');
      const protocols = ['openid4vp-v1-unsigned','openid4vp-v1-signed','openid4vp-v1-multisigned'];
      if (!protocols.includes(protocol)) { PublicProtocol.fail('ResolutionError.UnsupportedDcApiExchangeProtocol'); }
      const shape = !signed ? protocols[0] : request.kind === 'object' ? protocols[2] : protocols[1];
      if (shape !== protocol) { PublicProtocol.fail('ResolutionError.DcApiExchangeProtocolNotMatchesReceivedRequest',`Exchange protocol ${protocol} does not match ${shape}`); }
      if (signed) {
        if (shape === protocols[2] && PublicTypes.short(receiver.field('config').field('signedRequestConfiguration').field('multiSignedRequestsPolicy').type) === 'MultiSignedRequestsPolicy.NotSupported') {
          PublicProtocol.fail('RequestValidationError.MultiSignedRequestsNotSupported');
        }
        const config = receiver.field('config'); let compact = request.text(); let protectedClient: string | undefined = undefined;
        if (shape === protocols[2]) {
          const expected = config.field('signedRequestConfiguration').field('multiSignedRequestsPolicy').field('clientPrefix').field('name').text();
          const payload = request.field('payload'); const signatures = request.field('signatures');
          PublicTypes.require(typeof payload.scalar === 'string' && signatures.kind === 'array','Malformed general JWS');
          const selected = signatures.elements.find((signature: PublicValue) => {
            try {
              const header = PublicValue.fromJSON(JSON.parse(PublicJose.utf8(PublicPlatform.bytes(signature.field('protected').text()))) as Object);
              const id = PublicProtocol.verifierId(header.field('client_id').text());
              if (id.field('prefix').field('name').text() === expected) { protectedClient = header.field('client_id').text(); return true; }
            } catch (_) { return false; } return false;
          });
          if (selected === undefined) { PublicProtocol.fail('RequestValidationError.NoMatchingClientPrefixInMultiSignedRequest'); }
          compact = selected.field('protected').text()+'.'+payload.text()+'.'+selected.field('signature').text();
        }
        const authenticated = await PublicProtocol.signed(config,compact,protectedClient,undefined,undefined,task);
        const parsed = authenticated.field('data'); const resolved = PublicProtocol.validate(config,authenticated.field('client'),parsed,true); const origins = parsed.field('expected_origins');
        if (origins.kind === 'null') { PublicProtocol.fail('RequestValidationError.MissingExpectedOrigins'); }
        if (origins.kind !== 'array' || !origins.elements.some((value: PublicValue) => value.text() === origin)) { PublicProtocol.fail('RequestValidationError.UnexpectedOrigin'); }
        return PublicProtocol.success(resolved);
      }
      const client = PublicProtocol.object('Client.Origin',new Map<string,PublicValue>([['clientId',PublicValue.primitive(origin)]]));
      return PublicProtocol.success(PublicProtocol.validate(receiver.field('config'),client,data,true));
    } catch (failure) { if (failure instanceof ProtocolFailure) { return PublicProtocol.invalid(failure.errorValue); } throw failure; }
  }
  static async signed(config: PublicValue, compact: string, expectedClient: string | undefined,
    audience: string | undefined, walletNonce: string | undefined, task: InvocationTask): Promise<PublicValue> {
    let token: JoseToken;
    try { token = PublicJose.parse(compact); } catch (failure) { PublicProtocol.fail('RequestValidationError.InvalidJarJwt',(failure as Error).message); }
    const settings = config.field('signedRequestConfiguration'); const alg = token.header.field('alg').text();
    if (!settings.field('supportedAlgorithms').elements.some((value: PublicValue) => PublicTypes.scalar(value) === alg)) { PublicProtocol.fail('RequestValidationError.InvalidJarJwt',`JAR is signed with unsupported ${alg}`); }
    const actualClient = token.payload.field('client_id').kind === 'null' ? token.header.field('client_id').text() : token.payload.field('client_id').text();
    if (expectedClient !== undefined && expectedClient !== actualClient) { PublicProtocol.fail('RequestValidationError.InvalidJarJwt','Client id mismatch'); }
    if (walletNonce !== undefined && token.payload.field('wallet_nonce').text() !== walletNonce) { PublicProtocol.fail('RequestValidationError.InvalidJarJwt','Mismatch of wallet_nonce'); }
    if (audience !== undefined && settings.field('requestObjectAudienceCheckEnabled').scalar === true) {
      const aud = token.payload.field('aud'); const values = aud.kind === 'array' ? aud.elements : [aud];
      if (values.length !== 1 || values[0].text() !== audience) { PublicProtocol.fail('RequestValidationError.InvalidJarJwt','Audience mismatch'); }
    }
    const id = PublicProtocol.verifierId(actualClient); const prefix = id.field('prefix').field('name').text(); const original = id.field('originalClientId').text();
    const supported = config.field('supportedClientIdPrefixes').elements.find((value: PublicValue) => {
      const name = PublicTypes.short(value.type).split('.').pop(); return name === prefix || (name === 'Preregistered' && prefix === 'PreRegistered');
    });
    if (supported === undefined) { PublicProtocol.fail('RequestValidationError.UnsupportedClientIdPrefix'); }
    if (prefix === 'RedirectUri') { PublicProtocol.fail('RequestValidationError.InvalidClientIdPrefix','RedirectUri cannot be used in signed request'); }
    if (prefix !== 'PreRegistered') { throw new Error(`Native signed client authentication not implemented for ${prefix}`); }
    const registered = supported.field('clients').fields.get(original);
    if (registered === undefined) { PublicProtocol.fail('RequestValidationError.InvalidClientId'); }
    const jar = registered.field('jarConfig');
    if (jar.kind === 'null') { PublicProtocol.fail('RequestValidationError.InvalidClientIdPrefix','Registered client cannot place signed request'); }
    if (PublicTypes.scalar(jar.field('first')) !== alg) { PublicProtocol.fail('RequestValidationError.InvalidJarJwt','Registered signing algorithm mismatch'); }
    if (token.header.field('typ').text() !== 'oauth-authz-req+jwt') { PublicProtocol.fail('RequestValidationError.InvalidJarJwt','Invalid authorization request typ'); }
    const keyId = token.header.field('kid');
    const keys = jar.field('second').field('keys').elements.filter((key: PublicValue) =>
      (keyId.kind === 'null' || key.field('kid').text() === keyId.text()) &&
      (key.field('alg').kind === 'null' || key.field('alg').text() === alg) &&
      (key.field('use').kind === 'null' || key.field('use').text() === 'sig'));
    let verified = false;
    for (let i = 0; i < keys.length; i++) { task.check(); if (await PublicJose.verify(token,keys[i])) { verified = true; break; } }
    if (!verified) { PublicProtocol.fail('RequestValidationError.InvalidJarJwt','Invalid signature'); }
    try { PublicJose.checkTime(token.payload,config.field('clock'),Number(settings.field('clockSkew').field('seconds').scalar)); }
    catch (failure) { PublicProtocol.fail('RequestValidationError.InvalidJarJwt',(failure as Error).message); }
    const headerInfo = token.header.field('verifier_info'); if (headerInfo.kind !== 'null') { token.payload.fields.set('verifier_info',headerInfo); }
    const client = PublicProtocol.object('Client.Preregistered',new Map<string,PublicValue>([['clientId',PublicValue.primitive(original)],['legalName',registered.field('legalName')]]));
    return PublicProtocol.object('AuthenticatedRequest',new Map<string,PublicValue>([['client',client],['data',token.payload]]));
  }
  static prefixText(prefix: string): string {
    return new Map<string,string>([['PreRegistered','pre-registered'],['Preregistered','pre-registered'],['RedirectUri','redirect_uri'],['OpenIdFederation','openid_federation'],['DecentralizedIdentifier','decentralized_identifier'],['VerifierAttestation','verifier_attestation'],['X509SanDns','x509_san_dns'],['X509Hash','x509_hash'],['ORIGIN','origin']]).get(prefix) ?? prefix;
  }
  static verifierId(text: string): PublicValue {
    const parts = text.split(':'); let name = 'PreRegistered'; let original = text;
    if (parts.length > 1) {
      const prefix = parts[0]; const names = PublicTypes.enums().get('ClientIdPrefix') ?? [];
      const found = names.find((value: string) => PublicProtocol.prefixText(value) === prefix);
      if (found !== undefined) {
        PublicTypes.require(!['PreRegistered','ORIGIN'].includes(found),`${found} cannot be used as a Client ID prefix`);
        name = found; original = text.slice(prefix.length+1);
      }
    }
    return PublicProtocol.object('VerifierId',new Map<string,PublicValue>([['prefix',PublicDefaults.enumeration('ClientIdPrefix',name)],['originalClientId',PublicValue.primitive(original)]]));
  }
  static authenticatePlain(config: PublicValue, data: PublicValue): PublicValue {
    if (data.field('client_id').kind === 'null') { PublicProtocol.fail('RequestValidationError.MissingClientId'); }
    const id = PublicProtocol.verifierId(data.field('client_id').text()); const prefix = id.field('prefix').field('name').text(); const original = id.field('originalClientId');
    const allowed = config.field('supportedClientIdPrefixes').elements.find((value: PublicValue) => {
      const name = PublicTypes.short(value.type).split('.').pop(); return name === prefix || (name === 'Preregistered' && prefix === 'PreRegistered');
    });
    if (allowed === undefined) { PublicProtocol.fail('RequestValidationError.UnsupportedClientIdPrefix'); }
    if (prefix === 'RedirectUri') {
      try { PublicPlatform.https(original.text()); } catch (_) { PublicProtocol.fail('RequestValidationError.InvalidClientId'); }
      return PublicProtocol.object('Client.RedirectUri',new Map<string,PublicValue>([['clientId',PublicPlatform.wrapped('URI',original)]]));
    }
    if (prefix === 'PreRegistered') {
      const record = allowed.field('clients').fields.get(original.text());
      if (record === undefined) { PublicProtocol.fail('RequestValidationError.InvalidClientId'); }
      return PublicProtocol.object('Client.Preregistered',new Map<string,PublicValue>([['clientId',original],['legalName',record.field('legalName')]]));
    }
    PublicProtocol.fail('RequestValidationError.InvalidClientId','This client prefix requires a signed request');
  }
  static responseMode(client: PublicValue, data: PublicValue, dc: boolean): PublicValue {
    const mode = data.field('response_mode'); const name = mode.kind === 'null' ? 'fragment' : mode.text();
    if (dc) {
      if (name !== 'dc_api' && name !== 'dc_api.jwt') { PublicProtocol.fail('RequestValidationError.UnsupportedResponseMode',name); }
      return new PublicValue(name === 'dc_api' ? 'ResponseMode.DCApi' : 'ResponseMode.DCApiJwt');
    }
    const names = new Map<string,string>([['direct_post','DirectPost'],['direct_post.jwt','DirectPostJwt'],['query','Query'],['query.jwt','QueryJwt'],['fragment','Fragment'],['fragment.jwt','FragmentJwt']]);
    const type = names.get(name); if (type === undefined) { PublicProtocol.fail('RequestValidationError.UnsupportedResponseMode',name); }
    const post = type.startsWith('DirectPost'); const key = post ? 'response_uri' : 'redirect_uri'; const opposite = post ? 'redirect_uri' : 'response_uri';
    if (data.fields.has(opposite)) { PublicProtocol.fail(post ? 'RequestValidationError.RedirectUriMustNotBeProvided' : 'RequestValidationError.ResponseUriMustNotBeProvided'); }
    const redirectClient = PublicTypes.short(client.type) === 'Client.RedirectUri';
    const target = data.field(key).kind === 'null' && redirectClient ? PublicTypes.scalar(client.field('clientId')) : data.field(key).text();
    if (target === 'null') { PublicProtocol.fail(post ? 'RequestValidationError.MissingResponseUri' : 'RequestValidationError.MissingRedirectUri'); }
    try { PublicPlatform.https(target); } catch (_) { PublicProtocol.fail(post ? 'RequestValidationError.InvalidResponseUri' : 'RequestValidationError.InvalidRedirectUri'); }
    if (redirectClient && target !== PublicTypes.scalar(client.field('clientId'))) { PublicProtocol.fail(post ? 'RequestValidationError.InvalidResponseUri' : 'RequestValidationError.InvalidRedirectUri'); }
    return PublicProtocol.object('ResponseMode.'+type,new Map<string,PublicValue>([[post ? 'responseURI' : 'redirectUri',PublicPlatform.wrapped(post ? 'URL' : 'URI',PublicValue.primitive(target))]]));
  }
  static validate(config: PublicValue, client: PublicValue, data: PublicValue, dc: boolean): PublicValue {
    const response = data.field('response_type');
    if (response.kind === 'null' || response.text().trim() === '') { PublicProtocol.fail('RequestValidationError.MissingResponseType'); }
    if (response.text().trim() !== 'vp_token') { PublicProtocol.fail('RequestValidationError.UnsupportedResponseType',response.text().trim()); }
    if (data.field('nonce').kind === 'null') { PublicProtocol.fail('RequestValidationError.MissingNonce'); }
    let mode = PublicValue.nil(); if (!dc) { mode = PublicProtocol.responseMode(client,data,false); }
    const query = PublicProtocol.query(config,data); if (dc) { mode = PublicProtocol.responseMode(client,data,true); }
    let metadata = PublicValue.nil(); let transaction = PublicValue.nil(); let info = PublicValue.nil();
    if (dc) { metadata = PublicProtocol.metadata(config,mode,query,data.field('client_metadata')); }
    transaction = PublicProtocol.transactions(config,query,data.field('transaction_data'));
    info = PublicProtocol.verifierInfo(query,data.field('verifier_info'));
    if (!dc) { metadata = PublicProtocol.metadata(config,mode,query,data.field('client_metadata')); }
    const values = new Map<string,PublicValue>([['client',client],['responseMode',mode],['state',dc ? PublicValue.nil() : data.field('state')],['nonce',data.field('nonce')],['query',query],['transactionData',transaction],['verifierInfo',info],['responseEncryptionSpecification',metadata.field('responseEncryptionSpecification')],['vpFormatsSupported',metadata.field('vpFormatsSupported')]]);
    return PublicProtocol.object('ResolvedRequestObject',values);
  }
  static query(config: PublicValue, data: PublicValue): PublicValue {
    const query = data.field('dcql_query'); const hasQuery = query.kind === 'object' && query.fields.size > 0;
    const scope = data.field('scope'); const scopes = scope.kind === 'null' ? [] : scope.text().trim().split(' ').filter((value: string) => value !== 'openid');
    // Scope.mergeOrNull returns null only for an empty list, and preserves item order.
    const hasScope = scopes.length > 0;
    if (hasQuery && hasScope) { PublicProtocol.fail('RequestValidationError.MultipleQuerySources'); }
    let result = PublicValue.nil();
    if (hasQuery) {
      try { result = PublicCodec.decode('DCQL',query,true); }
      catch (error) { PublicProtocol.fail('RequestValidationError.InvalidDigitalCredentialsQuery',(error as Error).message); }
    } else if (hasScope) {
      const known = config.field('knownDCQLQueriesPerScope');
      result = scopes.map((key: string) => known.field(key)).find((value: PublicValue) => value.kind !== 'null') ?? PublicValue.nil();
      if (result.kind === 'null') { PublicProtocol.fail('ResolutionError.UnknownScope',scopes.join(' ')); }
    } else { PublicProtocol.fail('RequestValidationError.MissingQuerySource'); }
    const formats = config.field('vpFormatsSupported');
    PublicTypes.list(result.field('credentials')).forEach((credential: PublicValue) => {
      const format = PublicTypes.scalar(credential.field('format'));
      if ((format === 'dc+sd-jwt' && formats.field('sdJwtVc').kind !== 'null') || (format === 'mso_mdoc' && formats.field('msoMdoc').kind !== 'null')) { return; }
      PublicProtocol.fail('RequestValidationError.UnsupportedQueryFormats');
    }); return result;
  }
  static metadata(config: PublicValue, mode: PublicValue, query: PublicValue, data: PublicValue): PublicValue {
    if (data.kind === 'null') { return data; }
    try {
      const keys = data.field('jwks');
      if (keys.kind !== 'null') {
        PublicPlatform.convert('JWKSet',keys);
        PublicTypes.require(keys.field('keys').elements.length > 0,'jwks cannot be empty');
        const ids = keys.field('keys').elements.map((key: PublicValue) => key.field('kid').text());
        PublicTypes.require(new Set<string>(ids).size === ids.length,'Each JWK must have a unique kid');
      }
      const methods = data.field('encrypted_response_enc_values_supported');
      if (methods.kind !== 'null') { PublicTypes.require(methods.kind === 'array' && methods.elements.length > 0,'encrypted_response_enc_values_supported cannot be empty'); }
      const encrypted = PublicTypes.short(mode.type).endsWith('Jwt'); let specification = PublicValue.nil();
      if (!encrypted) { PublicTypes.require(methods.kind === 'null','encrypted_response_enc_values_supported must not be provided when encryption is not required'); }
      else {
        PublicTypes.require(keys.kind !== 'null','jwks must be provided when encryption is required');
        const supported = config.field('responseEncryptionConfiguration');
        if (PublicTypes.short(supported.type) !== 'ResponseEncryptionConfiguration.Supported') { PublicProtocol.fail('RequestValidationError.UnsupportedClientMetaData','Wallet does not support encrypting authorization responses'); }
        const candidates = keys.field('keys').elements.filter((key: PublicValue) => key.field('kid').kind === 'scalar' && key.field('kid').text().trim() !== '' && key.field('alg').kind === 'scalar' && key.field('alg').text().trim() !== '');
        const allowed = methods.kind === 'null' ? ['A128GCM'] : methods.elements.map((value: PublicValue) => value.text());
        const method = supported.field('supportedMethods').elements.find((value: PublicValue) => allowed.includes(PublicTypes.scalar(value)));
        if (method === undefined) { PublicProtocol.fail('RequestValidationError.UnsupportedClientMetaData','No common encryption method'); }
        let algorithm = PublicValue.nil(); let selected = PublicValue.nil();
        supported.field('supportedAlgorithms').elements.some((alg: PublicValue) => {
          const key = candidates.find((candidate: PublicValue) => candidate.field('alg').text() === PublicTypes.scalar(alg) &&
            ((PublicTypes.scalar(alg).startsWith('ECDH') && candidate.field('kty').text() === 'EC' && !candidate.fields.has('d')) ||
            (PublicTypes.scalar(alg).startsWith('RSA') && candidate.field('kty').text() === 'RSA' && !candidate.fields.has('d'))));
          if (key !== undefined) { algorithm = alg; selected = key; return true; } return false;
        });
        if (selected.kind === 'null') { PublicProtocol.fail('RequestValidationError.UnsupportedClientMetaData','No common encryption algorithm with usable public key'); }
        specification = PublicProtocol.object('ResponseEncryptionSpecification',new Map<string,PublicValue>([['encryptionAlgorithm',algorithm],['encryptionMethod',method],['recipientKey',selected]]));
      }
      const verifier = PublicCodec.decode('VpFormatsSupported',data.field('vp_formats_supported'),true); const wallet = config.field('vpFormatsSupported');
      const formats = new PublicValue('VpFormatsSupported');
      const required = PublicTypes.list(query.field('credentials')).map((value: PublicValue) => PublicTypes.scalar(value.field('format')));
      [['dc+sd-jwt','sdJwtVc'],['mso_mdoc','msoMdoc']].forEach((entry: string[]) => {
        if (!required.includes(entry[0])) { formats.fields.set(entry[1],PublicValue.nil()); return; }
        const one = wallet.field(entry[1]); const two = verifier.field(entry[1]);
        PublicTypes.require(one.kind !== 'null' && two.kind !== 'null','Verifier does not support all formats requested in query');
        const common = new PublicValue(one.type);
        one.fields.forEach((left: PublicValue,key: string) => {
          const right = two.field(key);
          if (left.kind === 'null' || right.kind === 'null') { common.fields.set(key,right.kind === 'null' ? left : right); }
          else {
            const values = left.elements.filter((candidate: PublicValue) => right.elements.some((other: PublicValue) => other.equals(candidate)));
            if (values.length === 0) { PublicProtocol.fail('ResolutionError.ClientVpFormatsNotSupportedFromWallet'); }
            common.fields.set(key,PublicValue.array(values));
          }
        }); formats.fields.set(entry[1],common);
      });
      return PublicProtocol.object('ValidatedClientMetaData',new Map<string,PublicValue>([['responseEncryptionSpecification',specification],['vpFormatsSupported',formats]]));
    } catch (failure) {
      if (failure instanceof ProtocolFailure) { throw failure; }
      PublicProtocol.fail('RequestValidationError.InvalidClientMetaData',(failure as Error).message);
    }
  }
  static transactions(config: PublicValue, query: PublicValue, values: PublicValue, checkSupport: boolean = true): PublicValue {
    if (values.kind === 'null') { return values; }
    try {
      PublicTypes.require(values.kind === 'array','transaction_data must be an array');
      return PublicValue.array(values.elements.map((value: PublicValue) => {
        PublicTypes.require(typeof value.scalar === 'string','Transaction Data must be Base64URL text');
        const decoded = decodeURIComponent(PublicPlatform.bytes(value.text()).map((byte: number) => '%'+byte.toString(16).padStart(2,'0')).join(''));
        const json = PublicValue.fromJSON(JSON.parse(decoded) as Object);
        PublicTypes.require(json.kind === 'object','Transaction Data must be an object');
        const type = json.field('type'); const ids = json.field('credential_ids');
        PublicTypes.require(typeof type.scalar === 'string' && type.text() !== '','Transaction Data requires type');
        PublicTypes.require(ids.kind === 'array' && ids.elements.length > 0 && ids.elements.every((id: PublicValue) => typeof id.scalar === 'string'),'Transaction Data requires nonempty credential_ids');
        const credentials = PublicTypes.list(query.field('credentials'));
        const selected = ids.elements.map((id: PublicValue) => {
          const found = credentials.find((credential: PublicValue) => PublicTypes.scalar(credential.field('id')) === id.text());
          PublicTypes.require(found !== undefined,`Invalid Transaction Data credential_ids: ${id.text()}`); return found as PublicValue;
        });
        const formats = new Set<string>(selected.map((credential: PublicValue) => PublicTypes.scalar(credential.field('format'))));
        PublicTypes.require(formats.size === 1,'Transaction Data must refer to Credentials that use the same Format');
        const sd = PublicTypes.scalar(selected[0].field('format')) === 'dc+sd-jwt';
        const supported = config.field('supportedTransactionDataTypes').elements.find((entry: PublicValue) =>
          PublicTypes.scalar(entry.field('type')) === type.text() && PublicTypes.short(entry.type) === (sd ? 'SupportedTransactionDataType.SdJwtVc' : 'SupportedTransactionDataType.MsoMdoc'));
        PublicTypes.require(!checkSupport || supported !== undefined,`Unsupported Transaction Data type ${type.text()}`);
        const hashes = json.field('transaction_data_hashes_alg');
        if (hashes.kind !== 'null') { PublicTypes.require(hashes.kind === 'array' && hashes.elements.length > 0 && hashes.elements.every((entry: PublicValue) => typeof entry.scalar === 'string'),'Transaction Data hash algorithms must be a nonempty string array'); }
        if (sd && checkSupport) {
          const algorithms = hashes.kind === 'null' ? ['sha-256'] : hashes.elements.map((entry: PublicValue) => entry.text());
          PublicTypes.require(algorithms.some((hash: string) => (supported as PublicValue).field('hashAlgorithms').elements.some((entry: PublicValue) => entry.field('name').text() === hash)),'Unsupported Transaction Data hash algorithm');
        }
        return PublicProtocol.object(sd ? 'TransactionData.SdJwtVc' : 'TransactionData.MsoMdoc',new Map<string,PublicValue>([['value',value],['json',json],['type',PublicPlatform.wrapped('TransactionDataType',type)],['credentialIds',PublicValue.array(selected.map((credential: PublicValue) => credential.field('id')))],['hashAlgorithms',hashes]]));
      }));
    } catch (failure) { PublicProtocol.fail('ResolutionError.InvalidTransactionData',(failure as Error).message); }
  }
  static parseTransaction(value: string, query: PublicValue): PublicValue {
    return PublicProtocol.transactions(PublicValue.nil(),query,PublicValue.array([PublicValue.primitive(value)]),false).elements[0];
  }
  static transactionFactory(type: PublicValue, ids: PublicValue, hashes: PublicValue, sd: boolean): PublicValue {
    PublicTypes.require(ids.elements.length > 0,'Transaction Data credential_ids must not be empty');
    const json = new PublicValue('JsonObject'); json.fields.set('type',PublicValue.primitive(PublicTypes.scalar(type)));
    json.fields.set('credential_ids',PublicValue.array(ids.elements.map((id: PublicValue) => PublicValue.primitive(PublicTypes.scalar(id)))));
    if (sd && hashes.kind !== 'null' && hashes.elements.length > 0) { json.fields.set('transaction_data_hashes_alg',PublicValue.array(hashes.elements.map((hash: PublicValue) => hash.field('name')))); }
    const value = PublicValue.primitive(PublicPlatform.base64(PublicJose.bytes(json.json())));
    return PublicProtocol.object(sd ? 'TransactionData.SdJwtVc' : 'TransactionData.MsoMdoc',new Map<string,PublicValue>([['value',value],['json',json],['type',type],['credentialIds',ids],['hashAlgorithms',hashes]]));
  }
  static verifierInfo(query: PublicValue, data: PublicValue): PublicValue {
    if (data.kind === 'null') { return data; }
    try {
      PublicTypes.require(data.kind === 'array','verifier_info must be an array');
      const known = PublicTypes.list(query.field('credentials')).map((credential: PublicValue) => PublicTypes.scalar(credential.field('id')));
      const attestations = data.elements.map((entry: PublicValue) => {
        const format = entry.field('format'); const raw = entry.field('data'); const ids = entry.field('credential_ids');
        PublicTypes.require(typeof format.scalar === 'string' && format.text().trim() !== '','verifier_info format cannot be empty');
        PublicTypes.require(raw.kind === 'object' || (raw.kind === 'scalar' && typeof raw.scalar === 'string'),'verifier_info data can only be a string or JSON object');
        if (ids.kind !== 'null') {
          PublicTypes.require(ids.kind === 'array' && ids.elements.every((id: PublicValue) => typeof id.scalar === 'string' && known.includes(id.text())),'verifier_info refers to unknown credential id');
        }
        return PublicProtocol.object('VerifierInfo.Attestation',new Map<string,PublicValue>([['format',PublicPlatform.wrapped('VerifierInfo.Attestation.Format',format)],['data',PublicPlatform.wrapped('VerifierInfo.Attestation.Data',raw)],['credentialIds',ids]]));
      }); return PublicProtocol.object('VerifierInfo',new Map<string,PublicValue>([['attestations',PublicValue.array(attestations)]]));
    } catch (failure) { PublicProtocol.fail('RequestValidationError.InvalidVerifierInfo',(failure as Error).message); }
  }
  static success(request: PublicValue): PublicValue {
    return PublicProtocol.object('Resolution.Success',new Map<string,PublicValue>([['requestObject',request],['policyViolationWarnings',PublicValue.array([])]]));
  }
  static details(mode: PublicValue, data: PublicValue, client: PublicValue): PublicValue {
    return PublicProtocol.object('ErrorDispatchDetails',new Map<string,PublicValue>([['responseMode',mode],['nonce',data.field('nonce')],['state',data.field('state')],['clientId',client.kind === 'null' ? PublicValue.nil() : PublicProtocol.clientId(client)],['responseEncryptionSpecification',PublicValue.nil()]]));
  }
  static clientId(client: PublicValue): PublicValue {
    let prefix = PublicTypes.short(client.type).split('.').pop() ?? '';
    if (prefix === 'Preregistered') { prefix = 'PreRegistered'; } if (prefix === 'Origin') { prefix = 'ORIGIN'; }
    return PublicProtocol.object('VerifierId',new Map<string,PublicValue>([['prefix',PublicDefaults.enumeration('ClientIdPrefix',prefix)],['originalClientId',PublicValue.primitive(PublicTypes.scalar(client.field('clientId')))]]));
  }
  static errorCode(error: PublicValue): string {
    const name = PublicTypes.short(error.type).split('.').pop() ?? '';
    const codes = new Map<string,string>([['UnknownScope','invalid_scope'],['InvalidClientId','invalid_client'],['UnsupportedClientIdPrefix','invalid_client'],['InvalidRequestUriMethod','invalid_request_uri_method'],['UnableToFetchRequestObject','invalid_request_uri'],['InvalidJarJwt','invalid_request_object'],['DIDResolutionFailed','processing_error'],['InvalidTransactionData','invalid_transaction_data'],['ClientVpFormatsNotSupportedFromWallet','vp_formats_not_supported']]);
    PublicTypes.require(PublicTypes.compatible(error,'AuthorizationRequestError'),`Expected authorization error, found ${error.type}`);
    return codes.get(name) ?? 'invalid_request';
  }
  static responsePayload(request: PublicValue, consensus: PublicValue, error: PublicValue | undefined = undefined, dcError: boolean = false): PublicValue {
    const payload = new PublicValue('JsonObject');
    if (error !== undefined) { payload.fields.set('error',PublicValue.primitive(PublicProtocol.errorCode(error))); if (!dcError) { payload.fields.set('error_description',PublicValue.primitive(error.text())); } }
    else if (PublicTypes.short(consensus.type) === 'Consensus.NegativeConsensus') { payload.fields.set('error',PublicValue.primitive('access_denied')); }
    else {
      PublicTypes.require(PublicTypes.short(consensus.type) === 'Consensus.PositiveConsensus','Invalid consensus');
      const presentations = consensus.field('verifiablePresentations').field('value'); const token = new PublicValue('JsonObject');
      presentations.fields.forEach((values: PublicValue,key: string) => token.fields.set(key,PublicValue.array(values.elements.map((value: PublicValue) => {
        PublicTypes.require(['VerifiablePresentation.Generic','VerifiablePresentation.JsonObj'].includes(PublicTypes.short(value.type)),'Invalid presentation'); return value.field('value');
      })))); payload.fields.set('vp_token',token);
    }
    const state = request.field('state'); if (!dcError && state.kind !== 'null') { payload.fields.set('state',state); } return payload;
  }
  static async respond(receiver: PublicValue, request: PublicValue, consensus: PublicValue, operation: string,
    encryption: PublicValue, task: InvocationTask, error: PublicValue | undefined = undefined): Promise<PublicValue> {
    const mode = request.field('responseMode'); const modeName = PublicTypes.short(mode.type);
    const payload = PublicProtocol.responsePayload(request,consensus,error);
    if (modeName.endsWith('Jwt')) {
      if (PublicTypes.scalar(request.field('responseEncryptionSpecification').field('encryptionAlgorithm')).startsWith('ECDH') && encryption.kind === 'null') {
        throw new Error('Encryption parameters missing for Diffie-Hellman response');
      }
      throw new Error('Native JOSE response encryption is not implemented');
    }
    if (operation === 'assembleResponse') { PublicTypes.require(modeName === 'ResponseMode.DCApi','Unsupported response mode for DC API'); return payload; }
    const form = PublicHttp.form(payload);
    const post = modeName === 'ResponseMode.DirectPost';
    if (operation === 'post' || ((operation === 'dispatch' || operation === 'dispatchError') && post)) {
      PublicTypes.require(post,'Unexpected response mode for form post');
      const response = await PublicHttp.request(receiver.field('httpClient'),PublicTypes.scalar(mode.field('responseURI')),'POST','application/json',form,task);
      let redirect = PublicValue.nil();
      if (response.body.trim() !== '') {
        const json = PublicValue.fromJSON(JSON.parse(response.body) as Object);
        PublicTypes.require(json.kind === 'object','Verifier response must be a JSON object');
        if (json.fields.has('redirect_uri')) {
          const uri = json.field('redirect_uri'); PublicTypes.require(typeof uri.scalar === 'string','Verifier sent a redirect_uri that is not a string');
          PublicPlatform.uri(uri.text()); redirect = PublicPlatform.wrapped('URI',uri);
        }
      }
      return PublicProtocol.object(response.status >= 200 && response.status < 300 ? 'DispatchOutcome.VerifierResponse.Accepted' : 'DispatchOutcome.VerifierResponse.Rejected',new Map<string,PublicValue>([['redirectURI',redirect]]));
    }
    PublicTypes.require(modeName === 'ResponseMode.Query' || modeName === 'ResponseMode.Fragment','Unexpected response mode for redirect');
    const target = PublicTypes.scalar(mode.field('redirectUri')); const hash = target.indexOf('#');
    const body = hash === -1 ? target : target.slice(0,hash); const fragment = hash === -1 ? '' : target.slice(hash);
    const result = modeName === 'ResponseMode.Query' ? body + (body.includes('?') ? (body.endsWith('?') || body.endsWith('&') ? '' : '&') : '?') + form + fragment : body + '#' + form.replace(/\+/g,'%20');
    return PublicProtocol.object('DispatchOutcome.RedirectURI',new Map<string,PublicValue>([['value',PublicPlatform.wrapped('URI',PublicValue.primitive(result))]]));
  }
}
