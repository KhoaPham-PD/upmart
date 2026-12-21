from pathlib import Path
from PIL import Image
import numpy as np, json, io, base64, hashlib
from scipy.ndimage import label,binary_dilation,find_objects
r=Path(__file__).resolve().parent
a=np.array(Image.open(r/'source/stalls.png').convert('RGBA'))
lab,_=label(a[:,:,3]>110);counts=np.bincount(lab.ravel());boxes=find_objects(lab)
# Isolate each sprite in its own cell, retain alpha edge, no visual modification.
names=['pho','che','corn','rolls','supplies','coconut'];data={}
for i,name in enumerate(names):
 x0=i%3*512;y0=i//3*512
 cell=np.array(Image.open(r/'source/store.png').convert('RGBA')) if name=='supplies' else a[y0:y0+512,x0:x0+512].copy()
 im=Image.fromarray(cell);bbox=im.getchannel('A').point(lambda x:255 if x>110 else 0).getbbox()
 assert bbox
 x1,y1,x2,y2=bbox;im=im.crop((max(0,x1-3),max(0,y1-3),min(im.width,x2+3),min(im.height,y2+3)));im.thumbnail((720,720) if name=='supplies' else (500,500),Image.Resampling.LANCZOS);im.save(r/'sprites'/f'{name}.png')
 b=io.BytesIO();im.save(b,format='WEBP',quality=88,method=4);data[name]={'src':'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode(),'w':im.width,'h':im.height}
(r.parent.parent/'frontend/src/world/marketArt.json').write_text(json.dumps(data,separators=(',',':')))
(r/'manifest.json').write_text(json.dumps({'status':'review_candidate','source_sha256':hashlib.sha256((r/'source/stalls.png').read_bytes()).hexdigest(),'store_source_sha256':hashlib.sha256((r/'source/store.png').read_bytes()).hexdigest(),'sprites':{f.name:hashlib.sha256(f.read_bytes()).hexdigest() for f in (r/'sprites').glob('*.png')}},indent=2))
