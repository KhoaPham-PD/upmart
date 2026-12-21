from pathlib import Path
from playwright.sync_api import sync_playwright
import json, time
root=Path(__file__).resolve().parents[1]
url=(root/'design/ASSET_CALIBRATION_REVIEW_v0.14.html').as_uri()
checks=[]
def check(name,cond,detail=''):
 checks.append({'check':name,'status':'PASS' if cond else 'FAIL','detail':detail})
def state(page):return page.locator('#stage').evaluate('(c)=>({...c.dataset})')
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
 for width,height in [(1440,900),(768,1024),(430,932),(360,800)]:
  page=browser.new_page(viewport={'width':width,'height':height},device_scale_factor=1)
  errors=[];external=[]
  page.on('pageerror',lambda e: errors.append(str(e)))
  page.on('request',lambda req: external.append(req.url) if req.url.startswith(('https:','http:')) else None)
  page.route('http**/*',lambda route: route.abort())
  page.goto(url);page.wait_for_function('window.__ready===true')
  check(f'{width}px all expected gallery frames',page.locator('.frame').count()==29, str(page.locator('.frame').count()))
  check(f'{width}px no horizontal overflow',page.evaluate('document.documentElement.scrollWidth<=innerWidth'))
  check(f'{width}px no external requests',not external)
  check(f'{width}px no JS errors',not errors, str(errors))
  if width==1440:
    page.screenshot(path='/tmp/v014_desktop.png',full_page=False)
    page.locator('#mode').select_option('walk');page.locator('#play').click();page.wait_for_timeout(300);a=state(page);page.wait_for_timeout(280);b=state(page)
    check('play advances position',a['npcX']!=b['npcX'] or a['npcY']!=b['npcY'],str((a,b)))
    check('walk frame changes',a['sprite']!=b['sprite'],str((a['sprite'],b['sprite'])))
    page.locator('#pause').click();a=state(page);page.wait_for_timeout(300);check('pause stable',state(page)==a)
    page.locator('#reset').click();check('reset returns entry',state(page)['npcX']=='0' and state(page)['npcY']=='0')
    page.locator('#mode').select_option('cycle')
    for t,expected in [(1.1,'walk'),(3.8,'idle'),(4.8,'receive'),(6.1,'carry'),(8.5,'sit'),(11.4,'carry')]:
      page.evaluate('(t)=>window.__probe.setTime(t)',t);s=state(page);check(f'confirmed t={t}',s['state']==expected,str(s))
      if expected=='sit':page.screenshot(path='/tmp/v014_seated.png')
    page.locator('#confirmed').uncheck()
    for t in (4.8,6.2,8.5,11.4):
      page.evaluate('(t)=>window.__probe.setTime(t)',t);check(f'unconfirmed t={t} no cup pose',state(page)['state'] not in ['receive','carry','sit'],str(state(page)))
    page.locator('#confirmed').check();page.locator('#mode').select_option('walk');page.locator('#reduce').check();page.locator('#play').click();page.wait_for_timeout(350);a=state(page);page.wait_for_timeout(300);check('reduced motion walk holds static frame',a==state(page),str(a));page.locator('#pause').click()
    check('no JS errors during interactions',not errors,str(errors))
    # Approximate browser rAF interval: headless desktop only, not device/engine benchmark.
    page.locator('#reduce').uncheck(); page.locator('#play').click()
    stats=page.evaluate('''()=>new Promise(resolve=>{let t=[],last=performance.now();function f(now){t.push(now-last);last=now;if(t.length<45)requestAnimationFrame(f);else{let s=t.slice(1).sort((a,b)=>a-b);resolve({samples:s.length,medianMs:Math.round(s[Math.floor(s.length/2)]*10)/10,p95Ms:Math.round(s[Math.floor(s.length*.95)]*10)/10})}}requestAnimationFrame(f)})''')
    page.locator('#pause').click()
  if width==430:page.screenshot(path='/tmp/v014_mobile.png',full_page=False)
  page.close()
 browser.close()
res={'testScope':'headless Chromium local offline HTML, 4 emulated viewport sizes (not real devices, no engine/server)','checks':checks,'rafSampleHeadless':stats}
(root/'qa/calibration_browser_qa_v0.14.json').write_text(json.dumps(res,ensure_ascii=False,indent=2)+'\n')
print(json.dumps({'passed':sum(c['status']=='PASS' for c in checks),'failed':[c for c in checks if c['status']=='FAIL'],'raf':stats},ensure_ascii=False,indent=2))
