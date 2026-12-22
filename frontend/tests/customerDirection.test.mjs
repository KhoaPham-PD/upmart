import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import '../src/legacy/motion.js';
import '../src/legacy/npc_gait.js';
import '../src/legacy/articulated_walk.js';
import {customerFrame,carriedCupAnchor} from '../src/world/npcPresentation.js';
const m=globalThis.CafeMotion,w=globalThis.ArticulatedWalk,g=globalThis.OriginalGait;
const {frames}=JSON.parse(fs.readFileSync(new URL('../src/legacy/art.json',import.meta.url))).manifest;
test('paid customer faces actual movement on all four route axes, with a cup bound to its hand',()=>{
 const axes=[['dr',[1,0]],['dl',[0,1]],['ur',[0,-1]],['ul',[-1,0]]];
 for(const [direction,end] of axes){
  const plan=m.plan([[0,0],end],true,direction);
  let last;
  for(let t=.1;t<plan.duration-.1;t+=.08){
   const pose=customerFrame(m.sample(plan,t),w,g);
   assert.equal(pose.direction,direction);assert.equal(pose.id,'world.npc.idle.'+direction);assert(pose.gait&&pose.articulated&&pose.carryOverlay);
   if(last)assert((pose.at[0]-last.at[0])*end[0]+(pose.at[1]-last.at[1])*end[1]>0);
   const anchor=carriedCupAnchor(pose,frames[pose.id],w);assert(anchor.every(Number.isFinite));assert(Math.abs(anchor[0])<45&&anchor[1]<-35&&anchor[1]>-95);
   last=pose;
  }
 }
});
test('turn/hold faces the next route direction; receiving and seated poses keep approved renderer selection',()=>{
 for(const direction of ['dr','dl','ur','ul']){
  const hold=customerFrame(m.pose('hold',[2,3],direction),w,g);assert.equal(hold.id,'world.npc.idle.'+direction);assert(!hold.gait&&!hold.articulated);assert(hold.carryOverlay);
  for(const kind of ['walk','idle','receive','seated']){const raw=m.pose(kind,[2,3],direction);assert.deepEqual(customerFrame(raw,w,g),w.select(raw,g))}
 }
});
test('customer yields with a stationary hold and resumes its distance-driven walk when the path clears',async()=>{
 const {PlayerTraffic}=await import('../src/world/playerTraffic.js'),{core}=await import('../src/game/domain.js');
 const t=new PlayerTraffic(core.view(core.starter(0),0).layout,core,m);
 const a={id:99,variant:'original',paid:true,stage:'exit',plan:m.plan([[1,1],[3,1]],true,'dr'),t:.3};
 const b={...a,id:100,t:.8};t.outbound=[a,b];const at=m.sample(a.plan,a.t).at;
 let pose=t.tick(.05,true).find(p=>p.visualId==='player-customer-99');assert.equal(pose.kind,'hold');assert.deepEqual(pose.at,at);assert.equal(pose.direction,'dr');
 t.outbound=[a];pose=t.tick(.05,true).find(p=>p.visualId==='player-customer-99');assert.equal(pose.kind,'carry');assert(pose.at[0]>at[0]);
});
