/* Dev browser regression, not real mobile/device QA.
 Supply PLAYWRIGHT_MODULE and CHROMIUM_PATH if not installed globally.
 Run with STANDALONE_PATH=... node qa/frontend_v025/browser-check.cjs */
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {pathToFileURL}=require('node:url');
const {createServer}=require('node:http');
const ROOT=path.resolve(__dirname,'../..'),out=__dirname;
const FILE=process.env.STANDALONE_PATH||path.join(ROOT,'demo/react_v025/CA_PHE_NHO_FRONTEND_v0.25_PLAYABLE.html');
const key='cafe-v024-react-demo-v1';
const state=page=>page.evaluate(key=>JSON.parse(localStorage.getItem(key)),key);
const errs=[];
async function open(page,url){
 page.on('pageerror',e=>errs.push(String(e.stack||e)));await page.goto(url);await page.waitForFunction(()=>document.querySelector('#scene')?.dataset.npcVisible,{},{timeout:30000});
}
const screen=(page)=>page.locator('#scene').evaluate(c=>({w:c.clientWidth,h:c.clientHeight,x:c.getBoundingClientRect().x,y:c.getBoundingClientRect().y,visible:+c.dataset.npcVisible,target:+c.dataset.npcTarget,documentW:document.documentElement.scrollWidth,viewportW:innerWidth,documentH:document.documentElement.scrollHeight,viewportH:innerHeight}));
async function confirm(page){await page.getByRole('dialog').getByRole('button',{name:'Xác nhận',exact:true}).click();await page.waitForFunction(()=>!document.querySelector('dialog')?.open)}
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage','--no-zygote','--disable-gpu']});
 let results=[];const server=createServer((req,res)=>{const f=path.join(ROOT,'frontend/dist',new URL(req.url,'http://localhost').pathname==='/'?'index.html':new URL(req.url,'http://localhost').pathname.slice(1));try{res.setHeader('Content-Type',f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':'text/html');res.end(fs.readFileSync(f))}catch{res.statusCode=404;res.end()}});
 await new Promise((r,j)=>server.listen(0,'127.0.0.1',r).once('error',j));
 try{
 for(const [width,height,mobile] of [[1440,900,false],[1280,720,false],[390,844,true],[430,932,true]]){
  const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:mobile?2:1,isMobile:mobile,hasTouch:mobile});
  await open(page,pathToFileURL(FILE).href);const initial=await state(page),geom=await screen(page);
  assert.equal(geom.w,width);assert.equal(geom.h,height);assert.equal(geom.x,0);assert.equal(geom.y,0);assert.equal(geom.documentW,geom.viewportW);assert.equal(geom.documentH,geom.viewportH);
  const samples=await page.evaluate(()=>new Promise(resolve=>{let samples=[],intervals=[],start=performance.now(),last=start;function frame(t){intervals.push(t-last);last=t;samples.push(+document.querySelector('#scene').dataset.npcVisible);if(t-start<2200)requestAnimationFrame(frame);else resolve({min:Math.min(...samples),max:Math.max(...samples),callbacks:intervals.length,p95ms:intervals.sort((a,b)=>a-b)[Math.floor(intervals.length*.95)]})}requestAnimationFrame(frame)}));
  assert(samples.min>=(mobile?14:18)&&samples.max<=(mobile?16:20));assert.deepEqual(await state(page),initial);
  await page.screenshot({path:path.join(out,width+'x'+height+'.png')});
  const click=label=>page.getByRole('navigation').getByRole('button',{name:label,exact:true}).click();
  const panel=page.locator('#panel');
  await click('Kho');await panel.getByLabel('Số lượng cà phê').fill('10');await panel.getByLabel('Số lượng sữa').fill('10');
  await panel.getByRole('button',{name:'Tiếp tục',exact:true}).click();await confirm(page);await page.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).state.cash===70,key);
  assert.equal((await state(page)).state.cash,70);
  await panel.getByRole('button',{name:'Đóng bảng'}).click();
  await page.locator('.lab summary').click();await page.getByRole('button',{name:'Thử +1 giờ',exact:true}).click();await page.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).state.report.revenue>0,key);
  const sold=await state(page);assert(sold.state.report.revenue>0);await page.locator('.lab summary').click();
  await click('Báo cáo');await panel.locator('.stat').first().waitFor({state:'visible'});assert((await panel.locator('.stat').first().innerText()).includes('Doanh thu'));await panel.getByRole('button',{name:'Đóng bảng'}).click();
  await click('Menu');assert(await panel.getByLabel('Giá cà phê đen').isVisible());await panel.getByRole('button',{name:'Đóng bảng'}).click();
  await click('Mua sắm');assert(await panel.locator('.sku').count()>=13);await panel.getByRole('button',{name:'Đóng bảng'}).click();
  await click('Xây dựng');await page.screenshot({path:path.join(out,width+'x'+height+'_build.png')});
  await panel.getByRole('button',{name:'Đặt',exact:true}).nth(1).click();await page.waitForTimeout(250);
  // Camera mapping uses the measured overlay geometry used by actual renderer.
  const p=await page.evaluate(({mobile})=>{const r=document.querySelector('#panel').getBoundingClientRect(),w=innerWidth,h=innerHeight,sw=Math.max(160,w-(!mobile?r.width+24:0)),sh=Math.max(120,h-(mobile?r.height+88:0)),s=Math.min(sw/(mobile?1160:1940),sh/(mobile?630:1390)),cx=sw/2,cy=mobile?Math.min(sh*.57,sh-30):h*.51,fy=mobile?340:380;return {x:cx+(640+(5-5)*64-640)*s,y:cy+(180+(5+5)*32-fy)*s}}, {mobile});
  if(mobile)await page.touchscreen.tap(p.x,p.y);else await page.mouse.click(p.x,p.y);
  assert.equal(await panel.getByLabel('Cột (1–8)').inputValue(),'6');assert.equal(await panel.getByLabel('Hàng (1–8)').inputValue(),'6');
  await panel.getByRole('button',{name:'Xác nhận đặt'}).click();await confirm(page);
  await page.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).state.layout[1].x===5,key);
  assert.equal((await state(page)).state.layout[1].y,5);assert.equal((await state(page)).state.cash,sold.state.cash);
  await page.reload();await page.waitForFunction(()=>document.querySelector('#scene')?.dataset.npcVisible);
  assert.equal((await state(page)).state.layout[1].x,5);
  results.push({width,height,mobile,mode:'file',geom,samples,cashAfterSale:sold.state.cash,sales:sold.state.report.black+sold.state.report.milk,panels:'5/5',touchMapping:mobile?'pass':'pointer pass',reload:'pass',ambientStateUnchanged:true});
  console.log(JSON.stringify(results.at(-1)));await page.close();
 }
 const page=await browser.newPage({viewport:{width:1280,height:720},reducedMotion:'reduce'});
 await open(page,'http://127.0.0.1:'+server.address().port+'/');const geom=await screen(page);
 assert.equal(geom.visible,19);assert.equal(geom.w,1280);await page.close();
 results.push({mode:'http production dist',reducedMotion:'pass',geom});
 assert.deepEqual(errs,[]);fs.writeFileSync(path.join(out,'browser_results.json'),JSON.stringify({results,pageErrors:errs,environment:'headless Chromium software rendering; not physical devices'},null,2));console.log('All browser cases passed');
 }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exit(1)})
