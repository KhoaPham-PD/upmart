const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'/opt/codex/cua_node/lib/node_modules/playwright');const fs=require('fs');const path=require('path');
(async()=>{const root=process.env.REVIEW_ROOT||path.resolve(__dirname,'../..');const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/tmp/chromium',headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});const results=[];
for(const [width,height] of [[1440,900],[390,844]]){
 const page=await browser.newPage({viewport:{width,height}});const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 await page.goto('file://'+path.join(root,'UPMART_TASK007K_ASSET_REVIEW.html'));await page.waitForSelector('body[data-ready="1"]');
 if(await page.locator('.card').count()!==14||await page.locator('.product').count()!==5)throw Error('gallery count');
 await page.screenshot({path:path.join(root,'handoff/qa/gallery_'+width+'.png'),fullPage:true});
 await page.locator('[data-r="1"]').click();if(await page.locator('.footprint').nth(0).textContent()!=='1 × 2 ô')throw Error('rotation footprint');
 await page.locator('#npc').check();await page.screenshot({path:path.join(root,'handoff/qa/gallery_rotation_'+width+'.png'),fullPage:true});
 // Test every SKU and rotation in the actual v0.29+007K renderer, including ghost, independently of save state.
 await page.goto('http://127.0.0.1:5187/');
 const evidence=await page.evaluate(async({width,height})=>{
  const {createWorldRenderer}=await import('/src/legacy/worldRenderer.js');const {core}=await import('/src/game/domain.js');const ART=(await import('/src/legacy/art.json')).default;
  const {placeableSources,placeableManifest}=await import('/src/world/placeableArt007K.js');const canvas=document.createElement('canvas');
  document.getElementById('root').style.display='none';canvas.style.cssText='position:fixed!important;inset:0!important;width:100vw!important;height:100vh!important;max-width:none!important;max-height:none!important;z-index:999999!important';document.body.append(canvas);
  const ctx=canvas.getContext('2d'),original=ctx.drawImage.bind(ctx);let draws=new Map(),renderErrors=[];ctx.drawImage=(im,...args)=>{if(im?.src)draws.set(im.src,(draws.get(im.src)||0)+1);return original(im,...args)};
  const renderer=createWorldRenderer(canvas,ART,{onError:e=>renderErrors.push(String(e))});
  const nextFrame=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
  let results=[];
  for(const sku of Object.keys(placeableManifest))for(let r=0;r<4;r++){
   const s=core.starter(0);let target;
   if(sku==='cart'||sku==='stool'){target=s.layout.find(o=>o.sku===sku);target.r=r;}
   else{target={id:88,sku,x:5,y:0,r};s.layout.push(target);}
   core.paths(s.layout);const state=core.view(s,0);draws.clear();renderer.update({state,active:'build',ghost:{...target,type:'move'},busy:false});
   let count=0;const legacy=sku==='stool'||(sku==='cart'&&r===0);const source=legacy?ART.sources.world:placeableSources['007k-'+sku];
   for(let i=0;i<25;i++){await nextFrame();count=draws.get(source)||0;if(count>=2)break}
   results.push({sku,r,draws:count,pass:count>=2});
  }
  // Compose valid placement fixture for visual inspection, no mutation to actual save.
  const s=core.starter(0);s.layout.push({id:10,sku:'shop',x:5,y:0,r:0},{id:11,sku:'canopy',x:5,y:5,r:0},{id:12,sku:'floor',x:2,y:4,r:0},{id:13,sku:'table',x:3,y:5,r:0},{id:14,sku:'plant',x:0,y:6,r:0},{id:15,sku:'sign',x:4,y:2,r:0},{id:16,sku:'machine',x:3,y:1,r:0},{id:17,sku:'bench',x:0,y:7,r:0});
  core.paths(s.layout);renderer.update({state:core.view(s,0),active:'build',ghost:null,busy:false});await nextFrame();await nextFrame();
  window.__qaRenderer=renderer;
  return {count:results.length,passed:results.filter(x=>x.pass).length,fails:results.filter(x=>!x.pass),renderErrors};
 },{width,height});
 await page.screenshot({path:path.join(root,'handoff/qa/gameplay_'+width+'.png')});
 if(evidence.passed!==56||evidence.renderErrors.length||errors.length)throw Error(JSON.stringify({evidence,errors}));
 results.push({width,height,...evidence,errors});await page.close();
}
await browser.close();fs.writeFileSync(path.join(root,'handoff/qa/browser_results.json'),JSON.stringify(results,null,2));console.log(JSON.stringify(results,null,2))
})().catch(e=>{console.error(e);process.exit(1)})
