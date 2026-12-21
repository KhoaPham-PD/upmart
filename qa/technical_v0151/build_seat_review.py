"""Furniture scale comparison (visual pilot only). Preserve v0.15 bytes and assets.
Usage: python studio/qa/technical_v0151/build_seat_review.py
"""
from pathlib import Path
import json
R=Path(__file__).resolve().parents[2]
ROOT=R.parent
# Attached copy is byte-identical to last approved source review.
source=ROOT/'upload/TECHNICAL_ASSET_REVIEW_v0.15.html'
if not source.exists():source=R/'design/TECHNICAL_ASSET_REVIEW_v0.15.html'
html=source.read_text()
def sub(old,new):
 global html
 assert html.count(old)==1,(old[:160],html.count(old))
 html=html.replace(old,new)
sub('Prototype kỹ thuật v0.15 · Khu đất 8×8','Prototype v0.15.1 · So sánh tỷ lệ ghế · Khu đất 8×8')
sub('TASK-005B.2 · In Review','TASK-005B.2 · Hiệu chỉnh ghế')
sub('<div id="error" class="error" role="alert"></div>','''<div id="error" class="error" role="alert"></div>
<label for="furnitureScale" style="display:block;font-weight:650;margin:4px 0">Tỷ lệ ghế</label><select id="furnitureScale" style="width:100%;margin:0 0 12px" aria-label="So sánh tỷ lệ ghế"><option value="adjusted" selected>Đề xuất mới · Ghế đỏ +20%, ghế công viên +45%</option><option value="original">Bản cũ · v0.15</option></select>''')
sub('<p class="notice">Đèn LED Việt Nam giữ nguyên.','<p class="notice">Đề xuất tỷ lệ ghế: tăng đồng đều chiều rộng và chiều cao, chỉ thay đổi hiển thị. Mốc ngồi được hiệu chỉnh trên mặt ghế. Footprint, các asset khác và gameplay giữ nguyên. Đèn LED Việt Nam giữ nguyên.')
sub('v0.15 · Prototype atlas RGBA / Canvas.', 'v0.15.1 · Preview hiệu chỉnh ghế / Canvas.')
sub("const names={walk:'Đi bộ'","""// Visual-only candidate multipliers, no atlas or footprint mutation.
function furnitureFactor(id){return $('furnitureScale').value==='original'?1:id==='world.stool.a'?1.2:id==='world.park.bench'?1.45:1}
function seatMark(f){return $('furnitureScale').value==='original'?f.marksPx.seat:[f.marksPx.seat[0],f.size[1]*.29]}
function seatedAt(xy,actor){const stool=M.frames['world.stool.a'],seat=seatMark(stool),hip=actor.marksPx.hipSeat,scale=furnitureFactor(stool.id)*.5;
return [xy[0]+(seat[0]-stool.anchorPx[0])*scale-(hip[0]-actor.anchorPx[0])*.5,xy[1]+(seat[1]-stool.anchorPx[1])*scale-(hip[1]-actor.anchorPx[1])*.5]}
const names={walk:'Đi bộ'""")
sub("p=C.seatPosition(M.frames['world.stool.a'],f,xy);","p=seatedAt(xy,f);")
sub("shadow(ctx,xy[0],xy[1],rx,rx*.32)","let sf=furnitureFactor(o.frame);shadow(ctx,xy[0],xy[1],rx*sf,rx*.32*sf)")
sub("drawFrame(ctx,o.frame,...p);","let sf=furnitureFactor(o.frame);drawFrame(ctx,o.frame,...p,null,.5*sf);")
sub("let mx=p[0]+(v[0]-f.anchorPx[0])/2,my=p[1]+(v[1]-f.anchorPx[1])/2;mark(ctx,mx,my,'#bd6629')","let v2=k==='seat'?seatMark(f):v;let mx=p[0]+(v2[0]-f.anchorPx[0])*.5*sf,my=p[1]+(v2[1]-f.anchorPx[1])*.5*sf;mark(ctx,mx,my,'#bd6629')")
sub("for(const k of ['grid','anchors'])$(k).onchange=draw;","for(const k of ['grid','anchors','furnitureScale'])$(k).onchange=draw;")
sub("window.__probe={state,draw,seek:t=>{stop();time=t;draw()}}","window.__probe={state,draw,furnitureFactor,seatMark,seatedAt,seek:t=>{stop();time=t;draw()}}")
out=ROOT/'TECHNICAL_ASSET_REVIEW_v0.15.1_FURNITURE.html'
out.write_text(html)
print(out, out.stat().st_size)

# Re-use original reproducible scene render function definitions only, with the same assets.
# This creates a visual comparison plate (raster composite, not a browser screenshot).
review=R/'qa/technical_v015/render_review.py'
code=review.read_text().split('# static review 1:')[0]
code=code.replace("R=Path(__file__).resolve().parents[2]","R=Path("+repr(str(R))+")")
code=code.replace("def render(pose='idle',grid=True,anchors=False):","def render(pose='idle',grid=True,anchors=False,adjusted=False):")
code=code.replace("x,y=proj(*o['at']);fx,fy=x,y;f=M['frames'][o['frame']]","x,y=proj(*o['at']);fx,fy=x,y;f=M['frames'][o['frame']];sf=1.2 if adjusted and o['frame']=='world.stool.a' else 1.45 if adjusted and o['frame']=='world.park.bench' else 1")
code=code.replace("fx=x+(s[0]-a[0]-h[0]+p[0])/2;fy=y+(s[1]-a[1]-h[1]+p[1])/2","sfst=1.2 if adjusted else 1;sy=st['size'][1]*.29 if adjusted else s[1];fx=x+(s[0]-a[0])*sfst/2-(h[0]-p[0])/2;fy=y+(sy-a[1])*sfst/2-(h[1]-p[1])/2")
code=code.replace("overlay=Image.new('RGBA',im.size);ImageDraw.Draw(overlay).ellipse","rx=rx*sf;overlay=Image.new('RGBA',im.size);ImageDraw.Draw(overlay).ellipse")
code=code.replace("sprite(im,o['frame'],fx,fy);","sprite(im,o['frame'],fx,fy,scale=.5*sf);")
env={};exec(code,env)
Image=env['Image']; ImageDraw=env['ImageDraw']; txt=env['txt'];card=env['card'];render=env['render'];M=env['M'];proj=env['proj']
# Full scene side-by-side and seated examples below with exact same crop coordinates.
im=Image.new('RGBA',(1760,1360),'#f7f2e7');d=ImageDraw.Draw(im)
txt(d,(40,27),'CÀ PHÊ NHỎ  /  ART LAB',17,True,'#497153')
txt(d,(40,60),'So sánh tỷ lệ ghế · Cảnh khởi nghiệp',34,True)
txt(d,(40,110),'Cùng góc nhìn, kích thước NPC, xe cà phê, vị trí và lưới. Chỉ thay đổi hai mẫu ghế.',21,False,'#546454')
for j,adj in enumerate([False,True]):
 x=40+860*j
 card(d,(x,160,x+820,780))
 txt(d,(x+20,178),'Bản đề xuất  ·  v0.15.1' if adj else 'Bản hiện tại  ·  v0.15',25,True)
 txt(d,(x+20,217),'Ghế đỏ 120%  /  Ghế công viên 145%' if adj else 'Ghế đỏ 100%  /  Ghế công viên 100%',19,False,'#546454')
 panel=render('idle',True,False,adj).resize((780,488),Image.Resampling.LANCZOS)
 im.alpha_composite(panel,(x+20,253));d=ImageDraw.Draw(im)
 card(d,(x,804,x+820,1278))
 txt(d,(x+20,820),'Ghế đỏ và tư thế ngồi',23,True)
 seated=render('seated',False,False,adj)
 p=proj(2,5);crop=seated.crop((int(p[0]-130),int(p[1]-172),int(p[0]+125),int(p[1]+55)))
 crop=crop.resize((415,369),Image.Resampling.LANCZOS)
 im.alpha_composite(crop,(x+20,870))
 # Bench isolated in same view and display scale
 b=proj(3.6,-1.2);bench=render('idle',False,False,adj).crop((int(b[0]-104),int(b[1]-132),int(b[0]+104),int(b[1]+36))).resize((345,279),Image.Resampling.LANCZOS)
 im.alpha_composite(bench,(x+455,910));d=ImageDraw.Draw(im)
 txt(d,(x+455,1199),'Ghế công viên',18,True)
txt(d,(40,1300),'Phối cảnh minh họa ghép từ atlas hiện có; không phải ảnh chụp game engine. Tỷ lệ mới chờ người dùng duyệt.',19,False,'#546454')
img=ROOT/'FURNITURE_SCALE_COMPARISON_v0.15.1.png';im.convert('RGB').save(img)
print(img,img.stat().st_size)
