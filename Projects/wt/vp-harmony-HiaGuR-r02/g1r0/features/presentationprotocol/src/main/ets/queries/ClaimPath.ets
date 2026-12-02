/** OpenID4VP claim paths retain string, wildcard and integer element identity. */
export type ClaimPathPart = string | number | null;

export class ClaimPath {
  readonly value: ClaimPathPart[];

  constructor(value: ClaimPathPart[]) {
    if (value.length === 0) throw new Error('ClaimPath cannot be empty');
    value.forEach((part: ClaimPathPart): void => {
      if (part !== null && typeof part !== 'string' && typeof part !== 'number') {
        throw new Error('Only string, null, int can be used');
      }
      if (typeof part === 'number' && (!Number.isInteger(part) || part < 0)) {
        throw new Error('Index should be non-negative');
      }
    });
    this.value = value.slice();
  }

  static claim(name: string): ClaimPath { return new ClaimPath([name]); }
  plusElement(other: ClaimPathPart): ClaimPath { return new ClaimPath(this.value.concat([other])); }
  plus(other: ClaimPath): ClaimPath { return new ClaimPath(this.value.concat(other.value)); }
  allArrayElements(): ClaimPath { return this.plusElement(null); }
  arrayElement(index: number): ClaimPath { return this.plusElement(index); }
  claim(name: string): ClaimPath { return this.plusElement(name); }
  parent(): ClaimPath | null { return this.value.length === 1 ? null : new ClaimPath(this.value.slice(0, -1)); }
  head(): ClaimPathPart { return this.value[0]; }
  tail(): ClaimPath | null { return this.value.length === 1 ? null : new ClaimPath(this.value.slice(1)); }
  contains(other: ClaimPath): boolean {
    return this.value.length <= other.value.length &&
      this.value.every((part: ClaimPathPart, index: number): boolean => ClaimPath.elementContains(part, other.value[index]));
  }
  static elementContains(container: ClaimPathPart, other: ClaimPathPart): boolean {
    return container === null ? other === null || typeof other === 'number' : container === other;
  }
  static fold<T>(part: ClaimPathPart, wildcard: () => T, indexed: (index: number) => T, named: (name: string) => T): T {
    if (part === null) return wildcard();
    if (typeof part === 'number') return indexed(part);
    return named(part);
  }
  toJSON(): ClaimPathPart[] { return this.value.slice(); }
  toString(): string { return JSON.stringify(this.value); }
}
