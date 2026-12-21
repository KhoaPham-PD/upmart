"""Static raster contact proof of manifest (not browser screenshot)."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
import json
R=Path(__file__).resolve().parents[2];A=R/'assets/technical_v015';M=json.loads((A/'manifest.json').read_text())
P={k:Image.open(A/p['path']).convert('RGBA') for k,p in M['pages'].items()}
INK='#263a2d'; MUTED='#546454';BG='#f7f2e7';FILL='#fffdf6'
def font(n,b=False):return ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans'+('-Bold' if b else '')+'.ttf',n)
def txt(d,xy,s,n=20,b=False,fill=INK,anchor=None):d.text(xy,s,font=font(n,b),fill=fill,anchor=anchor)
def card(d,box,fill=FILL):d.rounded_rectangle(box,18,fill=fill,outline='#d7dece',width=2)
def sprite(im,id,px,py,scale=.5,anchor=None):
 f=M['frames'][id];x,y,w,h=f['rect'];reg=P[f['page']].crop((x,y,x+w,y+h)); a=anchor or f['anchorPx'];reg=reg.resize((max(1,round(w*scale)),max(1,round(h*scale))),Image.Resampling.LANCZOS)
 im.alpha_composite(reg,(round(px-a[0]*scale),round(py-a[1]*scale)))
def proj(x,y):return (640+(x-y)*64,180+(x+y)*32)
def diamond(x,y):return [(x,y-32),(x+64,y),(x,y+32),(x-64,y)]
def mark(d,x,y,clr='#236644'):
 d.ellipse((x-4,y-4,x+4,y+4),fill='white',outline=clr,width=2); d.line((x-8,y,x+8,y),fill=clr,width=1);d.line((x,y-8,x,y+8),fill=clr,width=1)
def render(pose='idle',grid=True,anchors=False):
 im=Image.new('RGBA',(1280,800),'#d4e1cb');d=ImageDraw.Draw(im)
 for y in range(800):
  a=y/800;color=tuple(round(b*(1-a)+c*a) for b,c in zip((224,235,215),(191,207,181)));d.line((0,y,1280,y),fill=color)
 im.alpha_composite(P['ground'].resize((1024,512),Image.Resampling.LANCZOS),(128,148))
 if grid:
  for x in range(8):
   for y in range(8):d.line(diamond(*proj(x,y))+[diamond(*proj(x,y))[0]],fill='#a18d76',width=1)
  for xy in [*M['scene']['cart']['cells'],*(p for t in M['scene']['stools'] for p in t['cells'])]:d.line(diamond(*proj(*xy))+[diamond(*proj(*xy))[0]],fill='#578052',width=2)
  d.line(diamond(*proj(0,0))+[diamond(*proj(0,0))[0]],fill='#52764b',width=3);txt(d,(640,180),'Lối vào',17,True,anchor='mm')
 sc=M['scene'];id='world.npc.idle.dr' if pose=='idle' else 'world.npc.action.'+pose;actor={'frame':id,'at':[2,5] if pose=='seated' else [1,3],'depth':7.01 if pose=='seated' else 4.015}
 for o in sorted([sc['cart'],*sc['stools'],*sc['props'],actor],key=lambda x:(x['depth'],x['frame'])):
  x,y=proj(*o['at']);fx,fy=x,y;f=M['frames'][o['frame']]
  if o is actor and pose=='seated':
   st=M['frames']['world.stool.a'];a=st['anchorPx'];s=st['marksPx']['seat'];h=f['marksPx']['hipSeat'];p=f['anchorPx'];fx=x+(s[0]-a[0]-h[0]+p[0])/2;fy=y+(s[1]-a[1]-h[1]+p[1])/2
  else:
   rx=53 if 'cart' in o['frame'] else (12 if 'lamp' in o['frame'] else 22)
   overlay=Image.new('RGBA',im.size);ImageDraw.Draw(overlay).ellipse((x-rx,y-rx*.33,x+rx,y+rx*.33),fill=(41,68,43,35));im.alpha_composite(overlay)
  sprite(im,o['frame'],fx,fy);d=ImageDraw.Draw(im)
  if anchors:
   mark(d,fx,fy)
   for name,v in f.get('marksPx',{}).items():
    if name in ['seat','hipSeat']:mark(d,fx+(v[0]-f['anchorPx'][0])/2,fy+(v[1]-f['anchorPx'][1])/2,'#b96323')
 return im
def tile(im,x,y,w,h,id,label,anchor=True):
 d=ImageDraw.Draw(im);card(d,(x,y,x+w,y+h),'#e8ecdf');f=M['frames'][id];sc=min((w-20)/f['size'][0],(h-42)/f['size'][1]);cx=x+w/2;cy=y+(h-32)/2
 sprite(im,id,cx,cy,sc,[f['size'][0]/2,f['size'][1]/2]);d=ImageDraw.Draw(im)
 if anchor:mark(d,cx+(f['anchorPx'][0]-f['size'][0]/2)*sc,cy+(f['anchorPx'][1]-f['size'][1]/2)*sc)
 txt(d,(cx,y+h-12),label,17,True,anchor='ms')
# static review 1: scene in main panel, two crops and metrics in side panel.
im=Image.new('RGBA',(1600,1120),BG);d=ImageDraw.Draw(im)
txt(d,(40,30),'CÀ PHÊ NHỎ  /  ART LAB',17,True,'#497153')
txt(d,(40,62),'Hiệu chỉnh kỹ thuật  ·  v0.15',35,True);txt(d,(40,113),'Cảnh starter 8×8 — dùng đúng cart A và đèn LED Việt Nam đã duyệt',21,False,MUTED)
card(d,(40,155,1080,882));card(d,(1100,155,1560,882))
scene=render('idle',True,True).resize((1000,625));im.alpha_composite(scene,(60,200));d=ImageDraw.Draw(im);txt(d,(65,170),'Lưới, footprint và điểm neo (ước lượng)',21,True);txt(d,(65,840),'Ảnh ghép raster theo manifest, không phải ảnh chụp game engine.',18,False,MUTED)
txt(d,(1120,170),'Kiểm tra điểm tiếp xúc',21,True)
seated=render('seated',False,True);p=proj(2,5);crop=seated.crop((int(p[0]-116),int(p[1]-177),int(p[0]+111),int(p[1]+50))).resize((410,410),Image.Resampling.LANCZOS)
im.alpha_composite(crop,(1124,215));d=ImageDraw.Draw(im);txt(d,(1125,643),'Ghép hip → seat',22,True);txt(d,(1125,678),'Mốc nâu = seat / hip',18,False,MUTED);txt(d,(1125,708),'Mốc xanh = gốc sprite',18,False,MUTED);txt(d,(1125,751),'Chưa nghiệm thu tiếp xúc 3D',18,True,'#946121');txt(d,(1125,783),'hoặc bàn chân khi chuyển động.',18,False,MUTED)
for i,(title,cap) in enumerate([('29 vùng active','4 mẫu xoay xe cách ly'),('18 MiB','RGBA active, chưa tính GPU overhead'),('61/61','Kiểm tra pack, logic, preview & headless')]):
 x=40+i*515;card(d,(x,910,x+490,1070));txt(d,(x+20,930),title,32,True);txt(d,(x+20,987),cap,18,False,MUTED)
im.convert('RGB').save(R/'design/TECHNICAL_ASSET_SCENE_v0.15.png')
# review 2: animation, candidate quarantine and UI icons
im=Image.new('RGBA',(1600,1200),BG);d=ImageDraw.Draw(im)
txt(d,(40,30),'CÀ PHÊ NHỎ  /  ART LAB',17,True,'#497153')
txt(d,(40,62),'NPC & atlas kiểm tra',35,True);txt(d,(40,112),'Cùng tỷ lệ xuất cho gait; giữ mẫu tĩnh cho các hướng chưa có walk',21,False,MUTED)
txt(d,(40,164),'Walk DR · 4 frame / 6 FPS (thử)',23,True)
for i,k in enumerate(M['motion']['walkDR']):tile(im,40+i*380,205,360,256,k,'Frame '+str(i+1))
d=ImageDraw.Draw(im);txt(d,(40,480),'Pose nhận, cầm, ngồi và hướng nhìn tĩnh',23,True)
ids=[('world.npc.action.receive','Nhận (tay trống)'),('world.npc.action.carry','Cầm ly'),('world.npc.action.seated','Ngồi uống'),*[(f'world.npc.idle.{k}',k.upper()) for k in ['dr','dl','ul','ur']]]
for i,(k,l) in enumerate(ids):tile(im,40+i*217,521,205,245,k,l)
d=ImageDraw.Draw(im);txt(d,(40,793),'Góc xoay xe chưa đạt camera — không đưa vào scene',23,True,'#95601d')
for i,k in enumerate('abcd'):tile(im,40+i*380,835,360,280,'candidate.cart.'+k,'View '+k.upper(),False)
d=ImageDraw.Draw(im);txt(d,(40,1155),'Mẫu thử không phải clip production. Ly baked; cần bộ sprite có camera nhất quán và prop độc lập.',18,False,MUTED)
im.convert('RGB').save(R/'design/TECHNICAL_ASSET_MOTION_v0.15.png')
# A directly viewable gait proof, one shared screen registration; no invented in-betweens.
gif=[]
for i,id in enumerate(M['motion']['walkDR']):
 frame=Image.new('RGBA',(400,400),'#e8ecdf');d=ImageDraw.Draw(frame);d.rounded_rectangle((20,16,380,384),18,fill='#f8f5ea',outline='#d0dac9',width=2)
 txt(d,(200,37),'NPC · WALK DR',20,True,anchor='mt')
 d.line((48,323,352,323),fill='#a0ad95',width=2)
 # display scale ~.75 physical px to review 2x source; all frames use exactly same scaling
 sprite(frame,id,200,323,.75);d=ImageDraw.Draw(frame);mark(d,200,323)
 txt(d,(200,345),'Frame '+str(i+1)+' / 4 · 6 FPS',17,False,MUTED,anchor='mt')
 gif.append(frame.convert('RGB'))
gif[0].save(R/'design/NPC_WALK_DR_v0.15.gif',save_all=True,append_images=gif[1:],duration=[167,166,167,167],loop=0,disposal=2)
