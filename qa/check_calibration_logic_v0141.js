// Node VM DOM/canvas stubs: tests actual preview's JS control/state math and draw call parameters.
// Does not assert browser rendering or performance.
const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert');
const ROOT=path.resolve(__dirname,'..'),html=fs.readFileSync(path.join(ROOT,'design/ASSET_CALIBRATION_REVIEW_v0.14.1.html'),'utf8');
const source=html.match(/<script>([\s\S]*)<\/script>/)[1],checks=[],drawCalls=[];
function check(name,condition,detail=''){checks.push({name,status:condition?'PASS':'FAIL',detail});}
function canvasCtx(){return new Proxy({createLinearGradient(){return {addColorStop(){}}},drawImage(...a){if(a.slice(1).some(x=>!Number.isFinite(x)))throw Error('invalid draw values');if(a.length===9&&(a[3]<=0||a[4]<=0||a[7]<=0||a[8]<=0))throw Error('invalid draw region');drawCalls.push(a)}},{get(t,k){return k in t?t[k]:(()=>{})},set(t,k,v){t[k]=v;return true}})}
class El{constructor(tag){this.tag=tag;this.children=[];this.dataset={};this.style={};this.textContent='';this.classList={toggle(){}};this.value='';this.checked=false;this.disabled=false;this.width=180;this.height=180;this.c=canvasCtx()}append(...a){this.children.push(...a)}getContext(){return this.c}setAttribute(){}}
const elements=Object.fromEntries(['stage','status','pose','mode','confirmed','grid','reduce','play','pause','reset','timeline','groups','cashSizes','error'].map(id=>[id,new El(id)]));
elements.stage.width=1280;elements.stage.height=810;elements.mode.value='cycle';elements.confirmed.checked=true;elements.grid.checked=true;
class Img{set src(v){this.data=v;if(!v.startsWith('data:image/png;base64,'))throw Error('not embedded PNG');setImmediate(()=>this.onload())}}
let seq=0,scheduled=new Map();
const context=vm.createContext({window:{},document:{getElementById:id=>elements[id],createElement:t=>new El(t),addEventListener(){}},Image:Img,matchMedia:()=>({matches:false}),requestAnimationFrame:f=>{let i=++seq;scheduled.set(i,f);return i},cancelAnimationFrame:i=>scheduled.delete(i),console,setImmediate,Math,Promise});
function step(ts){const q=[...scheduled.values()];scheduled.clear();for(const f of q)f(ts)}
function state(){return {...elements.stage.dataset}}
function setTime(t){context.window.__probe.setTime(t)}
function change(id,v){const e=elements[id];if(typeof v==='boolean')e.checked=v;else e.value=v;e.onchange()}
(async()=>{
 vm.runInContext(source,context,{filename:'prototype.js'});
 for(let i=0;i<20&&!context.window.__ready;i++)await new Promise(r=>setImmediate(r));
 check('All 12 embedded PNG sources and init',context.window.__ready===true);
 check('Six galleries: 29 isolated frames',elements.groups.children.length===6 && elements.groups.children.reduce((n,g)=>n+g.children[2].children.length,0)===29);
 check('Cash four size samples',elements.cashSizes.children.length===4);
 check('Canvas draw parameters finite',drawCalls.length>0);
 for(const [t,expected] of [[1.1,'walk'],[3.8,'idle'],[4.8,'receive'],[6.1,'carry'],[8.5,'sit'],[11.4,'carry']]){
  setTime(t);check('Confirmed phase t='+t,state().state===expected,JSON.stringify(state()))
 }
 change('confirmed',false);
 for(const t of [4.8,6.2,8.5,11.4]){setTime(t);check('Unconfirmed no cup t='+t,!['receive','carry','sit'].includes(state().state),JSON.stringify(state()))}
 change('confirmed',true);change('mode','walk');elements.play.onclick();
 step(100);step(200);step(300);const a=state();step(400);step(500);step(600);const b=state();
 check('Play advances positions',a.npcX!==b.npcX||a.npcY!==b.npcY,JSON.stringify([a,b]));
 check('Walk frame changes',a.sprite!==b.sprite,JSON.stringify([a.sprite,b.sprite]));
 elements.pause.onclick();const s=state();step(700);check('Pause holds frame',JSON.stringify(s)===JSON.stringify(state()));
 elements.reset.onclick();check('Reset returns entry',state().npcX==='0'&&state().npcY==='0');
 change('reduce',true);elements.play.onclick();step(800);step(900);step(1000);const r=state();step(1100);step(1200);check('Reduced motion walk holds static view',JSON.stringify(r)===JSON.stringify(state()));
 elements.pause.onclick();change('reduce',false);change('mode','cycle');
 const occupied=new Set(['2,3','3,3','2,5','4,5']);let wrong=[];
 for(let t=.01;t<14.8;t+=.05){setTime(t);let d=state();let x=+d.npcX,y=+d.npcY;let k=Math.round(x)+','+Math.round(y);if(x<0||x>7||y<0||y>7||(['2,3','3,3','4,5'].includes(k))) wrong.push([t,x,y,k]);}
 check('Demo path in bounds and avoids cart/second stool',wrong.length===0,JSON.stringify(wrong.slice(0,5)));
 check('All rendered region dimensions valid',drawCalls.length>100,String(drawCalls.length)+' mock draw calls');
 const manifest=JSON.parse(fs.readFileSync(path.join(ROOT,'assets/calibration/manifest.v0.14.1.json'),'utf8'));
 const lampData='data:image/png;base64,'+fs.readFileSync(path.join(ROOT,manifest.assets.lamp_vn.path)).toString('base64');
 const envData='data:image/png;base64,'+fs.readFileSync(path.join(ROOT,manifest.assets.environment.path)).toString('base64');
 const oldRect=manifest.assets.environment.cells[2].sourceRect;
 const isOldLamp=a=>a[0]?.data===envData && a[1]===oldRect[0] && a[2]===oldRect[1] && a[3]===oldRect[2]-oldRect[0] && a[4]===oldRect[3]-oldRect[1];
 check('Approved LED rendered in stage and gallery',drawCalls.filter(a=>a[0]?.data===lampData).length>2);
 check('Superseded lantern source region not drawn',!drawCalls.some(isOldLamp));
 check('Manifest retains active replacement mapping',manifest.activeReplacements['environment:2'].asset==='lamp_vn');
 const out={scope:'Node VM mocked DOM/canvas; no real browser rendering, no real device, no engine or backend performance',browserAttempt:'Playwright could not start: /usr/lib/chromium/chromium missing; real browser QA NOT RUN',checks};
 fs.writeFileSync(path.join(ROOT,'qa/calibration_logic_qa_v0.14.1.json'),JSON.stringify(out,null,2)+'\n');console.log(JSON.stringify({pass:checks.filter(x=>x.status==='PASS').length,fail:checks.filter(x=>x.status==='FAIL')},null,2)); if(checks.some(x=>x.status==='FAIL'))process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1});
