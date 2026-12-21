"""Raster preview from exact approved manifest + candidate atlas and controller output.
Not a browser screenshot; use to inspect the candidate park and gait."""
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
import json,subprocess
R=Path(__file__).resolve().parents[2];A=R/'assets/technical_v015';B=R/'assets/motion_v018';D=R/'design'
m=json.loads((A/'manifest.v0.15.1.json').read_text());
bg=Image.open(B/'park_floor_candidate.jpg').convert('RGBA');atlas={'world':Image.open(A/'atlas_world.png').convert('RGBA')}
P=lambda x,y:(640+64*(x-y),180+32*(x+y))
props=m['scene']['props']+json.loads((B/'park_decor.json').read_text())['props']+m['scene']['stools']+[m['scene']['cart']]
def font(n,bold=False):return ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans'+('-Bold' if bold else '')+'.ttf',n)
def sprite(img,o):
 f=m['frames'][o['frame']];x,y,w,h=f['rect'];sc=f.get('drawScale',.5*f.get('displayScale',1));a=atlas[f['page']].crop((x,y,x+w,y+h))
 if sc!=1:a=a.resize((round(w*sc),round(h*sc)),Image.Resampling.LANCZOS)
 px,py=P(*o['at'])
 if o.get('seatItem'):
  b=m['frames']['world.stool.a'];bs=.5*b.get('displayScale',1);px+=(b['marksPx']['seat'][0]-b['anchorPx'][0])*bs-(f['marksPx']['hipSeat'][0]-f['anchorPx'][0])*sc;py+=(b['marksPx']['seat'][1]-b['anchorPx'][1])*bs-(f['marksPx']['hipSeat'][1]-f['anchorPx'][1])*sc
 img.alpha_composite(a,(round(px-f['anchorPx'][0]*sc),round(py-f['anchorPx'][1]*sc)))
def render(n):
 im=bg.copy();o={**n,'frame':n['id']};item=props+[o]
 for o in sorted(item,key=lambda k:k['depth']):sprite(im,o)
 return im
labels={'arrival':'Đi đến xe','receive':'Nhận ly','walk-seat':'Cầm ly và đi','mount':'Đến ghế','seated':'Ngồi','stand':'Đứng dậy','dismount':'Rời ghế','leave':'Rời quán','entry-wait':'Đứng yên','wait':'Đợi'}
n={'id':'world.npc.idle.dr','at':[1,4],'depth':5.08};im=render(n);d=ImageDraw.Draw(im)
d.rounded_rectangle((15,15,650,73),radius=12,fill='#fff9e9');d.text((29,23),'CÀ PHÊ NHỎ · NPC GỐC KHÔI PHỤC · v0.18.1',font=font(19,True),fill='#2b4b33');d.text((30,47),'Cảnh ghép từ asset game · chưa phải screenshot trình duyệt',font=font(13),fill='#5e644e')
im.convert('RGB').save(D/'PARK_GAMEPLAY_REVIEW_v0.18.1.png')
