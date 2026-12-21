"""Pack actual transparent Blender renders. Verify plant positions in world space."""
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
import json,hashlib,math
R=Path(__file__).resolve().parents[2]; A=R/'assets/motion_v018'
m=json.loads((A/'bake_metadata.json').read_text()); entries=m['frames'];checks=[]
def check(n,p,detail=None):
 checks.append({'name':n,'status':'PASS' if p else 'FAIL','detail':detail})
 if not p:raise AssertionError(n)
check('80 unique source frames',len(entries)==80 and len({e['id'] for e in entries})==80)
dirs={'dr':(0,1),'dl':(1,0),'ul':(0,-1),'ur':(-1,0)}
ix={e['id']:e for e in entries}; E=[]; max_drift=0;max_z=0
for d,fwd in dirs.items():
 for kind in ('walk','carry'):
  for i in range(8):
   e=ix[f'{kind}_{d}_{i}'];p=i/8
   for j,f in enumerate(e['feet']):
    if not f['stance']:continue
    # Contact point in WORLD coordinates after root motion. Contact stays constant in each half cycle.
    q=(p+j*.5)%1
    # Compare each stance sample against corresponding first sample in this planted interval.
    i0=0 if j==0 else 4
    base=ix[f'{kind}_{d}_{i0}']['feet'][j]['world']
    world=[f['world'][k]+fwd[k]*(i-i0)/16 for k in (0,1)]
    max_drift=max(max_drift,math.dist(world,base[:2]))
    max_z=max(max_z,abs(f['world'][2]))
check('Stance drift below 0.00002 tile across walk and carry all directions',max_drift<2e-5,max_drift)
check('Planted soles at ground within 0.00002 tile',max_z<2e-5,max_z)
maxh=0
for e in entries:
 im=Image.open(A/e['file']);assert im.mode=='RGBA' and im.size==(256,256)
 box=im.getchannel('A').getbbox();assert box and min(box[0],box[1],256-box[2],256-box[3])>0
 # preserve physical registration, exact crop and no rescale
 b=(max(0,math.floor(min(box[0],e['root'][0]))-1),max(0,math.floor(min(box[1],e['root'][1]))-1),min(256,math.ceil(max(box[2],e['root'][0]))+1),min(256,math.ceil(max(box[3],e['root'][1]))+1))
 crop=im.crop(b);E.append((e,crop,b));maxh=max(maxh,crop.height)
check('All renders RGBA with no silhouette clip, 256 origin retained',True)
w=2048;gap=4;x=y=row=0;placements=[]
for e,im,b in sorted(E,key=lambda a:-a[1].height):
 if x+im.width+2*gap>w:x=0;y+=row;row=0
 placements.append((e,im,b,x+gap,y+gap));x+=im.width+2*gap;row=max(row,im.height+2*gap)
h=1<<(y+row-1).bit_length();atlas=Image.new('RGBA',(w,h));frames={}
for e,im,b,x,y in placements:
 atlas.paste(im,(x,y));frames[e['id']]={'page':'motion','rect':[x,y,im.width,im.height],'anchorPx':[round(e['root'][0]-b[0],5),round(e['root'][1]-b[1],5)],'hipPx':[round(e['hip'][0]-b[0],5),round(e['hip'][1]-b[1],5)],'drawScale':1,'footPx':[[round(f['pixel'][0]-b[0],5),round(f['pixel'][1]-b[1],5)] for f in e['feet']],'sourceSha256':hashlib.sha256((A/e['file']).read_bytes()).hexdigest()}
atlas.save(A/'atlas_motion.png',optimize=True)
check('Packed rectangles valid and all source crops exact',all(atlas.crop((x,y,x+im.width,y+im.height)).tobytes()==im.tobytes() for e,im,b,x,y in placements),[w,h])
for i,(e,im,b,x,y) in enumerate(placements):
 for ee,ii,bb,xx,yy in placements[i+1:]:
  assert not(x-gap<xx+ii.width+gap and xx-gap<x+im.width+gap and y-gap<yy+ii.height+gap and yy-gap<y+im.height+gap)
check('4 px atlas guards do not overlap',True)
check('Four distinct directions × eight walk and eight carry plus 16 action poses', all(f'{k}_{d}_{i}' in frames for k in ['walk','carry'] for d in dirs for i in range(8)) and all(f'{k}_{d}' in frames for k in ['idle','hold','receive','seated'] for d in dirs))
check('Every render unique',len(set(f['sourceSha256'] for f in frames.values()))==80)
manifest={'version':'0.18','status':'technical-motion-candidate-not-approved-art','source':'v0.16 procedural rig refined with analytic two-bone IK; no approved sprite overwritten','atlas':'atlas_motion.png','size':[w,h],'framesPerCycle':8,'strideTiles':.5,'samplesPerTile':16,'frames':frames}
(A/'manifest.json').write_text(json.dumps(manifest,indent=2))
(R/'qa/motion_v018/asset_qa.json').write_text(json.dumps({'scope':'Actual Blender PNGs, computed ankle/sole contact coordinates and atlas pixels; not real device/visual QA', 'checks':checks},indent=2))
print('PASS',len(checks),'atlas',w,h,'max drift',max_drift,'max z',max_z)
