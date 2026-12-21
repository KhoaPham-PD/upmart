"""Persist approved furniture render scale in manifest, preserve prior source and atlas bytes."""
import json,base64
from pathlib import Path
R=Path(__file__).resolve().parents[2]; Q=Path(__file__).parent; A=R/'assets/technical_v015'
m=json.loads((A/'manifest.json').read_text());m['version']='0.15.1'
st=m['frames']['world.stool.a'];st['displayScale']=1.20;st['marksPx']['seat'][1]=round(st['size'][1]*.29,3);st['visualScaleStatus']='owner-approved'
b=m['frames']['world.park.bench'];b['displayScale']=1.45;b['visualScaleStatus']='owner-approved'
m['furnitureReview']={'date':'2026-12-16','approval':'owner approved scale only','seatContact':'visual estimate, technical pending','logicFootprint':'unchanged','defaultDisplayScale':1}
(A/'manifest.v0.15.1.json').write_text(json.dumps(m,ensure_ascii=False,indent=2)+'\n')
# The official preview loads approved manifest. Retain original scene code and asset atlas.
old=R/'qa/technical_v015';core=(old/'scene_core.js').read_text()
core=core.replace("""return [xy[0]+(seat[0]-stool.anchorPx[0]-hip[0]+actor.anchorPx[0])/2,xy[1]+(seat[1]-stool.anchorPx[1]-hip[1]+actor.anchorPx[1])/2];""","""const sc=stool.displayScale??1,ac=actor.displayScale??1;
  return [xy[0]+((seat[0]-stool.anchorPx[0])*sc-(hip[0]-actor.anchorPx[0])*ac)/2,xy[1]+((seat[1]-stool.anchorPx[1])*sc-(hip[1]-actor.anchorPx[1])*ac)/2];""")
assert 'const sc=stool.displayScale' in core
(Q/'scene_core_approved.js').write_text(core)
html=(old/'review.template.html').read_text()
def sub(a,b):
 global html
 assert html.count(a)==1
 html=html.replace(a,b)
sub('Prototype kỹ thuật v0.15 · Khu đất 8×8','Prototype kỹ thuật v0.15.1 · Tỷ lệ ghế đã duyệt · Khu đất 8×8')
sub('v0.15 · Prototype atlas RGBA / Canvas.','v0.15.1 · Prototype atlas RGBA / Canvas.')
sub('<p class="notice">Đèn LED Việt Nam giữ nguyên.','<p class="notice">Ghế đỏ 120% và ghế công viên 145% đã duyệt visual. Footprint, các vật thể khác và gameplay giữ nguyên. Điểm ngồi vẫn cần QA kỹ thuật. Đèn LED Việt Nam giữ nguyên.')
sub('shadow(ctx,xy[0],xy[1],rx,rx*.32)','let sf=f.displayScale??1;shadow(ctx,xy[0],xy[1],rx*sf,rx*.32*sf)')
sub('drawFrame(ctx,o.frame,...p);','let sf=f.displayScale??1;drawFrame(ctx,o.frame,...p,null,.5*sf);')
sub('let mx=p[0]+(v[0]-f.anchorPx[0])/2,my=p[1]+(v[1]-f.anchorPx[1])/2;','let mx=p[0]+(v[0]-f.anchorPx[0])*.5*sf,my=p[1]+(v[1]-f.anchorPx[1])*.5*sf;')
sources={k:'data:image/png;base64,'+base64.b64encode((A/p['path']).read_bytes()).decode() for k,p in m['pages'].items()}
html=html.replace('/*CORE*/',core).replace('/*MANIFEST*/',json.dumps(m,ensure_ascii=False)).replace('/*SOURCES*/',json.dumps(sources))
(R/'design/TECHNICAL_ASSET_REVIEW_v0.15.1.html').write_text(html)
