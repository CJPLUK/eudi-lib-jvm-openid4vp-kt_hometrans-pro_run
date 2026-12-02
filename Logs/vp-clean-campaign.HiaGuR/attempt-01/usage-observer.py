import argparse
import json
import os
import time
from collections import defaultdict
from datetime import datetime, timedelta, timezone
from pathlib import Path

RUN = Path(__file__).resolve().parent
SESSIONS = Path.home() / '.codex/sessions'
FIRST_DAY = datetime.fromtimestamp(RUN.stat().st_birthtime, timezone.utc).date()
FIELDS = dict(input_tokens='inputTokens', cached_input_tokens='cachedInputTokens', output_tokens='outputTokens', reasoning_output_tokens='reasoningOutputTokens', cache_write_input_tokens='cacheWriteInputTokens', total_tokens='totalTokens')
TERMINAL = {'completed', 'completed_with_failures', 'failed', 'blocked', 'waiting_human'}
META = {}
OFFSETS = {}
TOTALS = {}
HOST_TOTALS = {}
HOST_MESSAGES = []
ROOT_TURNS = {}
LAST_SIGNATURE = None

def read(path):
    try:
        return json.loads(path.read_text())
    except (OSError, ValueError):
        return {}

def rows(path, marker=None):
    if not path.exists(): return
    with path.open('rb') as f:
        f.seek(OFFSETS.get(path, 0))
        while True:
            line = f.readline()
            if not line.endswith(b'\n'): break
            OFFSETS[path] = f.tell()
            if marker and marker not in line: continue
            try:
                yield json.loads(line)
            except ValueError:
                continue

def catalog(root, day):
    if not root: return set()
    current = FIRST_DAY
    while current <= day:
        for f in (SESSIONS / current.strftime('%Y/%m/%d')).glob('rollout-*.jsonl'):
            if f in META: continue
            with f.open('rb') as stream:
                try: m=json.loads(stream.readline())['payload']
                except (ValueError, KeyError): continue
            src=m.get('source')
            parent=src.get('subagent',{}).get('thread_spawn',{}).get('parent_thread_id') if isinstance(src,dict) else None
            META[f] = (m.get('id'),parent)
        current += timedelta(days=1)
    ids={root}
    while children:=(set(i for i,parent in META.values() if i and parent in ids)-ids):
        ids.update(children)
    return ids

def capture(root):
    now=datetime.now(timezone.utc)
    ids=catalog(root, now.date())
    for f,(i,_) in META.items():
        if i not in ids: continue
        for row in rows(f,b'"token_count"'):
            p=row.get('payload',{})
            counts=(p.get('info') or {}).get('total_token_usage') if row.get('type')=='event_msg' and p.get('type')=='token_count' else None
            if counts is not None and row.get('timestamp','') >= TOTALS.get(i,('',{}))[0]:
                TOTALS[i]=(row['timestamp'], {k:counts.get(k,0) for k in FIELDS})
    for row in rows(RUN/'host-events.jsonl'):
        p=row.get('params',{})
        if row.get('method')=='thread/tokenUsage/updated':
            t=p.get('threadId'); counts=(p.get('tokenUsage') or {}).get('total')
            if t and counts is not None:
                HOST_TOTALS[t]={k:counts.get(v,0) for k,v in FIELDS.items()}
        if row.get('method') in ('turn/started','turn/completed'):
            ROOT_TURNS[p.get('threadId')]=row['method']
        if any(k in row for k in ('stop','protocolError','serverRequest','end','fatal')):
            HOST_MESSAGES.append({k:row[k] for k in ('time','stop','protocolError','serverRequest','end','fatal') if k in row})
    result={key:0 for key in FIELDS}
    per={}
    different=[]
    for key in sorted(ids):
        h=HOST_TOTALS.get(key)
        r=TOTALS.get(key,('',None))[1]
        if r and h and r!=h: different.append(key)
        c=max([v for v in (h,r) if v] or [{k:0 for k in FIELDS}],key=lambda x:x['total_tokens'])
        per[key]={**c,'uncached_input_tokens':c['input_tokens']-c['cached_input_tokens']}
        for k in FIELDS: result[k]+=c[k]
    result['uncached_input_tokens']=result['input_tokens']-result['cached_input_tokens']
    s=read(RUN/'vp-dag/dag-run-state.json')
    finished=(s.get('status') in TERMINAL) and (not root or ROOT_TURNS.get(root)=='turn/completed' or bool(HOST_MESSAGES))
    return dict(time=now.isoformat(),run_id=s.get('run_id'),runner_status=s.get('status'),root=root,
                scope='Workflow root thread and its recursively related workers; cumulative totals counted once per thread. Cached input is included in input.',
                session_count=len(per),usage=result,**result,per_session=per,
                event_source_differences=different,unlinked_host_threads=sorted(set(HOST_TOTALS)-ids),
                host_stopped=bool(HOST_MESSAGES),host_last_message=HOST_MESSAGES[-1] if HOST_MESSAGES else None),finished

def write(s):
    tmp=RUN/f'.token-usage-{os.getpid()}.tmp'
    tmp.write_text(json.dumps(s,ensure_ascii=False,indent=2)+'\n')
    tmp.replace(RUN/'token-usage.json')
    with (RUN/'usage-history.jsonl').open('a') as out:
        public={k:v for k,v in s.items() if k not in ('per_session','scope')}
        out.write(json.dumps(public,ensure_ascii=False,separators=(',',':'))+'\n')

if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('--once',action='store_true')
    opt=parser.parse_args()
    quiet_since=None
    while True:
        root=read(RUN/'root.json').get('threadId')
        s,done=capture(root)
        signature=(root,s['session_count'],s['total_tokens'],s['runner_status'],s['host_stopped'],tuple(s['event_source_differences']),tuple(s['unlinked_host_threads']))
        if signature!=LAST_SIGNATURE or opt.once:
            write(s)
            LAST_SIGNATURE=signature
            quiet_since=None
        if opt.once: break
        if done:
            quiet_since=quiet_since or time.monotonic()
            if time.monotonic()-quiet_since>=12:
                write(s)
                break
        time.sleep(4)
