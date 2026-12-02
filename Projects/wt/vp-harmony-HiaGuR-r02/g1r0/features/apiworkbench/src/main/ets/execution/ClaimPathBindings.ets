import { ClaimPath, ClaimPathPart } from 'presentationprotocol';
import { RuntimeDecoder, TypedValue, PublicTypes, PublicTypeFactory } from './RuntimeValues';

const PATH_TYPE = 'eu.europa.ec.eudi.openid4vp.dcql.ClaimPath';
const ELEMENT_TYPE = 'eu.europa.ec.eudi.openid4vp.dcql.ClaimPathElement';

export class ClaimElement {
  readonly part: ClaimPathPart;
  private constructor(part: ClaimPathPart) { this.part = part; }
  static readonly AllArrayElements: ClaimElement = new ClaimElement(null);
  static array(index: number): ClaimElement {
    if (!Number.isInteger(index) || index < 0) throw new Error('Index should be non-negative');
    return new ClaimElement(index);
  }
  static claim(name: string): ClaimElement { return new ClaimElement(name); }
  static from(part: ClaimPathPart): ClaimElement {
    return part === null ? ClaimElement.AllArrayElements : typeof part === 'number' ? ClaimElement.array(part) : ClaimElement.claim(part);
  }
  get type(): string {
    return ELEMENT_TYPE + (this.part === null ? '.AllArrayElements' : typeof this.part === 'number' ? '.ArrayElement' : '.Claim');
  }
  toString(): string { return this.part === null ? 'null' : String(this.part); }
}

export class ClaimPathBindings {
  private readonly decoder: RuntimeDecoder;
  constructor(decoder: RuntimeDecoder) { this.decoder = decoder; }
  static registerTypes(types: PublicTypes): void {
    types.register(new PathFactory());
    types.register(new ClaimElementFactory('Claim'));
    types.register(new ClaimElementFactory('ArrayElement'));
    types.register(new ClaimElementFactory('AllArrayElements'));
  }

  private path(args: Record<string, Object>, name: string): ClaimPath {
    return this.decoder.decode(PATH_TYPE, args[name], name).value as ClaimPath;
  }
  private element(args: Record<string, Object>, name: string): ClaimElement {
    return this.decoder.decode(ELEMENT_TYPE, args[name], name).value as ClaimElement;
  }
  private elementValue(part: ClaimPathPart): TypedValue {
    const value = ClaimElement.from(part);
    return new TypedValue(value.type, value);
  }
  private pathValue(path: ClaimPath | null): TypedValue { return new TypedValue(PATH_TYPE, path); }

  /** The number switch maps source bindings to their actual operations, independently of titles. */
  call(id: number, args: Record<string, Object>): TypedValue {
    switch (id) {
      case 630: {
        const list = this.decoder.decode('List<' + ELEMENT_TYPE + '>', args['value'], 'value').value as TypedValue[];
        return this.pathValue(new ClaimPath(list.map((value: TypedValue): ClaimPathPart => (value.value as ClaimElement).part)));
      }
      case 631: return new TypedValue('List<' + ELEMENT_TYPE + '>', this.path(args, '_receiver').value.map(
        (part: ClaimPathPart): TypedValue => this.elementValue(part)));
      case 632: return new TypedValue('String', this.path(args, '_receiver').toString());
      case 633: return this.pathValue(this.path(args, '_receiver').plusElement(this.element(args, 'other').part));
      case 634: return this.pathValue(this.path(args, '_receiver').plus(this.path(args, 'other')));
      case 635: return new TypedValue('Boolean', this.path(args, '_receiver').contains(this.path(args, 'that')));
      case 636: return this.pathValue(this.path(args, '_receiver').allArrayElements());
      case 637: return this.pathValue(this.path(args, '_receiver').arrayElement(this.decoder.decode('Int', args['i'], 'i').value as number));
      case 638: return this.pathValue(this.path(args, '_receiver').claim(this.decoder.decode('String', args['name'], 'name').value as string));
      case 639: return this.pathValue(this.path(args, '_receiver').parent());
      case 640: case 642: return this.elementValue(this.path(args, '_receiver').head());
      case 641: case 643: return this.pathValue(this.path(args, '_receiver').tail());
      case 645: return this.pathValue(ClaimPath.claim(this.decoder.decode('String', args['name'], 'name').value as string));
      case 646: return this.elementValue(null);
      case 647: return new TypedValue('String', 'null');
      case 648: return this.elementValue(ClaimElement.array(this.decoder.decode('Int', args['index'], 'index').value as number).part);
      case 649: return new TypedValue('Int',
        (this.decoder.decode(ELEMENT_TYPE + '.ArrayElement', args['_receiver'], '_receiver').value as ClaimElement).part);
      case 650: return new TypedValue('String', this.element(args, '_receiver').toString());
      case 651: return this.elementValue(this.decoder.decode('String', args['name'], 'name').value as string);
      case 652: return new TypedValue('String', (this.decoder.decode(ELEMENT_TYPE + '.Claim', args['_receiver'], '_receiver').value as ClaimElement).part);
      case 653: return new TypedValue('String', this.element(args, '_receiver').toString());
      case 654: return new TypedValue('Boolean', ClaimPath.elementContains(this.element(args, '_receiver').part, this.element(args, 'that').part));
      default: throw new Error('Unknown ClaimPath binding ' + id);
    }
  }
}

class PathFactory implements PublicTypeFactory {
  readonly name: string = PATH_TYPE;
  readonly parents: string[] = [];
  create(input: Record<string, Object>, decoder: RuntimeDecoder, label: string, depth: number): Object {
    const values = decoder.decode('List<' + ELEMENT_TYPE + '>', input['value'], label + '.value', depth).value as TypedValue[];
    return new ClaimPath(values.map((value: TypedValue): ClaimPathPart => (value.value as ClaimElement).part));
  }
}

class ClaimElementFactory implements PublicTypeFactory {
  readonly name: string;
  readonly parents: string[] = [ELEMENT_TYPE];
  private kind: string;
  constructor(kind: string) { this.kind = kind; this.name = ELEMENT_TYPE + '.' + kind; }
  create(input: Record<string, Object>, decoder: RuntimeDecoder, label: string, depth: number): Object {
    if (this.kind === 'AllArrayElements') return ClaimElement.AllArrayElements;
    if (this.kind === 'ArrayElement') return ClaimElement.array(decoder.decode('Int', input['index'], label + '.index', depth).value as number);
    return ClaimElement.claim(decoder.decode('String', input['name'], label + '.name', depth).value as string);
  }
}
