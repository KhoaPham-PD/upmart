"""Export only review sprites: no modification to approved art or runtime."""
import base64,hashlib,html,io,json
from pathlib import Path
from PIL import Image
R=Path(__file__).resolve().parents[2]; A=R/'assets/stage4_v023'; T=R/'assets/technical_v015'
M=json.loads((T/'manifest.v0.15.1.json').read_text())
source=A/'source/catalog_sheet.png'; sheet=Image.open(source).convert('RGBA')
# Manually reviewed bounding boxes for the nine separated objects. Alpha fringe below 11 is cleared during export only.
NEW=[
 ('machine','Máy nâng cấp',[1,1],(130,78,371,377)),
 ('storage','Kho nâng cấp',[2,1],(526,126,804,343)),
 ('kiosk','Bộ quầy',[2,2],(922,43,1253,377)),
 ('shop','Bộ cửa hàng',[3,3],(31,441,462,740)),
 ('table','Bàn inox',[1,1],(565,488,770,696)),
 ('sign','Biển hiệu',[1,1],(983,450,1214,710)),
 ('fence','Vách thấp',[1,1],(125,869,371,1087)),
 ('floor','Sàn (bộ)',[2,2],(487,857,848,1069)),
 ('canopy','Mái che',[2,2],(920,795,1259,1117))]
REUSE=[('cart','Xe cà phê',[2,1],'world.cart.a','approved-baseline'),('stool','Ghế đỏ',[1,1],'world.stool.a','approved-baseline'),('plant','Cây / bồn cây',[1,1],'world.park.planter','reuse-proposed'),('lamp','Đèn LED Việt Nam',[1,1],'world.park.lamp','reuse-proposed'),('bench','Ghế dài',[2,1],'world.park.bench','reuse-proposed')]
products=[('coffee','Cà phê',None,'hud.coffee','existing-ui'),('milk','Sữa',None,'hud.milk','existing-ui'),('coffee_black','Cà phê đen',None,'hud.coffee_black','existing-ui'),('coffee_milk','Cà phê sữa',None,'hud.coffee_milk','existing-ui'),('cash','Tiền giấy',None,'hud.cash','approved-baseline')]
entries=[]
def sha(f):return hashlib.sha256(f.read_bytes()).hexdigest()
def write(sku,name,foot,img,status,src,sourceframe=None,box=None):
 p=A/'sprites'/f'{sku}.png';img.save(p)
 entries.append(dict(sku=sku,name=name,footprint=foot,path=p.relative_to(R).as_posix(),size=list(img.size),sha256=sha(p),status=status,source=src,sourceFrame=sourceframe,crop=box,rotation="visual-reference-only" if status in ('new-candidate','reuse-proposed') else None,groundAnchor=None,technicalStatus="review only; camera/pivot/rotation/scale not certified" if status in ('new-candidate','reuse-proposed') else "visual reference; original runtime uses existing manifest"))
for sku,name,foot,box in NEW:
 x,y,x2,y2=box; b=(x-8,y-8,x2+8,y2+8); im=sheet.crop(b); im.putalpha(im.getchannel('A').point(lambda n: n if n>10 else 0)); write(sku,name,foot,im,'new-candidate',source.relative_to(R).as_posix(),box=list(b))
for sku,name,foot,key,status in REUSE+products:
 f=M['frames'][key];p=T/M['pages'][f['page']]['path'];x,y,w,h=f['rect']
 write(sku,name,foot,Image.open(p).convert('RGBA').crop((x,y,x+w,y+h)),status,p.relative_to(R).as_posix(),sourceframe=key,box=[x,y,x+w,y+h])
# Existing unapproved alternate cart source frames remain unapproved; isolated preview only.
for i in ('b','c','d'):
 key='candidate.cart.'+i;f=M['frames'][key];p=T/M['pages'][f['page']]['path'];x,y,w,h=f['rect']
 write('cart_view_'+i,'Xe cà phê · Góc '+i.upper(),[2,1],Image.open(p).convert('RGBA').crop((x,y,x+w,y+h)),'existing-candidate',p.relative_to(R).as_posix(),sourceframe=key,box=[x,y,x+w,y+h])
# original NPC reference (not re-rendered)
f=M['frames']['world.npc.idle.dr'];p=T/'atlas_world.png';x,y,w,h=f['rect'];write('npc','NPC gốc',None,Image.open(p).convert('RGBA').crop((x,y,x+w,y+h)),'approved-baseline',p.relative_to(R).as_posix(),sourceframe='world.npc.idle.dr',box=[x,y,x+w,y+h])
manifest={'version':'0.23','purpose':'isolated visual review; not runtime atlas','sourceSheet':{'path':source.relative_to(R).as_posix(),'sha256':sha(source),'provenance':'AI generated 2026-12-17 using existing project art as reference; original output preserved','rights':'commercial release review outstanding'},'entries':entries}
(A/'manifest.review.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
labels={'new-candidate':'Mẫu mới · chờ duyệt','approved-baseline':'Baseline giữ nguyên','reuse-proposed':'Đề xuất dùng lại art công viên','existing-ui':'Icon gốc hiện có','existing-candidate':'Góc thử cũ · chưa duyệt'}
def card(e):
 data=base64.b64encode((R/e['path']).read_bytes()).decode()
 foot=' × '.join(map(str,e['footprint']))+' ô' if e['footprint'] else 'UI / NPC'
 return f'<article class="{e["status"]}"><div class="picture"><img alt="{html.escape(e["name"])}" src="data:image/png;base64,{data}"></div><div class="body"><h3>{html.escape(e["name"])}</h3><p>{foot} · {html.escape(e["sku"])}</p><span>{labels[e["status"]]}</span></div></article>'
groups=[('Nâng cấp cửa hàng',['machine','storage','kiosk','shop']),('Đồ nội thất & trang trí',['table','plant','lamp','sign','floor','fence','bench','canopy']),('Starter & NPC đã duyệt',['cart','stool','npc']),('Các góc xe thử nghiệm cũ',['cart_view_b','cart_view_c','cart_view_d']),('Nguyên liệu, sản phẩm & Cash',['coffee','milk','coffee_black','coffee_milk','cash'])]
E={e['sku']:e for e in entries}
sections=''.join(f'<section><h2>{label}</h2><div class="grid">'+''.join(card(E[k]) for k in keys)+'</div></section>' for label,keys in groups)
out=R/'design/STAGE4_ASSET_REVIEW_v0.23.html'
out.write_text('''<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Cà Phê Nhỏ · Asset Review v0.23</title><style>
*{box-sizing:border-box}body{margin:0;background:#f5f0e5;color:#263e32;font-family:system-ui,sans-serif;line-height:1.5}header{background:#264e39;padding:38px max(20px,calc((100vw - 1120px)/2));color:#fff8e9}h1{margin:0 0 6px;font-size:clamp(26px,4vw,40px)}header p{margin:6px 0;max-width:740px}main{max-width:1160px;margin:auto;padding:24px 20px 44px}h2{margin:28px 0 12px;font-size:22px}p{margin:5px 0}.note{background:#e6edda;padding:16px;border-radius:12px;border:1px solid #becdaf}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px}.grid article{min-width:0;background:#fffdf7;border:1px solid #d7cbb5;border-radius:14px;overflow:hidden}.picture{height:174px;padding:12px;display:grid;place-items:center;background:radial-gradient(ellipse,#f7f2e4,#e5ddc9)}.picture img{max-width:100%;max-height:150px;object-fit:contain}.body{padding:12px}.body h3{margin:0;font-size:16px}.body p{font-size:13px;color:#6a7064}.body span{display:inline-block;font-size:11px;color:#743c0a;background:#fae7ce;border-radius:6px;padding:4px 7px;font-weight:650}.approved-baseline .body span,.existing-ui .body span{color:#265038;background:#daead8}.reuse-proposed .body span,.existing-candidate .body span{color:#755826;background:#f5ecc9}footer{font-size:13px;margin-top:26px;color:#606b5f}@media(max-width:430px){.grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.picture{height:126px}.picture img{max-height:105px}.body{padding:8px}}
</style><header><h1>Cà Phê Nhỏ</h1><p>Giai đoạn 4 · Bộ tài sản hình ảnh v0.23</p><p>Vietnamese Street Life + Stylized 3D Cartoon</p></header><main><div class="note"><strong>Review hình ảnh, không phải bản game mới.</strong><p>9 mẫu mới, 3 đề xuất dùng lại art công viên. Tỷ lệ trên thẻ chỉ để nhìn thiết kế; footprint là quy tắc đã có, không phải tỷ lệ hiển thị. Các hình được nhúng trong HTML nên xem được offline. Giữ nguyên NPC, xe gốc, ghế đỏ, đèn đường và animation đã duyệt.</p></div>'''+sections+'''<footer>Chưa xác nhận 4 hướng, ground anchor, scale, độ che khuất và quyền phát hành thương mại. Không thay đổi luật chơi hoặc tự đưa mẫu mới vào game. Không có Gold/payment trong MVP.</footer></main></html>''')
print('Saved',len(entries),'sprites and embedded gallery')
