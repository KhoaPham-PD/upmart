"""Measure untouched PNG sources and their sheet subregions. Does not edit artwork."""
import argparse, hashlib, json, math, statistics
from pathlib import Path
from PIL import Image
ROOT=Path(__file__).resolve().parents[1]
P=ROOT/'assets/pilot'
D=ROOT/'assets/calibration'

def read(path, cols=1, rows=1, boundaries=None):
    im=Image.open(path); im.load()
    if im.mode!='RGBA': raise ValueError(f'{path}: expected PNG RGBA, got {im.mode}')
    w,h=im.size
    a=im.getchannel('A')
    threshold=a.point(lambda x:255 if x>=128 else 0)
    cells=[]
    for y in range(rows):
      for x in range(cols):
        r=[round(x*w/cols),round(y*h/rows),round((x+1)*w/cols),round((y+1)*h/rows)]
        if boundaries: r=[boundaries[0][x],boundaries[1][y],boundaries[0][x+1],boundaries[1][y+1]]
        local=threshold.crop(r).getbbox()
        if local is None:
            cells.append({"cell":y*cols+x,"cellRect":r,"bbox":None,"sourceRect":None,"estimatedGroundAnchorPx":None,"borderGapPx":None,"review":"empty"});continue
        box=[r[0]+local[0],r[1]+local[1],r[0]+local[2],r[1]+local[3]]
        gap=min(box[0]-r[0],box[1]-r[1],r[2]-box[2],r[3]-box[3])
        m=6
        crop=[max(r[0],box[0]-m),max(r[1],box[1]-m),min(r[2],box[2]+m),min(r[3],box[3]+m)]
        # A source estimate, not true foot/pivot; manually check visually.
        anchor=[round((box[0]+box[2])/2,2),box[3]-1]
        cells.append({"cell":y*cols+x,"cellRect":r,"bbox":box,"sourceRect":crop,"estimatedGroundAnchorPx":anchor,"borderGapPx":gap,"review":"visual-check-required" if gap>=4 else "boundary-risk"})
    return {"path":str(path.relative_to(ROOT)),"dimensionsPx":[w,h],"mode":im.mode,"sha256":hashlib.sha256(path.read_bytes()).hexdigest(),"alphaRange":list(a.getextrema()),"alphaZeroFraction":round(a.histogram()[0]/(w*h),4),"sheet":[cols,rows],"cells":cells}

def build():
    pilots={'cart':'cart_viewA_pilot_v001.png','stool':'stool_viewA_pilot_v001.png','tile':'ground_tile_pilot_v001.png','npc':'npc_idle_viewA_pilot_v001.png','cash':'cash_icon_pilot_v001.png'}
    sheets={'walk':(2,2,['left contact','passing A','right contact','passing B']),'actions':(2,2,['idle neutral','receive gesture (empty hand)','stand/carry with baked cup','sit/drink with baked cup']),
            'npc_directions':(2,2,['DR','DL','UL','UR']),'cart_directions':(2,2,['view A','view B candidate','view C candidate','view D candidate']),
            'environment':(2,2,['tree','planter','lamppost','public bench']),'icons':(3,3,['build','shop','inventory','menu','report','coffee','milk','black coffee','milk coffee'])}
    out={'version':'0.14','status':'prototype-only','projection':{'tileWidthPx':128,'tileHeightPx':64,'grid':[8,8],'entry':[0,0],'directionByAxis':{'+x':'DR','+y':'DL','-x':'UL','-y':'UR'},'formula':'screen=(originX+(x-y)*64, originY+(x+y)*32)','camera':'2:1 dimetric display target; source camera not measured'},'assets':{},'issues':[]}
    for k,fn in pilots.items():
        out['assets'][k]=read(P/fn)
    for k,(c,r,labels) in sheets.items():
        src=D/(k+'_source_v001.png')
        if not src.exists():
            out['issues'].append(k+': source missing'); continue
        asset=read(src,c,r,([0,441,812,1261],[0,408,798,1247]) if k=="icons" else None)
        if k=="icons": asset["splitNote"]="Non-uniform boundaries at empty alpha projection lanes; original thirds collided with four icon regions."
        for i,v in enumerate(asset['cells']):v['role']=labels[i]
        asset['review']='prototype-unapproved'
        out['assets'][k]=asset
    for k,v in out['assets'].items():
        if v['alphaRange'][0]!=0: out['issues'].append(k+': alpha zero missing')
        for c in v['cells']:
            if c['review'] in ('empty','boundary-risk'):out['issues'].append(f"{k} cell {c['cell']}: {c['review']}")
    b=out['assets']['tile']['cells'][0]['bbox']; ratio=(b[2]-b[0])/(b[3]-b[1])
    out['tileProjectionMeasurement']={'alphaBBox128Aspect':round(ratio,5),'targetAspect':2,'relativeAspectErrorPct':round(abs(ratio/2-1)*100,3),'passedWithin1Percent':abs(ratio/2-1)<.01,'seamlessTextureVerified':False}
    for k in ('walk','actions','npc_directions','cart_directions'):
        if k not in out['assets']: continue
        hs=[b['bbox'][3]-b['bbox'][1] for b in out['assets'][k]['cells'] if b['bbox']]
        out['assets'][k]['bboxHeightSummary']={'range': [min(hs),max(hs)] if hs else None,'median':statistics.median(hs) if hs else None,'variationPctRelativeMedian':round((max(hs)-min(hs))/statistics.median(hs)*100,2) if hs else None,'note':'Pose height varies; bbox height is not physical scale. No uniform rescale per frame.'}
    return out

if __name__=='__main__':
    v=build()
    dst=D/'manifest.v0.14.json';dst.write_text(json.dumps(v,ensure_ascii=False,indent=2)+'\n')
    print(json.dumps({'assets':{k:{'dims':a['dimensionsPx'],'gaps':[c['borderGapPx'] for c in a['cells']],'heights':(a.get('bboxHeightSummary') or {}).get('range')} for k,a in v['assets'].items()},'issues':v['issues'],'tile':v['tileProjectionMeasurement']},ensure_ascii=False,indent=2))
