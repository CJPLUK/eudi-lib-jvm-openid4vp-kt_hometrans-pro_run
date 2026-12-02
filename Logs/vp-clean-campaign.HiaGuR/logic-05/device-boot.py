import pathlib,sys,subprocess,time
d=pathlib.Path(__file__).resolve().parent
name="VP_HiaGuR_logic05"
err=(d/('device-boot-'+sys.argv[1]+'.log')).open('ab')
args=['/Volumes/AndroidDev/SDK/emulator/emulator','-avd',name,'-port','5680','-no-snapshot','-wipe-data','-no-window','-no-audio','-no-boot-anim','-gpu','swiftshader_indirect']
p=subprocess.Popen(args, stdin=subprocess.DEVNULL,stdout=err,stderr=err,start_new_session=True)
(d/'device-emulator.pid').write_text(str(p.pid)+'\n')
for i in range(180):
 if p.poll() is not None: raise RuntimeError(f'emulator exited {p.returncode}')
 try:
  r=subprocess.run([str(d/'device-bin/adb'),'-s','emulator-5680','shell','getprop','sys.boot_completed'],capture_output=True,text=True,timeout=3)
  if r.returncode==0 and r.stdout.strip()=='1':break
 except subprocess.TimeoutExpired:pass
 time.sleep(1)
else:raise RuntimeError('emulator boot did not complete')
def a(*args):
 return subprocess.check_output([str(d/'device-bin/adb'),*args],text=True).strip()
assert a('-s','emulator-5680','emu','avd','name').splitlines()[0]==name
devices=[line.split()[:2] for line in a('devices').splitlines()[1:] if line.strip()]
assert devices==[['emulator-5680','device']],devices
assert a('-s','emulator-5680','shell','getprop','ro.build.version.sdk')=='35'
print(a('devices','-l'))
print('AVD',name,'API 35')
