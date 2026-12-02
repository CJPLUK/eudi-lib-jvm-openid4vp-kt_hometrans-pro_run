import cryptoFramework from './crypto-adapter.ts';
import { PublicValue } from './PublicValues.ts';
import { PublicPlatform } from './PublicPlatform.ts';

export class JoseToken {
  header: PublicValue; payload: PublicValue; input: string; signature: number[];
  constructor(header: PublicValue, payload: PublicValue, input: string, signature: number[]) {
    this.header = header; this.payload = payload; this.input = input; this.signature = signature;
  }
}
export class PublicJose {
  static utf8(bytes: number[]): string { return decodeURIComponent(bytes.map((byte: number) => '%'+byte.toString(16).padStart(2,'0')).join('')); }
  static bytes(text: string): number[] {
    const encoded = encodeURIComponent(text); const result: number[] = [];
    for (let i = 0; i < encoded.length; i++) {
      if (encoded.charAt(i) === '%') { result.push(parseInt(encoded.slice(i+1,i+3),16)); i += 2; }
      else { result.push(encoded.charCodeAt(i)); }
    } return result;
  }
  static parse(compact: string): JoseToken {
    const parts = compact.split('.');
    if (parts.length !== 3 || parts.some((part: string) => part === '')) { throw new Error('JAR JWT parse error'); }
    const header = PublicValue.fromJSON(JSON.parse(PublicJose.utf8(PublicPlatform.bytes(parts[0]))) as Object);
    const payload = PublicValue.fromJSON(JSON.parse(PublicJose.utf8(PublicPlatform.bytes(parts[1]))) as Object);
    if (header.kind !== 'object' || payload.kind !== 'object' || typeof header.field('alg').scalar !== 'string' || header.field('alg').text() === 'none') { throw new Error('Invalid signed JWT'); }
    return new JoseToken(header,payload,parts[0]+'.'+parts[1],PublicPlatform.bytes(parts[2]));
  }
  static length(n: number): number[] {
    if (n < 128) { return [n]; }
    const bytes: number[] = []; let rest = n;
    while (rest > 0) { bytes.unshift(rest & 255); rest = Math.floor(rest / 256); }
    return [128+bytes.length].concat(bytes);
  }
  static der(tag: number, bytes: number[]): number[] { return [tag].concat(PublicJose.length(bytes.length),bytes); }
  static integer(bytes: number[]): number[] {
    let start = 0; while (start < bytes.length-1 && bytes[start] === 0) { start++; }
    const value = bytes.slice(start); if (value.length === 0) { value.push(0); }
    if (value[0] >= 128) { value.unshift(0); } return PublicJose.der(2,value);
  }
  static subjectPublicKey(key: PublicValue): number[] {
    const kty = key.field('kty').text();
    if (kty === 'RSA') {
      const data = PublicJose.der(48,PublicJose.integer(PublicPlatform.bytes(key.field('n').text())).concat(PublicJose.integer(PublicPlatform.bytes(key.field('e').text()))));
      return PublicJose.der(48,[48,13,6,9,42,134,72,134,247,13,1,1,1,5,0].concat(PublicJose.der(3,[0].concat(data))));
    }
    if (kty === 'EC') {
      const curve = key.field('crv').text();
      const oid = new Map<string,number[]>([['P-256',[6,8,42,134,72,206,61,3,1,7]],['P-384',[6,5,43,129,4,0,34]],['P-521',[6,5,43,129,4,0,35]]]).get(curve);
      if (oid === undefined) { throw new Error(`Unsupported EC curve ${curve}`); }
      const algorithm = PublicJose.der(48,[6,7,42,134,72,206,61,2,1].concat(oid));
      const x = PublicPlatform.bytes(key.field('x').text()); const y = PublicPlatform.bytes(key.field('y').text());
      const length = curve === 'P-256' ? 32 : curve === 'P-384' ? 48 : 66;
      if (x.length !== length || y.length !== length) { throw new Error('Invalid EC public key coordinate length'); }
      return PublicJose.der(48,algorithm.concat(PublicJose.der(3,[0,4].concat(x,y))));
    }
    throw new Error(`Unsupported public JWK type ${kty}`);
  }
  static async verify(token: JoseToken, key: PublicValue): Promise<boolean> {
    const alg = token.header.field('alg').text(); const kty = key.field('kty').text();
    let generator = ''; let verifier = ''; let signature = token.signature;
    const ec = new Map<string,string[]>([['ES256',['P-256','ECC256','SHA256','32']],['ES384',['P-384','ECC384','SHA384','48']],['ES512',['P-521','ECC521','SHA512','66']]]).get(alg);
    if (ec !== undefined) {
      if (kty !== 'EC' || key.field('crv').text() !== ec[0]) { return false; }
      const size = Number(ec[3]); if (signature.length !== size*2) { return false; }
      generator = ec[1]; verifier = ec[1]+'|'+ec[2];
      signature = PublicJose.der(48,PublicJose.integer(signature.slice(0,size)).concat(PublicJose.integer(signature.slice(size))));
    } else if (/^(RS|PS)(256|384|512)$/.test(alg)) {
      if (kty !== 'RSA') { return false; }
      const modulus = PublicPlatform.bytes(key.field('n').text()); let bits = modulus.length*8;
      let high = modulus[0]; while (high > 0 && high < 128) { high <<= 1; bits--; }
      generator = 'RSA'+bits; const hash = 'SHA'+alg.slice(2);
      verifier = generator+(alg.startsWith('PS') ? '|PSS|'+hash+'|MGF1_'+hash : '|PKCS1|'+hash);
    } else { throw new Error(`Native JWS algorithm is not implemented: ${alg}`); }
    const native = cryptoFramework.createAsyKeyGenerator(generator).convertKeySync({ data: new Uint8Array(PublicJose.subjectPublicKey(key)) },null).pubKey;
    const verify = cryptoFramework.createVerify(verifier); await verify.init(native);
    return verify.verify({ data: new Uint8Array(PublicJose.bytes(token.input)) },{ data: new Uint8Array(signature) });
  }
  static checkTime(payload: PublicValue, clock: PublicValue, skewSeconds: number): void {
    const now = clock.field('fixed').scalar === true ? Date.parse(clock.field('value').text())/1000 : Date.now()/1000;
    const exp = payload.field('exp'); const nbf = payload.field('nbf');
    if (exp.kind !== 'null' && (typeof exp.scalar !== 'number' || Number(exp.scalar) <= now-skewSeconds)) { throw new Error('Expired JWT'); }
    if (nbf.kind !== 'null' && (typeof nbf.scalar !== 'number' || Number(nbf.scalar) >= now+skewSeconds)) { throw new Error('JWT before use time'); }
  }
}
