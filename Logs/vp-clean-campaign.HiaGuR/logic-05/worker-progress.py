from pathlib import Path
import json,time,os
run=Path.cwd()
readers={}
while True:
    usage=json.loads((run/'token-usage.json').read_text())
    for tid in set(usage['per_session'])-{usage['root']}:
        if tid not in readers:
            path=next((Path.home()/'.codex/sessions/2026/12').glob('*/rollout-*-'+tid+'.jsonl'),None)
            if path: readers[tid]=path.open('rb')
    for tid,f in readers.items():
        while True:
            pos=f.tell()
            line=f.readline()
            if not line.endswith(b'\n'):
                f.seek(pos)
                break
            if b'"agent_message"' not in line: continue
            e=json.loads(line)
            p=e.get('payload',{})
            if e.get('type')!='event_msg' or p.get('type')!='agent_message': continue
            msg=p['message']
            with (run/'worker-progress.jsonl').open('a') as out:
                print(json.dumps(dict(time=e['timestamp'],worker=tid,message=msg),ensure_ascii=False),file=out)
            with (run/'live.log').open('a') as out:
                print('['+e['timestamp']+'] 子任务 '+tid[-6:]+'  '+msg,file=out)
    if usage['host_stopped']: break
    time.sleep(4)
