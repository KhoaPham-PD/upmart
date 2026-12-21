const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'/opt/codex/cua_node/lib/node_modules/playwright');
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
const ROOT=path.resolve(__dirname,'../..'),file=pathToFileURL(path.join(ROOT,'demo/react_v026/CA_PHE_NHO_FRONTEND_v0.26_PLAYABLE.html')).href;
const key='cafe-v026-harvest-demo-v1',state=p=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
const wait=(p,fn)=>p.waitForFunction(fn,key,{timeout:30000});
(async()=>{
 const browser=await chromium.launch({executablePath:'/tmp/chromium',headless:true,args:['--no-sandbox','--disable-dev-shm-usage','--no-zygote','--disable-gpu']});let results=[],errors=[];
 try{
 for(const [width,height,mobile] of [[1440,900,false],[390,844,true],[1280,720,false],[430,932,true]]){
 const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:mobile?2:1,isMobile:mobile,hasTouch:mobile});page.on('pageerror',e=>errors.push(String(e)));await page.goto(file);await page.waitForFunction(()=>document.querySelector('#scene')?.dataset.npcVisible);
 const geo=()=>page.locator('#scene').evaluate(c=>({w:c.clientWidth,h:c.clientHeight,visible:+c.dataset.npcVisible,total:+c.dataset.npcTarget,x:+c.dataset.panX,y:+c.dataset.panY,scrollW:document.documentElement.scrollWidth,scrollH:document.documentElement.scrollHeight}));
 const initial=await geo();assert.equal(initial.w,width);assert.equal(initial.h,height);assert.equal(initial.scrollW,width);assert.equal(initial.scrollH,height);assert(initial.total>=30);
 await page.screenshot({path:path.join(__dirname,width+'x'+height+'_home.png')});
 const x=Math.floor(width*.48),y=Math.floor(height*.48);
 if(mobile){const cd=await page.context().newCDPSession(page);await cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});for(let i=1;i<=5;i++)await cd.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x-i*25,y:y+i*14}]});await cd.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await cd.detach()}
 else{await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(x-380,y+130,{steps:8});await page.mouse.up()}
 await page.waitForFunction(()=>Math.abs(+document.querySelector('#scene').dataset.panX)>100);const explored=await geo();await page.screenshot({path:path.join(__dirname,width+'x'+height+'_explored.png')});
 await page.getByRole('button',{name:'Về quán của tôi'}).click();await page.waitForFunction(()=>+document.querySelector('#scene').dataset.panX===0);
 const nav=label=>page.getByRole('navigation').getByRole('button',{name:label,exact:true}).click(),panel=page.locator('#panel'),close=()=>panel.getByRole('button',{name:'Đóng bảng'}).click(),confirm=()=>page.locator('dialog').getByRole('button',{name:'Xác nhận',exact:true}).click();
 await nav('Kho');await panel.getByLabel('Số lượng cà phê').fill('10');await panel.getByLabel('Số lượng sữa').fill('10');await panel.getByRole('button',{name:'Tiếp tục',exact:true}).click();await confirm();await wait(page,k=>JSON.parse(localStorage.getItem(k)).state.cash===70);await close();
 await page.locator('.lab summary').click();await page.getByRole('button',{name:'Thử +1 giờ',exact:true}).click();await wait(page,k=>JSON.parse(localStorage.getItem(k)).uncollected>0);await page.locator('.lab summary').click();
 const sale=await state(page);assert.equal(sale.state.cash-sale.uncollected,70);const marker=page.locator('#collect-marker');await marker.waitFor({state:'visible'});await page.screenshot({path:path.join(__dirname,width+'x'+height+'_harvest.png')});
 await marker.click();await page.locator('.cash-flight-layer').waitFor({state:'visible'});assert.equal(await page.locator('.cash-flight').count(),5);await wait(page,k=>JSON.parse(localStorage.getItem(k)).uncollected===0);const collected=await state(page);assert.equal(collected.state.cash,sale.state.cash);assert.equal(collected.state.report.revenue,sale.state.report.revenue);assert.equal(collected.state.version,sale.state.version+1);assert(await marker.isHidden());await page.locator('.cash-flight-layer').waitFor({state:'detached'});
 if(await page.locator('#world-shop').isVisible()){await page.locator('#world-shop').click();assert(await panel.isVisible());await close()}await nav('Mua sắm');assert(await panel.locator('.merch').count()>=13);await panel.getByRole('button',{name:'Bàn ghế',exact:true}).click();assert.equal(await panel.locator('.merch').count(),3);await page.screenshot({path:path.join(__dirname,width+'x'+height+'_shop.png')});
 await panel.getByRole('button',{name:'Mua & đặt',exact:true}).click();await panel.getByLabel('Cột (1–8)').fill('6');await panel.getByLabel('Hàng (1–8)').fill('6');await panel.getByRole('button',{name:'Xác nhận đặt'}).click();await confirm();await wait(page,k=>JSON.parse(localStorage.getItem(k)).state.layout.length===4);
 const purchased=await state(page);assert(purchased.state.cash<collected.state.cash);await page.reload();await page.waitForFunction(()=>document.querySelector('#scene')?.dataset.npcVisible);assert.deepEqual(await state(page),purchased);
 results.push({width,height,mobile,initial,explored,uncollected:sale.uncollected,cash:collected.state.cash,purchase:purchased.state.cash,reload:'pass'});console.log(JSON.stringify(results.at(-1)));await page.close();
 }
 assert.deepEqual(errors,[]);fs.writeFileSync(path.join(__dirname,'browser_results.json'),JSON.stringify({results,errors,environment:'Chromium emulated devices'},null,2));
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
