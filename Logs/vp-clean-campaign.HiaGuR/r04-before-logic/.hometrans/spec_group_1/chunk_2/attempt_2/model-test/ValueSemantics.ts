// Kotlin value/data/list semantics used by actual public query objects.
export interface StructuralValue { equals(other: Object | null): boolean; hashCode(): number; }
export function valueEquals(left: Object | null, right: Object | null): boolean {
  if (left === right) { return true; }
  if (left === null || right === null) { return false; }
  if (Array.isArray(left)) {
    if (!Array.isArray(right)) { return false; }
    const a = left as (Object | null)[]; const b = right as (Object | null)[];
    return a.length === b.length && a.every((value: Object | null, i: number) => valueEquals(value, b[i]));
  }
  if (typeof left === 'object' && typeof right === 'object') {
    const structural = left as StructuralValue;
    if (typeof structural.equals === 'function') { return structural.equals(right); }
    // JsonObject equality is key-based, independent of insertion order.
    const a = left as Record<string, Object | null>; const b = right as Record<string, Object | null>;
    const keys = Object.keys(a); return keys.length === Object.keys(b).length && keys.every((key: string) => Object.keys(b).includes(key) && valueEquals(a[key], b[key]));
  }
  return false;
}
export function stringHash(text: string): number { let hash = 0; for (let i = 0; i < text.length; i++) { hash = (Math.imul(31, hash) + text.charCodeAt(i)) | 0; } return hash; }
export function valueHash(value: Object | null): number {
  if (value === null) { return 0; }
  if (typeof value === 'string') { return stringHash(value); }
  if (typeof value === 'boolean') { return value ? 1231 : 1237; }
  if (typeof value === 'number') { return value | 0; }
  if (Array.isArray(value)) { return (value as (Object | null)[]).reduce((hash: number, v: Object | null) => (Math.imul(hash, 31) + valueHash(v)) | 0, 1); }
  const structural = value as StructuralValue;
  if (typeof structural.hashCode === 'function') { return structural.hashCode(); }
  const object = value as Record<string, Object | null>;
  return Object.keys(object).reduce((sum: number, key: string) => (sum + (stringHash(key) ^ valueHash(object[key]))) | 0, 0);
}
export function fieldsHash(values: (Object | null)[]): number { return values.reduce((hash: number, value: Object | null, index: number) => index === 0 ? valueHash(value) : (Math.imul(hash, 31) + valueHash(value)) | 0, 0); }
export function valueText(value: Object | null): string {
  if (value === null) { return 'null'; }
  if (Array.isArray(value)) { return '[' + (value as (Object | null)[]).map((v: Object | null) => valueText(v)).join(', ') + ']'; }
  // JSON meta is the protocol JSON representation, never [object Object].
  if (typeof value === 'object' && String(value) === '[object Object]') { return JSON.stringify(value); }
  return String(value);
}
