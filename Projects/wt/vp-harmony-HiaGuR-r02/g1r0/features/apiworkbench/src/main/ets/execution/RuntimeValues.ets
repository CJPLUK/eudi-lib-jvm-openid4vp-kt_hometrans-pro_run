export class TypedValue {
  readonly type: string;
  readonly value: Object | null;
  constructor(type: string, value: Object | null) { this.type = type; this.value = value; }
}

export class RuntimePair {
  readonly first: TypedValue;
  readonly second: TypedValue;
  constructor(first: TypedValue, second: TypedValue) { this.first = first; this.second = second; }
}

/** Process memory only: retaining the value preserves identity, rather than re-decoding JSON. */
export class RuntimeValues {
  private next: number = 0;
  private values: Map<string, TypedValue> = new Map<string, TypedValue>();

  reference(id: string): TypedValue {
    const found = this.values.get(id);
    if (found === undefined) throw new Error('Unknown object reference ' + id);
    return found;
  }
  store(result: TypedValue): string {
    if (result.value === null) return 'null';
    const id = '@' + (++this.next);
    this.values.set(id, result);
    let text: string;
    try { text = String(result.value); } catch (_) { text = result.type; }
    let children = '';
    if (result.value instanceof RuntimePair) {
      children = '\nfirst = ' + this.store(result.value.first) + '\nsecond = ' + this.store(result.value.second);
    } else if (Array.isArray(result.value)) {
      const items = result.value as TypedValue[];
      children = '\n' + items.slice(0, 20).map((item: TypedValue, index: number): string =>
        '[' + index + '] = ' + this.store(item)).join('\n');
    }
    return id + ' : ' + result.type + '\n' + text + children;
  }
}

export interface PublicTypeFactory {
  name: string;
  parents: string[];
  create(input: Record<string, Object>, decoder: RuntimeDecoder, label: string, depth: number): Object;
}

/** Factories are executable constructors, never title-based or metadata-based success templates. */
export class PublicTypes {
  private factories: Map<string, PublicTypeFactory> = new Map<string, PublicTypeFactory>();
  register(factory: PublicTypeFactory): void {
    if (this.factories.has(factory.name)) throw new Error('Duplicate public type ' + factory.name);
    this.factories.set(factory.name, factory);
  }
  find(name: string): PublicTypeFactory {
    const result = this.factories.get(name);
    if (result === undefined) throw new Error('Unknown public type ' + name + '; select a type from the catalog');
    return result;
  }
  compatible(actual: string, expected: string): boolean {
    const target = expected.endsWith('?') ? expected.slice(0, -1) : expected;
    if (actual === target || target === 'Any' || target === 'Object') return true;
    const factory = this.factories.get(actual);
    return factory !== undefined && factory.parents.includes(target);
  }
}

export class RuntimeDecoder {
  readonly values: RuntimeValues;
  readonly types: PublicTypes;
  constructor(values: RuntimeValues, types: PublicTypes) { this.values = values; this.types = types; }

  decode(type: string, input: Object | null | undefined, label: string, depth: number = 0): TypedValue {
    if (depth >= 16) throw new Error('Input nesting too deep at ' + label + '. Use an object reference from an earlier API call.');
    const object = input !== null && typeof input === 'object' && !Array.isArray(input) ? input as Record<string, Object> : undefined;
    if (object !== undefined && object['$ref'] !== undefined) {
      const id = String(object['$ref']);
      const reference = this.values.reference(id);
      if (!this.types.compatible(reference.type, type)) throw new Error(id + ' has type ' + reference.type + ', expected ' + type);
      return reference;
    }
    if ((input === null || input === undefined) && type.endsWith('?')) return new TypedValue(type, null);
    const target = type.endsWith('?') ? type.slice(0, -1) : type;
    const text = input !== null && input !== undefined && typeof input !== 'object' ? String(input) : undefined;
    switch (target) {
      case 'String': return new TypedValue(target, text ?? '');
      case 'Char': return new TypedValue(target, text !== undefined && text.length > 0 ? text[0] : 'a');
      case 'Boolean': return new TypedValue(target, text === 'true');
      case 'Int': case 'Long': case 'Short': case 'Byte': {
        const value = text === undefined || !/^[+-]?\d+$/.test(text) ? 1 : Number(text);
        return new TypedValue(target, Number.isFinite(value) ? value : 1);
      }
      case 'Double': case 'Float': {
        const value = text === undefined ? 1 : Number(text);
        return new TypedValue(target, Number.isFinite(value) ? value : 1);
      }
      case 'Any': case 'JsonElement': return new TypedValue(target, input ?? null);
      case 'JsonObject': return new TypedValue(target, object ?? {});
      case 'JsonArray': return new TypedValue(target, Array.isArray(input) ? input : []);
      case 'JsonPrimitive': return new TypedValue(target, text ?? '');
      case 'Unit': return new TypedValue(target, 'kotlin.Unit');
      case 'URI': case 'URL': {
        const value = text ?? 'https://issuer.example';
        // Keep caller spelling. Validation does not canonicalize the URL.
        if (/\s/.test(value) || !/^[A-Za-z][A-Za-z0-9+.-]*:/.test(value)) throw new Error('Invalid URI: ' + value);
        return new TypedValue(target, value);
      }
      case 'Instant': case 'Clock': {
        const value = text === undefined ? Date.now() : Date.parse(text);
        if (!Number.isFinite(value)) throw new Error('Text cannot be parsed to an Instant: ' + text);
        return new TypedValue(target, new Date(value));
      }
      case 'Duration': return new TypedValue(target, RuntimeDecoder.duration(text ?? 'PT5M'));
    }
    const genericStart = target.indexOf('<');
    const genericKind = genericStart < 0 ? target : target.slice(0, genericStart);
    const args = RuntimeDecoder.typeArguments(target);
    if (['List', 'Collection', 'Iterable', 'Set'].includes(genericKind)) {
      const data = Array.isArray(input) ? input as Object[] : [];
      const decoded = data.map((item: Object): TypedValue => this.decode(args[0] ?? 'String', item, label, depth + 1));
      if (genericKind === 'Set') {
        const unique: TypedValue[] = [];
        decoded.forEach((value: TypedValue): void => {
          if (!unique.some((item: TypedValue): boolean => item.type === value.type && item.value === value.value)) unique.push(value);
        });
        return new TypedValue(target, unique);
      }
      return new TypedValue(target, decoded);
    }
    if (genericKind === 'Map') {
      const mapped = new Map<TypedValue, TypedValue>();
      const data: Record<string, Object> = object ?? {};
      Object.keys(data).forEach((key: string): void => {
        mapped.set(this.decode(args[0] ?? 'String', key, label, depth + 1), this.decode(args[1] ?? 'String', data[key], label, depth + 1));
      });
      return new TypedValue(target, mapped);
    }
    if (genericKind === 'Pair') {
      if (!Array.isArray(input) || input.length < 2) throw new Error(label + ' expects [first, second]');
      const pair = input as Object[];
      return new TypedValue(target, new RuntimePair(this.decode(args[0], pair[0], label, depth + 1),
        this.decode(args[1], pair[1], label, depth + 1)));
    }
    if (target.startsWith('kotlin.Function')) throw new Error(label + ' expects a callable object reference');
    const data: Record<string, Object> = object ?? {};
    const selected = data['$type'] === undefined ? target : String(data['$type']);
    if (!this.types.compatible(selected, target)) throw new Error(selected + ' is not a ' + target);
    const factory = this.types.find(selected);
    const fields = new Map<string, Object>();
    Object.keys(data).forEach((key: string): void => { if (key !== '$type') fields.set(key, data[key]); });
    const clean: Record<string, Object> = {};
    fields.forEach((value: Object, key: string): void => { clean[key] = value; });
    return new TypedValue(selected, factory.create(clean, this, label, depth + 1));
  }

  static duration(value: string): number {
    const match = /^(-)?P(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+(?:\.\d+)?)S)?)?$/.exec(value);
    if (match === null || !match.slice(2).some((part: string): boolean => part !== undefined)) throw new Error('Text cannot be parsed to a Duration: ' + value);
    const ms = ((Number(match[2] ?? '0') * 24 + Number(match[3] ?? '0')) * 60 + Number(match[4] ?? '0')) * 60000 + Number(match[5] ?? '0') * 1000;
    return match[1] === '-' ? -ms : ms;
  }
  static typeArguments(type: string): string[] {
    const start = type.indexOf('<');
    if (start < 0) return [];
    const contents = type.slice(start + 1, -1);
    const result: string[] = [];
    let depth = 0;
    let begin = 0;
    for (let index = 0; index < contents.length; index++) {
      if (contents[index] === '<') depth++;
      else if (contents[index] === '>') depth--;
      else if (contents[index] === ',' && depth === 0) { result.push(contents.slice(begin, index).trim()); begin = index + 1; }
    }
    result.push(contents.slice(begin).trim());
    return result;
  }
}
