"""Trace generated sprites into tight alpha crops, retain generated sources.
Candidate art only; no locked art files touched. Requires Pillow, scipy, numpy."""
from pathlib import Path
import base64,io,json,hashlib
from PIL import Image
import numpy as np
from scipy.ndimage import label,binary_dilation,find_objects
root=Path(__file__).resolve().parent
def split(file,cols,rows,ids,max_h):
    a=np.array(Image.open(root/'source'/file).convert('RGBA'))
    lab,_=label(a[:,:,3]>110); counts=np.bincount(lab.ravel()); boxes=find_objects(lab)
    n=cols*rows; indices=np.argsort(counts[1:])[-n:]+1
    assert min(counts[indices])>10000
    indices=sorted(indices,key=lambda i:(int(((boxes[i-1][0].start+boxes[i-1][0].stop)/2)/a.shape[0]*rows),boxes[i-1][1].start))
    for i,name in zip(indices,ids):
        keep=binary_dilation(lab==i,iterations=2); cp=a.copy();cp[:,:,3]=np.where(keep,a[:,:,3],0)
        im=Image.fromarray(cp);im=im.crop(im.getbbox());im.thumbnail((600,max_h),Image.Resampling.LANCZOS)
        im.save(root/'sprites'/f'{name}.png')
split('npc_front.png',4,3,[f'npc-{i}-front' for i in range(12)],340)
split('npc_back.png',4,2,[f'npc-{i}-back' for i in range(8)],340)
split('stalls.png',2,2,['bread','juice','fruit','flowers'],500)
split('fruit_vendor.png',1,1,['npc-12-front'],340)
data={}
for p in sorted((root/'sprites').glob('*.png')):
    im=Image.open(p); b=io.BytesIO();im.save(b,format='WEBP',quality=90,method=6)
    data[p.stem]={'src':'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode(),'w':im.width,'h':im.height}
(root.parent.parent/'frontend/src/world/artCandidate.json').write_text(json.dumps(data,separators=(',',':')))
manifest={'status':'OWNER_REVIEW_CANDIDATE_NOT_ART_LOCK','assets':{p.name:hashlib.sha256(p.read_bytes()).hexdigest() for p in sorted((root/'sprites').glob('*.png'))},'sources':{p.name:hashlib.sha256(p.read_bytes()).hexdigest() for p in sorted((root/'source').glob('*.png'))}}
(root/'manifest.json').write_text(json.dumps(manifest,indent=2))
