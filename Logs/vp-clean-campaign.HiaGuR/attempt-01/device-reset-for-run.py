from pathlib import Path
import subprocess,sys,time
d=Path(__file__).resolve().parent
adb=str(d/'device-bin/adb');serial='emulator-5680';pkg='eu.eudi.bench.openid4vp'
def call(*a):
 return subprocess.check_output([adb,'-s',serial,*a],text=True,stderr=subprocess.STDOUT).strip()
assert call('emu','avd','name').splitlines()[0]=='VP_HiaGuR_r01'
print('Before wipe, app and test packages:',call('shell','pm','list','packages',pkg))
for package in (pkg+'.test',pkg): assert call('uninstall',package)=='Success'
print(call('emu','kill'))
for i in range(40):
 cp=subprocess.run(['ps','-p',(d/'device-emulator.pid').read_text().strip(),'-o','stat='],capture_output=True,text=True)
 if cp.returncode or 'Z' in cp.stdout: break
 time.sleep(1)
else:raise RuntimeError('previous isolated emulator still running')
subprocess.run([sys.executable,str(d/'device-boot.py'),'migration'],check=True)
assert not call('shell','pm','list','packages',pkg)
assert not call('shell','pm','list','instrumentation',pkg)
print('new cold boot with -wipe-data. No VP app/test packages nor instrumentation.')
