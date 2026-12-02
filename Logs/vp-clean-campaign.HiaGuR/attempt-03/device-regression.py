from pathlib import Path
import subprocess,hashlib,json,re,time,sys
d=Path(__file__).resolve().parent
app,test=map(Path,sys.argv[1:])
adb=str(d/'device-bin/adb')
serial='emulator-5680';pkg='eu.eudi.bench.openid4vp'
def call(*args,timeout=90):
 cp=subprocess.run([adb,'-s',serial,*args],capture_output=True,text=True,timeout=timeout)
 assert cp.returncode==0,(args,cp.returncode,cp.stderr)
 return cp.stdout.strip()
assert call('emu','avd','name').splitlines()[0]=='VP_HiaGuR_r03'
assert not call('shell','pm','list','packages',pkg)
assert 'Success' in call('install','-t',str(app))
assert 'Success' in call('install','-t',str(test))
runner=call('shell','pm','list','instrumentation')
component=next(row.split()[0].split(':',1)[1] for row in runner.splitlines() if '(target='+pkg+')' in row)
out=call('shell','am','instrument','-w','-r',component,timeout=300)
(d/'device-button-tests.log').write_text(out+'\n')
codes = {name: int(status) for name,status in re.findall(r'INSTRUMENTATION_STATUS: test=([^\n]+)\nINSTRUMENTATION_STATUS_CODE: ([-0-9]+)',out)}
assert len(codes)==6 and set(codes.values())=={0}, codes
assert re.search(r'^OK \(6 tests\)\s*$',out,re.M),out[-1500:]
(d/'device-regression.json').write_text(json.dumps({'test_result':'6/6','methods':codes,'serial':serial,'apk_sha256':hashlib.sha256(app.read_bytes()).hexdigest(),'test_apk_sha256':hashlib.sha256(test.read_bytes()).hexdigest()},indent=2)+'\n')
print(out)
