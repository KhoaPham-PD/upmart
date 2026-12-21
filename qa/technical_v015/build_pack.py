"""Reproducible technical spike: non-destructive crop/scale/atlas from approved source.
Run python qa/technical_v015/build_pack.py from studio. No external assets/network.
"""
from pathlib import Path
from PIL import Image, ImageDraw
import numpy as np, json, hashlib, math
R=Path(__file__).resolve().parents[2]
OUT=R/'assets/technical_v015'; OUT.mkdir(exist_ok=True)
S=json.loads((R/'assets/calibration/manifest.v0.14.1.json').read_text())
sha=lambda p: hashlib.sha256(p.read_bytes()).hexdigest()
for v in S['assets'].values(): assert sha(R/v['path'])==v['sha256']
source={k:Image.open(R/v['path']).convert('RGBA') for k,v in S['assets'].items()}
groups={'world':[], 'hud':[], 'candidate':[]}
# Local sourceRect x/y ratios fitted by visual inspection of contact sheet. Pixel ground/pelvis
# are approximate registration marks, independent of footprint and not measured 3D camera.
def add(id,key,i,group,height,anchor=None,scale=None,secondary=None,status='pilot'):
 c=S['assets'][key]['cells'][i]; x0,y0,x1,y1=c['sourceRect']; w=x1-x0; h=y1-y0
 crop=source[key].crop((x0,y0,x1,y1))
 # all resize factors are uniform. 2 physical px / logical px; source master untouched.
 sc=2*height/(c['bbox'][3]-c['bbox'][1]) if scale is None else 2*scale
 W,H=max(1,round(w*sc)),max(1,round(h*sc))
 sprite=crop.resize((W,H),Image.Resampling.LANCZOS)
 if anchor is None:
  a=c.get('estimatedGroundAnchorPx',[(c['bbox'][0]+c['bbox'][2])/2,c['bbox'][3]-1])
  anchor=((a[0]-x0)/w,(a[1]-y0)/h)
 pivot=[round(anchor[0]*W,3),round(anchor[1]*H,3)]
 d={'id':id,'sourceKey':key,'sourceCell':i,'sourceRect':[x0,y0,w,h],
    'sourceSha256':S['assets'][key]['sha256'],'sourceScale':round(sc,6),
    'size':[W,H],'anchorPx':pivot,'status':status}
 if secondary: d['marksPx']={k:[round(v[0]*W,3),round(v[1]*H,3)] for k,v in secondary.items()}
 if group=='hud': d['anchorPx']=[W/2,H/2]
 groups[group].append((d,sprite))
# Preserve earlier logical heights unless needed for seating/pivot.
add('world.cart.a','cart',0,'world',225,(.50,.93),secondary={'serviceFacing':(.21,.88)})
add('world.stool.a','stool',0,'world',60,(.50,.85),secondary={'seat':(.50,.18)})
add('world.npc.base','npc',0,'world',160,(.51,.971))
walkH=np.median([c['bbox'][3]-c['bbox'][1] for c in S['assets']['walk']['cells']])
for i,px in enumerate([.48,.50,.50,.49]):
 add(f'world.npc.walk.dr.{i}','walk',i,'world',160,(px,.975),scale=160/walkH)
idleH=np.median([c['bbox'][3]-c['bbox'][1] for c in S['assets']['npc_directions']['cells']])
for i,di in enumerate(['dr','dl','ul','ur']):
 add('world.npc.idle.'+di,'npc_directions',i,'world',160,(.50,.972),scale=160/idleH)
actionH=S['assets']['actions']['cells'][0]['bbox'][3]-S['assets']['actions']['cells'][0]['bbox'][1]
for i,(name,anchor) in enumerate([('idle',(.51,.973)),('receive',(.33,.973)),('carry',(.5,.973)),('seated',(.55,.97))]):
 sc=160/actionH*(.75 if i==3 else 1)
 add('world.npc.action.'+name,'actions',i,'world',160,anchor,scale=sc,
     secondary={'hipSeat':(.38,.66)} if i==3 else ({'handEstimate':(.91,.40)} if i==1 else None),
     status='baked-cup-pose' if i>=2 else 'pilot')
for id,i,h,anchor in [('tree',0,235,(.50,.945)),('planter',1,80,(.50,.86)),('bench',3,78,(.50,.86))]:
 add('world.park.'+id,'environment',i,'world',h,anchor)
add('world.park.lamp','lamp_vn',0,'world',220,status='owner-visual-approved-technical-pilot')
add('hud.cash','cash',0,'hud',60)
for i,name in enumerate(['build','shop','inventory','menu','report','coffee','milk','coffee_black','coffee_milk']):
 add('hud.'+name,'icons',i,'hud',60)
# Quarantine geometry-inconsistent cart rotation samples; not referenced by scene.
for i in range(4):
 add('candidate.cart.'+'abcd'[i],'cart_directions',i,'candidate',225,(.50,.93),status='rotation-blocked')
# Stable ordered shelf pack, four transparent pixels of guard on each side, no rotated regions.
def pot(n): return 1<<max(0,(n-1).bit_length())
pages={}; frames={}
for group,entries in groups.items():
 width=2048 if group=='world' else 1024
 placements=[];x=y=0;row=0;guard=4
 for d,s in sorted(entries,key=lambda v:(-v[1].height,v[0]['id'])):
  w,h=s.size;fw=w+2*guard;fh=h+2*guard
  assert fw<=width
  if x+fw>width:x=0;y+=row;row=0
  placements.append((d,s,x+guard,y+guard))
  x+=fw;row=max(row,fh)
 height=pot(y+row);assert height<=2048, (group,height)
 atlas=Image.new('RGBA',(width,height))
 for d,s,x,y in placements:
  # paste without mask preserves source RGBA values, not alpha multiplied twice
  atlas.paste(s,(x,y));d['page']=group;d['rect']=[x,y,s.width,s.height];frames[d['id']]=d
 p=OUT/f'atlas_{group}.png';atlas.save(p,optimize=True);pages[group]={'path':p.name,'size':list(atlas.size),'sha256':sha(p),'decodedRGBABytes':width*height*4,'fileBytes':p.stat().st_size,'guardPx':guard}
# Single render surface for 8x8, independent collision grid. Use same approved tile
# source, not 64 separately clipped diamonds. Opaque fill under alpha texture, exact mask.
b=S['assets']['tile']['cells'][0]['bbox']
tex=source['tile'].crop(b).resize((2048,1024),Image.Resampling.LANCZOS)
ground=Image.new('RGBA',tex.size,(210,184,160,255));ground.alpha_composite(tex)
mask=Image.new('L',ground.size);d=ImageDraw.Draw(mask);d.polygon([(1024,0),(2047,512),(1024,1023),(0,512)],fill=255);ground.putalpha(mask)
p=OUT/'plot_ground_8x8.png';ground.save(p,optimize=True)
pages['ground']={'path':p.name,'size':list(ground.size),'sha256':sha(p),'decodedRGBABytes':2048*1024*4,'fileBytes':p.stat().st_size,'sourceSha256':S['assets']['tile']['sha256'],'surface':'continuous 8x8; individual tile repeat not proven'}
M={'version':'0.15','status':'technical-spike-not-production','projection':{'grid':[8,8],'tileLogical':[128,64],'density':2,'camera':'2:1 dimetric display target; source camera unknown','origin':'entry cell center'},
   'pages':pages,'frames':frames,'scene':{'cart':{'frame':'world.cart.a','cells':[[2,3],[3,3]],'at':[2.5,3],'depth':6.05},
   'stools':[{'frame':'world.stool.a','cells':[[x,5]],'at':[x,5],'depth':x+5} for x in (2,4)],
   'props':[{'frame':'world.park.tree','at':[-1,3.4],'depth':2.4},{'frame':'world.park.bench','at':[3.6,-1.2],'depth':2.4},{'frame':'world.park.planter','at':[2,7.7],'depth':9.7},{'frame':'world.park.lamp','at':[7.9,.0],'depth':7.9}]},
   'motion':{'fps':6,'walkDR':[f'world.npc.walk.dr.{i}' for i in range(4)],'walkOther':'direction-specific idle pose with visual translation; no mirrored gait','receive':'empty-hand pose, confirmed only','carry':'baked cup pose, confirmed only','seated':'align hipSeat to stool seat mark; one seated pose, confirmed only','status':'pilot; no independent cup prop, no animation production gate'},
   'excluded':['environment:2 historical old lamp','candidate cart a-d in runtime scene','gold','new SKU'],
   'license':'source provenance recorded; commercial use verification pending'}
(OUT/'manifest.json').write_text(json.dumps(M,ensure_ascii=False,indent=2)+'\n')
print(json.dumps({'frames':len(frames),'pages':pages,'rawOriginalRGBABytes':sum(v['dimensionsPx'][0]*v['dimensionsPx'][1]*4 for v in S['assets'].values())},indent=2))
