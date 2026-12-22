import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createWorldRenderer} from '../src/legacy/worldRenderer.js';
import {exploredCamera,project} from '../src/world/camera.js';
import {core} from '../src/game/domain.js';
const art=JSON.parse(fs.readFileSync(new URL('../src/legacy/art.json',import.meta.url),'utf8'));
test('renderer mounts, draws, uses one RAF and cleans up on hide/dispose',async()=>{
 const events=new Map(),prefs=new Map(),canvasEvents=new Map(),frames=new Map();let next=1,draws=0;
 const props=['document','matchMedia','Image','requestAnimationFrame','cancelAnimationFrame'];const prior=Object.fromEntries(props.map(k=>[k,Object.getOwnPropertyDescriptor(globalThis,k)]));
 const ctx=new Proxy({drawImage(){draws++},measureText(){return {width:50}}},{get(o,k){return k in o?o[k]:()=>{}},set(o,k,v){o[k]=v;return true}});
 globalThis.document={hidden:false,addEventListener:(k,f)=>events.set(k,f),removeEventListener:(k,f)=>{if(events.get(k)===f)events.delete(k)}};
 globalThis.matchMedia=()=>({matches:false,addEventListener:(k,f)=>prefs.set(k,f),removeEventListener:(k,f)=>{if(prefs.get(k)===f)prefs.delete(k)}});
 globalThis.Image=class{set src(v){queueMicrotask(()=>this.onload())}};
 globalThis.requestAnimationFrame=f=>{const n=next++;frames.set(n,f);return n};globalThis.cancelAnimationFrame=id=>frames.delete(id);
 const canvas={dataset:{},getContext:()=>ctx,addEventListener:(k,f)=>canvasEvents.set(k,f),removeEventListener:(k,f)=>{if(canvasEvents.get(k)===f)canvasEvents.delete(k)},getBoundingClientRect:()=>({left:0,top:0,width:1280,height:800})};
 let r;try{
  const drops=[],cancelled=[];r=createWorldRenderer(canvas,art,{onDrop:g=>drops.push(g),onDragCancel:g=>cancelled.push(g)});const s=core.view(core.starter(0),0),before=JSON.stringify(s);r.update({state:s,active:null,ghost:null,busy:false});
  await new Promise(r=>setImmediate(r));assert.equal(frames.size,1);
  r.update({state:s,active:null,ghost:null,busy:false});assert.equal(frames.size,1);
  let [id,callback]=[...frames][0];frames.delete(id);callback(0);assert(draws>0);assert.equal(frames.size,1);assert.equal(JSON.stringify(s),before);
  // A native release emits one move; cancellation/lost capture never submits it again.
  r.update({state:s,active:'build',ghost:null,busy:false});
  const frame=()=>{const [i,f]=[...frames][0];frames.delete(i);f(10)};frame();
  const c=exploredCamera(1280,800,{panel:'build',panelWidth:0,panelHeight:0}),pt=(x,y)=>{const p=project(x,y);return {clientX:p[0]*c.scale+c.tx,clientY:(p[1]-12)*c.scale+c.ty,pointerId:7,button:0}};
  canvasEvents.get('pointerdown')(pt(2,5));canvasEvents.get('pointermove')(pt(5,6));canvasEvents.get('pointercancel')({...pt(5,6),type:'pointercancel'});assert.equal(drops.length,0);assert.equal(cancelled.length,1);
  canvasEvents.get('pointerdown')(pt(2,5));canvasEvents.get('pointermove')(pt(5,6));canvasEvents.get('pointerup')({...pt(5,6),type:'pointerup'});assert.equal(drops.length,1);assert.deepEqual([drops[0].id,drops[0].x,drops[0].y],[2,5,6]);
  canvasEvents.get('lostpointercapture')({...pt(5,6),type:'lostpointercapture'});assert.equal(drops.length,1);
  canvasEvents.get('pointerdown')(pt(2,5));canvasEvents.get('pointermove')(pt(5,6));canvasEvents.get('pointerup')({...pt(5,6),clientX:-50,type:'pointerup'});assert.equal(drops.length,1);assert.equal(cancelled.length,2);
  document.hidden=true;events.get('visibilitychange')();assert.equal(frames.size,0);document.hidden=false;events.get('visibilitychange')();assert.equal(frames.size,1);
  r.dispose();assert.equal(frames.size,0);assert.equal(events.size,0);assert.equal(prefs.size,0);assert.equal(canvasEvents.size,0);
 }finally{r?.dispose();for(const k of props){if(prior[k])Object.defineProperty(globalThis,k,prior[k]);else delete globalThis[k]}}
});
