const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'/private/tmp/cafe-v030-browser/node_modules/playwright');const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
(async()=>{const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});const results=[],errors=[];
try{for(const [width,height] of [[1440,900],[1280,720],[390,844],[430,932]]){
 const context=await browser.newContext({viewport:{width,height},isMobile:width<600,hasTouch:width<600}),page=await context.newPage();page.on('pageerror',e=>errors.push(String(e)));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 await page.route('**/qa-007k',r=>r.fulfill({contentType:'text/html',body:'<!doctype html><html><head><meta name="viewport" content="width=device-width, initial-scale=1"><link rel="icon" href="data:,"><style>html,body{margin:0}canvas{width:100vw;height:100vh;display:block}</style></head><body><canvas id="scene"></canvas></body></html>'}));await page.goto('http://127.0.0.1:5188/qa-007k');
 const evidence=await page.evaluate(async()=>{
 const {createWorldRenderer}=await import('/src/legacy/worldRenderer.js'),{core}=await import('/src/game/domain.js'),ART=(await import('/src/legacy/art.json')).default;
 const {placeableSources,placeableManifest}=await import('/src/world/placeableArt007K.js'),canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d'),draw=ctx.drawImage.bind(ctx);let counts=new Map();
 ctx.drawImage=(image,...a)=>{counts.set(image.src,(counts.get(image.src)||0)+1);draw(image,...a)};
 const failures=[],renderer=createWorldRenderer(canvas,ART,{onError:e=>failures.push(String(e))}),frame=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
 const cases=[];
 for(const sku of Object.keys(placeableManifest))for(let rotation=0;rotation<4;rotation++){
  const s=core.starter(0);let target;
  if(sku==='cart'||sku==='stool'){target=s.layout.find(o=>o.sku===sku);target.r=rotation}
  else{target={id:88,sku,x:5,y:0,r:rotation};s.layout.push(target)}
  core.paths(s.layout);counts.clear();renderer.update({state:core.view(s,0),active:'build',ghost:{...target,type:'move'},busy:false});
  const source=sku==='stool'||sku==='cart'&&rotation===0?ART.sources.world:placeableSources['007k-'+sku];
  for(let i=0;i<60;i++){await frame();if((counts.get(source)||0)>=2)break}
  const pass=(counts.get(source)||0)>=2&&canvas.dataset.placeholders==='0';cases.push({sku,rotation,pass,draws:counts.get(source)||0});
 }
 // Compose legal gameplay geometry in an isolated renderer; never touches localStorage.
 const scene=core.starter(0);scene.layout.push({id:10,sku:'shop',x:5,y:0,r:0},{id:11,sku:'canopy',x:5,y:5,r:0},{id:12,sku:'floor',x:2,y:4,r:0},{id:13,sku:'table',x:3,y:5,r:0},{id:14,sku:'plant',x:0,y:6,r:0},{id:15,sku:'sign',x:4,y:2,r:0},{id:16,sku:'machine',x:3,y:1,r:0},{id:17,sku:'bench',x:0,y:7,r:0});core.paths(scene.layout);const before=JSON.stringify(scene);
 renderer.update({state:core.view(scene,0),active:null,ghost:null,busy:false});await frame();await frame();
 return {cases,failures,sourceStateUnchanged:JSON.stringify(scene)===before,placeholders:+canvas.dataset.placeholders,renderedSkus:JSON.parse(canvas.dataset.renderedSkus),storageEntries:localStorage.length};
 });
 assert.equal(evidence.cases.length,56);assert(evidence.cases.every(x=>x.pass),JSON.stringify(evidence.cases.filter(x=>!x.pass)));assert.deepEqual(evidence.failures,[]);assert(evidence.sourceStateUnchanged);assert.equal(evidence.storageEntries,0);assert.equal(evidence.placeholders,0);
 await page.screenshot({path:path.join(__dirname,`${width}x${height}_integrated_world.png`)});results.push({width,height,passed:56,...evidence});console.log(JSON.stringify({width,height,passed:56,placeholders:0}));await context.close();
 }
 fs.writeFileSync(path.join(__dirname,'asset_browser_results.json'),JSON.stringify({results,errors,environment:'Current v0.31 renderer in isolated legal geometry; Chrome headless emulated viewports; no user save fixture'},null,2));assert.deepEqual(errors,[]);
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
