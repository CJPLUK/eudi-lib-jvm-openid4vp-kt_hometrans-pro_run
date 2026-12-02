import { PublicValue } from './PublicValues.ts';
import { PublicTypes } from './PublicTypes.ts';
import { PublicSchema } from './PublicSchemas.ts';
import { PublicDefaults } from './PublicDefaults.ts';

export class PublicCodec {
  static inline(name: string): boolean { return ['Format','QueryId','ClaimId','Credentials','CredentialSets','TrustedAuthorityType','CredentialQueryIds','ClaimSet','MsoMdocDocType','CoseAlgorithm','VerifierInfo.Attestation.Format','VerifierInfo.Attestation.Data'].includes(name); }
  static serialName(name: string): string {
    const names: Map<string, string> = new Map<string, string>([
      ['credentialSets','credential_sets'], ['trustedAuthorities','trusted_authorities'],
      ['requireCryptographicHolderBinding','require_cryptographic_holder_binding'], ['claimSets','claim_sets'],
      ['intentToRetain','intent_to_retain'], ['vctValues','vct_values'], ['doctypeValue','doctype_value'],
      ['sdJwtVc','dc+sd-jwt'],['msoMdoc','mso_mdoc'],['sdJwtAlgorithms','sd-jwt_alg_values'],['kbJwtAlgorithms','kb-jwt_alg_values'],['issuerAuthAlgorithms','issuerauth_alg_values'],['deviceAuthAlgorithms','deviceauth_alg_values'],['credentialIds','credential_ids']
    ]);
    return names.get(name) ?? name;
  }
  static decode(type: string, json: PublicValue, ignoreUnknown: boolean = false): PublicValue {
    const name = PublicTypes.short(type);
    if (name.endsWith('?')) { return json.kind === 'null' ? json : PublicCodec.decode(name.slice(0,-1), json,ignoreUnknown); }
    const generic = /^(List|Collection|Iterable|Set)<(.+)>$/.exec(name);
    if (generic !== null) { PublicTypes.require(json.kind === 'array', `${type}: expected JSON array`); return PublicValue.array(json.elements.map((item: PublicValue) => PublicCodec.decode(generic[2], item,ignoreUnknown))); }
    if (name === 'ClaimPath') {
      PublicTypes.require(json.kind === 'array', 'ClaimPath: expected JSON array');
      const value = new PublicValue('eu.europa.ec.eudi.openid4vp.dcql.ClaimPath');
      value.fields.set('value', PublicValue.array(json.elements.map((item: PublicValue) => {
        if (item.kind === 'null') { return new PublicValue('ClaimPathElement.AllArrayElements'); }
        const element = new PublicValue(typeof item.scalar === 'string' ? 'ClaimPathElement.Claim' : 'ClaimPathElement.ArrayElement');
        PublicTypes.require(item.kind === 'scalar' && (typeof item.scalar === 'string' || (typeof item.scalar === 'number' && Number.isInteger(item.scalar) && item.scalar >= 0)), 'Only string, null, int can be used');
        element.fields.set(typeof item.scalar === 'string' ? 'name' : 'index', item); return element;
      })));
      PublicTypes.validate(value); return value;
    }
    if (name === 'String') { PublicTypes.require(json.kind === 'scalar' && typeof json.scalar === 'string', 'Expected string'); return json; }
    if (name === 'Boolean') { PublicTypes.require(json.kind === 'scalar' && typeof json.scalar === 'boolean', 'Expected boolean'); return json; }
    if (/^(Int|Long|Short|Byte|Double|Float)$/.test(name)) {
      if (['Int','Long','Short','Byte'].includes(name)) { PublicTypes.require(typeof json.scalar === 'number' && Number.isInteger(json.scalar),'Expected integer'); }
      PublicTypes.require(json.kind === 'scalar' && typeof json.scalar === 'number' && Number.isFinite(json.scalar), 'Expected number'); return PublicTypes.convert(name,json,'$json'); }
    if (name === 'JsonObject') { PublicTypes.require(json.kind === 'object', 'Expected JSON object'); return json; }
    if (name === 'JsonArray') { PublicTypes.require(json.kind === 'array', 'Expected JSON array'); return json; }
    const schema = PublicTypes.schema(name);
    if (schema === undefined) { return PublicTypes.convert(type, json, '$json'); }
    if (PublicCodec.inline(name)) { const value = new PublicValue(schema.fullName); value.fields.set('value', PublicCodec.decode(schema.fields[0].type, json,ignoreUnknown)); PublicTypes.validate(value); return value; }
    PublicTypes.require(json.kind === 'object', `${type}: expected JSON object`);
    const allowed = schema.fields.map(field => PublicCodec.serialName(field.name));
    json.fields.forEach((_value: PublicValue, key: string) => PublicTypes.require(ignoreUnknown || allowed.includes(key), `Unknown key '${key}' for ${schema.fullName}`));
    const result = new PublicValue(schema.fullName);
    schema.fields.forEach(field => {
      const key = PublicCodec.serialName(field.name); const supplied = json.fields.get(key);
      PublicTypes.require(field.optional || supplied !== undefined, `Field '${key}' is required for type ${schema.fullName}`);
      result.fields.set(field.name, supplied === undefined ? PublicDefaults.make(schema.name,field.name) : PublicCodec.decode(field.type, supplied,ignoreUnknown));
    });
    PublicTypes.validate(result); return result;
  }
  static encode(value: PublicValue): PublicValue {
    if (value.kind === 'null' || value.kind === 'scalar') { return value; }
    if (value.kind === 'array') { return PublicValue.array(value.elements.map((item: PublicValue) => PublicCodec.encode(item))); }
    const name = PublicTypes.short(value.type);
    if (name === 'ClaimPathElement.AllArrayElements') { return PublicValue.nil(); }
    if (name === 'ClaimPathElement.Claim') { return value.field('name'); }
    if (name === 'ClaimPathElement.ArrayElement') { return value.field('index'); }
    if (name === 'ClaimPath' || PublicCodec.inline(name)) { return PublicCodec.encode(value.field('value')); }
    const result = new PublicValue('JsonObject'); const schema = PublicTypes.schema(name);
    if (schema === undefined) {
      PublicTypes.require(value.type === 'JsonObject', `No serializer implemented for ${value.type}`);
      value.fields.forEach((field: PublicValue, key: string) => result.fields.set(key, PublicCodec.encode(field))); return result;
    }
    schema.fields.forEach(field => {
      const data = value.field(field.name);
      // Kotlin default null is omitted; explicit non-default false remains present.
      if (!(field.optional && data.equals(PublicDefaults.make(schema.name,field.name)))) { result.fields.set(PublicCodec.serialName(field.name), PublicCodec.encode(data)); }
    }); return result;
  }
  static serializer(type: string): PublicValue {
    PublicTypes.require(PublicTypes.schema(type) !== undefined || type === 'ClaimPath', `No serializer implemented for ${type}`);
    const result = new PublicValue(`KSerializer<${type}>`, 'serializer'); result.fields.set('type', PublicValue.primitive(type)); return result;
  }
  static roundTrip(serializer: PublicValue, sample: PublicValue): string {
    const type = serializer.field('type').text(); const encoded = PublicCodec.encode(PublicCodec.decode(type,sample));
    const roundTrip = PublicCodec.encode(PublicCodec.decode(type,encoded));
    return `{\n  "encoded": ${encoded.json()},\n  "roundTrip": ${roundTrip.json()}\n}`;
  }
}
