import datetime, json, os, pathlib, subprocess, sys
here = pathlib.Path(__file__).resolve().parent
base = here
tool = pathlib.Path('/Volumes/AndroidDev/Projects/HomeTransPro-vp-restore-AEmbyC')
deveco = "/Applications/DevEco-Studio.app/Contents"
root = None
state_path = base / "vp-dag/dag-run-state.json"
def stamp():
    return datetime.datetime.now(datetime.timezone.utc).isoformat()
def append(file, value):
    with (here / file).open("a") as f:
        f.write(json.dumps(dict(time=stamp(), **value), ensure_ascii=False) + "\n")
import time
state = {}
while True:
    try:
        state = json.loads(state_path.read_text())
        first = json.loads((here / "vp-runner-start.json").read_text())
        if first.get("run_id") == state.get("run_id"):
            break
    except (FileNotFoundError, ValueError):
        pass
    time.sleep(.5)
if state["status"]!="waiting_external":
    append("host-events.jsonl",{"stop":state["status"],"error":state.get("error")})
    sys.exit(0)
setup=json.loads((here/"setup.json").read_text())
vars=setup["projects"]["vp"]["variables"]
assert pathlib.Path(vars["SKILLS_ROOT"]).resolve() == (tool/"skills").resolve()
env_script = here/"device-env.sh"
assert env_script.is_file(), str(env_script)
device_environment = subprocess.run(["/bin/zsh", "-c", 'source /Volumes/AndroidDev/env.sh && source "$1" && export DEVECO_HOME="$2" && /usr/bin/env -0',"vp-host-env",str(env_script),deveco],check=True,stdout=subprocess.PIPE).stdout
env={k.decode():v.decode() for entry in device_environment.split(b"\x00") if b"=" in entry for k,v in [entry.split(b"=",1)]}
assert env.get("ADB_SERVER_SOCKET"), "private ADB socket missing"
assert env.get("ANDROID_SERIAL", vars["ADB_SERIAL"]) == vars["ADB_SERIAL"]
env["ANDROID_SERIAL"]=vars["ADB_SERIAL"]
env["DEVECO_HOME"] = deveco
env["PATH"] = str(pathlib.Path(deveco)/"sdk/default/openharmony/toolchains") + os.pathsep + env["PATH"]
device_vars={k: env[k] for k in ("ADB_SERVER_SOCKET","ANDROID_ADB_SERVER_PORT","ADB_LOCAL_TRANSPORT_MAX_PORT","ANDROID_SERIAL","ANDROID_HOME","ANDROID_SDK_ROOT","ANDROID_USER_HOME","ANDROID_AVD_HOME","ANDROID_EMULATOR_HOME","DEVECO_HOME","GRADLE_USER_HOME","JAVA_HOME","PATH") if env.get(k)}
adb=pathlib.Path(env["ANDROID_HOME"])/"platform-tools/adb"
devices=subprocess.check_output([str(adb),"devices"],env=env,text=True)
listed = [row.split()[0] for row in devices.splitlines() if row.endswith("\tdevice")]
assert listed==[vars["ADB_SERIAL"]], (listed,vars["ADB_SERIAL"])
(here/"host-environment.json").write_text(json.dumps({"environment":device_vars,"online_android":listed,"tool":str(tool)},ensure_ascii=False,indent=2)+"\n")
prompt=(here/"host-input.txt").read_text() + "\n本轮已核对环境和输入为\n" + json.dumps({k:vars.get(k) for k in ("ANDROID","HMOS","APK_PATH","ADB_SERIAL","SKILLS_ROOT","APP_MODULE")},ensure_ascii=False,indent=2) + "\n当前 run 的控制目录为 "+str(state_path.parent)+"。"
(here/"host-input-effective.txt").write_text(prompt+"\n")
codex_cmd=["codex"]
for name,val in device_vars.items():
    codex_cmd.extend(["-c","shell_environment_policy.set."+name+"="+json.dumps(val,ensure_ascii=False)])
codex_cmd.extend(["app-server","--stdio"])
idle = False
pending = {}
done_messages = {}
sequence = 3
with (here / "app-server.stderr.log").open("a") as err:
    server = subprocess.Popen(codex_cmd, env=env, cwd=tool, stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=err, text=True, bufsize=1)
    (here/"pids.json").write_text(json.dumps({"host":os.getpid(),"server":server.pid,"root":root,"start":stamp()}))
    def send(obj):
        server.stdin.write(json.dumps(obj,ensure_ascii=False)+"\n")
        server.stdin.flush()
    def req(i,method,params):
        append("host-events.jsonl",{"request":method,"id":i})
        send({"id":i,"method":method,"params":params})
    try:
        req(1,"initialize",{"clientInfo":{"name":"vp_workflow_host","title":"VP workflow host","version":"1"},"capabilities":{"experimentalApi":True}})
        for line in server.stdout:
            msg=json.loads(line)
            if "error" in msg and "id" in msg:
                append("host-events.jsonl",{"protocolError":msg})
                break
            if "result" in msg and "id" in msg:
                i=msg["id"]
                append("host-events.jsonl",{"response":i,"ok":True})
                if i==1:
                    send({"method":"initialized","params":{}})
                    req(2,"thread/start",{"cwd":str(tool),"approvalPolicy":"never","sandbox":"danger-full-access","ephemeral":False})
                elif i==2:
                    root=msg["result"]["thread"]["id"]
                    (here/"root.json").write_text(json.dumps({"threadId":root,"run_id":state["run_id"],"start":stamp(),"devEcoHome":deveco})+"\n")
                    req(3,"turn/start",{"threadId":root,"input":[{"type":"text","text":prompt}]})
                continue
            m=msg.get("method","")
            params=msg.get("params",{})
            if m.startswith("codex/event/") or m.endswith("Delta") or m.endswith("/delta"):
                continue
            if "id" in msg:
                append("host-events.jsonl",{"serverRequest":m,"id":msg["id"],"notice":"requires host attention"})
                break
            if m=="item/completed":
                item=params.get("item",{})
                append("workflow.jsonl",{"method":m,"threadId":params.get("threadId"),"turnId":params.get("turnId"),"item":item})
                if item.get("type")=="agentMessage":
                    append("messages.jsonl",{"threadId":params.get("threadId"),"turnId":params.get("turnId"),"text":item.get("text"),"phase":item.get("phase")})
            elif m in ("thread/tokenUsage/updated","turn/completed","turn/started","error","thread/status/changed"):
                if m=="turn/completed":
                    turn=params.get("turn",{})
                    params={"threadId":params.get("threadId"),"turn":{k:turn.get(k) for k in ("id","status","error")}}
                append("host-events.jsonl",{"method":m,"params":params})
            if m=="item/completed" and params.get("item",{}).get("type")=="agentMessage" and params["item"].get("phase")=="final_answer":
                done_messages[(params.get("threadId"),params.get("turnId"))]=params["item"].get("text","")
            if m=="turn/started" and params.get("threadId")==root:
                idle=False
                pending.clear()
            if m=="turn/completed" and params.get("threadId")!=root:
                key=(params.get("threadId"),params["turn"]["id"])
                pending[key]={"threadId":key[0],"turnId":key[1],"status":params["turn"]["status"],"text":done_messages.get(key,"")}
            if m=="turn/completed" and params.get("threadId")==root:
                idle=True
            if m=="turn/completed" and params.get("threadId")==root:
                state=json.loads(state_path.read_text())
                if state.get("status") in ("completed","completed_with_failures","failed","blocked","waiting_human") or params["turn"]["status"] in ("failed","interrupted"):
                    append("host-events.jsonl",{"stop":state.get("status"),"error":state.get("error"),"turn":params["turn"]})
                    break
            if idle and pending:
                state=json.loads(state_path.read_text())
                if state.get("status")=="waiting_external":
                    sequence+=1
                    note="HomeTransPro 宿主收到以下真实子会话完成回调。请按原工具规则消费事件并检查台账，若已处理则以台账为准。\n"+json.dumps(list(pending.values()),ensure_ascii=False)
                    append("host-events.jsonl",{"relayed":list(pending.values())})
                    pending.clear()
                    idle=False
                    req(sequence,"turn/start",{"threadId":root,"input":[{"type":"text","text":note}]})
        else:
            append("host-events.jsonl",{"end":"app-server closed stdout","returncode":server.poll()})
    finally:
        server.stdin.close()
        try:
            server.wait(timeout=12)
        except subprocess.TimeoutExpired:
            server.terminate()
