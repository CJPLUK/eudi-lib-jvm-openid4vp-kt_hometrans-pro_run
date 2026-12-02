import { util } from '@kit.ArkTS';

export class Base64Url {
  static bytes(value: string): Uint8Array {
    if (!/^[A-Za-z0-9_-]*={0,2}$/.test(value) || value.length % 4 === 1) throw new Error('Invalid Base64URL input');
    return new util.Base64Helper().decodeSync(value, util.Type.BASIC_URL_SAFE);
  }
  static encode(bytes: Uint8Array): string {
    return new util.Base64Helper().encodeToStringSync(bytes, util.Type.BASIC_URL_SAFE).replace(/=+$/, '');
  }
  static text(value: string): string {
    return util.TextDecoder.create('utf-8', { fatal: true }).decodeToString(Base64Url.bytes(value));
  }
  static fromText(text: string): string {
    return Base64Url.encode(new util.TextEncoder().encodeInto(text));
  }
}
