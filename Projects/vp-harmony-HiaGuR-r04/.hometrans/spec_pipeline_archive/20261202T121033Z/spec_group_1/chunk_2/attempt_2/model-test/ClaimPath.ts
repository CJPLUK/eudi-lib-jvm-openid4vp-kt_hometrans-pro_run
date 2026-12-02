import { valueHash, stringHash } from './ValueSemantics.ts';
// Port of openid4vp/dcql/ClaimPath.kt; copyright European Commission 2023–2026, Apache-2.0.
export abstract class ClaimPathElement {
  abstract toJSON(): string | number | null;
  abstract toString(): string;
  abstract equals(other: Object | null): boolean;
  abstract hashCode(): number;
  contains(other: ClaimPathElement): boolean { return this.equals(other); }
}

export class AllArrayElements extends ClaimPathElement {
  static readonly instance: AllArrayElements = new AllArrayElements();
  hashCode(): number { return stringHash('eu.europa.ec.eudi.openid4vp.dcql.ClaimPathElement.AllArrayElements'); }
  toJSON(): null { return null; }
  toString(): string { return 'null'; }
  equals(other: Object | null): boolean { return other instanceof AllArrayElements; }
  contains(other: ClaimPathElement): boolean {
    return other instanceof AllArrayElements || other instanceof ArrayElement;
  }
}

export class ArrayElement extends ClaimPathElement {
  readonly index: number;
  constructor(index: number) {
    super();
    if (!Number.isInteger(index) || index < 0) { throw new Error('Index should be non-negative'); }
    this.index = index;
  }
  hashCode(): number { return this.index | 0; }
  toJSON(): number { return this.index; }
  toString(): string { return this.index.toString(); }
  equals(other: Object | null): boolean { return other instanceof ArrayElement && this.index === other.index; }
}

export class Claim extends ClaimPathElement {
  readonly name: string;
  constructor(name: string) { super(); this.name = name; }
  hashCode(): number { return stringHash(this.name); }
  toJSON(): string { return this.name; }
  toString(): string { return this.name; }
  equals(other: Object | null): boolean { return other instanceof Claim && this.name === other.name; }
}

export class ClaimPath {
  readonly value: ClaimPathElement[];
  constructor(value: ClaimPathElement[]) {
    if (value.length === 0) { throw new Error('Failed requirement.'); }
    this.value = value.slice();
  }
  plus(other: ClaimPathElement | ClaimPath): ClaimPath {
    return new ClaimPath(this.value.concat(other instanceof ClaimPath ? other.value : [other]));
  }
  contains(other: ClaimPath): boolean {
    return this.value.length <= other.value.length && this.value.every((element: ClaimPathElement, index: number) => element.contains(other.value[index]));
  }
  allArrayElements(): ClaimPath { return this.plus(AllArrayElements.instance); }
  arrayElement(index: number): ClaimPath { return this.plus(new ArrayElement(index)); }
  claim(name: string): ClaimPath { return this.plus(new Claim(name)); }
  parent(): ClaimPath | null { return this.value.length === 1 ? null : new ClaimPath(this.value.slice(0, -1)); }
  head(): ClaimPathElement { return this.value[0]; }
  tail(): ClaimPath | null { return this.value.length === 1 ? null : new ClaimPath(this.value.slice(1)); }
  component1(): ClaimPathElement { return this.head(); }
  component2(): ClaimPath | null { return this.tail(); }
  static claim(name: string): ClaimPath { return new ClaimPath([new Claim(name)]); }
  equals(other: Object | null): boolean {
    return other instanceof ClaimPath && this.value.length === other.value.length && this.value.every((v: ClaimPathElement, i: number) => v.equals(other.value[i]));
  }
  hashCode(): number { return valueHash(this.value); }
  toString(): string { return '[' + this.value.map((v: ClaimPathElement) => v.toString()).join(', ') + ']'; }
  toJSON(): (string | number | null)[] { return this.value.map((v: ClaimPathElement) => v.toJSON()); }
  static fromJSON(value: Object | null): ClaimPath {
    if (!Array.isArray(value)) { throw new Error('Expected a JSON array for ClaimPath'); }
    const elements: ClaimPathElement[] = [];
    (value as (Object | null)[]).forEach((v: Object | null) => {
      if (v === null) { elements.push(AllArrayElements.instance); }
      else if (typeof v === 'string') { elements.push(new Claim(v)); }
      else if (typeof v === 'number' && Number.isInteger(v)) { elements.push(new ArrayElement(v)); }
      else { throw new Error('Only string, null, int can be used'); }
    });
    return new ClaimPath(elements);
  }
}
