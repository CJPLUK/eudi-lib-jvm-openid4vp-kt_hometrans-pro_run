import { PublicValue, PublicValues } from './PublicValues.ts';
import { PublicTypes } from './PublicTypes.ts';
import { PublicCodec } from './PublicCodec.ts';
import { PublicSchema } from './PublicSchemas.ts';
import { PublicDefaults } from './PublicDefaults.ts';
import { PublicProtocol } from './PublicProtocol.ts';
import { PublicPlatform } from './PublicPlatform.ts';
import { PUBLIC_SINGLETONS, PUBLIC_CONSTANTS } from './PublicConstants.ts';
import { InvocationTask } from './PublicHttp.ts';
import { PUBLIC_VARARGS, PUBLIC_CALLBACK_RESULTS } from './PublicBindingInputs.ts';
import { PublicJose } from './PublicJose.ts';
export { InvocationCancelled as PublicCancellationError } from './PublicHttp.ts';

export interface PublicParameter { name: string; type: string; }
export class PublicRuntime {
  private task: InvocationTask = new InvocationTask();
  cancel(): void { this.task.cancel(); }
  async execute(id: string, title: string, parameters: PublicParameter[], input: string): Promise<string> {
    this.task.cancel(); const task = new InvocationTask(); this.task = task;
    const json = JSON.parse(input) as Object;
    PublicTypes.require(json !== null && typeof json === 'object' && !Array.isArray(json), '参数 JSON 必须是对象');
    const raw = PublicValue.fromJSON(json); const args = new Map<string, PublicValue>();
    parameters.forEach((parameter: PublicParameter) => {
      const vararg = PUBLIC_VARARGS.get(id+':'+parameter.name);
      if (vararg !== undefined) { args.set(parameter.name,PublicTypes.convert('List<'+vararg+'>',raw.field(parameter.name),parameter.name)); return; }
      const callbackType = PUBLIC_CALLBACK_RESULTS.get(id+':'+parameter.name);
      if (callbackType !== undefined) {
        const inputValue = raw.field(parameter.name);
        if (inputValue.fields.has('$ref')) { args.set(parameter.name,PublicTypes.convert(parameter.type,inputValue,parameter.name)); }
        else { const callback = new PublicValue(parameter.type,'callback'); callback.fields.set('$return',inputValue.field('$return')); callback.fields.set('returnType',PublicValue.primitive(callbackType)); args.set(parameter.name,callback); }
        return;
      }
      if ((parameter.type.includes('(optional in library)') || title.endsWith('.copy()')) && !raw.fields.has(parameter.name) && parameter.name !== '_receiver') { return; }
      args.set(parameter.name, PublicTypes.convert(parameter.type, raw.field(parameter.name), parameter.name));
    });
    task.check();
    const value = await this.invoke(id, title, parameters, raw, args, task);
    task.check();
    return value.kind === 'serializer' && raw.fields.has('json') ? PublicCodec.roundTrip(value,raw.field('json')) : PublicValues.store(value);
  }
  private async invoke(id: string, title: string, parameters: PublicParameter[], raw: PublicValue, args: Map<string, PublicValue>, task: InvocationTask): Promise<PublicValue> {
    const constant = PUBLIC_CONSTANTS.get(title); if (constant !== undefined) { return PublicValue.primitive(constant); }
    if (title === 'ClaimPathSerializer') { return PublicCodec.serializer('ClaimPath'); }
    if (PUBLIC_SINGLETONS.includes(title)) { return new PublicValue(title); }
    if (title === 'SignedRequestConfiguration.Companion.Default') { return PublicDefaults.signed(); }
    if (title === 'SupportedRequestUriMethods.Companion.Default') { return PublicDefaults.methods(); }
    if (title === 'OpenId4VPConfig.Companion.SelfIssued') { return PublicDefaults.make('OpenId4VPConfig','issuer'); }
    if (title === 'OpenId4Vp.Companion.overRedirects()' || title === 'OpenId4Vp.Companion.overDcApi()') {
      return PublicProtocol.create(args.get('openId4VPConfig') ?? PublicValue.nil(),title.endsWith('.overRedirects()') ? args.get('httpClient') : undefined);
    }
    if (title === 'VerifierId.Companion.parse()') { return PublicProtocol.verifierId((args.get('clientId') ?? PublicValue.primitive('')).text()); }
    if (title === 'Resolution.Invalid.Companion.nonDispatchable()') { return PublicProtocol.invalid(args.get('error') ?? PublicValue.nil()); }
    if (title === 'VerifierInfo.Companion.fromJson()') {
      const data = args.get('json') ?? PublicValue.array([]); const value = new PublicValue('VerifierInfo');
      value.fields.set('attestations',PublicValue.array(data.elements.map((entry: PublicValue) => PublicCodec.decode('VerifierInfo.Attestation',entry,true)))); return value;
    }
    if (title === 'HashAlgorithm.Companion.SHA_256') { return PublicProtocol.object('HashAlgorithm',new Map<string,PublicValue>([['name',PublicValue.primitive('sha-256')]])); }
    if (title === 'ClientIdPrefix.Companion.make()') { const text = (args.get('s') ?? PublicValue.primitive('')).text(); const names = PublicTypes.enums().get('ClientIdPrefix') ?? []; const name = names.find((value: string) => PublicProtocol.prefixText(value) === text); return name === undefined ? PublicValue.nil() : PublicDefaults.enumeration('ClientIdPrefix',name); }
    if (title.startsWith('TrustedAuthorityType.Companion.')) {
      const name = title.slice('TrustedAuthorityType.Companion.'.length); const text = new Map<string,string>([['AuthorityKeyIdentifier','aki'],['ETSITrustedList','etsi_tl'],['OpenIdFederation','openid_federation']]).get(name);
      if (text !== undefined) { return PublicPlatform.wrapped('TrustedAuthorityType',PublicValue.primitive(text)); }
    }
    if (title.startsWith('TrustedAuthority.Companion.')) {
      const name = title.slice('TrustedAuthority.Companion.'.length); const text = new Map<string,string>([['authorityKeyIdentifiers()','aki'],['trustedLists()','etsi_tl'],['federatedEntities()','openid_federation']]).get(name);
      if (text !== undefined) { const values = (args.get('values') ?? PublicValue.array([])).elements.map((value: PublicValue) => PublicValue.primitive(PublicTypes.scalar(value))); const result = PublicProtocol.object('TrustedAuthority',new Map<string,PublicValue>([['type',PublicPlatform.wrapped('TrustedAuthorityType',PublicValue.primitive(text))],['values',PublicValue.array(values)]])); PublicTypes.validate(result); return result; }
    }
    if (title === 'ClaimsQuery.Companion.ensureMsoMdoc()' || title === 'ClaimsQuery.Companion.ensureNotMsoMdoc()') {
      const claim = args.get('claimsQuery') ?? PublicValue.nil(); const path = PublicTypes.list(claim.field('path'));
      if (title.endsWith('.ensureMsoMdoc()')) { PublicTypes.require(path.length === 2 && path.every((value: PublicValue) => PublicTypes.short(value.type) === 'ClaimPathElement.Claim'),'ClaimPaths for MSO MDoc must have exactly two Claim elements'); }
      else { PublicTypes.require(claim.field('intentToRetain').kind === 'null','intent_to_retain can only be used with MSO MDoc'); }
      return new PublicValue('kotlin.Unit');
    }
    if (['TransactionData.Companion.sdJwtVc()','TransactionData.Companion.msoMdoc()','TransactionData.SdJwtVc.Companion.invoke()','TransactionData.MsoMdoc.Companion.invoke()'].includes(title)) {
      PublicTypes.require(!raw.fields.has('builder'),'A native callable builder reference is required for a supplied transaction builder');
      return PublicProtocol.transactionFactory(args.get('type') ?? PublicValue.nil(),args.get('credentialIds') ?? PublicValue.array([]),args.get('hashAlgorithms') ?? PublicValue.nil(),title.includes('sdJwtVc') || title.includes('SdJwtVc'));
    }
    if (title === 'TransactionData.Companion.parse()') { return PublicProtocol.parseTransaction((args.get('value') ?? PublicValue.primitive('')).text(),args.get('query') ?? PublicValue.nil()); }
    const enumType = title.split('.')[0]; const enumNames = PublicTypes.enums().get(enumType);
    if (enumNames !== undefined) {
      const operation = title.slice(enumType.length+1);
      if (enumNames.includes(operation)) { return PublicDefaults.enumeration(enumType,operation); }
      if (operation === 'values()' || operation === 'entries') { return PublicValue.array(enumNames.map((name: string) => PublicDefaults.enumeration(enumType,name))); }
      if (operation === 'valueOf()') { const name = (args.get('name') ?? PublicValue.primitive('')).text(); PublicTypes.require(enumNames.includes(name),`No enum constant ${enumType}.${name}`); return PublicDefaults.enumeration(enumType,name); }
    }
    if (title.endsWith('.serializer()')) { return PublicCodec.serializer(title.slice(0, -'.serializer()'.length).replace(/\.Companion$/, '')); }
    if (title === 'ClaimPathSerializer') { return PublicCodec.serializer('ClaimPath'); }
    const constructor = PublicTypes.schema(title.replace(/\(\)$/, ''));
    if (constructor !== undefined && title.endsWith('()')) {
      const inputValue = new PublicValue('JsonObject'); raw.fields.forEach((value: PublicValue,key: string) => inputValue.fields.set(key,value));
      if (id === 'openid4vp_260') {
        const clients = new PublicValue('Map','map'); (args.get('clients') ?? PublicValue.array([])).elements.forEach((client: PublicValue) => clients.fields.set(client.field('clientId').text(),client)); inputValue.fields.set('clients',clients);
      }
      if (id === 'openid4vp_406') {
        const legacy = args.get('vpConfiguration') ?? PublicValue.nil(); ['knownDCQLQueriesPerScope','vpFormatsSupported','supportedTransactionDataTypes'].forEach((key: string) => inputValue.fields.set(key,legacy.field(key)));
      }
      return PublicTypes.construct(constructor, inputValue);
    }
    if (title === 'Scope.Companion.make()') { return this.scope((args.get('s') ?? PublicValue.primitive('')).text().trim()); }
    if (title === 'Scope.Companion.OpenId') { return this.scope('openid'); }
    if (title === 'Scope.Companion.mergeOrNull()') {
      const scopes = PublicTypes.list(args.get('_extension') ?? PublicValue.array([]));
      return scopes.length === 0 ? PublicValue.nil() : this.scope(scopes.reduce((text: string,v: PublicValue) => text + ' ' + v.field('value').text(), ''));
    }
    if (title === 'Credentials.Companion.invoke()' || title === 'CredentialSets.Companion.invoke()') {
      const schema = PublicTypes.schema(title.startsWith('Credentials.') ? 'Credentials' : 'CredentialSets');
      if (schema === undefined) { throw new Error('Missing native schema'); }
      const input = new PublicValue('JsonObject'); input.fields.set('value',args.get('value') ?? PublicValue.array([])); return PublicTypes.construct(schema,input);
    }
    if (title.startsWith('CredentialQuery.Companion.') && (title.endsWith('.sdJwtVc()') || title.endsWith('.mdoc()'))) {
      const value = new PublicValue('eu.europa.ec.eudi.openid4vp.dcql.CredentialQuery');
      ['id','multiple','trustedAuthorities','requireCryptographicHolderBinding','claims','claimSets'].forEach((key: string) => value.fields.set(key,args.get(key) ?? PublicValue.nil()));
      const format = new PublicValue('eu.europa.ec.eudi.openid4vp.Format'); format.fields.set('value',PublicValue.primitive(title.endsWith('.sdJwtVc()') ? 'dc+sd-jwt' : 'mso_mdoc')); value.fields.set('format',format);
      value.fields.set('meta',PublicCodec.encode(args.get(title.endsWith('.sdJwtVc()') ? 'sdJwtVcMeta' : 'msoMdocMeta') ?? PublicValue.nil())); PublicTypes.validate(value); return value;
    }
    if (title.startsWith('ClaimsQuery.Companion.') && (title.endsWith('.sdJwtVc()') || title.endsWith('.mdoc()'))) {
      const value = new PublicValue('eu.europa.ec.eudi.openid4vp.dcql.ClaimsQuery');
      ['id','values','intentToRetain'].forEach((key: string) => value.fields.set(key,args.get(key) ?? PublicValue.nil()));
      const path = args.get('path') ?? this.pathOf([this.element('Claim',args.get('namespace') ?? PublicValue.primitive('')),this.element('Claim',args.get('claimName') ?? PublicValue.primitive(''))]); value.fields.set('path',path);
      if (title.endsWith('.mdoc()')) { const elements = PublicTypes.list(path); PublicTypes.require(elements.length === 2 && elements.every((p: PublicValue) => PublicTypes.short(p.type) === 'ClaimPathElement.Claim'), 'ClaimPaths for MSO MDoc based formats must have exactly two Claim elements'); }
      PublicTypes.validate(value); return value;
    }
    const singletonName = title.slice(0,title.lastIndexOf('.'));
    const receiver = args.get('_receiver') ?? args.get('_extension') ?? (PUBLIC_SINGLETONS.includes(singletonName) ? new PublicValue(singletonName) : undefined);
    if (receiver !== undefined) {
      const operation = title.slice(title.lastIndexOf('.') + 1).replace(/\(\)$/, '');
      const receiverType = PublicTypes.short(receiver.type);
      if (title === 'asException()') { return PublicProtocol.object('AuthorizationRequestException',new Map<string,PublicValue>([['error',receiver]])); }
      if (title === 'asFailure()') { const failure = new PublicValue('Result','failure'); failure.fields.set('error',receiver); return failure; }
      if (title === 'andThen()') { return receiverType === 'Resolution.Invalid' ? receiver : PublicTypes.callback(args.get('f') ?? PublicValue.nil(),'Resolution'); }
      if (title === 'fold()') {
        const callback = args.get(receiverType === 'ClaimPathElement.AllArrayElements' ? 'ifAllArrayElements' : receiverType === 'ClaimPathElement.ArrayElement' ? 'ifArrayElement' : 'ifClaim') ?? PublicValue.nil();
        return PublicTypes.callback(callback,'String');
      }
      if (operation === 'unknownIds') { const known = PublicTypes.list(args.get('credentials') ?? PublicValue.nil()).map((entry: PublicValue) => PublicTypes.scalar(entry.field('id'))); return PublicValue.array(PublicTypes.list(receiver).filter((value: PublicValue) => !known.includes(PublicTypes.scalar(value)))); }
      if (operation === 'ensureKnownClaimIds') { const known = (args.get('claimIds') ?? PublicValue.array([])).elements.map((entry: PublicValue) => PublicTypes.scalar(entry)); PublicTypes.require(PublicTypes.list(receiver).every((value: PublicValue) => known.includes(PublicTypes.scalar(value))),'Unknown claim ids'); return receiver; }
      if (operation === 'ensureValid' && title.startsWith('CredentialQueryIds.')) { const inputValue = new PublicValue('JsonObject'); inputValue.fields.set('value',receiver); const schema = PublicTypes.schema('CredentialQueryIds'); if (schema === undefined) { throw new Error('Missing credential id schema'); } return PublicTypes.construct(schema,inputValue); }
      if (operation === 'ensureContainsOnlyPrimitives') { PublicTypes.require(receiver.elements.every((value: PublicValue) => value.kind === 'scalar'),'values must contain only primitive non-null elements'); return receiver; }
      if (receiverType === 'ClientIdPrefix' && operation === 'permitsSignedRequestObjects') { return PublicValue.primitive(!['RedirectUri','ORIGIN'].includes(receiver.field('name').text())); }

      if (operation === 'resolveRequestUri') { return PublicProtocol.resolveHttp(receiver,(args.get('uri') ?? PublicValue.primitive('')).text(),task); }
      if (operation === 'resolveRequestObject') { return PublicProtocol.resolveDc(receiver,(args.get('protocol') ?? PublicValue.primitive('')).text(),(args.get('origin') ?? PublicValue.primitive('')).text(),args.get('requestData') ?? PublicValue.nil(),task); }
      if (operation === 'assembleErrorResponse') { return PublicProtocol.responsePayload(PublicValue.nil(),PublicValue.nil(),args.get('error'),true); }
      if (['dispatch','post','encodeRedirectURI','dispatchError','assembleResponse'].includes(operation)) {
        return PublicProtocol.respond(receiver,args.get('request') ?? args.get('errorDispatchDetails') ?? PublicValue.nil(),args.get('consensus') ?? PublicValue.nil(),operation,args.get('encryptionParameters') ?? PublicValue.nil(),task,args.get('error'));
      }
      if (operation === 'id' && receiverType.startsWith('Client.')) { return PublicProtocol.clientId(receiver); }
      if (operation === 'legalName' && receiverType.startsWith('Client.')) {
        if (receiverType === 'Client.Preregistered') { return receiver.field('legalName'); }
        PublicTypes.require(!['Client.X509SanDns','Client.X509Hash'].includes(receiverType),'Native X509 subject parsing is not implemented'); return PublicValue.nil();
      }
      if (receiver.kind === 'callback') {
        const returns = new Map<string,string>([['isTrusted','Boolean'],['resolveKey','PublicKey?'],['invoke','RegistrationCertificatePolicy.Authorization']]);
        const returnType = returns.get(operation); if (returnType !== undefined) { return PublicTypes.callback(receiver,returnType); }
      }
      if (receiverType === 'SupportedRequestUriMethods.Get' || receiverType === 'SupportedRequestUriMethods.Post' || receiverType === 'SupportedRequestUriMethods.Both') {
        if (operation === 'isGetSupported') { return PublicValue.primitive(receiverType !== 'SupportedRequestUriMethods.Post'); }
        if (operation === 'isPostSupported') { return receiverType === 'SupportedRequestUriMethods.Get' ? PublicValue.nil() : receiverType === 'SupportedRequestUriMethods.Both' ? receiver.field('post') : receiver; }
      }
      if (receiverType.startsWith('SupportedClientIdPrefix.')) {
        const name = receiverType.split('.').pop() ?? ''; const normalized = name === 'Preregistered' ? 'PreRegistered' : name;
        if (operation === 'prefix') { return PublicDefaults.enumeration('ClientIdPrefix',normalized); }
        if (operation === 'metadataValue') { return PublicValue.primitive(PublicProtocol.prefixText(normalized)); }
      }
      if (receiverType === 'ClientIdPrefix') {
        if (operation === 'asString') { return PublicValue.primitive(PublicProtocol.prefixText(receiver.field('name').text())); }
      }
      if (receiverType === 'VerifierId' && operation === 'toString') {
        const prefix = receiver.field('prefix').field('name').text(); const id = receiver.field('originalClientId').text();
        return PublicValue.primitive(prefix === 'PreRegistered' ? id : PublicProtocol.prefixText(prefix)+':'+id);
      }

      if (!title.endsWith('()') && receiver.fields.has(operation)) { return receiver.field(operation); }
      if (operation === 'multipleOrDefault') { const v = receiver.field('multiple'); return v.kind === 'null' ? PublicValue.primitive(false) : v; }
      if (operation === 'requireCryptographicHolderBindingOrDefault' || operation === 'requiredOrDefault') { const v = receiver.field(operation.replace('OrDefault','')); return v.kind === 'null' ? PublicValue.primitive(true) : v; }
      if (PublicTypes.short(receiver.type) === 'Scope') {
        const text = receiver.field('value').text(); const other = args.get('other') ?? PublicValue.nil();
        if (operation === 'items') { return PublicValue.array(text === '' ? [] : text.split(' ').map((item: string) => this.scope(item))); }
        if (operation === 'plus') { return this.scope(text + ' ' + other.field('value').text()); }
        if (operation === 'contains') { const actual = text === '' ? [] : text.split(' '); const wanted = other.field('value').text(); return PublicValue.primitive((wanted === '' ? [] : wanted.split(' ')).every((entry: string) => actual.includes(entry))); }
      }
      if (PublicTypes.short(receiver.type) === 'ClaimPath' && !['equals','hashCode','toString','copy'].includes(operation)) { return this.path(receiver,operation,args); }
      if (/^component[0-9]+$/.test(operation)) {
        const schema = PublicTypes.schema(receiver.type); const index = Number(operation.slice(9)) - 1;
        if (schema !== undefined && index >= 0 && index < schema.fields.length) { return receiver.field(schema.fields[index].name); }
      }
      if (operation === 'copy') {
        const schema = PublicTypes.schema(receiver.type);
        if (schema === undefined) { throw new Error(`No copy constructor implemented for ${receiver.type}`); }
        const fields = new PublicValue('JsonObject'); schema.fields.forEach(field => fields.fields.set(field.name, raw.fields.get(field.name) ?? receiver.field(field.name)));
        // Already-typed receiver fields remain the very same values when copy defaults apply.
        const copy = new PublicValue(receiver.type); schema.fields.forEach(field => copy.fields.set(field.name, args.get(field.name) ?? receiver.field(field.name))); PublicTypes.validate(copy); return copy;
      }
      if (operation === 'equals') { return PublicValue.primitive(receiver.equals(args.get('other') ?? PublicValue.nil())); }
      if (operation === 'toString') { return PublicValue.primitive(receiver.text()); }
      if (operation === 'hashCode') { return PublicValue.primitive(receiver.hashCode()); }
      if (PublicTypes.short(receiver.type) === 'ClaimPath' || PublicTypes.short(receiver.type).startsWith('ClaimPathElement.')) { return this.path(receiver,operation,args); }
      if (operation === 'ensureKnownIds') { PublicTypes.validateKnownIds(receiver,args.get('credentials') ?? PublicValue.nil()); return receiver; }
      if (operation === 'ids' && PublicTypes.short(receiver.type) === 'Credentials') { return PublicValue.array(PublicTypes.list(receiver).map((v: PublicValue) => v.field('id'))); }
    }
    if (title === 'ClaimPath.Companion.claim()') { return this.pathOf([this.element('Claim',args.get('name') ?? PublicValue.primitive(''))]); }
    if (title === 'ClaimPathElement.AllArrayElements') { return new PublicValue('ClaimPathElement.AllArrayElements'); }
    if (title.startsWith('Format.Companion.')) {
      const name = title.slice('Format.Companion.'.length); const formats: Map<string,string> = new Map<string,string>([['MsoMdoc','mso_mdoc'],['SdJwtVc','dc+sd-jwt'],['W3CJwtVcJson','jwt_vc_json']]);
      const v = formats.get(name); if (v !== undefined) { const f = new PublicValue('eu.europa.ec.eudi.openid4vp.Format'); f.fields.set('value',PublicValue.primitive(v)); return f; }
    }
    throw new Error(`Native public binding is not implemented: ${id} ${title}`);
  }
  private scope(text: string): PublicValue { const result = new PublicValue('eu.europa.ec.eudi.openid4vp.Scope'); result.fields.set('value',PublicValue.primitive(text)); return result; }
  private element(kind: string, value: PublicValue): PublicValue {
    const element = new PublicValue(`ClaimPathElement.${kind}`); element.fields.set(kind === 'Claim' ? 'name' : 'index',value); PublicTypes.validate(element); return element;
  }
  private pathOf(elements: PublicValue[]): PublicValue { const path = new PublicValue('eu.europa.ec.eudi.openid4vp.dcql.ClaimPath'); path.fields.set('value',PublicValue.array(elements)); PublicTypes.validate(path); return path; }
  private path(value: PublicValue, operation: string, args: Map<string,PublicValue>): PublicValue {
    const elements = PublicTypes.list(value); const other = args.get('other') ?? args.get('that') ?? PublicValue.nil();
    if (operation === 'contains') {
      if (PublicTypes.short(value.type).startsWith('ClaimPathElement.')) { return PublicValue.primitive(this.contains(value,other)); }
      const candidates = PublicTypes.list(other); return PublicValue.primitive(elements.length <= candidates.length && elements.every((v: PublicValue,i: number) => this.contains(v,candidates[i])));
    }
    if (operation === 'plus') { return this.pathOf(elements.concat(PublicTypes.short(other.type) === 'ClaimPath' ? PublicTypes.list(other) : [other])); }
    if (operation === 'allArrayElements') { return this.pathOf(elements.concat([new PublicValue('ClaimPathElement.AllArrayElements')])); }
    if (operation === 'arrayElement') { return this.pathOf(elements.concat([this.element('ArrayElement', args.get('i') ?? PublicValue.primitive(1))])); }
    if (operation === 'claim') { return this.pathOf(elements.concat([this.element('Claim', args.get('name') ?? PublicValue.primitive(''))])); }
    if (operation === 'parent') { return elements.length === 1 ? PublicValue.nil() : this.pathOf(elements.slice(0,-1)); }
    if (operation === 'head' || operation === 'component1') { return elements[0]; }
    if (operation === 'tail' || operation === 'component2') { return elements.length === 1 ? PublicValue.nil() : this.pathOf(elements.slice(1)); }
    throw new Error(`Native path operation not implemented: ${operation}`);
  }
  private contains(pattern: PublicValue, candidate: PublicValue): boolean {
    if (PublicTypes.short(pattern.type) === 'ClaimPathElement.AllArrayElements') { return ['ClaimPathElement.AllArrayElements','ClaimPathElement.ArrayElement'].includes(PublicTypes.short(candidate.type)); }
    return PublicTypes.short(pattern.type) === PublicTypes.short(candidate.type) && pattern.scalar === candidate.scalar && pattern.json() === candidate.json();
  }
}
