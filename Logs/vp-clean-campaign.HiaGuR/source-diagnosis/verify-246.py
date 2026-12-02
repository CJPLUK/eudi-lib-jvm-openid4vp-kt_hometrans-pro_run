import base64,json,re,shlex,subprocess,sys,time
import xml.etree.ElementTree as X
from pathlib import Path
d=Path(__file__).resolve().parent
mode=sys.argv[1]
w=d/mode;w.mkdir(exist_ok=True)
serial='emulator-5682';pkg='eu.eudi.bench.openid4vp'
def adb(*a,timeout=45):
 r=subprocess.run([str(d/'device-bin/adb'),'-s',serial,*a],capture_output=True,timeout=timeout)
 if r.returncode:raise RuntimeError((a,r.returncode,r.stdout[-200:],r.stderr[-300:]))
 return r.stdout
assert adb('emu','avd','name').decode().splitlines()[0]=='VP_HiaGuR_source'
def tree(label):
 b=adb('exec-out','uiautomator','dump','/dev/tty')
 l=b.index(b'<?xml');r=b.index(b'</hierarchy>')+len(b'</hierarchy>')
 b=b[l:r];(w/f'{label}.xml').write_bytes(b);return X.fromstring(b)
def click(n):
 x,y,z,h=map(int,re.findall(r'\d+',n.attrib['bounds']));adb('shell','input','tap',str((x+z)//2),str((y+h)//2))
def shellinput(s):
 adb('shell','input text '+shlex.quote(s))
def fill(node,s):
 click(node);adb('shell','input','keycombination','113','29');adb('shell','input','keyevent','67');shellinput(s);adb('shell','input','keyevent','111')
def screenshot(name):
 (w/f'{name}.png').write_bytes(adb('exec-out','screencap','-p'))
def match(t,c=None,contains=''):
 return next((n for n in t.iter('node') if (c is None or n.get('class')=='android.widget.'+c) and contains in n.get('text','')),None)
j={'kty':'EC','crv':'P-256','x':'zkTLfa_56qNjkw8iFQlEt_4q1gRJi5JIwuUsDH74L1A','y':'-KmZ6aBGn-UyerOOhsg81061J9IIvsZ6dzu7AY3gsWc','kid':'diag-246','use':'sig','alg':'ES256'}
x,y=[int.from_bytes(base64.urlsafe_b64decode(j[k]+'='),'big') for k in ('x','y')]
p=0xFFFFFFFF00000001000000000000000000000000FFFFFFFFFFFFFFFFFFFFFFFF
b=0x5AC635D8AA3A93E7B3EBBD55769886BC651D06B0CC53B0F63BCE3C3E27D2604B
assert max(x,y)<p and (y*y-(x*x*x-3*x+b))%p==0
args={'clientId':'diag246','legalName':'BenchVerifier','jarConfig':['ES256',{'keys':[j]}]}
body=json.dumps(args,separators=(',',':'))
(w/'input.json').write_text(json.dumps(args,indent=2)+'\n')
adb('shell','am','force-stop',pkg);adb('shell','am','start','-W','-n',pkg+'/bench.openid4vp.ui.MainActivity');time.sleep(.5)
home=tree('home');search=match(home,'EditText');assert search is not None
fill(search,'openid4vp_246')
filtered=tree('search');button=match(filtered,'Button','openid4vp_246');assert button is not None
click(button);time.sleep(.4)
page=tree('before');edit=match(page,'EditText')
if edit is None:
 adb('shell','input','swipe','430','2010','430','750','380');page=tree('before-scroll');edit=match(page,'EditText')
assert edit is not None
fill(edit,body)
page=tree('input')
edit=match(page,'EditText')
assert edit is not None and json.loads(edit.get('text',''))==args, None if edit is None else edit.get('text')
screenshot('input')
for n in range(7):
 page=tree('run-button')
 run=match(page,'Button','运行 PreregisteredClient()')
 if run is not None:break
 adb('shell','input','swipe','1020','2060','1020','690','380')
assert run is not None
click(run);time.sleep(1)
for n in range(8):
 page=tree('result')
 vals=[q.get('text','') for q in page.iter('node') if q.get('class')=='android.widget.TextView' and q.get('text','').startswith(('调用失败','调用完成'))]
 if vals:break
 adb('shell','input','swipe','1025','2120','1025','610','360')
assert vals
screenshot('result')
out=vals[0];(w/'result.txt').write_text(out+'\n')
print(out[:1050])
(w/'device-logcat.txt').write_bytes(adb('logcat','-d','-t','600'))
assert ('JWKSet cannot be empty' in out and '调用失败' in out) if mode=='before' else ('调用完成' in out and 'diag-246' in out)
