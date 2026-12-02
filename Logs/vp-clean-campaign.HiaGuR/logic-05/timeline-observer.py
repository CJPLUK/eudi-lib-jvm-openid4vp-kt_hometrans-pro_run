from pathlib import Path
from datetime import datetime, timezone
import os, time, json, re, gzip, hashlib, fcntl

here = Path(__file__).resolve().parent
main = Path('/Volumes/AndroidDev/Projects/vp-harmony-HiaGuR-r04')
if (here/'setup.json').exists():
    setup = json.loads((here/'setup.json').read_text())
    main = Path(setup.get('projects', {}).get('vp', {}).get('variables', {}).get('HMOS', str(main)))
old = here.parent / 'r04-before-logic'
worktrees = main.parent / 'wt' / main.name
archive = here / 'observed-files'
archive.mkdir(exist_ok=True)
lock = (here/'timeline.pid').open('a+')
fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
lock.truncate(0)
lock.write(str(os.getpid())+'\n')
lock.flush()

def stamp():
    return datetime.now(timezone.utc).isoformat(timespec='milliseconds')

def append(name, line):
    with (here/name).open('a') as out:
        print(line,file=out)

def event(kind, message='', **info):
    t = stamp()
    append('timeline.jsonl',json.dumps(dict(time=t,kind=kind,message=message,**info),ensure_ascii=False))
    if message:
        append('live.log',f'[{t}] 外部观察  {message}')

def sha(data):
    return hashlib.sha256(data).hexdigest()

def save(data):
    digest = sha(data)
    blob = archive/(digest+'.gz')
    if not blob.exists():
        blob.write_bytes(gzip.compress(data,mtime=0))
    return digest

def walk(folder):
    for base, dirs, files in os.walk(folder):
        dirs[:] = [p for p in dirs if not p.startswith('.') and p not in ('node_modules','oh_modules','build','generated','ohosTest','test')]
        for name in files:
            p = Path(base)/name
            if not p.is_symlink():
                yield p

def signature(p):
    s=p.stat()
    return (s.st_ino,s.st_size,s.st_mtime_ns)

def sources(path):
    return (p for p in walk(path) if p.suffix in ('.ets','.ts','.cpp','.c','.h') and p.name!='BuildProfile.ets')

def evidence(path):
    home=path/'.hometrans'
    if not home.is_dir():
        return
    for f in home.iterdir():
        if f.name.startswith(('spec_group_', 'wave_', 'spec_design')) and f.is_dir():
            for p in walk(f):
                if p.suffix in ('.md','.json','.log','.py','.mjs','.sh') and re.search(r'issues|self.?check|closur|check|audit|validat|assert|regress|test|verif|evidence|error|fail|result|bindings?|commit-info|coverage|wiring|exit|review|design',p.name,re.I):
                    yield p
        elif f.name in ('spec_pipeline_state.json','spec_pipeline_report.md','spec_group_plan.json'):
            yield f

base_hash={str(p.relative_to(old)):sha(p.read_bytes()) for p in sources(old)}
old_evidence={str(p.relative_to(old)):p.stat().st_mtime_ns for p in evidence(old)}
ids=set(range(1,1211))
numeric=re.compile(r"""\bcase\s+['"]?(?:openid4vp_)?(\d+)['"]?\s*:""")
explicit=re.compile(r'\bopenid4vp_(\d+)\b')
placeholder=re.compile(r'new\s+DeferredApiExecutor\s*\(')
known={}
seen={}
stats={}
event('start','每 3 秒只读采样。静态编号统计排除 Catalog 与测试文件，候选值可能漏报或误报，不能代表实际覆盖率。', sources='生产 ets/ts/C；含 bind/dispatch/execut/invocation/router/handler 文件路径中的数字 case，或显式 openid4vp_N。保留首次观察和变化的时间与哈希。自检文件出现时间可能晚于检查开始时间。',archive='observed-files/<sha256>.gz, changed source + selected evidence',baseline=str(old))

def scan(path,label):
    prev=known.setdefault(label,{})
    now={}
    delta={}
    for p in sources(path):
        rel=str(p.relative_to(path))
        sig=signature(p)
        if rel in prev and prev[rel]['sig']==sig:
            now[rel]=prev[rel]
            continue
        b=p.read_bytes()
        if signature(p)!=sig:
            if rel in prev: now[rel]=prev[rel]
            continue
        digest=sha(b)
        code=b.decode(errors='replace')
        found=set()
        if 'catalog' not in rel.lower():
            found.update(map(int,explicit.findall(code)))
            if re.search('bind|dispatch|execut|invocation|router|handler',rel,re.I):
                found.update(map(int,numeric.findall(code)))
        entry=dict(sig=sig,sha256=digest,ids=sorted(found & ids),deferred_new=bool(placeholder.search(code)),deferred_message='deferred:logic' in code,baseline=base_hash.get(rel)==digest)
        now[rel]=entry
        if digest!=prev.get(rel,{}).get('sha256'):
            if not entry['baseline']: save(b)
            delta[rel]=entry
    removed=sorted(set(prev)-set(now))
    if delta or removed:
        found=set(i for e in now.values() for i in e['ids'])
        deferred=sorted(k for k,v in now.items() if v['deferred_new'])
        info=dict(source_count=len(now),changed_from_baseline=sum(not e['baseline'] for e in now.values()),
                  candidate_count=len(found),deferred_new=deferred,
                  deferred_message=sorted(k for k,v in now.items() if v['deferred_message']))
        stats[label]=info
        msg=f"{label} 本次采到新增或变化文件 {len(delta)} 项，当前与基线不同 {info['changed_from_baseline']} 项，移除 {len(removed)} 项，静态候选编号 {len(found)}，占位执行器构造出现在 {len(deferred)} 处文件"
        event('source',msg,location=label,**info,delta=delta,removed=removed,candidate_ids=sorted(found))
    known[label]=now

def observe_checks(path,label):
    for p in evidence(path):
        rel=str(p.relative_to(path))
        sig=signature(p)
        if label=='main' and sig[2]==old_evidence.get(rel): continue
        k=(label,rel)
        if seen.get(k)==sig: continue
        if sig[1]>5_000_000: continue
        b=p.read_bytes()
        if signature(p)!=sig: continue
        first=k not in seen
        seen[k]=sig
        digest=save(b)
        keyfile=re.search(r'issues|self.?check|closure|commit-info|spec_pipeline_report',p.name,re.I)
        message=f'{label} 首次观察到 {rel}' if first and keyfile else ''
        event('evidence',message,location=label,path=rel,first=first,sha256=digest,sig=sig,source_status=stats)

while True:
    try:
        locations={'main':main}
        if worktrees.is_dir():
            locations.update({'wt/'+p.name:p for p in worktrees.iterdir() if p.is_dir() and not p.is_symlink()})
        for label in list(known):
            if label not in locations:
                event('removed',label+' 已移除',last_status=stats.pop(label,None))
                del known[label]
        for label,path in locations.items():
            scan(path,label)
        for label,path in locations.items():
            observe_checks(path,label)
        state=here/'vp-dag'/'dag-run-state.json'
        if state.is_file():
            status=json.loads(state.read_text()).get('status')
            if status in ('completed','completed_with_failures','failed','blocked','waiting_human'):
                event('stop','Runner 状态 '+status,source_status=stats)
                break
    except (FileNotFoundError,json.JSONDecodeError):
        pass
    except OSError as err:
        event('observer-error',error=str(err))
    if (here/'timeline.stop').exists():
        event('stop','观察器停止',source_status=stats)
        break
    time.sleep(3)
