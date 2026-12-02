import { ClaimPath, ClaimPathPart } from './ClaimPath';

export interface DcqlClaimsJson {
  id?: string;
  path: ClaimPathPart[];
  values?: Object[];
  intent_to_retain?: boolean;
}
export interface DcqlAuthorityJson { type: string; values: string[]; }
export interface DcqlCredentialJson {
  id: string;
  format: string;
  meta: Record<string, Object>;
  multiple?: boolean;
  trusted_authorities?: DcqlAuthorityJson[];
  require_cryptographic_holder_binding?: boolean;
  claims?: DcqlClaimsJson[];
  claim_sets?: string[][];
}
export interface DcqlSetJson { options: string[][]; required?: boolean; }
export interface DcqlJson { credentials: DcqlCredentialJson[]; credential_sets?: DcqlSetJson[]; }

function requireThat(value: boolean, message: string): void { if (!value) throw new Error(message); }
function identifier(value: string): string {
  requireThat(typeof value === 'string' && value.length > 0, 'Value cannot be be empty');
  requireThat(/^[a-zA-Z0-9_-]+$/.test(value),
    'The value must be a non-empty string consisting of alphanumeric, underscore (_) or hyphen (-) characters');
  return value;
}
function keys(value: Object, allowed: string[], strict: boolean): void {
  requireThat(value !== null && typeof value === 'object' && !Array.isArray(value), 'Expected a JSON object');
  if (strict) Object.keys(value).forEach((key: string): void => {
    requireThat(allowed.includes(key), "Encountered an unknown key '" + key + "'");
  });
}
function unique(values: string[], message: string): void { requireThat(new Set<string>(values).size === values.length, message); }

export class DcqlClaim {
  readonly id: string | undefined;
  readonly path: ClaimPath;
  readonly values: Object[] | undefined;
  readonly intentToRetain: boolean | undefined;
  constructor(json: DcqlClaimsJson, strict: boolean = false) {
    keys(json, ['id', 'path', 'values', 'intent_to_retain'], strict);
    this.id = json.id === undefined || json.id === null ? undefined : identifier(json.id);
    requireThat(Array.isArray(json.path), 'path must be an array');
    this.path = new ClaimPath(json.path);
    this.values = json.values === undefined || json.values === null ? undefined : json.values.slice();
    if (this.values !== undefined) {
      requireThat(Array.isArray(this.values), 'values must be an array');
      const invalid: number[] = [];
      this.values.forEach((value: Object, i: number): void => {
        if (value === null || !['string', 'boolean', 'number'].includes(typeof value)) invalid.push(i);
      });
      requireThat(invalid.length === 0, 'values should contain only primitive, non-null, elements. Violations at [' + invalid.join(', ') + ']');
    }
    this.intentToRetain = json.intent_to_retain ?? undefined;
    requireThat(this.intentToRetain === undefined || typeof this.intentToRetain === 'boolean', 'intent_to_retain must be boolean');
  }
  toJSON(): DcqlClaimsJson {
    const result: DcqlClaimsJson = { path: this.path.toJSON() };
    if (this.id !== undefined) result.id = this.id;
    if (this.values !== undefined) result.values = this.values.slice();
    if (this.intentToRetain !== undefined) result.intent_to_retain = this.intentToRetain;
    return result;
  }
}

export class DcqlCredential {
  readonly id: string;
  readonly format: string;
  readonly meta: Record<string, Object>;
  readonly multiple: boolean | undefined;
  readonly trustedAuthorities: DcqlAuthorityJson[] | undefined;
  readonly requireCryptographicHolderBinding: boolean | undefined;
  readonly claims: DcqlClaim[] | undefined;
  readonly claimSets: string[][] | undefined;
  constructor(json: DcqlCredentialJson, strict: boolean = false) {
    keys(json, ['id', 'format', 'meta', 'multiple', 'trusted_authorities', 'require_cryptographic_holder_binding', 'claims', 'claim_sets'], strict);
    this.id = identifier(json.id);
    requireThat(typeof json.format === 'string' && json.format.trim().length > 0, 'Format cannot be blank');
    this.format = json.format;
    requireThat(json.meta !== null && typeof json.meta === 'object' && !Array.isArray(json.meta), 'meta must be an object');
    this.meta = JSON.parse(JSON.stringify(json.meta)) as Record<string, Object>;
    this.multiple = json.multiple ?? undefined;
    this.requireCryptographicHolderBinding = json.require_cryptographic_holder_binding ?? undefined;
    requireThat(this.multiple === undefined || typeof this.multiple === 'boolean', 'multiple must be boolean');
    requireThat(this.requireCryptographicHolderBinding === undefined || typeof this.requireCryptographicHolderBinding === 'boolean',
      'require_cryptographic_holder_binding must be boolean');
    this.trustedAuthorities = json.trusted_authorities ?? undefined;
    if (this.trustedAuthorities !== undefined) {
      requireThat(Array.isArray(this.trustedAuthorities) && this.trustedAuthorities.length > 0, 'trusted_authorities cannot be empty');
      this.trustedAuthorities.forEach((authority: DcqlAuthorityJson): void => {
        keys(authority, ['type', 'values'], strict);
        requireThat(typeof authority.type === 'string' && authority.type.trim().length > 0, 'TrustedAuthorityType cannot be blank');
        requireThat(Array.isArray(authority.values) && authority.values.length > 0, 'values cannot be empty');
        requireThat(authority.values.every((v: string): boolean => typeof v === 'string' && v.trim().length > 0), 'values cannot contain blank values');
      });
    }
    this.claims = json.claims === undefined || json.claims === null ? undefined : json.claims.map((claim: DcqlClaimsJson): DcqlClaim => new DcqlClaim(claim, strict));
    this.claimSets = json.claim_sets === undefined || json.claim_sets === null ? undefined : json.claim_sets.map((ids: string[]): string[] => ids.slice());
    if (this.claims === undefined) {
      requireThat(this.claimSets === undefined, 'Cannot provide claim_sets without claims');
    } else {
      requireThat(this.claims.length > 0, 'At least one claim must be defined');
      const ids = this.claims.map((c: DcqlClaim): string => c.id ?? '').filter((id: string): boolean => id.length > 0);
      unique(ids, 'Within a CredentialQuery, the same id of claims MUST NOT be present more than once');
      this.claims.forEach((claim: DcqlClaim): void => {
        if (this.format === 'mso_mdoc') {
          requireThat(claim.path.value.length === 2, 'ClaimPaths for MSO MDoc based formats must have exactly two elements');
          requireThat(claim.path.value.every((part: ClaimPathPart): boolean => typeof part === 'string'),
            'ClaimPaths for MSO MDoc based formats must contain only Claim ClaimPathElements');
        } else requireThat(claim.intentToRetain === undefined, "'intent_to_retain' can be used only with MSO MDoc based formats");
      });
      if (this.claimSets !== undefined) {
        requireThat(Array.isArray(this.claimSets) && this.claimSets.length > 0, 'claim_sets cannot be empty');
        requireThat(ids.length === this.claims.length, 'Each claim must have an id when claim_sets is present');
        this.claimSets.forEach((set: string[]): void => {
          requireThat(Array.isArray(set) && set.length > 0, 'Each element of claim_sets cannot be empty');
          unique(set, 'Within a ClaimSet, the same claim id MUST NOT be present more than once');
          requireThat(set.every((id: string): boolean => ids.includes(identifier(id))), 'Unknown claim ids');
        });
      }
    }
  }
  get multipleOrDefault(): boolean { return this.multiple ?? false; }
  get requireCryptographicHolderBindingOrDefault(): boolean { return this.requireCryptographicHolderBinding ?? true; }
  toJSON(): DcqlCredentialJson {
    const result: DcqlCredentialJson = { id: this.id, format: this.format, meta: this.meta };
    if (this.multiple !== undefined) result.multiple = this.multiple;
    if (this.requireCryptographicHolderBinding !== undefined) result.require_cryptographic_holder_binding = this.requireCryptographicHolderBinding;
    if (this.trustedAuthorities !== undefined) result.trusted_authorities = this.trustedAuthorities;
    if (this.claims !== undefined) result.claims = this.claims.map((claim: DcqlClaim): DcqlClaimsJson => claim.toJSON());
    if (this.claimSets !== undefined) result.claim_sets = this.claimSets.map((ids: string[]): string[] => ids.slice());
    return result;
  }
}

export class DcqlCredentialSet {
  readonly options: string[][];
  readonly required: boolean | undefined;
  constructor(json: DcqlSetJson, strict: boolean = false) {
    keys(json, ['options', 'required'], strict);
    requireThat(Array.isArray(json.options) && json.options.length > 0, 'options cannot be empty');
    this.options = json.options.map((option: string[]): string[] => option.slice());
    this.required = json.required ?? undefined;
    requireThat(this.required === undefined || typeof this.required === 'boolean', 'required must be boolean');
    this.options.forEach((option: string[]): void => {
      requireThat(Array.isArray(option) && option.length > 0, 'options elements cannot be empty');
      option.forEach((id: string): void => { identifier(id); });
      unique(option, 'Within a CredentialSet, the same credential query id MUST NOT be present more than once');
    });
  }
  get requiredOrDefault(): boolean { return this.required ?? true; }
  toJSON(): DcqlSetJson {
    const result: DcqlSetJson = { options: this.options.map((ids: string[]): string[] => ids.slice()) };
    if (this.required !== undefined) result.required = this.required;
    return result;
  }
}

export class Dcql {
  readonly credentials: DcqlCredential[];
  readonly credentialSets: DcqlCredentialSet[] | undefined;
  constructor(json: DcqlJson, strict: boolean = false) {
    keys(json, ['credentials', 'credential_sets'], strict);
    requireThat(Array.isArray(json.credentials) && json.credentials.length > 0, 'credentials cannot be empty');
    this.credentials = json.credentials.map((c: DcqlCredentialJson): DcqlCredential => new DcqlCredential(c, strict));
    const ids = this.credentials.map((c: DcqlCredential): string => c.id);
    unique(ids, 'Within the Authorization Request, the same credential query id MUST NOT be present more than once');
    this.credentialSets = json.credential_sets === undefined || json.credential_sets === null ? undefined : json.credential_sets.map((set: DcqlSetJson): DcqlCredentialSet => new DcqlCredentialSet(set, strict));
    if (this.credentialSets !== undefined) {
      requireThat(this.credentialSets.length > 0, 'credential_sets cannot be empty, if provided');
      const violations: string[] = [];
      this.credentialSets.forEach((set: DcqlCredentialSet, setIndex: number): void => {
        set.options.forEach((option: string[], optionIndex: number): void => {
          const unknown = option.filter((id: string): boolean => !ids.includes(id));
          if (unknown.length > 0) violations.push('[' + setIndex + ']:\n[' + optionIndex + ']:\n  Unknown credential query ids: [' + unknown.join(', ') + ']');
        });
      });
      requireThat(violations.length === 0, 'The following credential set queries have invalid options:\n' + violations.join('\n'));
    }
  }
  toJSON(): DcqlJson {
    const json: DcqlJson = { credentials: this.credentials.map((credential: DcqlCredential): DcqlCredentialJson => credential.toJSON()) };
    if (this.credentialSets !== undefined) json.credential_sets = this.credentialSets.map((set: DcqlCredentialSet): DcqlSetJson => set.toJSON());
    return json;
  }
  static parse(json: string, strict: boolean = false): Dcql { return new Dcql(JSON.parse(json) as DcqlJson, strict); }
  encode(): string { return JSON.stringify(this.toJSON()); }
  static roundTrip(json: string): string {
    const decoded = Dcql.parse(json, true);
    const encoded = decoded.toJSON();
    const again = Dcql.parse(JSON.stringify(encoded), true);
    return JSON.stringify({ encoded: encoded, roundTrip: again.toJSON() }, null, 4);
  }
}
