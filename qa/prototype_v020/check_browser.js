/* Real Chromium when installed. Desktop + mobile emulation, not physical devices.
 * Usage: node qa/prototype_v019/check_browser.js; optional CHROMIUM_PATH. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url');
const out=path.join(__dirname,'browser_qa.json'),root=path.resolve(__dirname,'../..'),cases=[];
const report=(status,reason)=>{fs.writeFileSync(out,JSON.stringify({scope:'Real browser engine, desktop and mobile emulation, not physical device; no visual contact/performance certification',status,reason,cases},null,2));console.log(status,reason||'',cases.length+' test viewport(s)')};
(async()=>{let chromium;try{({chromium}=require('playwright'))}catch{report('BLOCKED','Playwright package not installed');process.exitCode=2;return}
 let exe=process.env.CHROMIUM_PATH||chromium.executablePath();if(!fs.existsSync(exe)){report('BLOCKED','Chromium executable not present; no browser test run.');process.exitCode=2;return}
 let browser;try{browser=await chromium.launch({headless:true,executablePath:exe})}catch(e){report('BLOCKED','Browser launch failed: '+String(e.message).split('\n')[0]);process.exitCode=2;return}
 try{
 for(const [name,width,height,touch,reduce] of [['Desktop',1440,900,false,false],['Mobile portrait',390,844,true,false],['Mobile narrow',360,740,true,false],['Reduced motion',390,844,true,true]]){
  let context=await browser.newContext({viewport:{width,height},hasTouch:touch,isMobile:touch,reducedMotion:reduce?'reduce':'no-preference'}),page=await context.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  try{
   await page.goto(pathToFileURL(path.join(root,'design/CA_PHE_NHO_PLAYABLE_v0.20_REVIEW.html')).href);
   await page.waitForFunction(()=>window.__cafeReady===true);
   const probe=()=>page.evaluate(()=>window.__cafeProbe.state);
   assert.equal((await probe()).cash,100);
   assert(await page.locator('#scene').isVisible());assert(await page.locator('.toolbar').isVisible());
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   await page.locator('[data-panel=inventory]').click();await page.locator('#qc').fill('30');await page.locator('#qm').fill('10');
   await page.locator('#buyConfirm').click();await page.locator('#acceptConfirm').click();await page.waitForFunction(()=>window.__cafeProbe.state.cash===30);
   await page.locator('#hourBtn').click();assert.equal((await probe()).cash,93);
   await page.locator('[data-panel=report]').click();assert(await page.locator('#panelBody').getByText('Lợi nhuận gộp',{exact:true}).isVisible());
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   await page.reload();await page.waitForFunction(()=>window.__cafeReady===true);assert.equal((await probe()).cash,93);
   assert.equal(errors.length,0);cases.push({name,width,height,touch,reduce,status:'PASS'});
  }catch(e){cases.push({name,status:'FAIL',detail:e.message,errors});console.error(name,e.message)}
  finally{await context.close()}
 }
 report(cases.every(c=>c.status==='PASS')?'PASS':'FAIL');if(cases.some(c=>c.status==='FAIL'))process.exitCode=1
 }finally{await browser.close()}
})().catch(e=>{report('FAIL',e.message);process.exitCode=1});
