"""Design arithmetic, not a browser/engine test. No game implementation."""
import csv,json,math
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
tokens=json.loads((ROOT/'design/design-tokens.json').read_text())
L=tokens['layout']
cases=[(320,568,'mobile nhỏ'),(390,844,'mobile chuẩn'),(844,390,'landscape'),(768,1024,'tablet dọc'),(1280,720,'desktop'),(1440,900,'desktop lớn'),(640,360,'1280×720 @ 200% CSS viewport giả định')]
rows=[]
for w,h,name in cases:
    sw,sh=w-32,h-32  # zero platform insets, margin 16
    p=min(L['sidePanelWidth'],math.floor(w*.4))
    side_room=sw-p-12>=.55*sw
    side=w>=1024 or (w>=768 and w>h and side_room) or (w>=600 and h<480 and side_room)
    hh=56 if side else 96
    toolbar=72
    default_h=sh-hh-toolbar-16
    assert default_h>0
    tool_col=(sw-4*4)/5
    assert tool_col>=44
    for view in ('S01','S03','S04/S06','S02/S07 dài'):
        if view=='S01':
            scene_w,scene_h=sw,default_h; panel_w=panel_h=0; layout='none'
        elif side:
            scene_w,scene_h=sw-p-12,default_h; panel_w,panel_h=p,default_h; layout='side'
            assert scene_w>=.55*sw and panel_w<=w*.4
        elif view=='S02/S07 dài':
            panel_w,panel_h=sw,min(math.floor(.9*h),sh); scene_w,scene_h=sw,default_h; layout='overlay'
        else:
            panel_w=sw
            if view=='S03': panel_h=min(math.floor(.35*h),sh-hh-16)
            else: panel_h=min(math.floor(.65*h),max(0,sh-hh-16-96))
            scene_w,scene_h=sw,sh-hh-panel_h-16; layout='sheet'
            assert panel_h>=88, (w,h,view,panel_h)  # header+footer lower bound, real wrapping TBD
            assert scene_h>=96 if view!='S03' else scene_h>0
        fit=min(scene_w/1024,scene_h/512)
        rows.append(dict(viewport=f'{w}x{h}',case=name,screen=view,layout=layout,safe_width=sw,safe_height=sh,hud_h=hh,toolbar_h=toolbar,scene_w=scene_w,scene_h=scene_h,panel_w=panel_w,panel_h=panel_h,toolbar_cell_w=round(tool_col,2),flat_plot_scale=round(fit,3),flat_tile_w_px=round(fit*128,1),flat_tile_h_px=round(fit*64,1),status='geometry only; device/engine pending'))
with (ROOT/'qa/responsive_geometry_v0.12.csv').open('w',newline='',encoding='utf-8-sig') as f:
    writer=csv.DictWriter(f,fieldnames=rows[0]);writer.writeheader();writer.writerows(rows)
def lum(hex_s):
    x=[int(hex_s[i:i+2],16)/255 for i in (1,3,5)]
    x=[u/12.92 if u<=.04045 else ((u+.055)/1.055)**2.4 for u in x]
    return .2126*x[0]+.7152*x[1]+.0722*x[2]
pairs=[('ink','surface'),('muted','surface'),('onPrimary','primary'),('success','successBg'),('warning','warningBg'),('error','errorBg'),('info','infoBg'),('disabledInk','disabledBg'),('focus','surface')]
with (ROOT/'qa/token_contrast_reference_v0.12.csv').open('w',newline='',encoding='utf-8-sig') as f:
    writer=csv.writer(f);writer.writerow(['foreground','background','ratio','review_target','result','scope'])
    for fg,bg in pairs:
        a,b=sorted([lum(tokens['color'][fg]),lum(tokens['color'][bg])])
        ratio=(b+.05)/(a+.05)
        threshold=3 if fg=='focus' else 4.5
        writer.writerow([fg,bg,round(ratio,2),threshold,'meets reference' if ratio>=threshold else 'needs review','solid token colors only; not actual UI or asset'])
# Verified illustration numeric invariants (not economy simulation)
assert 100-41*2-14+7*5+4*7==67 and 41-11==30 and 14-4==10
assert 7*5+4*7==63 and 11*2+4==26 and 63-26==37
assert 10*2+5==25 and 67-25==42 and 40+10+5==55 and 67-40==27
assert 120-5+5==120
print(f'PASS: {len(rows)} geometry cases (7 viewports × 4 views); draft math; token contrast reference CSV. No runtime/device test.')
