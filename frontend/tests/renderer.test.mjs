import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createWorldRenderer} from '../src/legacy/worldRenderer.js';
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
 const canvas={getContext:()=>ctx,addEventListener:(k,f)=>canvasEvents.set(k,f),removeEventListener:(k,f)=>{if(canvasEvents.get(k)===f)canvasEvents.delete(k)},getBoundingClientRect:()=>({left:0,top:0,width:1280,height:800})};
 let r;try{
  r=createWorldRenderer(canvas,art);const s=core.view(core.starter(0),0),before=JSON.stringify(s);r.update({state:s,active:null,ghost:null,busy:false});
  await new Promise(r=>setImmediate(r));assert.equal(frames.size,1);
  r.update({state:s,active:null,ghost:null,busy:false});assert.equal(frames.size,1);
  let [id,callback]=[...frames][0];frames.delete(id);callback(0);assert(draws>0);assert.equal(frames.size,1);assert.equal(JSON.stringify(s),before);
  document.hidden=true;events.get('visibilitychange')();assert.equal(frames.size,0);document.hidden=false;events.get('visibilitychange')();assert.equal(frames.size,1);
  r.dispose();assert.equal(frames.size,0);assert.equal(events.size,0);assert.equal(prefs.size,0);assert.equal(canvasEvents.size,0);
 }finally{r?.dispose();for(const k of props){if(prior[k])Object.defineProperty(globalThis,k,prior[k]);else delete globalThis[k]}}
});
