"""Optional real browser QA. If Chromium isn't installed, writes NOT_RUN instead of fake passes."""
from pathlib import Path
import json,os
R=Path(__file__).resolve().parents[2]; Q=Path(__file__).parent
out=Q/'browser_qa.json'
exe=os.getenv('CHROMIUM_EXECUTABLE','/usr/lib/chromium/chromium')
if not Path(exe).is_file() or not os.access(exe,os.X_OK):
 out.write_text(json.dumps({'scope':'Real headless Chromium / emulated viewports; not actual devices','status':'NOT_RUN','reason':'Chromium executable missing; set CHROMIUM_EXECUTABLE to installed binary.'},indent=2)+'\n')
 print('Browser: NOT RUN (binary missing)');raise SystemExit(0)
from playwright.sync_api import sync_playwright
checks=[]
def check(n,b,detail=None):checks.append({'check':n,'status':'PASS' if b else 'FAIL','detail':detail})
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=exe,headless=True,args=['--no-sandbox'])
 for w,h in [(1440,900),(768,1024),(430,932),(360,800)]:
  pg=browser.new_page(viewport={'width':w,'height':h},device_scale_factor=1)
  errors=[];net=[]
  pg.on('pageerror',lambda e:errors.append(str(e)));pg.on('request',lambda r:net.append(r.url) if r.url.startswith(('http:','https:')) else None)
  pg.route('http**/*',lambda route:route.abort())
  pg.goto((R/'design/TECHNICAL_ASSET_REVIEW_v0.15.html').as_uri()); pg.wait_for_function('window.__ready===true')
  check(f'{w}px no horizontal document overflow',pg.evaluate('document.documentElement.scrollWidth<=innerWidth'))
  check(f'{w}px active images and gallery',pg.locator('.frame').count()==15 and pg.locator('.tool').count()==10)
  check(f'{w}px no external requests',not net)
  pg.locator('#mode').select_option('seated')
  check(f'{w}px seated',pg.locator('#stage').get_attribute('data-pose')=='seated')
  pg.locator('#confirmed').uncheck()
  check(f'{w}px unconfirmed suppressed',pg.locator('#stage').get_attribute('data-pose')=='idle')
  pg.locator('#zoom').click()
  check(f'{w}px zoom',pg.locator('#zoom').get_attribute('aria-pressed')=='true')
  check(f'{w}px no JS errors',not errors,errors)
  pg.close()
 browser.close()
out.write_text(json.dumps({'scope':'Real headless Chromium / emulated viewports; not actual devices','status':'PASS' if all(c['status']=='PASS' for c in checks) else 'FAIL','checks':checks},indent=2)+'\n')
if any(c['status']=='FAIL' for c in checks): raise SystemExit(1)
