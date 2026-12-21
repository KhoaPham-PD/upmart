"""Pack camera-derived proxy only; validate source image projections and stable anchors."""
from pathlib import Path
from PIL import Image
import json,hashlib,math
R=Path(__file__).resolve().parents[2];A=R/'assets/camera_v016_proxy'
M=json.loads((A/'manifest.json').read_text());camera=M['camera'];g=camera['measuredGroundPx']
def close(a,b,tol=.001):return max(abs(x-y) for x,y in zip(a,b))<=tol
def delta(p):return [p[i]-g[i] for i in range(2)]
checks=[]
def check(name,ok,detail=None):checks.append({'check':name,'status':'PASS' if ok else 'FAIL','detail':detail})
check('Actual camera +X at physical (128,64)',close(delta(camera['measuredXUnitPx']),[128,64]),delta(camera['measuredXUnitPx']))
check('Actual camera +Y at physical (-128,64)',close(delta(camera['measuredYUnitPx']),[-128,64]),delta(camera['measuredYUnitPx']))
check('Orthographic 2:1 projection scale',camera['type']=='orthographic' and abs(camera['orthoWidth']-2.82842712)<.001)
check('25 distinct bake IDs',len(M['renders'])==25 and len({r['id'] for r in M['renders']})==25)
check('Shared projected ground anchor',all(close(r['rootGroundPx'],g) for r in M['renders']))
dirvec={'DR':[128,64],'DL':[-128,64],'UL':[-128,-64],'UR':[128,-64]}
npcr=[r for r in M['renders'] if r['kind'] in ('walk','idle')]
check('20 actual NPC camera directions align with grid',len(npcr)==20 and all(close(delta(r['frontUnitPx']),dirvec[r['id'].split('_')[2]]) for r in npcr))
check('4 unique 90-degree cart rotations',sorted(r['rotationDegrees'] for r in M['renders'] if r['kind']=='cart')==[0,90,180,270])
check('Cart A/C long axis game X; B/D long axis game Y',all(close([abs(x) for x in delta(r['longAxisUnitPx'])],[128,64]) and (delta(r['longAxisUnitPx'])[0]*delta(r['longAxisUnitPx'])[1]>0)==(r['id'] in ['cart_a','cart_c']) for r in M['renders'] if r['kind']=='cart'))
check('NPC sole lower bounding mark at z=0 (not foot-lock)',all(abs(r['soleLowerBoundZ'])<.001 for r in npcr))
entries=[]; hashes=set(); allrgba=True; unclipped=True
for r in M['renders']:
 p=A/r['path']; h=hashlib.sha256(p.read_bytes()).hexdigest();r['sha256']=h;hashes.add(h)
 i=Image.open(p);allrgba &= i.mode=='RGBA' and i.size==(512,512)
 box=i.getchannel('A').getbbox();unclipped &= bool(box) and min(box[0],box[1],512-box[2],512-box[3])>=2
 # Include ground registration in crop even if outside alpha silhouette.
 x0=max(0,min(box[0],math.floor(g[0]))-2);y0=max(0,min(box[1],math.floor(g[1]))-2)
 x1=min(512,max(box[2],math.ceil(g[0]))+2);y1=min(512,max(box[3],math.ceil(g[1]))+2)
 crop=i.crop((x0,y0,x1,y1));entries.append((r,crop,[x0,y0,x1,y1]))
check('25 original transparent RGBA renders',allrgba and len(entries)==25)
check('Silhouettes not clipped at render boundary',unclipped)
check('Distinct rendered images (no duplicated file bytes)',len(hashes)==25)
placements=[];x=y=row=0;guard=4;width=2048
for r,im,b in sorted(entries,key=lambda t:(-t[1].height,t[0]['id'])):
 w,h=im.size
 if x+w+2*guard>width:x=0;y+=row;row=0
 placements.append((r,im,b,x+guard,y+guard));x+=w+2*guard;row=max(row,h+2*guard)
height=1<<(y+row-1).bit_length();assert height<=2048
atlas=Image.new('RGBA',(width,height));frames={}
for r,im,b,x,y in placements:
 atlas.paste(im,(x,y));w,h=im.size;anchor=[round(g[0]-b[0],4),round(g[1]-b[1],4)]
 frames[r['id']]={'rect':[x,y,w,h],'cropInOriginalPx':b,'anchorPx':anchor,'source':r['path'],'kind':r['kind'],'rotationDegrees':r['rotationDegrees'],'walkFrame':r['walkFrame'],'displayScale':1,'status':'proxy-quarantined'}
p=A/'atlas_proxy.png';atlas.save(p,optimize=True)
check('Atlas rects within texture and anchor within rect',all(0<=f['rect'][0]<=width-f['rect'][2] and 0<=f['rect'][1]<=height-f['rect'][3] and all(0<=f['anchorPx'][i]<=f['rect'][2+i] for i in range(2)) for f in frames.values()))
def overlaps(a,b):return a[0]-guard<b[0]+b[2]+guard and b[0]-guard<a[0]+a[2]+guard and a[1]-guard<b[1]+b[3]+guard and b[1]-guard<a[1]+a[3]+guard
allf=list(frames.values());check('Rect guards do not overlap',not any(overlaps(a['rect'],b['rect']) for i,a in enumerate(allf) for b in allf[i+1:]))
check('Atlas preserves original pixel crops exactly',all(atlas.crop((f['rect'][0],f['rect'][1],f['rect'][0]+f['rect'][2],f['rect'][1]+f['rect'][3])).tobytes()==Image.open(A/f['source']).crop(tuple(f['cropInOriginalPx'])).tobytes() for f in frames.values()))
check('Walk clips each four sequential source frames',all({r['walkFrame'] for r in npcr if r['kind']=='walk' and r['id'].split('_')[2]==d}=={0,1,2,3} for d in dirvec))
check('Cup independent sprite',frames['cup']['kind']=='prop' and frames['cup']['source']=='cup.png')
M['atlas']={'path':'atlas_proxy.png','size':[width,height],'sha256':hashlib.sha256(p.read_bytes()).hexdigest(),'guardPx':4,'decodedRGBABytes':width*height*4};M['frames']=frames
M['status']='proxy-quarantined-not-active';M['clipFpsPreview']=6
(A/'manifest.json').write_text(json.dumps(M,indent=2)+'\n')
result={'scope':'Blender camera matrix + source PNG/atlas checks; no production art acceptance, foot lock, rendering device or performance','checks':checks}
(R/'qa/camera_v016/camera_qa.json').write_text(json.dumps(result,indent=2)+'\n')
print(f'Camera/pack: {sum(c["status"]=="PASS" for c in checks)}/{len(checks)} PASS');print([c for c in checks if c['status']!='PASS'])
if any(c['status']=='FAIL' for c in checks):raise SystemExit(1)
