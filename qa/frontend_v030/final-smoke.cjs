const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'/private/tmp/cafe-v030-browser/node_modules/playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
(async()=>{
 const {createHarvestGateway,HARVEST_KEY}=await import('../../frontend/src/game/harvestGateway.js');const m=new Map(),storage={getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v)},local=createHarvestGateway({storage,clock:()=>0});
 await local.gateway.execute({type:'buy',coffee:20,milk:10,requestId:'smoke-stock-001',expectedVersion:0});const seed=storage.getItem(HARVEST_KEY);
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});let errors=[],responses=[],results=[];
 try{for(const [width,height] of JSON.parse(process.env.CAFE_VIEWPORTS||'[[1440,900],[1280,720],[390,844],[430,932]]')){
 const c=await browser.newContext({viewport:{width,height},isMobile:width<600,hasTouch:width<600});const p=await c.newPage();p.on('pageerror',e=>errors.push(String(e)));p.on('console',msg=>{if(msg.type()==='error')errors.push({text:msg.text(),location:msg.location()})});p.on('response',r=>{if(r.status()>=400)responses.push({url:r.url(),status:r.status()})});
 await p.addInitScript(({key,seed})=>{localStorage.setItem(key,seed);localStorage.setItem('cafe-audio-enabled-v1','off')},{key:HARVEST_KEY,seed});await p.goto('http://127.0.0.1:5188');await p.waitForFunction(()=>document.querySelector('#scene')?.dataset.playerCustomers);
 await p.locator('.lab summary').click();await p.getByRole('checkbox',{name:'Tự thử bán (25 giây = 1 giờ demo)'}).uncheck();await p.getByRole('button',{name:'Thử +1 giờ',exact:true}).click();await p.locator('.lab summary').click();
 await p.locator('.customer-order').waitFor({state:'visible'});await p.waitForTimeout(100);await p.screenshot({path:path.join(__dirname,`${width}x${height}_final_order.png`)});
 const handle=await p.waitForFunction(()=>{const o=document.querySelector('.customer-order'),b=o.getBoundingClientRect(),cash=document.querySelector('#collect-marker').getBoundingClientRect(),overlap=r=>b.left<r.right&&b.right>r.left&&b.top<r.bottom&&b.bottom>r.top;if(!b.width||o.hidden)return false;return {text:o.textContent,product:o.dataset.product,icon:o.querySelector('img').naturalWidth,overlapCash:overlap(cash),overlapHud:[...document.querySelectorAll('.top,.modebar,.toolbar')].some(e=>overlap(e.getBoundingClientRect())),width:document.documentElement.scrollWidth,left:b.left,right:b.right}});const metrics=await handle.jsonValue();
 assert(metrics.icon>0);assert(!metrics.overlapHud&&!metrics.overlapCash,JSON.stringify(metrics));assert(metrics.width<=width&&metrics.left>=0&&metrics.right<=width);assert(metrics.text.includes('Cà phê sữa')&&metrics.text.includes('7'));
 await p.waitForFunction(()=>+document.querySelector('#scene').dataset.playerSeated>=2,{},{timeout:45000});await p.screenshot({path:path.join(__dirname,`${width}x${height}_final_drinking.png`)});
 results.push({width,height,...metrics,twoSeated:true});console.log(JSON.stringify(results.at(-1)));await c.close();
 }
 fs.writeFileSync(path.join(__dirname,'final_smoke_results.json'),JSON.stringify({results,errors,responses,environment:'Local Chrome headless; emulated viewports; isolated validated stock fixture; manual one-hour command for fast post-refinement visual check'},null,2));assert.deepEqual(errors,[]);assert.deepEqual(responses,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
