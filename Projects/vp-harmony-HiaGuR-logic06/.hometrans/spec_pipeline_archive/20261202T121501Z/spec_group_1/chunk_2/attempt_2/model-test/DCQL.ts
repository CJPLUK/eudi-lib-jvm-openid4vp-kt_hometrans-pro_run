// Port of openid4vp/dcql/DCQL.kt; copyright European Commission 2023–2026, Apache-2.0.
import { Claim, ClaimPath } from './ClaimPath.ts';
import { valueEquals, valueHash, valueText, fieldsHash } from './ValueSemantics.ts';

type JsonObject = Record<string, Object | null>;

function requireValue(condition: boolean, message: string): void {
  if (!condition) { throw new Error(message); }
}
function identifier(value: string): string {
  requireValue(value.length > 0, 'Value cannot be be empty');
  requireValue(/^[a-zA-Z0-9_-]+$/.test(value), 'The value must be a non-empty string consisting of alphanumeric, underscore (_) or hyphen (-) characters');
  return value;
}
function required(object: JsonObject, key: string): Object {
  const value = object[key];
  if (value === undefined || value === null) { throw new Error('Field ' + key + ' is required'); }
  return value;
}
function objectValue(value: Object | null): JsonObject {
  requireValue(value !== null && typeof value === 'object' && !Array.isArray(value), 'Expected a JSON object');
  return value as JsonObject;
}
function arrayValue(value: Object): Object[] {
  requireValue(Array.isArray(value), 'Expected a JSON array');
  return value as Object[];
}
function stringValue(value: Object): string {
  requireValue(typeof value === 'string', 'Expected a JSON string');
  return value as string;
}
function optionalBoolean(object: JsonObject, key: string): boolean | null {
  const value = object[key];
  if (value === undefined || value === null) { return null; }
  requireValue(typeof value === 'boolean', 'Expected a boolean for ' + key);
  return value as boolean;
}
function strings(value: Object): string[] { return arrayValue(value).map((v: Object) => stringValue(v)); }
function duplicateFree(values: string[], message: string): void { requireValue(new Set<string>(values).size === values.length, message); }

export class Format {
  equals(other: Object | null): boolean { return other instanceof Format && valueEquals(this.value, other.value); }
  hashCode(): number { return valueHash(this.value); }

  readonly value: string;
  constructor(value: string) { requireValue(value.trim().length > 0, 'Format cannot be blank'); this.value = value; }
  static get MsoMdoc(): Format { return new Format('mso_mdoc'); }
  static get SdJwtVc(): Format { return new Format('dc+sd-jwt'); }
  static get W3CJwtVcJson(): Format { return new Format('jwt_vc_json'); }
  toString(): string { return this.value; }
}
export class QueryId {
  equals(other: Object | null): boolean { return other instanceof QueryId && valueEquals(this.value, other.value); }
  hashCode(): number { return valueHash(this.value); }

  readonly value: string;
  constructor(value: string) { this.value = identifier(value); }
  toString(): string { return this.value; }
}
export class ClaimId {
  equals(other: Object | null): boolean { return other instanceof ClaimId && valueEquals(this.value, other.value); }
  hashCode(): number { return valueHash(this.value); }

  readonly value: string;
  constructor(value: string) { this.value = identifier(value); }
  toString(): string { return this.value; }
}
export class TrustedAuthorityType {
  equals(other: Object | null): boolean { return other instanceof TrustedAuthorityType && valueEquals(this.value, other.value); }
  hashCode(): number { return valueHash(this.value); }

  readonly value: string;
  constructor(value: string) { requireValue(value.trim().length > 0, 'TrustedAuthorityType cannot be blank'); this.value = value; }
  static get AuthorityKeyIdentifier(): TrustedAuthorityType { return new TrustedAuthorityType('aki'); }
  static get TrustedList(): TrustedAuthorityType { return new TrustedAuthorityType('etsi_tl'); }
  static get OpenIdFederation(): TrustedAuthorityType { return new TrustedAuthorityType('openid_federation'); }
  toString(): string { return this.value; }
}
export class TrustedAuthority {
  equals(other: Object | null): boolean { return other instanceof TrustedAuthority && valueEquals(this.type, other.type) && valueEquals(this.values, other.values); }
  hashCode(): number { return fieldsHash([this.type, this.values]); }
  toString(): string { return 'TrustedAuthority(' + 'type=' + valueText(this.type) + ', ' + 'values=' + valueText(this.values) + ')'; }

  readonly type: TrustedAuthorityType;
  readonly values: string[];
  constructor(type: TrustedAuthorityType, values: string[]) {
    requireValue(values.length > 0, 'values cannot be empty');
    requireValue(values.every((v: string) => v.trim().length > 0), 'values cannot contain blank values');
    this.type = type; this.values = values.slice();
  }
  static authorityKeyIdentifiers(values: string[]): TrustedAuthority { return new TrustedAuthority(TrustedAuthorityType.AuthorityKeyIdentifier, values); }
  static trustedLists(values: string[]): TrustedAuthority { return new TrustedAuthority(TrustedAuthorityType.TrustedList, values); }
  static federatedEntities(values: string[]): TrustedAuthority { return new TrustedAuthority(TrustedAuthorityType.OpenIdFederation, values); }
  toJSON(): JsonObject { return { type: this.type.value, values: this.values }; }
  static fromJSON(value: Object): TrustedAuthority {
    const object = objectValue(value);
    return new TrustedAuthority(new TrustedAuthorityType(stringValue(required(object, 'type'))), strings(required(object, 'values')));
  }
}
export class ClaimSet {
  equals(other: Object | null): boolean { return other instanceof ClaimSet && valueEquals(this.value, other.value); }
  hashCode(): number { return valueHash(this.value); }

  readonly value: ClaimId[];
  constructor(value: ClaimId[]) {
    requireValue(value.length > 0, 'Each element of claim_sets cannot be empty');
    duplicateFree(value.map((v: ClaimId) => v.value), 'Within a ClaimSet, the same claim id MUST NOT be present more than once');
    this.value = value.slice();
  }
  ensureKnownClaimIds(ids: ClaimId[]): void {
    requireValue(this.value.every((v: ClaimId) => ids.some((id: ClaimId) => id.value === v.value)), 'Unknown claim ids');
  }
  toString(): string { return '[' + this.value.map((v: ClaimId) => v.value).join(', ') + ']'; }
}
export class ClaimsQuery {
  equals(other: Object | null): boolean { return other instanceof ClaimsQuery && valueEquals(this.id, other.id) && valueEquals(this.path, other.path) && valueEquals(this.values, other.values) && valueEquals(this.intentToRetain, other.intentToRetain); }
  hashCode(): number { return fieldsHash([this.id, this.path, this.values, this.intentToRetain]); }
  toString(): string { return 'ClaimsQuery(' + 'id=' + valueText(this.id) + ', ' + 'path=' + valueText(this.path) + ', ' + 'values=' + valueText(this.values) + ', ' + 'intentToRetain=' + valueText(this.intentToRetain) + ')'; }

  readonly id: ClaimId | null;
  readonly path: ClaimPath;
  readonly values: (string | number | boolean)[] | null;
  readonly intentToRetain: boolean | null;
  constructor(id: ClaimId | null, path: ClaimPath, values: (string | number | boolean)[] | null = null, intentToRetain: boolean | null = null) {
    if (values !== null) {
      const invalid: number[] = [];
      values.forEach((v: string | number | boolean, index: number) => {
        if (v === null || !['string', 'number', 'boolean'].includes(typeof v)) { invalid.push(index); }
      });
      requireValue(invalid.length === 0, 'values should contain only primitive, non-null, elements. Violations at [' + invalid.join(', ') + ']');
    }
    this.id = id; this.path = path; this.values = values === null ? null : values.slice(); this.intentToRetain = intentToRetain;
  }
  static sdJwtVc(id: ClaimId | null, path: ClaimPath, values: (string | number | boolean)[] | null = null): ClaimsQuery {
    return new ClaimsQuery(id, path, values);
  }
  static mdoc(id: ClaimId | null, path: ClaimPath, values: (string | number | boolean)[] | null = null, intentToRetain: boolean | null = null): ClaimsQuery {
    const result = new ClaimsQuery(id, path, values, intentToRetain); ClaimsQuery.ensureMsoMdoc(result); return result;
  }
  static mdocNamed(id: ClaimId | null, namespace: string, claimName: string, values: (string | number | boolean)[] | null = null, intentToRetain: boolean | null = null): ClaimsQuery {
    return ClaimsQuery.mdoc(id, ClaimPath.claim(namespace).claim(claimName), values, intentToRetain);
  }
  static ensureMsoMdoc(query: ClaimsQuery): void {
    requireValue(query.path.value.length === 2, 'ClaimPaths for MSO MDoc based formats must have exactly two elements');
    requireValue(query.path.value.every((element) => element instanceof Claim), 'ClaimPaths for MSO MDoc based formats must contain only Claim ClaimPathElements');
  }
  static ensureNotMsoMdoc(query: ClaimsQuery): void {
    requireValue(query.intentToRetain === null, "'intent_to_retain' can be used only with MSO MDoc based formats");
  }
  toJSON(): JsonObject {
    const result: JsonObject = { path: this.path.toJSON() };
    if (this.id !== null) { result['id'] = this.id.value; }
    if (this.values !== null) { result['values'] = this.values; }
    if (this.intentToRetain !== null) { result['intent_to_retain'] = this.intentToRetain; }
    return result;
  }
  static fromJSON(value: Object): ClaimsQuery {
    const object = objectValue(value); const id = object['id']; const values = object['values'];
    return new ClaimsQuery(id === undefined || id === null ? null : new ClaimId(stringValue(id)), ClaimPath.fromJSON(required(object, 'path')), values === undefined || values === null ? null : arrayValue(values) as (string | number | boolean)[], optionalBoolean(object, 'intent_to_retain'));
  }
}
export class DCQLMetaSdJwtVcExtensions {
  equals(other: Object | null): boolean { return other instanceof DCQLMetaSdJwtVcExtensions && valueEquals(this.vctValues, other.vctValues); }
  hashCode(): number { return fieldsHash([this.vctValues]); }
  toString(): string { return 'DCQLMetaSdJwtVcExtensions(' + 'vctValues=' + valueText(this.vctValues) + ')'; }

  readonly vctValues: string[];
  constructor(vctValues: string[]) {
    requireValue(vctValues.length > 0, 'vct_values cannot be empty');
    requireValue(vctValues.every((v: string) => v.trim().length > 0), 'vct_values cannot contain blank values');
    this.vctValues = vctValues.slice();
  }
  toJSON(): JsonObject { return { vct_values: this.vctValues }; }
  static fromJSON(value: Object): DCQLMetaSdJwtVcExtensions { return new DCQLMetaSdJwtVcExtensions(strings(required(objectValue(value), 'vct_values'))); }
}
export class MsoMdocDocType {
  equals(other: Object | null): boolean { return other instanceof MsoMdocDocType && valueEquals(this.value, other.value); }
  hashCode(): number { return valueHash(this.value); }

  readonly value: string;
  constructor(value: string) { requireValue(value.trim().length > 0, "Doctype can't be blank"); this.value = value; }
  toString(): string { return this.value; }
}
export class DCQLMetaMsoMdocExtensions {
  equals(other: Object | null): boolean { return other instanceof DCQLMetaMsoMdocExtensions && valueEquals(this.doctypeValue, other.doctypeValue); }
  hashCode(): number { return fieldsHash([this.doctypeValue]); }
  toString(): string { return 'DCQLMetaMsoMdocExtensions(' + 'doctypeValue=' + valueText(this.doctypeValue) + ')'; }

  readonly doctypeValue: MsoMdocDocType;
  constructor(doctypeValue: MsoMdocDocType) { this.doctypeValue = doctypeValue; }
  toJSON(): JsonObject { return { doctype_value: this.doctypeValue.value }; }
  static fromJSON(value: Object): DCQLMetaMsoMdocExtensions { return new DCQLMetaMsoMdocExtensions(new MsoMdocDocType(stringValue(required(objectValue(value), 'doctype_value')))); }
}
export class CredentialQuery {
  equals(other: Object | null): boolean { return other instanceof CredentialQuery && valueEquals(this.id, other.id) && valueEquals(this.format, other.format) && valueEquals(this.meta, other.meta) && valueEquals(this.multiple, other.multiple) && valueEquals(this.trustedAuthorities, other.trustedAuthorities) && valueEquals(this.requireCryptographicHolderBinding, other.requireCryptographicHolderBinding) && valueEquals(this.claims, other.claims) && valueEquals(this.claimSets, other.claimSets); }
  hashCode(): number { return fieldsHash([this.id, this.format, this.meta, this.multiple, this.trustedAuthorities, this.requireCryptographicHolderBinding, this.claims, this.claimSets]); }
  toString(): string { return 'CredentialQuery(' + 'id=' + valueText(this.id) + ', ' + 'format=' + valueText(this.format) + ', ' + 'meta=' + valueText(this.meta) + ', ' + 'multiple=' + valueText(this.multiple) + ', ' + 'trustedAuthorities=' + valueText(this.trustedAuthorities) + ', ' + 'requireCryptographicHolderBinding=' + valueText(this.requireCryptographicHolderBinding) + ', ' + 'claims=' + valueText(this.claims) + ', ' + 'claimSets=' + valueText(this.claimSets) + ')'; }

  readonly id: QueryId;
  readonly format: Format;
  readonly meta: JsonObject;
  readonly multiple: boolean | null;
  readonly trustedAuthorities: TrustedAuthority[] | null;
  readonly requireCryptographicHolderBinding: boolean | null;
  readonly claims: ClaimsQuery[] | null;
  readonly claimSets: ClaimSet[] | null;
  constructor(id: QueryId, format: Format, meta: JsonObject, multiple: boolean | null = null, trustedAuthorities: TrustedAuthority[] | null = null, requireCryptographicHolderBinding: boolean | null = null, claims: ClaimsQuery[] | null = null, claimSets: ClaimSet[] | null = null) {
    if (claims !== null) {
      requireValue(claims.length > 0, 'At least one claim must be defined');
      const ids: ClaimId[] = [];
      claims.forEach((claim: ClaimsQuery) => { if (claim.id !== null) { ids.push(claim.id); } });
      duplicateFree(ids.map((v: ClaimId) => v.value), 'Within a CredentialQuery, the same id of claims MUST NOT be present more than once');
      claims.forEach((claim: ClaimsQuery) => {
        if (format.value === 'mso_mdoc') { ClaimsQuery.ensureMsoMdoc(claim); } else { ClaimsQuery.ensureNotMsoMdoc(claim); }
      });
      if (claimSets !== null) {
        requireValue(claimSets.length > 0, 'claim_sets cannot be empty');
        requireValue(ids.length === claims.length, 'Each claim must have an id when claim_sets is present');
        claimSets.forEach((set: ClaimSet) => set.ensureKnownClaimIds(ids));
      }
    } else { requireValue(claimSets === null, 'Cannot provide claim_sets without claims'); }
    if (trustedAuthorities !== null) { requireValue(trustedAuthorities.length > 0, 'trusted_authorities cannot be empty'); }
    this.id = id; this.format = format; this.meta = meta; this.multiple = multiple;
    this.trustedAuthorities = trustedAuthorities; this.requireCryptographicHolderBinding = requireCryptographicHolderBinding;
    this.claims = claims; this.claimSets = claimSets;
  }
  get multipleOrDefault(): boolean { return this.multiple ?? false; }
  get requireCryptographicHolderBindingOrDefault(): boolean { return this.requireCryptographicHolderBinding ?? true; }
  get metaMsoMdoc(): DCQLMetaMsoMdocExtensions { return DCQLMetaMsoMdocExtensions.fromJSON(this.meta); }
  get metaSdJwtVc(): DCQLMetaSdJwtVcExtensions { return DCQLMetaSdJwtVcExtensions.fromJSON(this.meta); }
  static sdJwtVc(id: QueryId, meta: DCQLMetaSdJwtVcExtensions, multiple: boolean | null = null, trustedAuthorities: TrustedAuthority[] | null = null, binding: boolean | null = null, claims: ClaimsQuery[] | null = null, claimSets: ClaimSet[] | null = null): CredentialQuery {
    return new CredentialQuery(id, Format.SdJwtVc, meta.toJSON(), multiple, trustedAuthorities, binding, claims, claimSets);
  }
  static mdoc(id: QueryId, meta: DCQLMetaMsoMdocExtensions, multiple: boolean | null = null, trustedAuthorities: TrustedAuthority[] | null = null, binding: boolean | null = null, claims: ClaimsQuery[] | null = null, claimSets: ClaimSet[] | null = null): CredentialQuery {
    return new CredentialQuery(id, Format.MsoMdoc, meta.toJSON(), multiple, trustedAuthorities, binding, claims, claimSets);
  }
  toJSON(): JsonObject {
    const result: JsonObject = { id: this.id.value, format: this.format.value, meta: this.meta };
    if (this.multiple !== null) { result['multiple'] = this.multiple; }
    if (this.trustedAuthorities !== null) { result['trusted_authorities'] = this.trustedAuthorities.map((v: TrustedAuthority) => v.toJSON()); }
    if (this.requireCryptographicHolderBinding !== null) { result['require_cryptographic_holder_binding'] = this.requireCryptographicHolderBinding; }
    if (this.claims !== null) { result['claims'] = this.claims.map((v: ClaimsQuery) => v.toJSON()); }
    if (this.claimSets !== null) { result['claim_sets'] = this.claimSets.map((v: ClaimSet) => v.value.map((id: ClaimId) => id.value)); }
    return result;
  }
  static fromJSON(value: Object): CredentialQuery {
    const object = objectValue(value); const authority = object['trusted_authorities']; const claims = object['claims']; const claimSets = object['claim_sets'];
    return new CredentialQuery(new QueryId(stringValue(required(object, 'id'))), new Format(stringValue(required(object, 'format'))), objectValue(required(object, 'meta')), optionalBoolean(object, 'multiple'), authority === undefined || authority === null ? null : arrayValue(authority).map((v: Object) => TrustedAuthority.fromJSON(v)), optionalBoolean(object, 'require_cryptographic_holder_binding'), claims === undefined || claims === null ? null : arrayValue(claims).map((v: Object) => ClaimsQuery.fromJSON(v)), claimSets === undefined || claimSets === null ? null : arrayValue(claimSets).map((v: Object) => new ClaimSet(strings(v).map((id: string) => new ClaimId(id)))));
  }
}
export class Credentials {
  equals(other: Object | null): boolean { return other instanceof Credentials && valueEquals(this.value, other.value); }
  hashCode(): number { return valueHash(this.value); }

  readonly value: CredentialQuery[];
  constructor(value: CredentialQuery[]) {
    requireValue(value.length > 0, 'credentials cannot be empty');
    duplicateFree(value.map((v: CredentialQuery) => v.id.value), 'Within the Authorization Request, the same credential query id MUST NOT be present more than once');
    this.value = value.slice();
  }
  get ids(): QueryId[] { return this.value.map((v: CredentialQuery) => v.id); }
  toString(): string { return '[' + this.value.map((v: CredentialQuery) => valueText(v)).join(', ') + ']'; }
}
export class CredentialQueryIds {
  equals(other: Object | null): boolean { return other instanceof CredentialQueryIds && valueEquals(this.value, other.value); }
  hashCode(): number { return valueHash(this.value); }

  readonly value: QueryId[];
  constructor(value: QueryId[]) {
    requireValue(value.length > 0, 'options elements cannot be empty');
    duplicateFree(value.map((v: QueryId) => v.value), 'Within a CredentialSet, the same credential query id MUST NOT be present more than once');
    this.value = value.slice();
  }
  unknownIds(credentials: Credentials): QueryId[] { return this.value.filter((v: QueryId) => !credentials.ids.some((id: QueryId) => id.value === v.value)); }
  toString(): string { return '[' + this.value.map((v: QueryId) => v.value).join(', ') + ']'; }
}
export class CredentialSetQuery {
  equals(other: Object | null): boolean { return other instanceof CredentialSetQuery && valueEquals(this.options, other.options) && valueEquals(this.required, other.required); }
  hashCode(): number { return fieldsHash([this.options, this.required]); }
  toString(): string { return 'CredentialSetQuery(' + 'options=' + valueText(this.options) + ', ' + 'required=' + valueText(this.required) + ')'; }

  readonly options: CredentialQueryIds[];
  readonly required: boolean | null;
  constructor(options: CredentialQueryIds[], required: boolean | null = null) {
    requireValue(options.length > 0, 'options cannot be empty');
    const invalid: number[] = [];
    options.forEach((v: CredentialQueryIds, index: number) => { if (v.value.length === 0) { invalid.push(index); } });
    requireValue(invalid.length === 0, 'options must contain non-empty arrays. Violations at [' + invalid.join(', ') + ']');
    this.options = options.slice(); this.required = required;
  }
  get requiredOrDefault(): boolean { return this.required ?? true; }
  toJSON(): JsonObject {
    const result: JsonObject = { options: this.options.map((option: CredentialQueryIds) => option.value.map((id: QueryId) => id.value)) };
    if (this.required !== null) { result['required'] = this.required; }
    return result;
  }
  static fromJSON(value: Object): CredentialSetQuery {
    const object = objectValue(value);
    return new CredentialSetQuery(arrayValue(required(object, 'options')).map((v: Object) => new CredentialQueryIds(strings(v).map((id: string) => new QueryId(id)))), optionalBoolean(object, 'required'));
  }
}
export class CredentialSets {
  equals(other: Object | null): boolean { return other instanceof CredentialSets && valueEquals(this.value, other.value); }
  hashCode(): number { return valueHash(this.value); }

  readonly value: CredentialSetQuery[];
  constructor(value: CredentialSetQuery[]) {
    requireValue(value.length > 0, 'credential_sets cannot be empty, if provided'); this.value = value.slice();
  }
  ensureKnownIds(credentials: Credentials): CredentialSets {
    let violations = '';
    this.value.forEach((set: CredentialSetQuery, index: number) => {
      let options = '';
      set.options.forEach((option: CredentialQueryIds, optionIndex: number) => {
        const unknown = option.unknownIds(credentials);
        if (unknown.length > 0) { options += '[' + optionIndex.toString() + ']:\n  Unknown credential query ids: [' + unknown.map((id: QueryId) => id.value).join(', ') + ']\n'; }
      });
      if (options.length > 0) { violations += '[' + index.toString() + ']:\n' + options; }
    });
    requireValue(violations.length === 0, 'The following credential set queries have invalid options:\n' + violations);
    return this;
  }
  toString(): string { return '[' + this.value.map((v: CredentialSetQuery) => valueText(v)).join(', ') + ']'; }
}
export class DCQL {
  equals(other: Object | null): boolean { return other instanceof DCQL && valueEquals(this.credentials, other.credentials) && valueEquals(this.credentialSets, other.credentialSets); }
  hashCode(): number { return fieldsHash([this.credentials, this.credentialSets]); }
  toString(): string { return 'DCQL(' + 'credentials=' + valueText(this.credentials) + ', ' + 'credentialSets=' + valueText(this.credentialSets) + ')'; }

  readonly credentials: Credentials;
  readonly credentialSets: CredentialSets | null;
  constructor(credentials: Credentials, credentialSets: CredentialSets | null = null) {
    if (credentialSets !== null) { credentialSets.ensureKnownIds(credentials); }
    this.credentials = credentials; this.credentialSets = credentialSets;
  }
  toJSON(): JsonObject {
    const result: JsonObject = { credentials: this.credentials.value.map((v: CredentialQuery) => v.toJSON()) };
    if (this.credentialSets !== null) { result['credential_sets'] = this.credentialSets.value.map((v: CredentialSetQuery) => v.toJSON()); }
    return result;
  }
  static fromJSON(value: Object): DCQL {
    const object = objectValue(value); const sets = object['credential_sets'];
    return new DCQL(new Credentials(arrayValue(required(object, 'credentials')).map((v: Object) => CredentialQuery.fromJSON(v))), sets === undefined || sets === null ? null : new CredentialSets(arrayValue(sets).map((v: Object) => CredentialSetQuery.fromJSON(v))));
  }
}
