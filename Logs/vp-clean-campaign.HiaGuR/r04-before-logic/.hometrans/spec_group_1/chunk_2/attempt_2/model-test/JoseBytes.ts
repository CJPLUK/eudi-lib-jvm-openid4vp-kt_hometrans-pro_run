export function concatBytes(parts: Uint8Array[]): Uint8Array {
  const length = parts.reduce((total: number, part: Uint8Array) => total + part.length, 0);
  const out = new Uint8Array(length); let offset = 0;
  parts.forEach((part: Uint8Array) => { out.set(part, offset); offset += part.length; }); return out;
}
export function fromBase64Url(text: string): Uint8Array {
  if (!/^[A-Za-z0-9_-]*={0,2}$/.test(text) || text.replace(/=/g, '').length % 4 === 1) { throw new Error('Invalid Base64URL'); }
  const unpaddedLength = text.replace(/=+$/, '').length; const padding = text.length - unpaddedLength;
  if (padding > 0 && (text.length % 4 !== 0 || padding !== (4 - unpaddedLength % 4) % 4)) { throw new Error('Invalid Base64URL padding'); }
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'; const out: number[] = []; let buffer = 0; let bits = 0;
  for (let i = 0; i < text.length; i++) {
    if (text[i] === '=') { break; } buffer = (buffer << 6) | alphabet.indexOf(text[i]); bits += 6;
    if (bits >= 8) { bits -= 8; out.push((buffer >>> bits) & 255); }
  }
  return new Uint8Array(out);
}
export function toBase64Url(bytes: Uint8Array): string {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'; let text = ''; let buffer = 0; let bits = 0;
  bytes.forEach((byte: number) => { buffer = (buffer << 8) | byte; bits += 8; while (bits >= 6) { bits -= 6; text += alphabet[(buffer >>> bits) & 63]; } });
  if (bits > 0) { text += alphabet[(buffer << (6 - bits)) & 63]; } return text;
}
export function utf8(text: string): Uint8Array {
  const out: number[] = [];
  for (let i = 0; i < text.length; i++) {
    let code = text.charCodeAt(i);
    if (code >= 0xd800 && code <= 0xdbff) {
      const low = text.charCodeAt(++i); if (low < 0xdc00 || low > 0xdfff || Number.isNaN(low)) { throw new Error('Invalid UTF-16 surrogate'); }
      code = 0x10000 + ((code - 0xd800) << 10) + low - 0xdc00;
    } else if (code >= 0xdc00 && code <= 0xdfff) { throw new Error('Invalid UTF-16 surrogate'); }
    if (code < 0x80) { out.push(code); }
    else if (code < 0x800) { out.push(0xc0 | (code >>> 6), 0x80 | (code & 63)); }
    else if (code < 0x10000) { out.push(0xe0 | (code >>> 12), 0x80 | ((code >>> 6) & 63), 0x80 | (code & 63)); }
    else { out.push(0xf0 | (code >>> 18), 0x80 | ((code >>> 12) & 63), 0x80 | ((code >>> 6) & 63), 0x80 | (code & 63)); }
  }
  return new Uint8Array(out);
}
export function utf8Text(bytes: Uint8Array): string {
  let out = '';
  for (let i = 0; i < bytes.length;) {
    const first = bytes[i++]; let remaining = 0; let code = first; let minimum = 0;
    if (first >= 0xc2 && first <= 0xdf) { remaining = 1; code = first & 31; minimum = 0x80; }
    else if (first >= 0xe0 && first <= 0xef) { remaining = 2; code = first & 15; minimum = 0x800; }
    else if (first >= 0xf0 && first <= 0xf4) { remaining = 3; code = first & 7; minimum = 0x10000; }
    else if (first >= 0x80) { throw new Error('Invalid UTF-8'); }
    while (remaining-- > 0) {
      if (i >= bytes.length || (bytes[i] & 0xc0) !== 0x80) { throw new Error('Invalid UTF-8 continuation'); }
      code = (code << 6) | (bytes[i++] & 63);
    }
    if (code < minimum || code > 0x10ffff || (code >= 0xd800 && code <= 0xdfff)) { throw new Error('Invalid UTF-8 code point'); }
    out += code <= 0xffff ? String.fromCharCode(code) : String.fromCharCode(0xd800 + ((code - 0x10000) >>> 10), 0xdc00 + ((code - 0x10000) & 1023));
  }
  return out;
}
export function der(tag: number, value: Uint8Array): Uint8Array {
  let length: number[] = [];
  if (value.length < 128) { length = [value.length]; }
  else { let size = value.length; while (size > 0) { length.unshift(size & 255); size = Math.floor(size / 256); } length.unshift(0x80 | length.length); }
  return concatBytes([new Uint8Array([tag, ...length]), value]);
}
export function derInteger(value: Uint8Array): Uint8Array {
  let start = 0; while (start < value.length - 1 && value[start] === 0) { start++; }
  let bytes = value.slice(start); if (bytes.length === 0) { bytes = new Uint8Array([0]); }
  if ((bytes[0] & 0x80) !== 0) { bytes = concatBytes([new Uint8Array([0]), bytes]); }
  return der(2, bytes);
}
export function ecdsaSignatureDer(raw: Uint8Array): Uint8Array {
  if (raw.length === 0 || raw.length % 2 !== 0) { throw new Error('Invalid JOSE ECDSA signature'); }
  return der(0x30, concatBytes([derInteger(raw.slice(0, raw.length / 2)), derInteger(raw.slice(raw.length / 2))]));
}
export interface JsonWebKey {
  kty: string; kid?: string | null; alg?: string | null; use?: string | null;
  crv?: string | null; x?: string | null; y?: string | null; n?: string | null; e?: string | null;
  d?: string | null; k?: string | null; key_ops?: string[] | null;
}
function required(value: string | undefined | null, label: string): string { if (value === null || value === undefined || value.length === 0) { throw new Error('Missing JWK ' + label); } return value; }
export function publicKeySpki(key: JsonWebKey): Uint8Array {
  if (key.kty === 'RSA') {
    const rsa = der(0x30, concatBytes([derInteger(fromBase64Url(required(key.n, 'n'))), derInteger(fromBase64Url(required(key.e, 'e')))]));
    const rsaAlgorithm = new Uint8Array([0x30,0x0d,0x06,0x09,0x2a,0x86,0x48,0x86,0xf7,0x0d,0x01,0x01,0x01,0x05,0x00]);
    return der(0x30, concatBytes([rsaAlgorithm, der(3, concatBytes([new Uint8Array([0]), rsa]))]));
  }
  if (key.kty === 'EC') {
    const crv = required(key.crv, 'crv');
    const curves: Record<string, number[]> = { 'P-256':[0x2a,0x86,0x48,0xce,0x3d,0x03,0x01,0x07], 'P-384':[0x2b,0x81,0x04,0x00,0x22], 'P-521':[0x2b,0x81,0x04,0x00,0x23] };
    const lengths: Record<string, number> = { 'P-256':32, 'P-384':48, 'P-521':66 };
    if (curves[crv] === undefined) { throw new Error('Unsupported EC curve ' + crv); }
    const x = fromBase64Url(required(key.x, 'x')); const y = fromBase64Url(required(key.y, 'y'));
    if (x.length !== lengths[crv] || y.length !== lengths[crv]) { throw new Error('Invalid coordinate size for ' + crv); }
    const algorithm = der(0x30, concatBytes([der(6,new Uint8Array([0x2a,0x86,0x48,0xce,0x3d,0x02,0x01])),der(6,new Uint8Array(curves[crv]))]));
    const point = concatBytes([new Uint8Array([0,4]),x,y]);
    return der(0x30,concatBytes([algorithm,der(3,point)]));
  }
  throw new Error('Expected RSA or EC public JWK');
}
