"""Compose a non-interactive park floor from the approved ground material.
The original plot/image/footprints remain unchanged. New decorative surround is a candidate."""
from pathlib import Path
from PIL import Image,ImageDraw,ImageFilter,ImageEnhance
import random,math,json
R=Path(__file__).resolve().parents[2];A=R/'assets/technical_v015';O=R/'assets/motion_v018'
rng=random.Random(18)
W,H=1280,800
# Organic lawn color from low frequency deterministic noise, not a new world gameplay layer.
low=Image.new('RGB',(70,44));p=low.load()
for y in range(44):
 for x in range(70):
  n=rng.randint(-13,13);p[x,y]=(119+n,151+n,99+n)
bg=low.resize((W,H),Image.Resampling.BICUBIC).convert('RGBA')
# Fine subdued grass grain, baked once (no costly per-frame noise).
d=ImageDraw.Draw(bg,'RGBA')
for _ in range(14000):
 x,y=rng.randrange(W),rng.randrange(H);n=rng.randrange(20,55)
 d.line((x,y,x+rng.choice([-1,0,1]),y-rng.choice([1,2,3])),fill=(66,103,48,n))
bg=Image.alpha_composite(low.resize((W,H),Image.Resampling.BICUBIC).convert('RGBA'),bg)
P=lambda x,y:(round(640+64*(x-y)),round(180+32*(x+y)))
def diamond(x,y):a,b=P(x,y);return [(a,b-32),(a+64,b),(a,b+32),(a-64,b)]
g=Image.open(A/'plot_ground_8x8.png').convert('RGBA')
# A texture tile extracted from the *approved* plot material, with 2:1 mask.
sample=g.crop((896,448,1152,576)).resize((128,64),Image.Resampling.LANCZOS).convert('RGB')
mask=Image.new('L',(128,64));ImageDraw.Draw(mask).polygon([(64,0),(127,32),(64,63),(0,32)],fill=255)
# Paving ring outside gameplay cells. Paved grey/tan variation all on visual layer.
for x in range(-3,11):
 for y in range(-3,11):
  if not(-2<=x<=9 and -2<=y<=9):continue
  if 0<=x<8 and 0<=y<8:continue
  if -1<=x<=8 and -1<=y<=8:base=(169,166,145)
  else:base=(155,159,142)
  v=rng.randint(-12,12);tile=Image.blend(sample,Image.new('RGB',sample.size,tuple(max(0,min(255,n+v)) for n in base)),.67).convert('RGBA');tile.putalpha(mask)
  a,b=P(x,y);bg.alpha_composite(tile,(a-64,b-32))
  ImageDraw.Draw(bg).line(diamond(x,y)+[diamond(x,y)[0]],fill=(145,145,128,255),width=1)
# Shared private plot authority: EXACT prior raster placement.
bg.alpha_composite(g.resize((1024,512),Image.Resampling.LANCZOS),(128,148))
# Warm paving seams are decorative not selectable grid; preserve original plot boundary.
overlay=Image.new('RGBA',(W,H));d=ImageDraw.Draw(overlay)
for x in range(8):
 for y in range(8):
  pts=diamond(x,y);d.line(pts+[pts[0]],fill=(112,91,69,33),width=1)
d.line([P(-.5,-.5),P(7.5,-.5),P(7.5,7.5),P(-.5,7.5),P(-.5,-.5)],fill=(248,245,220,230),width=2)
bg=Image.alpha_composite(bg,overlay)
# Subtle vignette at image edges, no shadow over HUD.
fade=Image.new('RGBA',(W,H),(0,0,0,0));f=fade.load()
for y in range(H):
 for x in range(W):
  r=((x-W/2)/(W*.72))**2+((y-H/2)/(H*.75))**2
  a=int(max(0,min(24,(r-.43)*40)));f[x,y]=(31,48,23,a)
bg=Image.alpha_composite(bg,fade).convert('RGB');bg.save(O/'park_floor_candidate.jpg',quality=91,optimize=True)
# Candidate decoration placement outside player plot only. Original four prop positions preserved.
extras=[
 {'frame':'world.park.tree','at':[-1.7,0.3],'depth':-1.4},
 {'frame':'world.park.tree','at':[.7,-2.7],'depth':-2},
 {'frame':'world.park.planter','at':[-1.25,4.6],'depth':3.35},
 {'frame':'world.park.planter','at':[.4,-1.5],'depth':-1.1},
 {'frame':'world.park.planter','at':[2.0,-1.6],'depth':.4},
 {'frame':'world.park.planter','at':[5.4,-1.5],'depth':3.9},
 {'frame':'world.park.planter','at':[8.4,3.3],'depth':11.7},
 {'frame':'world.park.planter','at':[6.2,8.4],'depth':14.6},
 {'frame':'world.park.planter','at':[8.8,8.7],'depth':17.5},
]
# Avoid cropping gameplay at bottom: foreground tree is deliberately beyond southeast corner, below render.
(O/'park_decor.json').write_text(json.dumps({'status':'visual-candidate-non-interactive','props':extras},indent=2))
