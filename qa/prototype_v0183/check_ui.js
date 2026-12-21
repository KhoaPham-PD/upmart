/* Execute actual standalone bundled JS in Node VM with minimal DOM/canvas implementation.
   This is not a browser layout or accessibility test. */
'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../..'),html=fs.readFileSync(path.join(root,'design/CA_PHE_NHO_PLAYABLE_WALK_REVIEW_v0.18.3.html'),'utf8');
let elements={},saved={},events={},operations=[],raf=0;const ctx=new Proxy({}, {get:(t,k)=>t[k]??((...args)=>operations.push([k,...args])),set:(t,k,v)=>(t[k]=v,true)});
class E{constructor(id){this.id=id;this.value='';this.textContent='';this.dataset={};this.open=false;this.disabled=false;this.hidden=false;this.width=1280;this.height=800;this.attrs={};this.classList={toggle:()=>{}}}
set innerHTML(v){this.html=v;this.dynamic={};for(const match of v.matchAll(/<([a-z]+)[^>]*?\bid="([^"]+)"[^>]*>/g)){const e=new E(match[2]);elements[e.id]=e;const val=match[0].match(/\bvalue="([^"]*)"/);if(val)e.value=val[1];if(match[0].includes(' disabled'))e.disabled=true}if(v.includes('id="discardType"'))elements.discardType.value='coffee'}
get innerHTML(){return this.html||''}getContext(){return ctx}addEventListener(k,f){this[k]=f}setAttribute(k,v){this.attrs[k]=v}querySelectorAll(q){const attr=q.match(/\[data-(.+)\]/)?.[1];if(!attr)return [];this.dynamic??={};if(this.dynamic[attr])return this.dynamic[attr];return this.dynamic[attr]=[...(this.html||'').matchAll(new RegExp('data-'+attr+'="([^"]+)"','g'))].map(m=>{let e=new E('dyn_'+m[1]);e.dataset[attr]=m[1];return e})}getBoundingClientRect(){return {left:0,top:0,width:1280,height:800}}showModal(){this.open=true}close(){this.open=false}focus(){}}
const initialHTML=html.split('<script>')[0];for(const m of initialHTML.matchAll(/\bid="([^"]+)"/g))elements[m[1]]=new E(m[1]);const tools=['build','shop','inventory','menu','report'].map(p=>{let e=new E(p);e.dataset.panel=p;return e});
const icons=[...initialHTML.matchAll(/data-icon="([^"]+)"/g)].map(m=>{let e=new E(m[1]);e.dataset.icon=m[1];return e});
const sandbox={document:{getElementById:id=>elements[id]??null,querySelectorAll:q=>q==='[data-icon]'?icons:q.startsWith('.tool')?tools:[],querySelector:()=>null,addEventListener:(n,f)=>events[n]=f,hidden:false},location:{protocol:'https:',search:''},URLSearchParams,console,Date,Math,performance:{now:()=>2000},window:{addEventListener:()=>{}},matchMedia:()=>({matches:false}),Image:class{set src(v){this.srcValue=v;queueMicrotask(()=>this.onload())}},setInterval:()=>1,requestAnimationFrame:()=>++raf,cancelAnimationFrame:()=>{},localStorage:{getItem:k=>saved[k]??null,setItem:(k,v)=>{saved[k]=v}},crypto:{randomUUID:()=> 'mock_'+Math.random().toString(36).slice(2)}};
vm.createContext(sandbox);for(const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g))vm.runInContext(m[1],sandbox);
const checks=[];const check=async(name,fn)=>{try{await fn();checks.push({name,status:'PASS'})}catch(e){checks.push({name,status:'FAIL',detail:e.stack});console.error(name,e.message)}};
const wait=()=>new Promise(r=>setImmediate(r));
(async()=>{await wait();const P=sandbox.window.__cafeProbe;
await check('Standalone mode runs at HTTPS without backend, embedded assets load',()=>{assert(sandbox.window.__cafeReady);assert.equal(P.state.cash,100);assert(icons.every(e=>e.src.startsWith('data:image/png;base64,')));assert(elements.modeLabel.textContent.includes('Demo local'));assert(!elements.lab.hidden)});
await check('Draw approved scene assets',()=>{operations=[];P.draw(2000);assert(operations.filter(a=>a[0]==='drawImage').length>=8)});
await check('Five tool buttons open expected panels',()=>{for(const tool of tools){tool.onclick();assert.equal(P.active,tool.dataset.panel);assert(elements.panelTitle.textContent.length>0)}});
await check('Inventory draft and cancel do not debit',()=>{P.panel('inventory');elements.qc.value='30';elements.qm.value='10';elements.qc.oninput();assert.equal(elements.buyConfirm.disabled,false);elements.buyConfirm.onclick();assert(elements.confirmDialog.open);elements.cancelConfirm.onclick();assert.equal(P.state.cash,100)});
await check('Confirmed inventory updates HUD and local persistence',async()=>{elements.buyConfirm.onclick();elements.acceptConfirm.onclick();await wait();assert.equal(P.state.cash,30);assert.equal(P.state.used,40);assert.equal(elements.cash.textContent,'30');assert(Object.keys(saved).length)});
await check('Advance simulated hour settles actual sales and stock',()=>{elements.hourBtn.onclick();assert.equal(P.state.cash,93);assert.equal(P.state.sales,11);assert.equal(P.state.used,25)});
await check('Menu change updates pending and activates after next hour',async()=>{P.panel('menu');elements.pb.value='6';elements.pm.value='8';elements.pb.oninput();assert(!elements.savePrices.disabled);elements.savePrices.onclick();elements.acceptConfirm.onclick();await wait();assert.equal(P.state.prices.black,5);assert.equal(P.state.pending.prices.black,6);P.advance(1);assert.equal(P.state.prices.black,6)});
await check('Report shows actual revenue, COGS and reconciled balance',()=>{P.panel('report');assert(elements.panelBody.innerHTML.includes('Lợi nhuận gộp'));assert.equal(P.state.cash,100+P.state.report.revenue-P.state.report.purchases-P.state.report.investments)});
await check('Purchase ghost via shop, reject overlap, cancel without debit',()=>{P.panel('shop');let before=P.state.cash;let shop=elements.panelBody.querySelectorAll('[data-buy]').find(b=>b.dataset.buy==='stool');shop.onclick();assert.equal(P.active,'build');assert.equal(P.state.cash,before);elements.gx.value='3';elements.gy.value='4';elements.gx.oninput();assert(elements.commitGhost.disabled);elements.cancelGhost.onclick();assert.equal(P.state.cash,before)});
await check('Place valid stool, confirms debit and ownership increase',async()=>{let before=P.state.cash;P.panel('shop');elements.panelBody.querySelectorAll('[data-buy]').find(b=>b.dataset.buy==='stool').onclick();elements.gx.value='6';elements.gy.value='6';elements.gx.oninput();assert(!elements.commitGhost.disabled);elements.commitGhost.onclick();elements.acceptConfirm.onclick();await wait();assert.equal(P.state.cash,before-40);assert.equal(P.state.layout.length,4)});
await check('Inventory draft survives tab/panel changes and test-hour refresh',()=>{P.panel('inventory');elements.qc.value='3';elements.qm.value='2';elements.qc.oninput();P.panel('report');P.panel('inventory');assert.equal(elements.qc.value,'3');assert.equal(elements.qm.value,'2');P.advance(1);assert.equal(elements.qc.value,'3');assert.equal(elements.qm.value,'2')});
await check('Original NPC artwork is actually drawn, proxy atlas excluded',()=>{
  const art=vm.runInContext('ART',sandbox);
  assert(!art.sources.motion);assert(!Object.keys(art.manifest.frames).some(k=>k.startsWith('motion.')));
  const npcRects=Object.entries(art.manifest.frames).filter(([k])=>k.startsWith('world.npc.')).map(([k,v])=>v.rect.join(','));
  operations=[];for(let i=0;i<140;i++)P.draw(3000+i*90);
  assert(P.journey);assert(P.journey.shown.id.startsWith('motion.'));
  assert(operations.some(a=>a[0]==='drawImage'&&a[1]?.srcValue===art.sources.world&&npcRects.includes(a.slice(2,6).join(','))));
  assert(operations.some(a=>a[0]==='transform'),'actual gameplay canvas draw must execute gait transforms');
});
await check('Every controller direction and action maps to original sprite',()=>{
  const art=vm.runInContext('ART',sandbox),map=vm.runInContext('restoreNpcFrame',sandbox);
  for(const direction of ['dr','dl','ur','ul']){
    for(let frame=0;frame<8;frame++){const n=map({kind:'walk',direction,frame});assert.equal(n.id,'world.npc.idle.'+direction);assert(art.manifest.frames[n.id]);assert.equal(n.gait,true);assert.equal(n.articulated,true);}
    for(const kind of ['idle','carry','hold','receive','seated']){const n=map({kind,direction});assert(art.manifest.frames[n.id]);assert(n.id.startsWith('world.npc.'))}
  }
});
await check('Seated original source has preserved hip and stool anchor metadata',()=>{const m=vm.runInContext('ART.manifest',sandbox);assert(m.frames['world.npc.action.seated'].marksPx.hipSeat.length===2);assert(m.frames['world.stool.a'].marksPx.seat.length===2)});
await check('Actual bundled draw executes independent arm and leg transforms',()=>{
 const g=vm.runInContext('ArticulatedWalk',sandbox),old=vm.runInContext('OriginalGait',sandbox),m=vm.runInContext('ART.manifest',sandbox);
 const n=g.select({kind:'walk',direction:'ul',distance:.19,frame:3,segmentDistance:1},old);
 operations=[];assert(g.draw(ctx,{srcValue:'original'},m.frames[n.id],n,640,400));
 assert.equal(operations.filter(a=>a[0]==='transform').length,12);
 assert(operations.some(a=>a[0]==='drawImage'&&a[5]===m.frames[n.id].rect[3]));
});
await check('Reset explicitly confirmed, starter restored',()=>{elements.resetBtn.onclick();assert(elements.confirmDialog.open);elements.acceptConfirm.onclick();assert.equal(P.state.cash,100);assert.equal(P.state.layout.length,3);assert.equal(P.state.used,0)});
fs.writeFileSync(path.join(__dirname,'ui_qa.json'),JSON.stringify({scope:'Actual bundled HTML scripts executed in DOM Canvas mock. No browser pixels, touch, layout, accessibility or performance.',checks},null,2));console.log(checks.filter(x=>x.status==='PASS').length+'/'+checks.length);if(checks.some(x=>x.status==='FAIL'))process.exitCode=1
})();
