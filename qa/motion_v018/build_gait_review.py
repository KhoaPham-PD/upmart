from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
import json
R=Path(__file__).resolve().parents[2];A=R/'assets/motion_v018';M=json.loads((A/'manifest.json').read_text())['frames'];atlas=Image.open(A/'atlas_motion.png').convert('RGBA')
font=lambda n,b=False:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans'+('-Bold' if b else '')+'.ttf',n)
W,H=920,560;frames=[]
for i in range(16):
 im=Image.new('RGBA',(W,H),'#f8f4e9');d=ImageDraw.Draw(im)
 d.text((20,14),'Cà Phê Nhỏ · Kiểm thử bước chân v0.18',font=font(24,True),fill='#294937')
 d.text((20,46),'Cùng một chu kỳ 8 khung; chọn khung theo quãng đường. Vòng lặp đặt lại ở cuối đoạn.',font=font(12),fill='#596957')
 for row,k in enumerate(('walk','carry')):
  for col,(direction,heading) in enumerate([('dr','Xuống phải'),('dl','Xuống trái'),('ul','Lên trái'),('ur','Lên phải')]):
   x=18+col*224;y=73+row*237;b=(x,y,x+214,y+225);d.rounded_rectangle(b,14,fill='#e6eddf',outline='#d2ddca')
   d.text((x+10,y+7),('Đi bộ' if row==0 else 'Cầm ly')+' · '+heading,font=font(12,True),fill='#38543c')
   f=M[f'{k}_{direction}_{i%8}'];vx,vy={'dr':(64,32),'dl':(-64,32),'ul':(-64,-32),'ur':(64,-32)}[direction]
   # actual logical movement and per-frame anchor, no independently interpolated root
   sc=.86;vx*=sc;vy*=sc;ox=x+107-vx*.5;oy=y+181-vy*.5;pos=(ox+vx*i/16,oy+vy*i/16)
   d.line((ox,oy,ox+vx,oy+vy),fill='#91a68a',width=1);d.ellipse((ox-2,oy-2,ox+2,oy+2),fill='#69816a')
   a,b,w,h=f['rect'];sprite=atlas.crop((a,b,a+w,b+h)).resize((round(w*sc),round(h*sc)),Image.Resampling.LANCZOS)
   im.alpha_composite(sprite,(round(pos[0]-f['anchorPx'][0]*sc),round(pos[1]-f['anchorPx'][1]*sc)))
   d.ellipse((pos[0]-2,pos[1]-2,pos[0]+2,pos[1]+2),outline='#2c8352',width=1)
 frames.append(im.convert('P',palette=Image.Palette.ADAPTIVE,colors=192))
frames[0].save(R/'design/NPC_GAIT_4_DIRECTIONS_v0.18.gif',save_all=True,append_images=frames[1:],duration=76,loop=0,optimize=True)
