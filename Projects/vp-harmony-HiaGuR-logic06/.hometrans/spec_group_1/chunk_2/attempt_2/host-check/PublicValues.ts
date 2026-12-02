// Native values, not object-text substitutes. References retain these exact instances.
export class PublicValue {
  type: string;
  scalar: string | number | boolean | null = null;
  fields: Map<string, PublicValue> = new Map<string, PublicValue>();
  elements: PublicValue[] = [];
  kind: string;
  constructor(type: string, kind: string = 'object') { this.type = type; this.kind = kind; }
  static nil(): PublicValue { return new PublicValue('null', 'null'); }
  static primitive(value: string | number | boolean): PublicValue {
    const result = new PublicValue(typeof value, 'scalar'); result.scalar = value; return result;
  }
  static array(values: PublicValue[]): PublicValue {
    const result = new PublicValue('List', 'array'); result.elements = values; return result;
  }
  static fromJSON(value: Object | null | undefined, depth: number = 0, label: string = '$'): PublicValue {
    if (depth >= 16) { throw new Error(`Input nesting too deep at ${label}. Use an object reference from an earlier API call.`); }
    if (value === null || value === undefined) { return PublicValue.nil(); }
    if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
      return PublicValue.primitive(value as string | number | boolean);
    }
    if (Array.isArray(value)) {
      return PublicValue.array((value as Object[]).map((item: Object, index: number) => PublicValue.fromJSON(item, depth + 1, `${label}[${index}]`)));
    }
    const result = new PublicValue('JsonObject'); const fields = value as Record<string, Object>;
    Object.keys(fields).forEach((key: string) => result.fields.set(key, PublicValue.fromJSON(fields[key], depth + 1, `${label}.${key}`)));
    return result;
  }
  field(name: string): PublicValue { return this.fields.get(name) ?? PublicValue.nil(); }
  text(): string {
    if (this.kind === 'scalar') { return String(this.scalar); }
    if (this.kind === 'null') { return 'null'; }
    if (this.kind === 'enum') { return this.field('name').text(); }
    if (this.kind === 'callback') { return `Callback<${this.type}>`; }
    if (this.kind === 'array') { return `[${this.elements.map((v: PublicValue) => v.text()).join(', ')}]`; }
    const name = this.type.replace(/^eu\.europa\.ec\.eudi\.openid4vp\.(dcql\.)?/, '');
    if (['Scope','Format','QueryId','ClaimId','Credentials','CredentialSets','TrustedAuthorityType','CredentialQueryIds','ClaimSet','MsoMdocDocType','ClaimPath','URI','URL','Issuer','Instant','Clock','Duration','ByteArray','Base64URL','JWSAlgorithm','JWEAlgorithm','EncryptionMethod','Curve','VerifiablePresentation.Generic','VerifiablePresentation.JsonObj','VerifiablePresentations','TransactionDataType','CoseAlgorithm'].includes(name)) { return this.field('value').text(); }
    if (name === 'HashAlgorithm') { return this.field('name').text(); }
    if (name === 'RegistrationCertificatePolicy.PolicyViolation') { return this.field('violation').text(); }
    if (name === 'ClaimPathElement.AllArrayElements') { return 'null'; }
    if (name === 'ClaimPathElement.ArrayElement') { return this.field('index').text(); }
    if (name === 'ClaimPathElement.Claim') { return this.field('name').text(); }
    const rows: string[] = []; this.fields.forEach((v: PublicValue, k: string) => rows.push(`${k}=${v.text()}`));
    return `${name}(${rows.join(', ')})`;
  }
  json(): string {
    if (this.kind === 'null') { return 'null'; }
    if (this.kind === 'scalar') { return JSON.stringify(this.scalar); }
    if (this.kind === 'array') { return `[${this.elements.map((v: PublicValue) => v.json()).join(',')}]`; }
    const rows: string[] = []; this.fields.forEach((v: PublicValue, k: string) => rows.push(`${JSON.stringify(k)}:${v.json()}`));
    return `{${rows.join(',')}}`;
  }
  hashCode(): number {
    if (this.kind === 'null') { return 0; }
    if (this.kind === 'scalar') {
      if (typeof this.scalar === 'boolean') { return this.scalar ? 1231 : 1237; }
      if (typeof this.scalar === 'number') {
        if (this.type === 'Double') { const data = new DataView(new ArrayBuffer(8)); data.setFloat64(0,this.scalar); return (data.getInt32(0)^data.getInt32(4)) | 0; }
        if (this.type === 'Float') { const data = new DataView(new ArrayBuffer(4)); data.setFloat32(0,this.scalar); return data.getInt32(0); }
        return this.scalar | 0;
      }
      let hash = 0; const text = String(this.scalar);
      for (let i = 0; i < text.length; i++) { hash = (31 * hash + text.charCodeAt(i)) | 0; } return hash;
    }
    if (this.kind === 'array') { return this.elements.reduce((hash: number, v: PublicValue) => (31 * hash + v.hashCode()) | 0, 1); }
    const name = this.type.replace(/^eu\.europa\.ec\.eudi\.openid4vp\.(dcql\.)?/, '');
    if (this.fields.size === 1 && ['Scope','Format','QueryId','ClaimId','Credentials','CredentialSets','TrustedAuthorityType','CredentialQueryIds','ClaimSet','MsoMdocDocType','ClaimPath','URI','URL','Issuer','Instant','Clock','Duration','ByteArray','Base64URL','JWSAlgorithm','JWEAlgorithm','EncryptionMethod','Curve','VerifiablePresentation.Generic','VerifiablePresentation.JsonObj','VerifiablePresentations','TransactionDataType','CoseAlgorithm'].includes(name)) { return this.field('value').hashCode(); }
    let hash = 0; this.fields.forEach((value: PublicValue) => { hash = (31 * hash + value.hashCode()) | 0; }); return hash;
  }
  equals(other: PublicValue): boolean {
    if (this === other) { return true; }
    if (this.type.replace(/^eu\.europa\.ec\.eudi\.openid4vp\.(dcql\.)?/, '') !== other.type.replace(/^eu\.europa\.ec\.eudi\.openid4vp\.(dcql\.)?/, '') || this.kind !== other.kind || this.scalar !== other.scalar || this.fields.size !== other.fields.size || this.elements.length !== other.elements.length) { return false; }
    if (!this.elements.every((v: PublicValue, i: number) => v.equals(other.elements[i]))) { return false; }
    let equal = true;
    this.fields.forEach((v: PublicValue, key: string) => { const right = other.fields.get(key); if (right === undefined || !v.equals(right)) { equal = false; } });
    return equal;
  }
}

export class PublicValues {
  private static next: number = 0;
  private static objects: Map<string, PublicValue> = new Map<string, PublicValue>();
  static get(id: string): PublicValue {
    const result = PublicValues.objects.get(id);
    if (result === undefined) { throw new Error(`Unknown object reference ${id}`); }
    return result;
  }
  static store(value: PublicValue): string {
    if (value.kind === 'null') { return 'null'; }
    if (value.kind === 'failure') { const error = value.field('error'); const failure = new Error(error.text()); failure.name = 'AuthorizationRequestException'; throw failure; }
    if (value.kind === 'success') { return PublicValues.store(value.field('value')); }
    const id = `@${++PublicValues.next}`; PublicValues.objects.set(id, value);
    let text = value.type; try { text = value.text(); } catch (_) { text = value.type; }
    let children = '';
    if (value.kind === 'pair') { children = `\nfirst = ${PublicValues.store(value.field('first'))}\nsecond = ${PublicValues.store(value.field('second'))}`; }
    if (value.kind === 'array') { children = '\n' + value.elements.slice(0, 20).map((v: PublicValue, i: number) => `[${i}] = ${PublicValues.store(v)}`).join('\n'); }
    return `${id} : ${value.type}\n${text}${children}`;
  }
}
