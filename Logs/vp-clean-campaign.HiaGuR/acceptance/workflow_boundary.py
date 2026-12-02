"""Host-side, read-only verification of the migration/acceptance boundary."""
from datetime import datetime, timezone
import json
import os
from pathlib import Path
import re
import subprocess

TERMINAL = {"completed", "completed_with_failures", "failed", "hard_stopped", "stopped"}

def require(value, msg):
    if not value:
        raise ValueError(msg)

def read(path):
    return json.loads(path.read_text())

def clock(value):
    return datetime.fromisoformat(value.replace("Z","+00:00"))

def closed_record(statepath, closepath):
    parent = statepath.resolve().parent.parent
    require(closepath.resolve() == parent/"host-close.json", "closure belongs to a different attempt")
    state, close, root = read(statepath), read(closepath), read(parent/"root.json")
    require(state["status"] == close.get("runner_status") == "waiting_external", "only a stranded external wait can use host closure")
    require(state["current_node"] == close.get("runner_node"), "closure does not cover this active node")
    require(state["run_id"] == close["run_id"] == root["run_id"] and root["threadId"] == close["root"], "closure run/host mismatch")
    require(clock(state["updated_at"]) <= clock(close["verified_at"]) <= clock(close["closed_at"]) <= datetime.now(timezone.utc),
            "workflow changed after closure or closure time invalid")
    participants = close["threads"]
    require(close["root"] in participants and all(t.get("state") in ("idle","notLoaded") and t.get("turn/started")
            and t["turn/started"] == t.get("turn/completed") for t in participants.values()), "one or more turns were still active")
    eof = read_last_json(parent/"host-events.jsonl")
    require(eof.get("end") == close["host_last_message"]["end"] == "app-server closed stdout"
            and eof["time"] == close["host_last_message"]["time"] and isinstance(eof.get("returncode"),int),
            "missing matching process EOF/exit record")
    ids = read(parent/"pids.json")
    require(ids["host"] == close["host_pid"] and ids["server"] == close["server_pid"], "host/server pid provenance mismatch")
    if close.get("native_group_state") == "failed" and close.get("native_reason"):
        wave = Path(close["waveLog"]).resolve()
        require(Path(state["vars"]["HMOS"]).resolve() in wave.parents and wave.is_file(), "missing native failure evidence")
        native = read(Path(state["vars"]["HMOS"])/".hometrans/spec_pipeline_state.json")
        require(any(g.get("status") == "failed" for g in native.get("groups",[])), "inner pipeline has no failed group")
    else:
        report = Path(close.get("sourceReport","")).resolve()
        require(close.get("host_result") == "STOPPED_BY_HOST" and close.get("host_reason") and
                parent in report.parents and report.is_file() and report.stat().st_size > 0, "inner failure/stop evidence missing")
    return close

def read_last_json(path):
    with path.open("rb") as f:
        f.seek(0,2)
        f.seek(max(0,f.tell()-65536))
        return json.loads(f.read().splitlines()[-1])

def processes():
    output = subprocess.check_output(["ps","-axo","pid=,ppid=,comm=,args="],text=True)
    result = {}
    for line in output.splitlines():
        parts=line.strip().split(None,3)
        if len(parts)==4:
            result[int(parts[0])] = (int(parts[1]),parts[2],parts[3])
    return result

def quiet(snapshot, close, runpath, state, device):
    # PID reuse is treated conservatively. A pending live run cannot be excused by this switch.
    own = {os.getpid()}
    pid = os.getpid()
    while pid in snapshot:
        pid = snapshot[pid][0]
        if pid in own: break
        own.add(pid)
    for pid in (close["host_pid"],close["server_pid"],close["observer_pid"]):
        require(pid not in snapshot, f"closed host PID {pid} still exists; verify ownership before device use")
    roots = [str(runpath),state["vars"]["HMOS"],state["vars"]["ANDROID"],state["run_id"]]
    for pid,(_,exe,args) in snapshot.items():
        if pid in own: continue
        # The terminal UI can continue displaying the immutable audit log.
        if Path(exe).name == "tail" or "terminal-view.py" in args or "terminal-view.command" in args:
            continue
        if any(path in args for path in roots):
            raise ValueError(f"process {pid} still refers to the selected run ({Path(exe).name})")
        cli = re.search(r'(?:^|/|\s)(?:hdc|devecocli|uitest)(?:\s|$)|deveco-cli/cli\.js',args)
        if cli and (device in args or re.search(r'\bui\s+(?:layout|click|text|screenshot|press_key)\b',args)):
            raise ValueError(f"another device client is active (PID {pid})")

def permit(statepath, closepath, device):
    state = read(statepath)
    if state.get("status") in TERMINAL:
        require(closepath is None, "terminal native DAG does not require a closure override")
        result = {"basis":"native DAG terminal"}
    else:
        require(closepath is not None, f"DAG status {state.get('status')} requires matching closed-host evidence")
        close = closed_record(statepath, closepath)
        quiet(processes(),close,statepath.resolve().parent.parent,state,device)
        result = {"basis":"postmortem only; outer DAG remains waiting_external",
                  "close_file":str(closepath.resolve()),"closed_at":close["closed_at"],"inner_node":close["runner_node"],
                  "closed_host_pid":close["host_pid"],"closed_server_pid":close["server_pid"]}
    # Isolated Android AVDs still share the HarmonyOS serial in this campaign.
    for sibling in statepath.resolve().parents[2].glob("attempt-*"):
        if sibling == statepath.resolve().parent.parent: continue
        otherpath=sibling/"vp-dag/dag-run-state.json"
        if otherpath.exists():
            other=read(otherpath)
            if other.get("status") not in TERMINAL:
                c=sibling/"host-close.json"
                require(c.is_file(), f"another attempt may own the shared HarmonyOS device: {sibling.name}")
                old=closed_record(otherpath,c)
                ps=processes()
                require(old["host_pid"] not in ps and old["server_pid"] not in ps,
                        f"another resident host may own the shared device: {sibling.name}")
        elif (sibling/"resident.pid").exists():
            pid = int((sibling/"resident.pid").read_text().strip())
            require(pid not in processes(), f"another resident host is starting: {sibling.name}")
    return result
