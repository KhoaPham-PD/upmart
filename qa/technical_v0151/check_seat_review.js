const fs=require('fs'),vm=require('vm'),path=require('path');
const root=path.resolve(__dirname,'../..'),html=fs.readFileSync(path.join(root,'../TECHNICAL_ASSET_REVIEW_v0.15.1_FURNITURE.html'),'utf8');
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
const results=[];function check(n,b){results.push({check:n,status:b?'PASS':'FAIL'})}
let calls=0;const ctx=new Proxy({createLinearGradient(){return{addColorStop(){}}},drawImage(...args){if(!args.slice(1).every(Number.isFinite)||args.length===9&&[args[3],args[4],args[7],args[8]].some(v=>v<=0))throw Error('Invalid canvas draw parameters');calls++}},{get:(t,k)=>t[k]||(()=>{}),set:(t,k,v)=>{t[k]=v;return true}});
class El{constructor(){this.children=[];this.dataset={};this.style={};this.attrs={};this.events={};this.value='';this.checked=false;this.disabled=false;this.zoom=false;this.classList={toggle:()=>this.zoom=!this.zoom}} append(...children){this.children.push(...children)}setAttribute(k,v){this.attrs[k]=String(v)}getContext(){return ctx}addEventListener(n,f){this.events[n]=f}getBoundingClientRect(){return{left:0,top:0,width:1280,height:800}}}
let E={};for(const m of html.matchAll(/\bid="([^"]+)"/g))E[m[1]]=new El();E.furnitureScale.value='adjusted';E.mode.value='cycle';E.dir.value='dr';E.confirmed.checked=true;E.grid.checked=true;E.scrub.value='0';
const sched=new Map(),events={};let seq=0;
class FakeImage{set src(s){if(!s.startsWith('data:image/png;base64,'))throw Error('External image');setImmediate(()=>this.onload())}}
const con=vm.createContext({console,window:{},Image:FakeImage,document:{getElementById:k=>E[k],createElement:()=>new El(),addEventListener:(n,f)=>events[n]=f,hidden:false},matchMedia:()=>({matches:false}),requestAnimationFrame:f=>{let n=++seq;sched.set(n,f);return n},cancelAnimationFrame:n=>sched.delete(n),setImmediate});
const step=t=>{const a=[...sched.values()];sched.clear();a.forEach(f=>f(t))};
function change(k,v){typeof v==='boolean'?E[k].checked=v:E[k].value=v;E[k].onchange()}
(async()=>{for(const s of scripts)vm.runInContext(s,con);
 for(let i=0;i<10&&!con.window.__ready;i++)await new Promise(r=>setImmediate(r));
 check('Offline images initialize',con.window.__ready===true);
 check('Galleries and HUD counts',E.walkgallery.children.length===4&&E.posegallery.children.length===7&&E.cartgallery.children.length===4&&E.hud.children.length===10);
 con.window.__probe.seek(8.5);check('Seated preview uses seated frame',E.stage.dataset.sprite==='world.npc.action.seated');
 change('confirmed',false);con.window.__probe.seek(8.5);check('Unconfirmed scrub suppresses cup',!E.stage.dataset.sprite.startsWith('world.npc.action.'));
 change('confirmed',true);change('mode','walk');E.play.onclick();step(100);step(200);let a=E.stage.dataset.sprite;step(300);step(400);step(500);check('Play cycles gait',a!==E.stage.dataset.sprite);E.pause.onclick();a=E.stage.dataset.sprite;step(600);check('Pause stable',a===E.stage.dataset.sprite);
 E.scrub.value='9.5';E.scrub.oninput({target:E.scrub});check('Scrub keeps requested time',E.time.textContent.startsWith('9.5'));
 change('reduce',true);E.play.onclick();step(700);step(800);check('Reduced motion uses idle frame',E.stage.dataset.sprite==='world.npc.idle.dr');
 con.document.hidden=true;events.visibilitychange();check('Hide stops playback',E.pause.disabled===true);
 E.stage.events.click({clientX:640,clientY:180});check('Pointer pick entry',E.cell.textContent==='0, 0');
 E.stage.events.keydown({key:'ArrowRight',preventDefault(){}});check('Keyboard pick',E.cell.textContent==='1, 0');
 E.zoom.onclick();check('Zoom control toggles',E.zoom.attrs['aria-pressed']==='true');
 E.hud.children[1].onclick();check('HUD selected sample',E.hud.children[1].attrs['aria-pressed']==='true'&&E.hud.children[0].attrs['aria-pressed']==='false');
 E.disableHud.checked=true;E.disableHud.onchange();check('HUD disabled toggles',E.hud.children.every(b=>b.disabled));
 check('Canvas calls have valid finite parameters',calls>100);
 let probe=con.window.__probe;
 check('Adjusted stool and bench scale',probe.furnitureFactor('world.stool.a')===1.2&&probe.furnitureFactor('world.park.bench')===1.45);
 check('Other assets unchanged',probe.furnitureFactor('world.cart.a')===1&&probe.furnitureFactor('world.npc.idle.dr')===1&&probe.furnitureFactor('world.park.lamp')===1);
 change('reduce',false);change('mode','seated');
 const actor=vm.runInContext("M.frames['world.npc.action.seated']",con), stool=vm.runInContext("M.frames['world.stool.a']",con);
 const xy=[448,404],a2=probe.seatedAt(xy,actor), seat=probe.seatMark(stool);
 check('Seat and hip exact registration',Math.abs(a2[0]+(actor.marksPx.hipSeat[0]-actor.anchorPx[0])*.5-(xy[0]+(seat[0]-stool.anchorPx[0])*.6))<1e-6&&Math.abs(a2[1]+(actor.marksPx.hipSeat[1]-actor.anchorPx[1])*.5-(xy[1]+(seat[1]-stool.anchorPx[1])*.6))<1e-6);
 change('furnitureScale','original');
 check('Original furniture factors restored',probe.furnitureFactor('world.stool.a')===1&&probe.furnitureFactor('world.park.bench')===1);
 const a1=probe.seatedAt(xy,actor),old=vm.runInContext("SceneCore.seatPosition(M.frames['world.stool.a'],M.frames['world.npc.action.seated'],[448,404])",con);
 check('Original seated position exactly restored',Math.abs(a1[0]-old[0])<1e-6&&Math.abs(a1[1]-old[1])<1e-6);
 change('furnitureScale','adjusted');
 check('Toggle retains seated pose and restores candidate',E.stage.dataset.pose==='seated'&&probe.furnitureFactor('world.stool.a')===1.2);
 let report={scope:'Node VM mocked DOM, Image, RAF and Canvas; actual browser visual layout NOT RUN',browser:'Chromium executable wrapper points to missing /usr/lib/chromium/chromium',checks:results};
 fs.writeFileSync(path.join(__dirname,'furniture_review_qa.json'),JSON.stringify(report,null,2)+'\n');console.log('Preview:',results.filter(x=>x.status==='PASS').length+'/'+results.length,'PASS');if(results.some(x=>x.status==='FAIL')){console.log(results);process.exit(1)}
})().catch(e=>{console.error(e);process.exit(1)})
