from datetime import datetime, timezone
from pathlib import Path
import json
import re
import time

log = Path(__file__).resolve().parent
state_path = log / "vp-dag" / "dag-run-state.json"
progress_log = log / "live.log"
node_statuses = {}
last_state = None
streams = {}
last_usage = {}
ansi = re.compile(r'\x1b\[[0-?]*[ -/]*[@-~]|[\x00-\x08\x0b-\x1f\x7f]')
def show(tag, body, stamp=None):
    now = stamp or datetime.now(timezone.utc).isoformat(timespec="seconds")
    content = ansi.sub('', str(body)).rstrip()
    if not content: return
    with progress_log.open("a") as target:
        target.write(f"[{now}] {tag}  {content}\n")

def read_lines(path):
    if not path.is_file(): return
    stream = streams.get(path)
    if not stream:
        stream = path.open(errors="replace")
        streams[path] = stream
    while True:
        pos = stream.tell()
        line = stream.readline()
        if not line.endswith("\n"):
            stream.seek(pos)
            return
        try: yield json.loads(line)
        except ValueError: continue

def emit(row):
    p = row.get("params") or {}
    item = row.get("item") or p.get("item") or {}
    typ = item.get("type")
    method = row.get("method") or row.get("type")
    at = row.get("time") or row.get("timestamp")
    if row.get("protocolError") or row.get("serverRequest") or row.get("stop"):
        show("宿主",row,at)
    elif typ in ("agentMessage", "agent_message"):
        show("工作流", item.get("text",""), at)
    elif typ in ("commandExecution", "command_execution"):
        cmd = str(item.get("command") or "").splitlines()
        rc = item.get("exitCode",item.get("exit_code"))
        show("执行", f"exit={rc}  {(cmd or [''])[0]}", at)
        out = item.get("aggregatedOutput",item.get("aggregated_output","")) or ""
        if rc not in (None,0) and out: show("命令输出",out,at)
    elif method=="error": show("错误",p or row,at)
    elif method=="thread/tokenUsage/updated":
        t = p.get("threadId")
        n = ((p.get("tokenUsage") or {}).get("total") or {}).get("totalTokens")
        if t and isinstance(n,int): last_usage[t]=n

show("日志","OpenID4VP · HomeTransPro · 等待本次 Runner 事件")
while True:
    try: s=json.loads(state_path.read_text())
    except (OSError, ValueError): s={}
    if s:
        status = (s.get("run_id"),s.get("status"),s.get("current_node"))
        if status != last_state:
            show("Runner", "  ".join(str(x) for x in status if x is not None))
            last_state=status
        for name, info in s.get("nodes",{}).items():
            value=info.get("status")
            if node_statuses.get(name)!=value and value not in ("pending",None):
                show("节点",f"{name}  {value}  {info.get('reason') or ''}")
            node_statuses[name]=value
        if s.get("error") and status!=globals().get("last_error"):
            show("Runner 错误", (s["error"].get("code","")+" "+s["error"].get("message","")) if isinstance(s["error"],dict) else s["error"])
            last_error=status
    for name in ("workflow.jsonl","host-events.jsonl"):
        for row in read_lines(log/name): emit(row)
    now=time.monotonic()
    if last_usage and now-globals().get("last_token_at",0)>30:
        n=sum(last_usage.values())
        if n!=globals().get("shown_usage"):
            show("Token",f"宿主已上报 {n:,}")
            shown_usage=n
        last_token_at=now
    time.sleep(.6)
