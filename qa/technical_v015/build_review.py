from pathlib import Path
import json,base64
R=Path(__file__).resolve().parents[2]; Q=Path(__file__).parent; A=R/'assets/technical_v015'
m=json.loads((A/'manifest.json').read_text())
sources={k:'data:image/png;base64,'+base64.b64encode((A/p['path']).read_bytes()).decode() for k,p in m['pages'].items()}
html=(Q/'review.template.html').read_text().replace('/*CORE*/',(Q/'scene_core.js').read_text()).replace('/*MANIFEST*/',json.dumps(m,ensure_ascii=False)).replace('/*SOURCES*/',json.dumps(sources))
(R/'design/TECHNICAL_ASSET_REVIEW_v0.15.html').write_text(html)
