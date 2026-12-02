import { ClaimPath } from './ClaimPath.ts';
import { Format, QueryId, ClaimId, TrustedAuthorityType, TrustedAuthority, ClaimSet, ClaimsQuery, DCQLMetaSdJwtVcExtensions, MsoMdocDocType, DCQLMetaMsoMdocExtensions, CredentialQuery, Credentials, CredentialQueryIds, CredentialSetQuery, CredentialSets, DCQL } from './DCQL.ts';

type JsonObject = Record<string, Object | null>;
function text(value: Object | null): string { if (typeof value !== 'string') { throw new Error('Expected a JSON string'); } return value; }
function array(value: Object | null): Object[] { if (!Array.isArray(value)) { throw new Error('Expected a JSON array'); } return value as Object[]; }
export class QuerySerialDescriptor {
  readonly serialName: string;
  readonly elementNames: string[];
  constructor(serialName: string, elementNames: string[]) { this.serialName = serialName; this.elementNames = elementNames; }
  toString(): string { return this.serialName + '(' + this.elementNames.join(', ') + ')'; }
}
// Each codec invokes the real public model's decoder/encoder, including its validation and field omission.
export class QuerySerializer {
  readonly type: string;
  readonly descriptor: QuerySerialDescriptor;
  constructor(type: string, fields: string[] = []) {
    this.type = type; this.descriptor = new QuerySerialDescriptor(type, fields);
  }
  decode(json: Object | null): Object {
    switch (this.type) {
      case 'Format': return new Format(text(json));
      case 'QueryId': return new QueryId(text(json));
      case 'ClaimId': return new ClaimId(text(json));
      case 'TrustedAuthorityType': return new TrustedAuthorityType(text(json));
      case 'MsoMdocDocType': return new MsoMdocDocType(text(json));
      case 'ClaimPath': return ClaimPath.fromJSON(json);
      case 'DCQL': return DCQL.fromJSON(json as Object);
      case 'TrustedAuthority': return TrustedAuthority.fromJSON(json as Object);
      case 'CredentialQuery': return CredentialQuery.fromJSON(json as Object);
      case 'ClaimsQuery': return ClaimsQuery.fromJSON(json as Object);
      case 'CredentialSetQuery': return CredentialSetQuery.fromJSON(json as Object);
      case 'DCQLMetaSdJwtVcExtensions': return DCQLMetaSdJwtVcExtensions.fromJSON(json as Object);
      case 'DCQLMetaMsoMdocExtensions': return DCQLMetaMsoMdocExtensions.fromJSON(json as Object);
      case 'Credentials': return new Credentials(array(json).map((item: Object) => CredentialQuery.fromJSON(item)));
      case 'CredentialSets': return new CredentialSets(array(json).map((item: Object) => CredentialSetQuery.fromJSON(item)));
      case 'ClaimSet': return new ClaimSet(array(json).map((item: Object) => new ClaimId(text(item))));
      case 'CredentialQueryIds': return new CredentialQueryIds(array(json).map((item: Object) => new QueryId(text(item))));
      default: throw new Error('Unknown query serializer ' + this.type);
    }
  }
  encode(value: Object): Object | null {
    switch (this.type) {
      case 'Format': if (value instanceof Format) { return value.value; } break;
      case 'QueryId': if (value instanceof QueryId) { return value.value; } break;
      case 'ClaimId': if (value instanceof ClaimId) { return value.value; } break;
      case 'TrustedAuthorityType': if (value instanceof TrustedAuthorityType) { return value.value; } break;
      case 'MsoMdocDocType': if (value instanceof MsoMdocDocType) { return value.value; } break;
      case 'ClaimPath': if (value instanceof ClaimPath) { return value.toJSON(); } break;
      case 'DCQL': if (value instanceof DCQL) { return value.toJSON(); } break;
      case 'TrustedAuthority': if (value instanceof TrustedAuthority) { return value.toJSON(); } break;
      case 'CredentialQuery': if (value instanceof CredentialQuery) { return value.toJSON(); } break;
      case 'ClaimsQuery': if (value instanceof ClaimsQuery) { return value.toJSON(); } break;
      case 'CredentialSetQuery': if (value instanceof CredentialSetQuery) { return value.toJSON(); } break;
      case 'DCQLMetaSdJwtVcExtensions': if (value instanceof DCQLMetaSdJwtVcExtensions) { return value.toJSON(); } break;
      case 'DCQLMetaMsoMdocExtensions': if (value instanceof DCQLMetaMsoMdocExtensions) { return value.toJSON(); } break;
      case 'Credentials': if (value instanceof Credentials) { return value.value.map((item: CredentialQuery) => item.toJSON()); } break;
      case 'CredentialSets': if (value instanceof CredentialSets) { return value.value.map((item: CredentialSetQuery) => item.toJSON()); } break;
      case 'ClaimSet': if (value instanceof ClaimSet) { return value.value.map((item: ClaimId) => item.value); } break;
      case 'CredentialQueryIds': if (value instanceof CredentialQueryIds) { return value.value.map((item: QueryId) => item.value); } break;
    }
    throw new Error('Serializer ' + this.type + ' received an incompatible actual object');
  }
  roundTrip(json: Object | null): JsonObject {
    const encoded = this.encode(this.decode(json));
    return { encoded: encoded, roundTrip: this.encode(this.decode(encoded)) };
  }
  toString(): string { return this.type + '.serializer()'; }
}
