from pathlib import Path
import hashlib,json,itertools,math
import numpy as np
from PIL import Image
R=Path(__file__).resolve().parents[2]; A=R/'assets/technical_v015'
M=json.loads((A/'manifest.json').read_text()); S=json.loads((R/'assets/calibration/manifest.v0.14.1.json').read_text())
checks=[]
def check(n,b,d=None): checks.append({'check':n,'status':'PASS' if b else 'FAIL','detail':d})
sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest()
check('All source master hashes preserved',all(sha(R/v['path'])==v['sha256'] for v in S['assets'].values()))
check('All four page hashes, sizes, RGBA',all(sha(A/v['path'])==v['sha256'] and Image.open(A/v['path']).size==tuple(v['size']) and Image.open(A/v['path']).mode=='RGBA' for v in M['pages'].values()))
fs=list(M['frames'].values());check('33 unique IDs',len(fs)==33 and len({f['id'] for f in fs})==33)
check('No historical lamp in active pack',not any(f['sourceKey']=='environment' and f['sourceCell']==2 for f in fs))
check('Approved LED source sha used',M['frames']['world.park.lamp']['sourceSha256']==S['assets']['lamp_vn']['sha256'])
check('Four cart rotation candidates quarantined',sum(f['page']=='candidate' for f in fs)==4 and all(f['status']=='rotation-blocked' for f in fs if f['page']=='candidate'))
page_est=0
for k,v in M['pages'].items():
 im=Image.open(A/v['path']); a=np.array(im.getchannel('A')); w,h=im.size
 check(k+' POT / <=2048',all(x<=2048 and x&(x-1)==0 for x in (w,h)))
 if k!='candidate': page_est+=v['decodedRGBABytes']
 if k=='ground':continue
 regs=[f for f in fs if f['page']==k]; guard=v['guardPx']
 def rect(f): x,y,w,h=f['rect'];return (x-guard,y-guard,x+w+guard,y+h+guard)
 def overlap(a,b):return a[0]<b[2] and b[0]<a[2] and a[1]<b[3] and b[1]<a[3]
 check(k+' padded rects in bounds and nonoverlap',all(0<=p[0]<p[2]<=w and 0<=p[1]<p[3]<=h for p in map(rect,regs)) and not any(overlap(rect(x),rect(y)) for x,y in itertools.combinations(regs,2)))
 ok=True; occupied=np.zeros_like(a,dtype=bool)
 for f in regs:
  x,y,rw,rh=f['rect'];occupied[y:y+rh,x:x+rw]=True
  ax,ay=f['anchorPx'];ok &= 0<=ax<=rw and 0<=ay<=rh and np.max(a[y:y+rh,x:x+rw])>128
  for mx,my in f.get('marksPx',{}).values():ok &= 0<=mx<=rw and 0<=my<=rh
 check(k+' nonempty regions / marks in bounds',bool(ok))
 check(k+' transparent guards / no stray pixels',not np.any(a[~occupied]))
# The diamond mask has no interior transparent holes. This is not proof of repeatable tile edges.
g=np.array(Image.open(A/M['pages']['ground']['path']).getchannel('A')); yy,xx=np.indices(g.shape)
interior=(abs((xx-1024)/1024)+abs((yy-512)/512))<.995
check('Opaque continuous plot interior',bool(np.all(g[interior]==255)),{'pixels':int(interior.sum())})
raw=sum(v['dimensionsPx'][0]*v['dimensionsPx'][1]*4 for v in S['assets'].values())
check('Active decoded estimate <= proposed 20 MiB',page_est<=20*1024*1024,{'rawOriginalBytes':raw,'activeDecodedBytes':page_est,'reductionPct':round(100*(1-page_est/raw),2),'excludes candidates, GPU overhead/mips/framebuffer':True})
# In a gait, use one scale, not per-frame resizing.
walk=[M['frames'][id] for id in M['motion']['walkDR']]
check('Gait uses shared scale',len({f['sourceScale'] for f in walk})==1)
out={'scope':'PIL decoded RGBA + manifest static QA; not renderer, real devices, performance or license','checks':checks}
(R/'qa/technical_v015/pack_qa.json').write_text(json.dumps(out,indent=2)+'\n')
print(f"Pack: {sum(x['status']=='PASS' for x in checks)}/{len(checks)} PASS")
assert not any(x['status']=='FAIL' for x in checks),checks
