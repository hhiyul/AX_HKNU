import json, pathlib, subprocess, concurrent.futures
root=pathlib.Path(__file__).resolve().parent.parent
assets=json.loads((root/'design-context/assets.json').read_text())
def get(item):
 name,url=item;p=root/'public/assets'/name
 if p.exists() and p.stat().st_size:return None
 r=subprocess.run(['curl','-f','-L','--retry','2','--connect-timeout','15','--max-time','90','-sS',url,'-o',str(p)],capture_output=True)
 if r.returncode or not p.exists() or not p.stat().st_size:
  p.unlink(missing_ok=True);return name+': '+r.stderr.decode()[-160:]
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as ex:
 errors=[v for v in ex.map(get,assets.items()) if v]
print(json.dumps({'assets':len(assets),'failed':len(errors),'examples':errors[:3]},ensure_ascii=False))
