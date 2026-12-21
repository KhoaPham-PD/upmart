"""Build offline self-contained prototype. Source PNGs untouched; all draw regions in JS."""
from pathlib import Path
import base64,json
root=Path(__file__).resolve().parents[1]
m=json.loads((root/'assets/calibration/manifest.v0.14.json').read_text())
src={k:'data:image/png;base64,'+base64.b64encode((root/v['path']).read_bytes()).decode('ascii') for k,v in m['assets'].items()}
template=(root/'qa/calibration_review.template.html').read_text()
dst=root/'design/ASSET_CALIBRATION_REVIEW_v0.14.html'
dst.write_text(template.replace('__MANIFEST__',json.dumps(m,ensure_ascii=False,separators=(',',':'))).replace('__SOURCES__',json.dumps(src,separators=(',',':'))))
print(dst, dst.stat().st_size)
