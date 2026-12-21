const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'/private/tmp/cafe-v030-browser/node_modules/playwright');
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const watchdog=setTimeout(()=>{console.error('Browser check real-time timeout');process.exit(2)},600000);
const URL=process.env.CAFE_URL||'http://127.0.0.1:5188',key='cafe-v026-harvest-demo-v1';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});const results=[],errors=[];
 process.on('SIGINT',async()=>{await browser.close();process.exit(130)});console.log('Browser launched');try{for(const [width,height] of JSON.parse(process.env.CAFE_VIEWPORTS||'[[1440,900],[1280,720],[390,844],[430,932]]')){
  const context=await browser.newContext({viewport:{width,height},isMobile:width<600,hasTouch:width<600});const page=await context.newPage();const errorStart=errors.length;page.on('pageerror',e=>errors.push(String(e)));page.on('console',m=>{if(m.type()==='error')errors.push({text:m.text(),location:m.location()})});
  console.log('Viewport',width);await page.goto(URL);console.log('Loaded',width);await page.waitForFunction(()=>document.querySelector('#scene')?.dataset.playerCustomers);await page.waitForTimeout(100);
  const state=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);assert.equal((await state()).state.cash,100);assert.equal((await state()).state.report.revenue,0);
  assert(await page.getByRole('button',{name:'Nhập nguyên liệu',exact:true}).isVisible());await page.screenshot({path:path.join(__dirname,`${width}x${height}_empty.png`)});
  await page.getByRole('button',{name:'Nhập nguyên liệu',exact:true}).click();const panel=page.locator('#panel');await panel.getByLabel('Số lượng cà phê').fill('20');await panel.getByLabel('Số lượng sữa').fill('10');await panel.getByRole('button',{name:'Tiếp tục',exact:true}).click();await page.locator('dialog').getByRole('button',{name:'Xác nhận',exact:true}).click();await panel.getByRole('button',{name:'Đóng bảng'}).click();assert.equal((await state()).state.cash,50);
  // Exercise default automatic settlement; no +hour button is used.
  await page.waitForTimeout(25500);await page.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).uncollected>0,key);
  await page.locator('.lab summary').click();await page.getByRole('checkbox',{name:'Tự thử bán (25 giây = 1 giờ demo)'}).uncheck();await page.locator('.lab summary').click();
  console.log('Automatic sale',width);const confirmed=await state(),products=new Set(),seller=new Set();let maxSeated=0,maxQueue=0;
  for(let i=0;i<150;i++){
   await page.waitForTimeout(250);
   const info=await page.evaluate(()=>{const c=document.querySelector('#scene'),o=document.querySelector('.customer-order');return {seller:c.dataset.sellerPhase,seated:+c.dataset.playerSeated,queue:+c.dataset.playerQueue,product:o.hidden?null:o.dataset.product,text:o.textContent,scroll:document.documentElement.scrollWidth}});
   seller.add(info.seller);maxSeated=Math.max(maxSeated,info.seated);maxQueue=Math.max(maxQueue,info.queue);assert(info.scroll<=width);
   if(info.product&&!products.has(info.product)){products.add(info.product);assert(info.text.includes(info.product==='milk'?'Cà phê sữa':'Cà phê đen'));assert(info.text.includes(info.product==='milk'?'7':'5'));await page.screenshot({path:path.join(__dirname,`${width}x${height}_${info.product}_order.png`)});
    const overlap=await page.locator('.customer-order').evaluate(o=>{const b=o.getBoundingClientRect();return [...document.querySelectorAll('.top,.modebar,.toolbar')].some(el=>{const r=el.getBoundingClientRect();return b.left<r.right&&b.right>r.left&&b.top<r.bottom&&b.bottom>r.top})});assert.equal(overlap,false);
   }
   if(info.seated>=2&&maxSeated===info.seated&&i%10===0)await page.screenshot({path:path.join(__dirname,`${width}x${height}_seated.png`)});
  }
  assert(products.has('milk')&&products.has('black'),JSON.stringify({width,products:[...products]}));assert(seller.has('preparing')&&seller.has('handoff'));assert(maxQueue>=1);assert(maxSeated>=2);
  assert.deepEqual(await state(),confirmed);await page.getByRole('button',{name:'Về quán của tôi'}).click();const marker=page.locator('#collect-marker');await marker.click();await page.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).uncollected===0,key);assert.equal(await page.locator('.cash-flight').count(),5);const collected=await state();assert.equal(collected.state.cash,confirmed.state.cash);assert.equal(collected.state.report.revenue,confirmed.state.report.revenue);
  await page.reload();await page.waitForFunction(()=>document.querySelector('#scene')?.dataset.playerCustomers);await page.waitForTimeout(2000);assert.deepEqual(await state(),collected);assert(await page.locator('.customer-order').isHidden());assert.equal(await page.locator('#scene').getAttribute('data-player-received'),'0');
  // Camera input / return home still works after save reload.
  await page.locator('#scene').focus();await page.locator('#scene').press('ArrowRight');await page.waitForTimeout(100);assert(+(await page.locator('#scene').getAttribute('data-pan-x'))>0);await page.getByRole('button',{name:'Về quán của tôi'}).click();await page.waitForTimeout(100);assert.equal(await page.locator('#scene').getAttribute('data-pan-x'),'0');
  results.push({width,height,starter:100,automaticSale:true,products:[...products],seller:[...seller],maxSeated,maxQueue,harvestOnce:true,reloadNoReplay:true,errors:errors.slice(errorStart)});console.log(JSON.stringify(results.at(-1)));fs.writeFileSync(path.join(__dirname,`${width}x${height}_result.json`),JSON.stringify(results.at(-1),null,2));await context.close();
 }
 assert.deepEqual(errors,[]);fs.writeFileSync(path.join(__dirname,'browser_results.json'),JSON.stringify({environment:'Local Chrome headless; emulated viewports; real-time default auto-demo (not physical device)',results,errors},null,2));
 }finally{clearTimeout(watchdog);await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
