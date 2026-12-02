import sys,json,subprocess,hashlib,shutil,os
from pathlib import Path
b=Path(__file__).resolve().parent
n=int(sys.argv[1])
r=b/f'attempt-{n:02}'; src=Path('/Volumes/AndroidDev/Projects/eudi-openid4vp-bench')
source=src.parent/f'vp-android-HiaGuR-r{n:02}'; target=src.parent/f'vp-harmony-HiaGuR-r{n:02}'
cfg=json.loads((b/'attempt-01/setup.json').read_text())
vp=cfg['projects']['vp']; paths=vp['variables']
sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest()
assert sha(Path(cfg['tool_snapshot_path'])/'skills/a2h-utg-explorer/scripts/utg_explorer/adapters.mjs')==cfg['restore_implementation_sha256']
assert not (source.exists() or target.exists() or (r/'vp-dag').exists())
ls=subprocess.check_output(['git','ls-files','-co','--exclude-standard','-z'],cwd=src).decode().split('\0')
source.mkdir(); manifest={}
for f in sorted(set(ls)-{''}):
 a=src/f
 if not a.is_file():continue
 dest=source/f
 dest.parent.mkdir(parents=True,exist_ok=True)
 shutil.copy2(a,dest);manifest[f]=sha(a);assert sha(dest)==manifest[f]
(source/'local.properties').write_text('sdk.dir=/Volumes/AndroidDev/SDK\n')
(r/'source-sha256.json').write_text(json.dumps(manifest,sort_keys=True,indent=2)+'\n')
apk=source/'vpapp/build/outputs/apk/debug/vpapp-debug.apk'
paths.update(ANDROID=str(source),HMOS=str(target),APK_PATH=str(apk))
vp.pop('apk_sha256',None);vp['dag_dir']=str(r/'vp-dag')
(r/'setup-preparation.json').write_text(json.dumps(cfg,indent=2)+'\n')
with (r/'android-regression.log').open('w') as log:
 subprocess.run(['./gradlew','--no-build-cache','--rerun-tasks',':vpapp:assembleDebug',':vpapp:assembleDebugAndroidTest',':vpapp:verifyAllPublicApis'],cwd=source,stdout=log,stderr=subprocess.STDOUT,check=True)
vp['apk_sha256']=sha(apk);(r/'setup.json').write_text(json.dumps(cfg,indent=2)+'\n')
print(source,vp['apk_sha256'])
