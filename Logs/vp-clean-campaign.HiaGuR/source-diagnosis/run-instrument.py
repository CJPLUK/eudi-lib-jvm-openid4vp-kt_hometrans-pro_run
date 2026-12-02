from pathlib import Path
import sys,re,subprocess
d=Path.cwd();mode=sys.argv[1];out=d/f'fixed-{mode}.log'
serial='emulator-5682'; adb=str(d/'device-bin/adb')
def call(*args):return subprocess.run([adb,'-s',serial,*args],capture_output=True,text=True,timeout=460)
pkg='eu.eudi.bench.openid4vp'
assert call('emu','avd','name').stdout.splitlines()[0]=='VP_HiaGuR_source'
runner=next(l.split()[0].split(':',1)[1] for l in call('shell','pm','list','instrumentation').stdout.splitlines() if '(target='+pkg+')' in l)
p=['shell','am','instrument','-w','-r']
if mode=='signed':p+=['-e','class','bench.tests.ButtonInstrumentedTest#signedDcApiButtonsValidateTrustedAndUntrustedSignatures']
assert mode in ('signed','all')
r=call(*p,runner);text=r.stdout+r.stderr;out.write_text(text)
names=[]
for group in re.split(r'INSTRUMENTATION_STATUS_CODE: ',text):
 names+=re.findall(r'^INSTRUMENTATION_STATUS: test=(.+)$',group,re.M)
print('tests',list(dict.fromkeys(names)),'rc',r.returncode, 'result',text[-1200:])
required=1 if mode=='signed' else 6
assert r.returncode==0 and re.search(r'^OK \('+str(required)+r' tests?\)',text,re.M),out
