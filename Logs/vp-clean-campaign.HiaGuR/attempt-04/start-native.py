from pathlib import Path
from datetime import datetime,timezone
import os,json,subprocess
run=Path(__file__).resolve().parent
cfg=json.loads((run/'setup.json').read_text())
vp=cfg['projects']['vp']
dest=Path(vp['variables']['HMOS']); control=Path(vp['dag_dir'])
assert not (dest.exists() or control.exists()), 'expected brand-new target and control directories'
skills=Path(cfg['skills_root'])
assert os.environ['DEVECO_HOME']=='/Applications/DevEco-Studio.app/Contents'
assert os.environ['ANDROID_SERIAL']==vp['variables']['ADB_SERIAL']
adb=Path('/Volumes/AndroidDev/SDK/platform-tools/adb')
lines=subprocess.check_output([adb,'devices'],text=True).splitlines()
assert [x.split() for x in lines[1:] if x.strip()]==[[os.environ['ANDROID_SERIAL'],'device']],lines
present=subprocess.check_output([adb,'-s',os.environ['ANDROID_SERIAL'],'shell','pm','list','packages','eu.eudi.bench.openid4vp'],text=True).strip()
assert not present, present
with (run/'live.log').open('a') as f:
 print(f'[{datetime.now(timezone.utc).isoformat()}] 启动准备  独立模拟器已还原全新状态，本轮源码 APK 和设备按钮回归通过。正在启动 HomeTransPro 原生 full 运行。',file=f)
proc=subprocess.run(['node',str(skills/'a2h-app-migrate/scripts/dag_runner.mjs'),'run','--workflow',str(skills/'a2h-app-migrate/references/workflow.yaml'),'--run-dir',str(control),'--profile','full','--vars',json.dumps(vp['variables'])],cwd=skills.parent,capture_output=True)
(run/'vp-runner-start.stderr.log').write_bytes(proc.stderr)
(run/'vp-runner-start.exit').write_text(str(proc.returncode)+'\n')
tmp=run/'vp-runner-start.json.part'
tmp.write_bytes(proc.stdout);tmp.replace(run/'vp-runner-start.json')
r=json.loads(proc.stdout);print(r['run_id'],r['status'],r['current_node'],(r.get('error') or {}).get('message','')[:750])
