import {test} from 'node:test';
import assert from 'node:assert/strict';
import {core} from '../src/game/domain.js';
import {createHarvestGateway,HARVEST_KEY} from '../src/game/harvestGateway.js';
import {maxPurchase} from '../src/game/itemPurchase.js';
import '../src/legacy/motion.js';
import {PlayerTraffic,exitRoute} from '../src/world/playerTraffic.js';
const memory=()=>{const m=new Map();return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v)}};
test('quantity purchase atomic, ownership limit and exact spendable debit; placement is free thereafter',async()=>{
 const storage=memory(),{gateway:g}=createHarvestGateway({storage,clock:()=>0});let s=(await g.read()).state;assert.equal(maxPurchase(s,'stool'),2);
 const req={type:'buyItem',sku:'stool',qty:2,requestId:'batch-001',expectedVersion:s.version};
 const r=await g.execute(req);assert(r.ok);s=r.snapshot.state;assert.equal(s.cash,20);assert.equal(s.report.investments,80);assert.equal(s.layout.filter(o=>o.sku==='stool'&&o.x===null).length,2);
 assert.deepEqual((await g.execute(req)).snapshot.state,s);assert.equal((await g.execute({...req,qty:1})).code,'REQUEST_ID_CONFLICT');
 assert.equal((await g.execute({...req,requestId:'batch-002',expectedVersion:s.version,qty:1})).code,'LIMIT');
 const id=s.layout.find(o=>o.x===null).id;const moved=await g.execute({type:'move',id,x:5,y:5,r:0,expectedVersion:s.version,requestId:'batch-003'});assert(moved.ok);assert.equal(moved.snapshot.state.cash,20);assert.equal(moved.snapshot.state.report.investments,80);
 const loaded=createHarvestGateway({storage,clock:()=>0});assert.deepEqual((await loaded.gateway.read()).state,moved.snapshot.state);assert(JSON.parse(storage.getItem(HARVEST_KEY)).state.layout.some(o=>o.x===null));
});
test('quantity purchase rejects invalid, locked, unaffordable and no partial batch',async()=>{
 const {gateway:g,demo:d}=createHarvestGateway({storage:memory(),clock:()=>0});let s=(await g.read()).state,i=0;const send=(sku,qty)=>g.execute({type:'buyItem',sku,qty,requestId:'blocked-'+(++i),expectedVersion:s.version});
 for(const [k,n,code] of [['stool',0,'INVALID_QUANTITY'],['stool',5,'INVALID_QUANTITY'],['cart',1,'INVALID_SKU'],['machine',1,'LOCKED'],['table',1,'INSUFFICIENT_CASH']])assert.equal((await send(k,n)).code,code);
 let r=await g.execute({type:'buy',coffee:20,milk:0,requestId:'buy-stock',expectedVersion:s.version});assert(r.ok);s=(await d.advance(1)).state;assert(s.uncollectedCash>0);assert.equal(s.cash,60);
 assert.equal((await send('stool',2)).code,'INSUFFICIENT_CASH');assert.deepEqual((await g.read()).state,s);
});
test('busy cafe has staggered queue, one counter, continuous visitors, only confirmed tokens can create receive and carry',()=>{
 const s=core.starter(0),before=JSON.stringify(s),m=globalThis.CafeMotion;
 for(const mobile of [false,true]){
  const traffic=new PlayerTraffic(s.layout,core,m,mobile),visited=new Set(),served=new Set(),phases=new Set();let queue=0,max=0,inside=0;
  for(let t=0;t<100;t+=.05){if(Math.abs(t-8)<.025)traffic.addSales(10);const a=traffic.tick(.05,true);assert(a.filter(x=>x.phase==='receive'||x.phase==='order'||x.phase==='wait').length<=1);assert(new Set(a.map(x=>x.visualId)).size===a.length);max=Math.max(max,a.length);queue=Math.max(queue,a.filter(x=>x.phase==='queue').length);inside=Math.max(inside,a.filter(x=>x.at.every(q=>q>=-.5&&q<=7.5)).length);for(const x of a){visited.add(x.visualId);phases.add(x.phase);if(x.product)served.add(x.visualId);if(t<8)assert(!x.product)}}
  assert(max>=5&&queue>=2&&inside>=3&&visited.size>5,JSON.stringify({max,queue,inside}));assert.equal(served.size,10);assert(phases.has('receive')&&phases.has('depart'));
 }
 assert.equal(JSON.stringify(s),before)
});
test('no stock creates pass-through visits without false sale; valid exit route avoids placed objects',()=>{
 const s=core.starter(0),tr=new PlayerTraffic(s.layout,core,globalThis.CafeMotion),seen=new Set();
 for(let i=0;i<1200;i++){const a=tr.tick(.05,false);for(const p of a){assert(!p.product);seen.add(p.visualId)}}
 assert(seen.size>3);const occupied=new Set(s.layout.flatMap(x=>core.cells(x)).map(p=>p.join(',')));const p=exitRoute(core.paths(s.layout).serve,s.layout,core);for(const point of p)assert(!occupied.has(point.join(',')));
});
