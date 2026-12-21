"""Standalone interactive render lab and image sheet from camera-derived proxy atlas."""
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
import base64,json
R=Path(__file__).resolve().parents[2];A=R/'assets/camera_v016_proxy';B=R/'assets/technical_v015'
M=json.loads((A/'manifest.json').read_text());OLD=json.loads((B/'manifest.v0.15.1.json').read_text())
sources={'proxy':A/'atlas_proxy.png','world':B/'atlas_world.png','ground':B/'plot_ground_8x8.png'}
src={k:'data:image/png;base64,'+base64.b64encode(v.read_bytes()).decode() for k,v in sources.items()}
html=(Path(__file__).parent/'review.template.html').read_text()
for k,v in [('/*MANIFEST*/',json.dumps(M)),('/*ACTIVE*/',json.dumps(OLD)),('/*SOURCES*/',json.dumps(src))]:
 assert html.count(k)==1;html=html.replace(k,v)
(R/'design/CAMERA_DIRECTION_REVIEW_v0.16.html').write_text(html)
# Contact proof: fixed 0.58px per source pixel per row. Common anchor, not independent bounding fit.
atlas=Image.open(A/'atlas_proxy.png').convert('RGBA')
im=Image.new('RGBA',(1600,1280),'#f7f2e7');d=ImageDraw.Draw(im)
def font(n,b=False):return ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans'+('-Bold' if b else '')+'.ttf',n)
def text(x,y,s,n=20,b=False,anchor=None,fill='#263a2d'):d.text((x,y),s,font=font(n,b),fill=fill,anchor=anchor)
def card(x,y,w,h):d.rounded_rectangle((x,y,x+w,y+h),16,fill='#fffdf7',outline='#d6dfcf',width=2)
def sprite(id,x,y,sc):
 f=M['frames'][id];sx,sy,w,h=f['rect'];a=f['anchorPx'];crop=atlas.crop((sx,sy,sx+w,sy+h)).resize((round(w*sc),round(h*sc)),Image.Resampling.LANCZOS)
 im.alpha_composite(crop,(round(x-a[0]*sc),round(y-a[1]*sc)));d.ellipse((x-4,y-4,x+4,y+4),fill='#fff',outline='#497153',width=2)
text(40,26,'CÀ PHÊ NHỎ / ART LAB',17,True,fill='#497153');text(40,58,'Camera & Direction Consistency · v0.16',33,True)
text(40,108,'Mô hình 3D kỹ thuật (proxy) — camera trực giao cố định 45° / 30°, lưới 2:1. Không phải art đã duyệt.',19)
text(40,160,'Xe cà phê · cùng một hình học, quay 90°',24,True)
for i,k in enumerate('abcd'):
 x=40+i*380;card(x,205,360,340);d.line((x+25,463,x+335,463),fill='#e0e6dc',width=1)
 sprite('cart_'+k,x+180,463,.55);text(x+180,525,f"Góc {k.upper()} · {M['cartRotations'][k]}°",20,True,'mm')
text(40,566,'NPC · bốn hướng nhìn thực',24,True)
for i,k in enumerate(['DR','DL','UL','UR']):
 x=40+i*380;card(x,610,360,305);sprite('npc_idle_'+k,x+180,865,.69);text(x+180,894,{'DR':'DR · xuống phải','DL':'DL · xuống trái','UL':'UL · lên trái','UR':'UR · lên phải'}[k],20,True,'mm')
text(40,944,'Đi bộ cùng camera · 4 frame / hướng',24,True);text(1200,944,'Ly độc lập',24,True)
for i in range(4):
 x=40+i*280;card(x,985,260,247);sprite('npc_walk_DR_'+str(i),x+130,1180,.52);text(x+130,1209,'Khung '+str(i+1),18,True,'mm')
card(1200,985,340,247);sprite('cup',1370,1165,2.2);text(1370,1209,'Prop riêng · chưa gắn tay',17,True,'mm')
text(40,1248,'Mốc xanh: gốc chiếu (ground anchor). Mẫu kỹ thuật: chưa đạt art production, foot-lock hay tiếp xúc ly/ghế.',17,False,fill='#546454')
im.convert('RGB').save(R/'design/CAMERA_DIRECTION_REVIEW_v0.16.png')
# four simultaneous directions walking, constant scale & ground pivot
gif=[]
for i in range(4):
 f=Image.new('RGBA',(960,365),'#f7f2e7');dd=ImageDraw.Draw(f)
 for j,k in enumerate(['DR','DL','UL','UR']):
  x=20+j*235;dd.rounded_rectangle((x,15,x+215,345),14,fill='#e4ecdb')
  ff=M['frames']['npc_walk_'+k+'_'+str(i)];sx,sy,w,h=ff['rect'];ax,ay=ff['anchorPx'];c=atlas.crop((sx,sy,sx+w,sy+h)).resize((round(w*.72),round(h*.72)),Image.Resampling.LANCZOS);f.alpha_composite(c,(round(x+107-ax*.72),round(285-ay*.72)));dd.line((x+35,285,x+180,285),fill='#72917b');dd.text((x+107,311),k+' · '+str(i+1),font=font(18,True),fill='#263a2d',anchor='mm')
 gif.append(f.convert('RGB'))
gif[0].save(R/'design/NPC_DIRECTION_WALK_PROXY_v0.16.gif',save_all=True,append_images=gif[1:],duration=[167,166,167,167],loop=0,disposal=2)
