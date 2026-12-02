from pathlib import Path
import json,re
out=Path(__file__).parent
rows=json.loads((out/'query-source-bindings.json').read_text())
qprefix='eu.europa.ec.eudi.openid4vp.dcql.'
classes=['Format','QueryId','ClaimId','TrustedAuthorityType','TrustedAuthority','ClaimSet','ClaimsQuery','DCQLMetaSdJwtVcExtensions','MsoMdocDocType','DCQLMetaMsoMdocExtensions','CredentialQuery','Credentials','CredentialQueryIds','CredentialSetQuery','CredentialSets','DCQL','ClaimPath','ClaimPathElement','ArrayElement','AllArrayElements','Claim']
rename={'ClaimPathElement.ArrayElement':'ArrayElement','ClaimPathElement.Claim':'Claim','ClaimPathElement.AllArrayElements':'AllArrayElements'}
fields={'DCQL':['credentials','credentialSets'],'TrustedAuthority':['type','values'],'CredentialQuery':['id','format','meta','multiple','trustedAuthorities','requireCryptographicHolderBinding','claims','claimSets'],'CredentialSetQuery':['options','required'],'ClaimsQuery':['id','path','values','intentToRetain'],'DCQLMetaSdJwtVcExtensions':['vctValues'],'DCQLMetaMsoMdocExtensions':['doctypeValue'],'ClaimPath':['value'],'Credentials':['value'],'CredentialSets':['value'],'QueryId':['value'],'ClaimId':['value'],'TrustedAuthorityType':['value'],'Format':['value'],'ClaimSet':['value'],'CredentialQueryIds':['value'],'MsoMdocDocType':['value'],'ArrayElement':['index'],'Claim':['name']}
def short(t):
 t=t.replace('eu.europa.ec.eudi.openid4vp.dcql.','').replace('eu.europa.ec.eudi.openid4vp.','').replace('kotlin.Any','Object')
 for a,b in rename.items():t=t.replace(a,b)
 t=t.replace('String','string').replace('Boolean','boolean').replace('Int','number').replace('JsonObject','Record<string, Object | null>').replace('JsonArray','(Object | null)[]').replace('Any','Object').replace('URL','RuntimeAddress')
 while 'List<' in t:
  a=t.rfind('List<');d=1;b=a+5
  while d:
   if t[b]=='<':d+=1
   if t[b]=='>':d-=1
   b+=1
  t=t[:a]+t[a+5:b-1]+'[]'+t[b:]
 if t.endswith('?'):t=t[:-1]+' | null'
 return t

def calls(e):
 result='';start=0
 pat=re.compile(r'i\.(value|values)<')
 while True:
  m=pat.search(e,start)
  if not m:result+=e[start:];break
  result+=e[start:m.start()];a=m.end();d=1;b=a
  while d:
   if e[b]=='<':d+=1
   elif e[b]=='>':d-=1
   b+=1
  t=e[a:b-1];tail=re.match(r'\s*\("([^"]+)"\)',e[b:]);assert tail,e[b:]
  name=tail.group(1)
  result+='(i.'+m.group(1)+'('+json.dumps(t)+', '+json.dumps(name)+') as '+short(t)+('[]' if m.group(1)=='values' else '')+')'
  start=b+tail.end()
 return result

def ctor(e):
 name=re.match(r'eu\.europa\.ec\.eudi\.openid4vp\.(?:dcql\.)?([\w.]+)\(',e)
 if name:return 'new '+rename.get(name.group(1),name.group(1))+e[name.end()-1:]
 return e

methods=[];unsupported=[];constructors={}
for row in rows:
 n=row['id'];title=row['title'];e=row['expr'];ret=None
 if '.Companion' in title and not title.endswith('()'):
  name=title.split('.Companion')[0];prop=title.split('.Companion')[1]
  if prop=='':ret='QueryCompanion.forType('+json.dumps(name)+')'
  else:ret=name+prop
 elif title=='ClaimPathElement.AllArrayElements':ret='AllArrayElements.instance'
 elif title.endswith('.serializer()'):
  name=title.split('.Companion')[0];ret='new QuerySerializer('+json.dumps(name)+')'
 elif n==656:ret='new QuerySerializer("ClaimPath")'
 elif n==657:ret='new QuerySerializer("ClaimPath").descriptor'
 elif n in [658,659]:unsupported.append(row);continue
 elif n==655:
  body='const value = i.value("'+qprefix+'ClaimPathElement", "_extension") as ClaimPathElement; const callback = value instanceof AllArrayElements ? "ifAllArrayElements" : value instanceof ArrayElement ? "ifArrayElement" : "ifClaim"; return i.invokeCallback("String", callback);'
  methods.append(f'      case {n}: {{ {body} }}');continue
 elif n==741:ret='new CredentialQueryIds(i.value("List<'+qprefix+'QueryId>", "_extension") as QueryId[]) && null'
 elif n==761:
  methods.append(f'      case {n}: {{ const values = i.value("JsonArray", "_extension") as (string | number | boolean)[]; new ClaimsQuery(null, ClaimPath.claim("validation"), values); return null; }}');continue
 elif '.copy()' in title:
  c=title.split('.')[0];mapped=c
  converted=calls(e);a=converted.index('.`copy`(')+len('.`copy`(');args=converted[a:-1];receiver=converted[:converted.index('.`copy`(')]
  methods.append(f'      case {n}: {{ {receiver}; return new {mapped}({args}); }}');continue
 elif '.component' in title and not title.startswith('ClaimPath.'):
  c=title.split('.')[0];num=int(re.search(r'component(\d+)',title).group(1));converted=calls(e);ret=converted[:converted.index('.`component')]+'.'+fields[c][num-1]
 elif '.Companion.invoke()' in title:
  c=title.split('.')[0];t='CredentialQuery' if c=='Credentials' else 'CredentialSetQuery';ret='new '+c+'(i.values("'+qprefix+t+'", "value") as '+t+'[])'
 elif title.endswith('()') and rename.get(title[:-2],title[:-2]) in fields:
  c=rename.get(title[:-2],title[:-2]);converted=ctor(calls(e));ret=converted;constructors[c]=(e,ret)
 else:
  ret=calls(e).replace('`','')
  ret=ret.replace('eu.europa.ec.eudi.openid4vp.dcql.','').replace('eu.europa.ec.eudi.openid4vp.','')
  ret=ret.replace('ClaimPathElement.AllArrayElements','AllArrayElements.instance')
  ret=ret.replace('.Companion.mdoc(','.mdoc(').replace('.Companion.sdJwtVc(','.sdJwtVc(').replace('.Companion.claim(','.claim(').replace('.Companion.ensureMsoMdoc(','.ensureMsoMdoc(').replace('.Companion.ensureNotMsoMdoc(','.ensureNotMsoMdoc(').replace('.Companion.authorityKeyIdentifiers(','.authorityKeyIdentifiers(').replace('.Companion.trustedLists(','.trustedLists(').replace('.Companion.federatedEntities(','.federatedEntities(')
  if n in [693,694]:
   ret=ret.replace('as RuntimeAddress[])','as RuntimeAddress[]).map((value: RuntimeAddress) => value.toString())')
  if n==758:ret=ret.replace('ClaimsQuery.mdoc(', 'ClaimsQuery.mdocNamed(')
 if ret is None or '`' in ret or 'with(' in ret:unsupported.append(row);continue
 if n in [723,759,760]:methods.append(f'      case {n}: {{ {ret}; return null; }}')
 else:methods.append(f'      case {n}: return {ret};')

lines=["import { Inputs, InputDecoder, RuntimeType, PublicTypeRegistry, RuntimeAddress } from './InvocationRuntime';\nimport type { RuntimeValue, RuntimeObject } from './InvocationRuntime';",'import { '+', '.join(classes)+", QuerySerializer } from 'presentation';",'', 'export class QueryCompanion {','  readonly name: string;','  private static values: Map<string, QueryCompanion> = new Map<string, QueryCompanion>();','  private constructor(name: string) { this.name = name; }','  static forType(name: string): QueryCompanion { let value = QueryCompanion.values.get(name); if (value === undefined) { value = new QueryCompanion(name); QueryCompanion.values.set(name, value); } return value; }','  toString(): string { return this.name + ".Companion"; }','}', 'export class QueryBindings {','  static invoke(id: number, i: Inputs): RuntimeValue | undefined {','    switch (id) {',*methods,'      default: return undefined;','    }','  }','  static register(registry: PublicTypeRegistry): void {']
for c,(raw,ret) in constructors.items():
 original='ClaimPathElement.'+c if c in ['ArrayElement','Claim'] else c
 full=('eu.europa.ec.eudi.openid4vp.' if c=='Format' else qprefix)+original
 # Uses fresh Inputs bound to this nested object while preserving depth via a decoder facade.
 expression=ret.replace('i.value(', 'nested.value(')
 lines.append('    registry.add(new RuntimeType('+json.dumps(full)+', '+ ('['+json.dumps(qprefix+'ClaimPathElement')+']' if c in ['ArrayElement','Claim'] else '[]')+', (value: Object) => value instanceof '+c+', (fields: RuntimeObject, decoder: InputDecoder, label: string, depth: number) => { const nested = new NestedInputs(fields, decoder, label, depth); return '+expression+'; }));')
lines+=['    registry.add(new RuntimeType("'+qprefix+'ClaimPathElement", [], (value: Object) => value instanceof ClaimPathElement, (_fields: RuntimeObject) => { throw new Error("ClaimPathElement is an interface; supply a concrete $type or object reference"); }));','    registry.add(new RuntimeType("'+qprefix+'ClaimPathElement.AllArrayElements", ["'+qprefix+'ClaimPathElement"], (value: Object) => value instanceof AllArrayElements, () => AllArrayElements.instance, AllArrayElements.instance));','  }','}', 'class NestedInputs {','  private fields: RuntimeObject; private decoder: InputDecoder; private label: string; private depth: number;','  constructor(fields: RuntimeObject, decoder: InputDecoder, label: string, depth: number) { this.fields = fields; this.decoder = decoder; this.label = label; this.depth = depth; }','  value(type: string, name: string): RuntimeValue { return this.decoder.decode(type, this.fields[name], this.label + "." + name, this.depth + 1); }','}']
p=Path('/Volumes/AndroidDev/Projects/wt/vp-harmony-HiaGuR-r04/g1r0/features/apiconsole/src/main/ets/invocation/QueryBindings.ets');p.write_text('\n'.join(lines)+'\n')
(out/'query-binding-generation.json').write_text(json.dumps({'source_rows':len(rows),'generated':len(methods),'unsupported':unsupported,'constructors':list(constructors)},ensure_ascii=False,indent=2))
print('generated',len(methods),'of',len(rows),'unsupported',[(r['id'],r['title']) for r in unsupported])
