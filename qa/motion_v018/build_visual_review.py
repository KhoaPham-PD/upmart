"""Raster preview from exact approved manifest + candidate atlas and controller output.
Not a browser screenshot; use to inspect the candidate park and gait."""
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
import json,subprocess
R=Path(__file__).resolve().parents[2];A=R/'assets/technical_v015';B=R/'assets/motion_v018';D=R/'design'
m=json.loads((A/'manifest.v0.15.1.json').read_text());m['frames'].update({'motion.'+k:v for k,v in json.loads((B/'manifest.json').read_text())['frames'].items()})
bg=Image.open(B/'park_floor_candidate.jpg').convert('RGBA');atlas={'world':Image.open(A/'atlas_world.png').convert('RGBA'),'motion':Image.open(B/'atlas_motion.png').convert('RGBA')}
P=lambda x,y:(640+64*(x-y),180+32*(x+y))
props=m['scene']['props']+json.loads((B/'park_decor.json').read_text())['props']+m['scene']['stools']+[m['scene']['cart']]
def font(n,bold=False):return ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans'+('-Bold' if bold else '')+'.ttf',n)
def sprite(img,o):
 f=m['frames'][o['frame']];x,y,w,h=f['rect'];sc=f.get('drawScale',.5*f.get('displayScale',1));a=atlas[f['page']].crop((x,y,x+w,y+h))
 if sc!=1:a=a.resize((round(w*sc),round(h*sc)),Image.Resampling.LANCZOS)
 px,py=P(*o['at'])
 if o.get('seatItem'):
  b=m['frames']['world.stool.a'];bs=.5*b.get('displayScale',1);px+=(b['marksPx']['seat'][0]-b['anchorPx'][0])*bs-(f['hipPx'][0]-f['anchorPx'][0]);py+=(b['marksPx']['seat'][1]-b['anchorPx'][1])*bs-(f['hipPx'][1]-f['anchorPx'][1])
 img.alpha_composite(a,(round(px-f['anchorPx'][0]*sc),round(py-f['anchorPx'][1]*sc)))
def render(n):
 im=bg.copy();o={**n,'frame':n['id']};item=props+[o]
 for o in sorted(item,key=lambda k:k['depth']):sprite(im,o)
 return im
labels={'arrival':'Đi đến xe','receive':'Nhận ly','walk-seat':'Cầm ly và đi','mount':'Đến ghế','seated':'Ngồi','stand':'Đứng dậy','dismount':'Rời ghế','leave':'Rời quán','entry-wait':'Đứng yên','wait':'Đợi'}
n={'id':'motion.carry_dl_2','at':[1,4],'depth':5.08};im=render(n);d=ImageDraw.Draw(im)
d.rounded_rectangle((15,15,650,73),radius=12,fill='#fff9e9');d.text((29,23),'CÀ PHÊ NHỎ · MÔI TRƯỜNG & NPC v0.18',font=font(19,True),fill='#2b4b33');d.text((30,47),'Cảnh ghép từ asset game · chưa phải screenshot trình duyệt',font=font(13),fill='#5e644e')
im.convert('RGB').save(D/'PARK_GAMEPLAY_REVIEW_v0.18.png')
# Compact actual-controller samples. 12 fps; GIF shows representative one confirmed sale.
js="""const C=require('./prototype/v018/core'),M=require('./prototype/v018/motion');let j=new M.Journey(C.paths(C.starter(0).layout));j.sale();let result=[];for(let i=0;i<320;i++){let n=j.advance(1/12);result.push({phase:j.phase,...n});if(i>120&&j.phase==='entry-wait')break}process.stdout.write(JSON.stringify(result));"""
samples=json.loads(subprocess.check_output(['node','-e',js],cwd=R));frames=[]
for n in samples:
 im=render(n).resize((768,480),Image.Resampling.LANCZOS);d=ImageDraw.Draw(im)
 d.rounded_rectangle((8,8,290,48),radius=8,fill='#fff9e9');d.text((18,12),labels.get(n['phase'],n['phase']),font=font(16,True),fill='#2b4b33');d.text((18,31),'NPC rig thử nghiệm · không phải art cuối',font=font(10),fill='#5e644e')
 frames.append(im.convert('P',palette=Image.Palette.ADAPTIVE,colors=128))
frames[0].save(D/'NPC_GAMEPLAY_MOTION_v0.18.gif',save_all=True,append_images=frames[1:],duration=83,loop=0,optimize=True)
print('GIF',len(frames),'frames')
