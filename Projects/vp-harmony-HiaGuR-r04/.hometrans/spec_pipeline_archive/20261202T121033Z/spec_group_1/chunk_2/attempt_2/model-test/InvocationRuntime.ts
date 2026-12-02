// Behavioral port of vpapp Runtime.kt. Public bindings register real constructors and predicates.
export type RuntimeValue = Object | null;
export type RuntimeObject = Record<string, RuntimeValue>;

export class InvocationCancelledError extends Error {
  constructor() { super('The invocation was cancelled'); this.name = 'InvocationCancelledError'; }
}
export class InvocationScope {
  private cancelled: boolean = false;
  private aborters: (() => void)[] = [];
  check(): void { if (this.cancelled) { throw new InvocationCancelledError(); } }
  onCancel(abort: () => void): void { this.check(); this.aborters.push(abort); }
  removeAborter(abort: () => void): void { this.aborters = this.aborters.filter((item: () => void) => item !== abort); }
  cancel(): void {
    if (this.cancelled) { return; }
    this.cancelled = true;
    const tasks = this.aborters.slice(); this.aborters = [];
    tasks.forEach((abort: () => void) => { try { abort(); } catch (_) { /* Cancellation must reach all tasks. */ } });
  }
}
export class InvocationResult {
  readonly value: RuntimeValue;
  readonly failure: Error | null;
  constructor(value: RuntimeValue, failure: Error | null = null) { this.value = value; this.failure = failure; }
  getOrThrow(): RuntimeValue { if (this.failure !== null) { throw this.failure; } return this.value; }
}
export class RuntimePair {
  readonly first: RuntimeValue;
  readonly second: RuntimeValue;
  constructor(first: RuntimeValue, second: RuntimeValue) { this.first = first; this.second = second; }
  toString(): string { return '(' + String(this.first) + ', ' + String(this.second) + ')'; }
}
export class RuntimeObjectTable {
  private next: number = 0;
  private objects: Map<string, Object> = new Map<string, Object>();
  private names: Map<string, string> = new Map<string, string>();
  get(id: string): Object {
    const value = this.objects.get(id);
    if (value === undefined) { throw new Error('Unknown object reference ' + id); }
    return value;
  }
  name(id: string): string { return this.names.get(id) ?? 'Object'; }
  store(value: RuntimeValue, typeName: (value: Object) => string): string {
    if (value === null || value === undefined) { return 'null'; }
    if (value instanceof InvocationResult) { return this.store(value.getOrThrow(), typeName); }
    const id = '@' + (++this.next).toString();
    const name = typeName(value); this.objects.set(id, value); this.names.set(id, name);
    let text = name;
    try { text = String(value); } catch (_) { text = name; }
    let children = '';
    if (value instanceof RuntimePair) {
      children = '\nfirst = ' + this.store(value.first, typeName) + '\nsecond = ' + this.store(value.second, typeName);
    } else if (Array.isArray(value)) {
      children = '\n' + (value as RuntimeValue[]).slice(0, 20).map((item: RuntimeValue, index: number) => '[' + index.toString() + '] = ' + this.store(item, typeName)).join('\n');
    }
    return id + ' : ' + name + '\n' + text + children;
  }
}
// Singleton survives navigation. It is intentionally not persisted across process death.
export const processObjects: RuntimeObjectTable = new RuntimeObjectTable();

export class RuntimeType {
  readonly name: string;
  readonly parents: string[];
  readonly accepts: (value: Object) => boolean;
  readonly construct: (input: RuntimeObject, decoder: InputDecoder, label: string, depth: number) => Object;
  readonly singleton: Object | null;
  readonly enumValues: Object[];
  constructor(name: string, parents: string[], accepts: (value: Object) => boolean,
    construct: (input: RuntimeObject, decoder: InputDecoder, label: string, depth: number) => Object,
    singleton: Object | null = null, enumValues: Object[] = []) {
    this.name = name; this.parents = parents; this.accepts = accepts; this.construct = construct;
    this.singleton = singleton; this.enumValues = enumValues;
  }
}
export interface RuntimeServices {
  // These providers must return native capability objects, not fabricated protocol results.
  secureRandom(): Object;
  httpClient(input: RuntimeObject): Object;
  key(type: string, input: RuntimeValue, label: string): Object;
}
export class PublicTypeRegistry {
  private types: Map<string, RuntimeType> = new Map<string, RuntimeType>();
  add(type: RuntimeType): void {
    if (this.types.has(type.name)) { throw new Error('Duplicate public type ' + type.name); }
    this.types.set(type.name, type);
  }
  get(name: string): RuntimeType | undefined {
    const exact = this.types.get(name); if (exact !== undefined) { return exact; }
    const matches = Array.from(this.types.values()).filter((type: RuntimeType) => type.name.endsWith('.' + name));
    return matches.length === 1 ? matches[0] : undefined;
  }
  isSubtype(selected: RuntimeType, expected: string): boolean {
    const expectedName = this.get(expected)?.name ?? expected;
    if (selected.name === expectedName) { return true; }
    return selected.parents.some((name: string) => {
      if (name === expectedName) { return true; }
      const parent = this.types.get(name); return parent !== undefined && this.isSubtype(parent, expected);
    });
  }
  typeName(value: Object): string {
    if (typeof value === 'string') { return 'java.lang.String'; }
    if (typeof value === 'number') { return 'java.lang.Number'; }
    if (typeof value === 'boolean') { return 'java.lang.Boolean'; }
    if (value instanceof RuntimePair) { return 'kotlin.Pair'; }
    if (Array.isArray(value)) { return 'java.util.List'; }
    if (value instanceof Map) { return 'java.util.Map'; }
    if (value instanceof Set) { return 'java.util.Set'; }
    for (const entry of this.types.values()) { if (entry.accepts(value)) { return entry.name; } }
    return 'Object';
  }
}
export class RuntimeClock {
  private fixed: number | null;
  constructor(fixed: number | null = null) { this.fixed = fixed; }
  instant(): number { return this.fixed ?? Date.now(); }
  toString(): string { return this.fixed === null ? 'SystemClock[Z]' : 'FixedClock[' + new Date(this.fixed).toISOString() + ',Z]'; }
}
export class RuntimeDuration {
  readonly text: string;
  readonly seconds: number;
  constructor(text: string) {
    const match = /^([+-])?P(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+(?:\.\d+)?)S)?)?$/.exec(text);
    if (match === null || !match.slice(2).some((part: string) => part !== undefined)) { throw new Error('Invalid duration ' + text); }
    this.text = text; this.seconds = (match[1] === '-' ? -1 : 1) * (Number(match[2] ?? 0) * 86400 + Number(match[3] ?? 0) * 3600 + Number(match[4] ?? 0) * 60 + Number(match[5] ?? 0));
  }
  toString(): string { return this.text; }
}
export class RuntimeAddress {
  readonly value: string;
  constructor(value: string) {
    if (/[\u0000-\u0020<>"{}|\\^`]/.test(value) || /%(?![0-9a-fA-F]{2})/.test(value)) { throw new Error('Invalid URI ' + value); }
    this.value = value;
  }
  toString(): string { return this.value; }
}
export function decodeBase64Url(text: string): Uint8Array {
  if (!/^[A-Za-z0-9_-]*={0,2}$/.test(text) || text.replace(/=/g, '').length % 4 === 1) { throw new Error('Illegal Base64 URL input'); }
  const unpaddedLength = text.replace(/=+$/, '').length; const padding = text.length - unpaddedLength;
  if (padding > 0 && (text.length % 4 !== 0 || padding !== (4 - unpaddedLength % 4) % 4)) { throw new Error('Invalid Base64URL padding'); }
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  const out: number[] = []; let buffer = 0; let bits = 0;
  for (let i = 0; i < text.length; i++) {
    const c = text.charAt(i); if (c === '=') { break; }
    buffer = (buffer << 6) | alphabet.indexOf(c); bits += 6;
    if (bits >= 8) { bits -= 8; out.push((buffer >>> bits) & 255); }
  }
  return new Uint8Array(out);
}
export function encodeBase64Url(bytes: Uint8Array): string {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'; let result = ''; let buffer = 0; let bits = 0;
  bytes.forEach((byte: number) => {
    buffer = (buffer << 8) | byte; bits += 8;
    while (bits >= 6) { bits -= 6; result += alphabet.charAt((buffer >>> bits) & 63); }
  });
  if (bits > 0) { result += alphabet.charAt((buffer << (6 - bits)) & 63); }
  return result;
}
function splitTypes(value: string): string[] {
  const result: string[] = []; let start = 0; let depth = 0;
  for (let i = 0; i < value.length; i++) {
    if (value[i] === '<') { depth++; } else if (value[i] === '>') { depth--; }
    else if (value[i] === ',' && depth === 0) { result.push(value.substring(start, i).trim()); start = i + 1; }
  }
  if (start < value.length) { result.push(value.substring(start).trim()); }
  return result;
}
export function runtimeObject(input: RuntimeValue | undefined): RuntimeObject {
  return input !== null && input !== undefined && typeof input === 'object' && !Array.isArray(input) ? input as RuntimeObject : {};
}
function primitiveText(input: RuntimeValue | undefined): string | null {
  return input !== null && input !== undefined && ['string', 'number', 'boolean'].includes(typeof input) ? String(input) : null;
}
export class RuntimeCallback {
  readonly name: string;
  private result: RuntimeValue;
  private decoder: InputDecoder;
  private depth: number;
  constructor(name: string, result: RuntimeValue, decoder: InputDecoder, depth: number) { this.name = name; this.result = result; this.decoder = decoder; this.depth = depth; }
  invoke(returnType: string): RuntimeValue { return this.decoder.decode(returnType, this.result, this.name, this.depth + 1); }
  toString(): string { return 'Callback<' + this.name + '>'; }
}
export class InputDecoder {
  readonly registry: PublicTypeRegistry;
  readonly services: RuntimeServices;
  constructor(registry: PublicTypeRegistry, services: RuntimeServices) { this.registry = registry; this.services = services; }
  decode(type: string, input: RuntimeValue | undefined, label: string, depth: number = 0): RuntimeValue {
    if (depth >= 16) { throw new Error('Input nesting too deep at ' + label + '. Use an object reference from an earlier API call.'); }
    const requestedType = type.trim(); const nullable = requestedType.endsWith('?');
    const core = nullable ? requestedType.substring(0, requestedType.length - 1) : requestedType;
    const genericAt = core.indexOf('<'); const base = genericAt < 0 ? core : core.substring(0, genericAt);
    const simple = base.substring(base.lastIndexOf('.') + 1); const object = runtimeObject(input);
    if (object['$ref'] !== undefined && object['$ref'] !== null) {
      const id = String(object['$ref']); const value = processObjects.get(id);
      if (!this.accepts(core, value)) { throw new Error(id + ' has type ' + processObjects.name(id) + ', expected ' + requestedType); }
      return value;
    }
    if ((input === undefined || input === null) && nullable) { return null; }
    const text = primitiveText(input);
    if (simple === 'String') { return text ?? ''; }
    if (simple === 'Char') { return text === null || text.length === 0 ? 'a' : text.charAt(0); }
    if (simple === 'Boolean') { return text === 'true'; }
    if (['Int', 'Long', 'Short', 'Byte'].includes(simple)) {
      if (text === null || !/^[+-]?\d+$/.test(text)) { return 1; }
      const number = Number(text); const bounds: Record<string, number> = { Int: 2147483647, Short: 32767, Byte: 127, Long: 9223372036854775807 };
      return Number.isFinite(number) && number <= bounds[simple] && number >= -bounds[simple] - 1 ? number : 1;
    }
    if (simple === 'Double' || simple === 'Float') { const number = text === null ? NaN : Number(text); return Number.isNaN(number) ? 1 : number; }
    if (simple === 'Unit') { return null; }
    if (simple === 'Any' || simple === 'JsonElement' || core === '*') { return input ?? null; }
    if (simple === 'JsonObject') { return object; }
    if (simple === 'JsonArray') { return Array.isArray(input) ? input as RuntimeValue[] : []; }
    if (simple === 'JsonPrimitive') { return text === null ? '' : input ?? ''; }
    if (simple === 'URI' || simple === 'URL') { return new RuntimeAddress(text ?? 'https://issuer.example'); }
    if (simple === 'Instant') {
      const timestamp = text === null ? Date.now() : Date.parse(text);
      if (!Number.isFinite(timestamp)) { throw new Error('Invalid instant ' + String(text)); }
      return new Date(timestamp);
    }
    if (simple === 'Clock') { const time = text === null ? null : Date.parse(text); if (time !== null && !Number.isFinite(time)) { throw new Error('Invalid instant ' + text); } return new RuntimeClock(time); }
    if (simple === 'Duration') { return new RuntimeDuration(text ?? 'PT5M'); }
    if (simple === 'ByteArray') { return text === null ? new Uint8Array(0) : decodeBase64Url(text); }
    if (simple === 'SecureRandom') { return this.services.secureRandom(); }
    if (simple === 'HttpClient') { return this.services.httpClient(object); }
    if (simple === 'JWSAlgorithm') { return text ?? 'ES256'; }
    if (simple === 'JWEAlgorithm') { return text ?? 'ECDH-ES'; }
    if (simple === 'EncryptionMethod') { return text ?? 'A256GCM'; }
    if (['JWKSet', 'JWK', 'ECKey', 'RSAKey', 'OctetKeyPair', 'OctetSequenceKey'].includes(simple)) { return this.services.key(simple, input ?? null, label); }
    const types = genericAt < 0 ? [] : splitTypes(core.substring(genericAt + 1, core.length - 1));
    if (['List', 'Collection', 'Iterable', 'Set'].includes(simple)) {
      const array = Array.isArray(input) ? input as RuntimeValue[] : [];
      const values = array.map((item: RuntimeValue) => this.decode(types[0] ?? 'String', item, label, depth + 1));
      return simple === 'Set' ? new Set<RuntimeValue>(values.filter((value: RuntimeValue, index: number) => values.findIndex((other: RuntimeValue) => runtimeEquals(value, other)) === index)) : values;
    }
    if (simple === 'Map') {
      const map = new Map<RuntimeValue, RuntimeValue>();
      Object.keys(object).forEach((key: string) => {
        const converted = this.decode(types[0] ?? 'String', key, label, depth + 1);
        const previous = Array.from(map.keys()).find((item: RuntimeValue) => runtimeEquals(item, converted));
        map.set(previous === undefined ? converted : previous, this.decode(types[1] ?? 'String', object[key], label, depth + 1));
      });
      return map;
    }
    if (simple === 'Pair') {
      if (!Array.isArray(input) || (input as RuntimeValue[]).length < 2) { throw new Error(label + ' expects [first, second]'); }
      const pair = input as RuntimeValue[]; return new RuntimePair(this.decode(types[0], pair[0], label, depth + 1), this.decode(types[1], pair[1], label, depth + 1));
    }
    const registered = this.registry.get(core);
    if (registered === undefined) { throw new Error('Unregistered public type ' + core); }
    if (registered.singleton !== null) { return registered.singleton; }
    if (registered.enumValues.length > 0) { return registered.enumValues.find((item: Object) => String(item) === text) ?? registered.enumValues[0]; }
    if (object['$type'] !== undefined) {
      const selectedName = String(object['$type']); const selected = this.registry.get(selectedName);
      if (selected === undefined) { throw new Error('Unknown public type ' + selectedName + '; select a type from the catalog'); }
      if (!this.registry.isSubtype(selected, core)) { throw new Error(selectedName + ' is not a ' + core); }
      const fields: RuntimeObject = {}; Object.keys(object).filter((key: string) => key !== '$type').forEach((key: string) => fields[key] = object[key]);
      return selected.construct(fields, this, label, depth + 1);
    }
    return registered.construct(object, this, label, depth);
  }
  accepts(type: string, value: Object): boolean {
    const simple = type.substring(type.lastIndexOf('.') + 1);
    if (simple === 'String' || simple === 'Char') { return typeof value === 'string'; }
    if (simple === 'Boolean') { return typeof value === 'boolean'; }
    if (['Int', 'Long', 'Byte', 'Short', 'Double', 'Float'].includes(simple)) { return typeof value === 'number'; }
    if (type.startsWith('List<') || type.startsWith('Collection<') || type.startsWith('Iterable<')) { return Array.isArray(value); }
    if (type.startsWith('Map<')) { return value instanceof Map; }
    if (type.startsWith('Set<')) { return value instanceof Set; }
    if (type.startsWith('Pair<')) { return value instanceof RuntimePair; }
    if (simple === 'Any' || simple === 'JsonElement') { return true; }
    if (simple === 'URI' || simple === 'URL') { return value instanceof RuntimeAddress; }
    if (simple === 'Clock') { return value instanceof RuntimeClock; }
    if (simple === 'Duration') { return value instanceof RuntimeDuration; }
    if (simple === 'Instant') { return value instanceof Date; }
    if (simple === 'ByteArray') { return value instanceof Uint8Array; }
    const registered = this.registry.get(type); return registered !== undefined && registered.accepts(value);
  }
}
export class Inputs {
  readonly args: RuntimeObject;
  readonly decoder: InputDecoder;
  constructor(args: RuntimeObject, decoder: InputDecoder) { this.args = args; this.decoder = decoder; }
  value(type: string, name: string): RuntimeValue { return this.decoder.decode(type, this.args[name], name); }
  callback(type: string, name: string): RuntimeValue { return this.decoder.decode(type, runtimeObject(this.args[name])['$return'], name); }
  invokeCallback(type: string, name: string): RuntimeValue {
    const object = runtimeObject(this.args[name]);
    if (object['$ref'] !== undefined && object['$ref'] !== null) {
      const value = this.callbackOr(name, null);
      if (!(value instanceof RuntimeCallback)) { throw new Error('Callback reference ' + String(object['$ref']) + ' is not a callable object'); }
      return value.invoke(type);
    }
    return this.callback(type, name);
  }
  callbackOr(name: string, fixture: RuntimeValue): RuntimeValue {
    const id = runtimeObject(this.args[name])['$ref']; if (id === undefined || id === null) { return fixture; }
    try { return processObjects.get(String(id)); } catch (_) { throw new Error('Unknown callback reference ' + String(id)); }
  }
  values(type: string, name: string): RuntimeValue[] { const array = this.args[name]; return Array.isArray(array) ? (array as RuntimeValue[]).map((item: RuntimeValue) => this.decoder.decode(type, item, name)) : []; }
}

interface RuntimeEquatable { equals(other: RuntimeValue): boolean; }
function runtimeEquals(left: RuntimeValue, right: RuntimeValue): boolean {
  if (left === right) { return true; }
  if (left === null || right === null) { return false; }
  if (typeof left === 'object') {
    const equatable = left as RuntimeEquatable;
    if (typeof equatable.equals === 'function') { return equatable.equals(right); }
  }
  if (Array.isArray(left) && Array.isArray(right)) {
    const a = left as RuntimeValue[]; const b = right as RuntimeValue[];
    return a.length === b.length && a.every((value: RuntimeValue, index: number) => runtimeEquals(value, b[index]));
  }
  return false;
}
