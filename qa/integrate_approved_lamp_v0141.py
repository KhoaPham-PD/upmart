"""Integrate owner-approved lamp only. Keep original sources and v0.14 outputs untouched."""
from pathlib import Path
import base64,copy,json,hashlib
from PIL import Image
from calibrate_assets import read
root=Path(__file__).resolve().parents[1]
d=root/'assets/calibration'
m=json.loads((d/'manifest.v0.14.json').read_text())
a=read(d/'lamp_vietnamese_led_candidate_v002.png')
im=Image.open(d/'lamp_vietnamese_led_candidate_v002.png')
bbox=a['cells'][0]['bbox']; alpha=im.getchannel('A').point(lambda x:255 if x>=128 else 0)
# Ground anchor estimate based on lower 8% of alpha-region (concrete base), not total head width.
band_y=round(bbox[3]-(bbox[3]-bbox[1])*.08)
base=alpha.crop((0,band_y,im.width,bbox[3])).getbbox()
assert base
px=round((base[0]+base[2])/2,2)
a['cells'][0].update(role='Vietnamese LED streetlight',estimatedGroundAnchorPx=[px,bbox[3]-1],review='visual-approved-pivot-pending')
a.update(review='visual-approved-technical-pending',sourceType='owner-approved-replacement')
m['version']='0.14.1'
m['assets']['lamp_vn']=a
m['activeReplacements']={'environment:2':{'asset':'lamp_vn','cell':0,'reason':'Owner approved Vietnam-style LED lamp; historic source retained.'}}
m['assets']['environment']['cells'][2]['review']='superseded-in-current-preview'
m['assets']['environment']['cells'][2]['replacement']='lamp_vn:0'
(d/'manifest.v0.14.1.json').write_text(json.dumps(m,ensure_ascii=False,indent=2)+'\n')
t=(root/'qa/calibration_review.template.html').read_text()
t=t.replace('v0.14','v0.14.1')
old=" for(const [_,i,x,y,height] of env)if(valid('environment',i)){shadow(ctx,x,y,41,13,.12);drawRegion(ctx,'environment',i,x,y,scaleFor('environment',height,i))}"
new=" for(const [_,i,x,y,height] of env){const k=i===2?'lamp_vn':'environment',j=i===2?0:i;if(valid(k,j)){shadow(ctx,x,y,i===2?18:41,i===2?6:13,.12);drawRegion(ctx,k,j,x,y,scaleFor(k,height,j))}}"
assert t.count(old)==1
t=t.replace(old,new)
old=" if(valid(k,i)){const b=asset(k,i).bbox;const scale=Math.min(162/(b[2]-b[0]),159/(b[3]-b[1]));drawRegion(c.getContext('2d'),k,i,90,169,scale)}\n let sp=document.createElement('span');sp.textContent=valid(k,i)?label:label+' · cần sửa';"
new=" const rk=k==='environment'&&i===2?'lamp_vn':k,ri=k==='environment'&&i===2?0:i;\n if(valid(rk,ri)){const b=asset(rk,ri).bbox;const scale=Math.min(162/(b[2]-b[0]),159/(b[3]-b[1]));if(rk==='lamp_vn')drawRegion(c.getContext('2d'),rk,ri,90,169,scale,{anchor:[(b[0]+b[2])/2,b[3]-1]});else drawRegion(c.getContext('2d'),rk,ri,90,169,scale)}\n let sp=document.createElement('span');sp.textContent=valid(rk,ri)?label:label+' · cần sửa';"
assert t.count(old)==1
t=t.replace(old,new).replace("['Cây','Bồn hoa','Đèn','Ghế công cộng']","['Cây','Bồn hoa','Đèn LED Việt Nam','Ghế công cộng']")
src={k:'data:image/png;base64,'+base64.b64encode((root/v['path']).read_bytes()).decode() for k,v in m['assets'].items()}
dst=root/'design/ASSET_CALIBRATION_REVIEW_v0.14.1.html'
dst.write_text(t.replace('__MANIFEST__',json.dumps(m,ensure_ascii=False,separators=(',',':'))).replace('__SOURCES__',json.dumps(src,separators=(',',':'))))
print('Lamp bbox',bbox,'base estimate',a['cells'][0]['estimatedGroundAnchorPx'],'output',dst.stat().st_size)
