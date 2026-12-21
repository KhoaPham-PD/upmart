from pathlib import Path
from PIL import Image
import json,base64,io
D=Path(__file__).resolve().parent; R=D.parents[1];A=R/'assets/technical_v015'
m=json.loads((A/'manifest.v0.15.1.json').read_text())
B=R/'assets/motion_v018';motion=json.loads((B/'manifest.json').read_text());m['frames'].update({'motion.'+k:v for k,v in motion['frames'].items()})
def data(b):return 'data:image/png;base64,'+base64.b64encode(b).decode()
sources={k:data((A/m['pages'][k]['path']).read_bytes()) for k in ('world','ground')}
sources['motion']=data((B/motion['atlas']).read_bytes());sources['park']='data:image/jpeg;base64,'+base64.b64encode((B/'park_floor_candidate.jpg').read_bytes()).decode();m['scene']['decorCandidate']=json.loads((B/'park_decor.json').read_text())['props']
atlas=Image.open(A/'atlas_hud.png').convert('RGBA');icons={}
for k,v in m['frames'].items():
 if v['page']!='hud':continue
 x,y,w,h=v['rect'];im=atlas.crop((x,y,x+w,y+h));im.thumbnail((110,110));buf=io.BytesIO();im.save(buf,format='PNG');icons[k]=data(buf.getvalue())
template=(D/'index.template.html').read_text()
for k,v in {'/*CORE*/':(D/'core.js').read_text(),'/*ASSETS*/':'const ART='+json.dumps(dict(manifest=m,sources=sources,icons=icons),ensure_ascii=False)+';','/*MOTION*/':(D/'motion.js').read_text(),'/*UI*/':(D/'ui.js').read_text()}.items():
 assert template.count(k)==1
 template=template.replace(k,v)
(D/'index.html').write_text(template)

standalone=template.replace("demo=location.protocol==='file:'||new URLSearchParams(location.search).get('demo')==='1'", 'demo=true',1)
assert standalone!=template
(R/'design/CA_PHE_NHO_PLAYABLE_v0.18.html').write_text(standalone)
