import { Base64Url } from 'runtimeservices';
import { Dcql, DcqlCredential } from '../queries/Dcql';

export interface TransactionJson {
  type: string;
  credential_ids: string[];
  transaction_data_hashes_alg?: string[];
}

export class TransactionData {
  readonly value: string;
  readonly json: Record<string, Object>;
  readonly type: string;
  readonly credentialIds: string[];
  readonly format: string;
  readonly hashAlgorithms: string[] | null;

  private constructor(value: string, format: string) {
    this.value = value;
    const parsed = JSON.parse(Base64Url.text(value)) as Record<string, Object>;
    if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('Transaction Data must be a JSON object');
    const typed = parsed as TransactionJson;
    if (typeof typed.type !== 'string' || typed.type.trim().length === 0) throw new Error('TransactionDataType cannot be blank');
    if (!Array.isArray(typed.credential_ids) || typed.credential_ids.length === 0) {
      throw new Error("Transaction Data 'credential_ids' must not be empty'");
    }
    typed.credential_ids.forEach((id: string): void => {
      if (typeof id !== 'string' || !/^[a-zA-Z0-9_-]+$/.test(id)) throw new Error('Invalid Transaction Data credential_ids');
    });
    this.json = parsed;
    this.type = typed.type;
    this.credentialIds = typed.credential_ids.slice();
    this.format = format;
    this.hashAlgorithms = format === 'dc+sd-jwt' ? typed.transaction_data_hashes_alg ?? null : null;
    if (this.hashAlgorithms !== null) {
      if (!Array.isArray(this.hashAlgorithms) || this.hashAlgorithms.length === 0) {
        throw new Error("Transaction Data 'transaction_data_hashes_alg' must not be empty");
      }
      this.hashAlgorithms.forEach((name: string): void => {
        if (typeof name !== 'string' || name.trim().length === 0) throw new Error('HashAlgorithm cannot be blank');
      });
    }
  }
  get hashAlgorithmsOrDefault(): string[] { return this.hashAlgorithms?.slice() ?? ['sha-256']; }
  static parse(value: string, query: Dcql): TransactionData {
    // Decode once before selecting a format, then constructor validates the selected representation.
    const json = JSON.parse(Base64Url.text(value)) as TransactionJson;
    if (!Array.isArray(json.credential_ids)) throw new Error("Invalid Transaction Data 'credential_ids'");
    const unknown = json.credential_ids.filter((id: string): boolean =>
      !query.credentials.some((credential: DcqlCredential): boolean => credential.id === id));
    if (unknown.length > 0) throw new Error("Invalid Transaction Data 'credential_ids': '[" + json.credential_ids.join(', ') + "]'");
    const formats = new Set<string>(query.credentials.filter((credential: DcqlCredential): boolean =>
      json.credential_ids.includes(credential.id)).map((credential: DcqlCredential): string => credential.format));
    if (formats.size !== 1) throw new Error('Transaction Data must refer to Credentials that use the same Format');
    const format = Array.from(formats)[0];
    if (format !== 'dc+sd-jwt' && format !== 'mso_mdoc') throw new Error("Unsupported Transaction Data Format '" + format + "'");
    return new TransactionData(value, format);
  }
  static sdJwtVc(type: string, credentialIds: string[], hashAlgorithms: string[] | null = null,
    builder: Record<string, Object> = {}): TransactionData {
    const json = JSON.parse(JSON.stringify(builder)) as Record<string, Object>;
    json['type'] = type;
    json['credential_ids'] = credentialIds;
    if (hashAlgorithms !== null && hashAlgorithms.length > 0) json['transaction_data_hashes_alg'] = hashAlgorithms;
    return new TransactionData(Base64Url.fromText(JSON.stringify(json)), 'dc+sd-jwt');
  }
  static msoMdoc(type: string, credentialIds: string[], builder: Record<string, Object> = {}): TransactionData {
    const json = JSON.parse(JSON.stringify(builder)) as Record<string, Object>;
    json['type'] = type;
    json['credential_ids'] = credentialIds;
    return new TransactionData(Base64Url.fromText(JSON.stringify(json)), 'mso_mdoc');
  }
  toString(): string { return this.value; }
}
