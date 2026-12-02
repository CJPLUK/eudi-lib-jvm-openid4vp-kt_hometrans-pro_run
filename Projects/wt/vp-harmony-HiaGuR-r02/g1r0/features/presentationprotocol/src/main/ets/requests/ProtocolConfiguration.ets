/** Validated protocol values; these classes do not report successful authentication or encryption. */
export class Format {
  readonly value: string;
  constructor(value: string) {
    if (value.trim().length === 0) throw new Error('Format cannot be blank');
    this.value = value;
  }
  toString(): string { return this.value; }
}

export class ResponseEncryptionConfiguration {
  readonly supportedAlgorithms: string[];
  readonly supportedMethods: string[];
  constructor(supportedAlgorithms: string[], supportedMethods: string[]) {
    if (supportedAlgorithms.length === 0) throw new Error('At least an encryption algorithm must be provided');
    if (supportedMethods.length === 0) throw new Error('At least an encryption method must be provided');
    supportedAlgorithms.forEach((algorithm: string): void => {
      if (algorithm === 'RSA1_5' || algorithm === 'RSA-OAEP') {
        throw new Error('JWEAlgorithm ' + algorithm + ' is not supported: deprecated algorithms [RSA1_5, RSA-OAEP]');
      }
    });
    this.supportedAlgorithms = supportedAlgorithms.slice();
    this.supportedMethods = supportedMethods.slice();
  }
}

export class NonceUse {
  readonly byteLength: number;
  constructor(byteLength: number = 32) {
    if (!Number.isInteger(byteLength) || byteLength < 32) throw new Error('Byte length should be at least 32');
    this.byteLength = byteLength;
  }
}

export class SignedRequestConfiguration {
  readonly supportedAlgorithms: string[];
  readonly supportedRequestUriMethods: SupportedRequestUriMethods;
  readonly multiSignedRequestsClientPrefix: string | null;
  readonly clockSkewMillis: number;
  readonly requestObjectAudienceCheckEnabled: boolean;
  constructor(supportedAlgorithms: string[], clockSkewMillis: number = 15000,
    requestObjectAudienceCheckEnabled: boolean = true,
    supportedRequestUriMethods: SupportedRequestUriMethods = SupportedRequestUriMethods.both(new RequestUriPost()),
    multiSignedRequestsClientPrefix: string | null = null) {
    if (supportedAlgorithms.length === 0) throw new Error('JAR signing algorithms cannot be empty');
    if (clockSkewMillis > 60000) throw new Error('clockSkew must not exceed 60 seconds');
    this.supportedAlgorithms = supportedAlgorithms.slice();
    this.supportedRequestUriMethods = supportedRequestUriMethods;
    this.multiSignedRequestsClientPrefix = multiSignedRequestsClientPrefix;
    this.clockSkewMillis = clockSkewMillis;
    this.requestObjectAudienceCheckEnabled = requestObjectAudienceCheckEnabled;
  }
}

export class RequestUriPost {
  readonly includeWalletMetadata: boolean;
  readonly jarEncryptionRequired: boolean;
  readonly useWalletNonce: NonceUse | null;
  readonly issuer: string | null;
  constructor(includeWalletMetadata: boolean = true, jarEncryptionRequired: boolean = false,
    useWalletNonce: NonceUse | null = new NonceUse(), issuer: string | null = 'https://self-issued.me/v2') {
    if (jarEncryptionRequired && !includeWalletMetadata) throw new Error('Wallet Metadata must be included when JAR encryption is required');
    if (includeWalletMetadata && issuer === null) throw new Error('Issuer must be provided when Wallet Metadata is sent');
    this.includeWalletMetadata = includeWalletMetadata;
    this.jarEncryptionRequired = jarEncryptionRequired;
    this.useWalletNonce = useWalletNonce;
    this.issuer = issuer;
  }
}

export class SupportedRequestUriMethods {
  readonly getSupported: boolean;
  readonly post: RequestUriPost | null;
  private constructor(getSupported: boolean, post: RequestUriPost | null) {
    this.getSupported = getSupported;
    this.post = post;
  }
  static getOnly(): SupportedRequestUriMethods { return new SupportedRequestUriMethods(true, null); }
  static postOnly(post: RequestUriPost): SupportedRequestUriMethods { return new SupportedRequestUriMethods(false, post); }
  static both(post: RequestUriPost): SupportedRequestUriMethods { return new SupportedRequestUriMethods(true, post); }
}

export interface PublicJwk {
  kty: string;
  alg?: string;
  kid?: string;
  use?: string;
  crv?: string;
  x?: string;
  y?: string;
  n?: string;
  e?: string;
}

export class ResponseEncryptionSpecification {
  readonly encryptionAlgorithm: string;
  readonly encryptionMethod: string;
  readonly recipientKey: PublicJwk;
  constructor(encryptionAlgorithm: string, encryptionMethod: string, recipientKey: PublicJwk) {
    if (encryptionAlgorithm !== recipientKey.alg) throw new Error('Failed requirement: encryptionAlgorithm must match recipientKey.alg');
    if (recipientKey.kid === undefined || recipientKey.kid === null || recipientKey.kid.length === 0) throw new Error('Required value was null or empty: recipientKey.kid');
    this.encryptionAlgorithm = encryptionAlgorithm;
    this.encryptionMethod = encryptionMethod;
    this.recipientKey = JSON.parse(JSON.stringify(recipientKey)) as PublicJwk;
  }
}
