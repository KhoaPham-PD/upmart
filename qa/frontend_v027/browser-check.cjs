const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'/opt/codex/cua_node/lib/node_modules/playwright');
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
const file=pathToFileURL(path.resolve(__dirname,'../../demo/react_v027/CA_PHE_NHO_FRONTEND_v0.27_PLAYABLE.html')).href;
const key='cafe-v026-harvest-demo-v1',state=p=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
const wait=(p,fn)=>p.waitForFunction(fn,key,{timeout:30000});
(async()=>{const browser=await chromium.launch({executablePath:'/tmp/chromium',headless:true,args:['--no-sandbox','--disable-dev-shm-usage','--no-zygote','--disable-gpu']});let results=[],errors=[];
 try{
 for(const [width,height,mobile] of [[1440,900,false],[390,844,true],[1280,720,false],[430,932,true]]){
 const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:mobile?2:1,isMobile:mobile,hasTouch:mobile});page.on('pageerror',e=>errors.push(String(e)));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});await page.goto(file);await page.waitForFunction(()=>document.querySelector('#scene')?.dataset.playerCustomers);
 const prefix=width+'x'+height,canvas=page.locator('#scene'),nav=label=>page.getByRole('navigation').getByRole('button',{name:label,exact:true}).click(),panel=page.locator('#panel'),close=()=>panel.getByRole('button',{name:'Đóng bảng'}).click(),confirm=()=>page.locator('dialog').getByRole('button',{name:'Xác nhận',exact:true}).click();
 const metrics=()=>canvas.evaluate(c=>({w:c.clientWidth,h:c.clientHeight,customers:+c.dataset.playerCustomers,queue:+c.dataset.playerQueue,serving:+c.dataset.playerServing,received:+c.dataset.playerReceived,x:+c.dataset.panX,y:+c.dataset.panY,scrollW:document.documentElement.scrollWidth,scrollH:document.documentElement.scrollHeight}));
 let initial=await metrics();assert.equal(initial.w,width);assert.equal(initial.h,height);assert(initial.customers>=4);assert.equal(await page.locator('#world-shop').count(),0);
 // Store scene is full screen, outdoor hidden, operation is actual batch purchase and preserves camera.
 await nav('Mua sắm');const scene=page.locator('.indoor-shop'),cat=page.locator('.indoor-catalog');assert(await scene.isVisible());assert(await canvas.isHidden());assert.equal(await page.locator('.indoor-product').count(),13);
 const bounds=await scene.boundingBox(),catalog=await cat.boundingBox();assert.equal(bounds.width,width);assert.equal(bounds.height,height);if(!mobile)assert(catalog.x>width*.58);
 await page.screenshot({path:path.join(__dirname,prefix+'_store.png')});
 await page.getByRole('button',{name:'Bàn ghế',exact:true}).click();assert.equal(await page.locator('.indoor-product').count(),3);await page.getByLabel('Tăng số lượng').click();assert.equal(await page.getByLabel('Số lượng',{exact:true}).inputValue(),'2');assert((await page.locator('.purchase-total').innerText()).includes('80'));
 await page.getByRole('button',{name:'Mua hàng',exact:true}).click();await page.locator('dialog').getByRole('button',{name:'Hủy',exact:true}).click();assert.equal((await state(page)).state.cash,100);
 // Buy one stool to leave enough for ingredient and harvest regression.
 await page.getByRole('button',{name:'Giảm số lượng'}).click();await page.getByRole('button',{name:'Mua hàng',exact:true}).click();await confirm();await wait(page,k=>JSON.parse(localStorage.getItem(k)).state.cash===60);let bought=await state(page);assert.equal(bought.state.layout.filter(x=>x.x===null).length,1);
 await page.getByRole('button',{name:'Rời cửa hàng'}).click();await canvas.waitFor({state:'visible'});assert(await scene.isHidden());await nav('Xây dựng');assert((await panel.innerText()).includes('Trong kho'));await panel.getByRole('button',{name:'Đặt',exact:true}).last().click();await panel.getByLabel('Cột (1–8)').fill('6');await panel.getByLabel('Hàng (1–8)').fill('6');await panel.getByRole('button',{name:'Xác nhận đặt'}).click();await confirm();await wait(page,k=>JSON.parse(localStorage.getItem(k)).state.layout.filter(x=>x.x===null).length===0);assert.equal((await state(page)).state.cash,60);await close();
 // Disable auto only for deterministic manual test.
 await page.locator('.lab summary').click();await page.getByRole('checkbox',{name:'Tự thử bán (25 giây = 1 giờ demo)'}).uncheck();await page.locator('.lab summary').click();
 await nav('Kho');await panel.getByLabel('Số lượng cà phê').fill('10');await panel.getByLabel('Số lượng sữa').fill('10');await panel.getByRole('button',{name:'Tiếp tục',exact:true}).click();await confirm();await wait(page,k=>JSON.parse(localStorage.getItem(k)).state.cash===30);await close();
 await page.waitForFunction(()=>+document.querySelector('#scene').dataset.playerQueue>=2,{},{timeout:20000});const q=await metrics();assert(q.customers>=4);assert.equal(q.received,0);
 await page.screenshot({path:path.join(__dirname,prefix+'_queue.png')});
 await page.locator('.lab summary').click();await page.getByRole('button',{name:'Thử +1 giờ',exact:true}).click();await wait(page,k=>JSON.parse(localStorage.getItem(k)).uncollected>0);await page.locator('.lab summary').click();
 await page.waitForFunction(()=>+document.querySelector('#scene').dataset.playerReceived>=1,{},{timeout:20000});
 const sale=await state(page);assert.equal(sale.state.cash-sale.uncollected,30);
 await page.screenshot({path:path.join(__dirname,prefix+'_service.png')});let marker=page.locator('#collect-marker');await marker.click();await wait(page,k=>JSON.parse(localStorage.getItem(k)).uncollected===0);assert.equal((await state(page)).state.cash,sale.state.cash);
 await page.reload();await page.waitForFunction(()=>document.querySelector('#scene')?.dataset.playerCustomers);assert.equal((await state(page)).state.cash,sale.state.cash);
 results.push({width,height,mobile,initial,queue:q,indoor:bounds,catalog,purchase:'pass',placedFree:true,received:true,harvest:sale.uncollected,reload:'pass'});console.log(JSON.stringify(results.at(-1)));await page.close();
 }
 assert.deepEqual(errors,[]);fs.writeFileSync(path.join(__dirname,'browser_results.json'),JSON.stringify({results,errors,environment:'Chromium emulated viewports'},null,2));
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
