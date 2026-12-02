import cryptoFramework from './crypto-adapter.ts';
import uri from './uri-adapter.ts';
import { PublicValue } from './PublicValues.ts';
import { PublicHttp } from './PublicHttp.ts';

export class PublicPlatform {
  static wrapped(type: string, value: PublicValue): PublicValue {
    const result = new PublicValue(type); result.fields.set('value', value); return result;
  }
  static convert(type: string, input: PublicValue): PublicValue | undefined {
    if (type === 'Unit') { return new PublicValue('kotlin.Unit'); }
    if (type === 'HttpClient') { return PublicHttp.client(input); }
    if (['URI','URL','Issuer','OriginalClientId','Base64URL','JWSAlgorithm','JWEAlgorithm','EncryptionMethod','Curve'].includes(type)) {
      if (type === 'OriginalClientId') { return PublicValue.primitive(input.kind === 'scalar' ? input.text() : ''); }
      let text = input.kind === 'scalar' ? input.text() : '';
      if (type === 'URI' || type === 'URL') { text = input.kind === 'scalar' ? text : 'https://issuer.example'; PublicPlatform.uri(text, type === 'URL'); }
      if (type === 'JWSAlgorithm' && input.kind !== 'scalar') { text = 'ES256'; }
      if (type === 'JWEAlgorithm' && input.kind !== 'scalar') { text = 'ECDH-ES'; }
      if (type === 'EncryptionMethod' && input.kind !== 'scalar') { text = 'A256GCM'; }
      if (type === 'Base64URL') { PublicPlatform.bytes(text); }
      return PublicPlatform.wrapped(type, PublicValue.primitive(text));
    }
    if (type === 'Instant' || type === 'Clock') {
      const instant = input.kind === 'scalar' ? new Date(input.text()) : new Date();
      if (!Number.isFinite(instant.getTime())) { throw new Error(`Invalid UTC instant: ${input.text()}`); }
      const value = PublicPlatform.wrapped(type, PublicValue.primitive(instant.toISOString()));
      value.fields.set('fixed', PublicValue.primitive(input.kind === 'scalar')); return value;
    }
    if (type === 'Duration') {
      const text = input.kind === 'scalar' ? input.text() : 'PT5M';
      const seconds = PublicPlatform.durationSeconds(text);
      const value = PublicPlatform.wrapped(type, PublicValue.primitive(text));
      value.fields.set('seconds', PublicValue.primitive(seconds)); return value;
    }
    if (type === 'ByteArray') { return PublicPlatform.wrapped(type, PublicValue.array(PublicPlatform.bytes(input.kind === 'scalar' ? input.text() : '').map((b: number) => PublicValue.primitive(b)))); }
    if (type === 'SecureRandom') { return new PublicValue('SecureRandom'); }
    if (['JWK','JWKSet','ECKey','RSAKey','OctetKeyPair','OctetSequenceKey'].includes(type)) {
      const parsed = input.kind === 'scalar' ? PublicValue.fromJSON(JSON.parse(input.text()) as Object) : input;
      if (parsed.kind !== 'object') { throw new Error(`Supply a JWK JSON object for ${type}`); }
      if (type === 'JWKSet') {
        if (parsed.field('keys').kind !== 'array') { throw new Error('JWKSet requires keys array'); }
        parsed.field('keys').elements.forEach((key: PublicValue) => PublicPlatform.validateJwk(key));
      } else { PublicPlatform.validateJwk(parsed); }
      const key = new PublicValue(type); parsed.fields.forEach((value: PublicValue, name: string) => key.fields.set(name,value));
      const kty = key.field('kty').text(); const required = new Map<string,string>([['ECKey','EC'],['RSAKey','RSA'],['OctetKeyPair','OKP'],['OctetSequenceKey','oct']]);
      const expected = required.get(type); if (expected !== undefined && kty !== expected) { throw new Error(`Expected ${expected} JWK, found ${kty}`); }
      return key;
    }
    return undefined;
  }
  static validateJwk(value: PublicValue): void {
    const kty = value.field('kty').text();
    const required = new Map<string,string[]>([['EC',['crv','x','y']],['RSA',['n','e']],['OKP',['crv','x']],['oct',['k']]]).get(kty);
    if (required === undefined) { throw new Error(`Unsupported JWK key type ${kty}`); }
    required.forEach((key: string) => {
      const field = value.field(key); if (typeof field.scalar !== 'string' || field.text() === '') { throw new Error(`Missing JWK ${key}`); }
      if (key !== 'crv') { PublicPlatform.bytes(field.text()); }
    });
  }
  static uri(text: string, absolute: boolean = false): void {
    // Validate with the platform RFC3986 parser; keep the original literal string for all dispatches.
    new uri.URI(text);
    if (/[\s<>"{}|\\^`]/.test(text) || /%(?![0-9a-fA-F]{2})/.test(text)) { throw new Error(`Invalid URI: ${text}`); }
    if (absolute && !/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(text)) { throw new Error(`Invalid URL: ${text}`); }
    const brackets = (text.match(/\[/g) ?? []).length - (text.match(/\]/g) ?? []).length;
    if (brackets !== 0) { throw new Error(`Invalid URI: ${text}`); }
  }
  static https(text: string): void { PublicPlatform.uri(text,true); if (!/^https:\/\/[^/?#]+/.test(text)) { throw new Error(`Expected HTTPS URI: ${text}`); } }
  static durationSeconds(text: string): number {
    const match = /^([+-])?P(?:(-?\d+)D)?(?:T(?:(-?\d+)H)?(?:(-?\d+)M)?(?:(-?\d+(?:[.,]\d+)?)S)?)?$/i.exec(text);
    if (match === null || !match.slice(2).some((v: string) => v !== undefined)) { throw new Error(`Invalid duration: ${text}`); }
    return (match[1] === '-' ? -1 : 1) * (Number(match[2] ?? 0) * 86400 + Number(match[3] ?? 0) * 3600 + Number(match[4] ?? 0) * 60 + Number((match[5] ?? '0').replace(',','.')));
  }
  static bytes(text: string): number[] {
    if (!/^[a-zA-Z0-9_-]*={0,2}$/.test(text) || text.replace(/=/g,'').length % 4 === 1) { throw new Error('Invalid URL-safe Base64'); }
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'; const output: number[] = [];
    let bits = 0; let buffer = 0;
    for (let i = 0; i < text.replace(/=/g,'').length; i++) { buffer = (buffer << 6) | alphabet.indexOf(text.charAt(i)); bits += 6; if (bits >= 8) { bits -= 8; output.push((buffer >> bits) & 255); } }
    return output;
  }
  static base64(bytes: number[]): string {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'; let result = ''; let bits = 0; let buffer = 0;
    bytes.forEach((byte: number) => { buffer = (buffer << 8) | byte; bits += 8; while (bits >= 6) { bits -= 6; result += alphabet.charAt((buffer >> bits) & 63); } });
    if (bits > 0) { result += alphabet.charAt((buffer << (6 - bits)) & 63); } return result;
  }
  static random(length: number): string {
    if (!Number.isInteger(length) || length < 1) { throw new Error('Random byte length must be positive'); }
    const bytes = cryptoFramework.createRandom().generateRandomSync(length).data;
    return PublicPlatform.base64(Array.from(bytes));
  }
}
