import { Dcql, DcqlJson } from './Dcql';

export class DcqlSerializer {
  decode(json: Object): Dcql {
    return new Dcql(json as DcqlJson, true);
  }
  encode(query: Dcql): DcqlJson { return query.toJSON(); }
  roundTrip(input: Object): string {
    const value = this.decode(input);
    const encoded = this.encode(value);
    const decodedAgain = this.decode(JSON.parse(JSON.stringify(encoded)) as Object);
    return JSON.stringify({ encoded: encoded, roundTrip: this.encode(decodedAgain) }, null, 4);
  }
  toString(): string { return 'DCQL.serializer()'; }
}
