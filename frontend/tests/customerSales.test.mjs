import {test} from 'node:test';
import assert from 'node:assert/strict';
import {core} from '../src/game/domain.js';
import {createHarvestGateway} from '../src/game/harvestGateway.js';
import {confirmedOrders} from '../src/world/salesOrders.js';
import {PlayerTraffic,routeBetween} from '../src/world/playerTraffic.js';
import {expandedActors} from '../src/world/ambient.js';
import '../src/legacy/motion.js';
const memory=()=>{const m=new Map();return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v)}};
async function setup(){const storage=memory(),{gateway:g,demo:d}=createHarvestGateway({storage,clock:()=>0});let i=0;const act=async a=>g.execute({...a,expectedVersion:(await g.read()).state.version,requestId:'customer-'+(++i)});return {storage,g,d,act}}
const receipt=(n=20)=>Array.from({length:n},(_,i)=>({id:'order-'+i,product:i%2?'milk':'black',name:i%2?'Cà phê sữa':'Cà phê đen',qty:1,price:i%2?7:5}));
test('confirmed product receipts sum exactly to core report, including pending prices',async()=>{
 const {g,d,act}=await setup();await act({type:'buy',coffee:30,milk:20});await act({type:'prices',black:6,milk:8});const before=(await g.read()).state,after=(await d.advance(1)).state;
 const orders=confirmedOrders(before,after);assert(orders.some(o=>o.product==='black'));assert(orders.some(o=>o.product==='milk'));
 for(const product of ['black','milk']){assert.equal(orders.filter(o=>o.product===product).length,after.report[product]-before.report[product]);assert(orders.filter(o=>o.product===product).every(o=>o.price===(product==='black'?6:8)&&o.qty===1))}
 assert.equal(orders.reduce((n,o)=>n+o.price,0),after.report.revenue-before.report.revenue);
 assert.deepEqual(confirmedOrders(null,after),[]);assert.deepEqual(confirmedOrders(after,after),[]);assert.deepEqual(confirmedOrders(after,before),[]);assert.deepEqual(confirmedOrders(after,(await d.advance(24)).state),[]);
 assert.deepEqual(confirmedOrders(before,{...after,report:{...after.report,revenue:after.report.revenue+1}}),[]);
});
test('milk outage sells black, coffee outage stops, restock resumes without fake receipts or overflow',async()=>{
 const {g,d,act}=await setup();assert.equal((await g.read()).state.cash,100);assert.deepEqual((await g.read()).state.inventory,{coffee:0,milk:0});
 await act({type:'buy',coffee:10,milk:0});let before=(await g.read()).state,after=(await d.advance(1)).state;assert(confirmedOrders(before,after).every(o=>o.product==='black'));assert(after.report.black>0);assert.equal(after.report.milk,0);
 await d.advance(24);before=(await g.read()).state;assert.equal(before.inventory.coffee,0);after=(await d.advance(1)).state;assert.deepEqual(confirmedOrders(before,after),[]);
 const full=await act({type:'buy',coffee:120,milk:1});assert.equal(full.code,'CAPACITY');assert.deepEqual((await g.read()).state,after);
 await act({type:'buy',coffee:5,milk:5});before=(await g.read()).state;after=(await d.advance(1)).state;assert(confirmedOrders(before,after).length>0);
});
test('FIFO uses each paid product once; no product or order before receipt; seller and queue are synchronized',()=>{
 const state=core.starter(0),before=JSON.stringify(state),traffic=new PlayerTraffic(state.layout,core,globalThis.CafeMotion),orders=receipt(18),served=new Map(),phases=new Set();let queue=0;
 for(let i=0;i<2200;i++){
  if(i===100)traffic.addOrders(orders);
  const poses=traffic.tick(.05,true);const front=traffic.inbound[0];phases.add(traffic.seller().phase);queue=Math.max(queue,poses.filter(x=>x.phase==='queue').length);
  assert(poses.filter(x=>['order','wait','receive'].includes(x.phase)).length<=1);
  if(i<100)assert(poses.every(x=>!x.order&&!x.product));
  for(const p of poses.filter(x=>x.product)){assert(p.order);if(!served.has(p.visualId))served.set(p.visualId,p.order);else assert.deepEqual(served.get(p.visualId),p.order)}
  if(front?.phase==='receive')assert.equal(traffic.seller().phase,'handoff');
 }
 assert.equal(served.size,orders.length);assert.equal(new Set([...served.values()].map(x=>x.id)).size,orders.length);assert.deepEqual([...served.values()],orders);assert(queue>=2);for(const p of ['greet','accept','preparing','handoff','thanks','idle'])assert(phases.has(p),p);assert.equal(JSON.stringify(state),before);
});
test('multiple reserved starter/new stools have exclusive occupants; unsupported poses take away',()=>{
 const state=core.starter(0);state.layout.push({id:4,sku:'stool',x:6,y:5,r:0});const traffic=new PlayerTraffic(state.layout,core,globalThis.CafeMotion);traffic.addOrders(receipt(40));let max=0,takeaway=0;const chairs=new Set();
 for(let i=0;i<5000;i++){
  const poses=traffic.tick(.05,true),sitting=poses.filter(x=>x.phase==='sit');max=Math.max(max,sitting.length);
  const reserved=poses.filter(x=>x.seatId!==null);assert.equal(new Set(reserved.map(x=>x.seatId)).size,reserved.length);
  sitting.forEach(x=>{assert.equal(x.variant,'original');assert(x.seatItem);chairs.add(x.seatItem.id)});takeaway+=poses.filter(x=>x.phase==='depart'&&x.variant!=='original'&&x.product).length;
 }
 assert(max>=2);assert(chairs.has(4));assert(takeaway>0);assert.equal(traffic.seats.size,0);
});
test('moving/stashing occupied chair cancels reservation and sends paid patron out without replay',()=>{
 const state=core.starter(0),traffic=new PlayerTraffic(state.layout,core,globalThis.CafeMotion);traffic.addOrders(receipt());
 for(let i=0;i<1000&&!traffic.outbound.some(x=>x.stage==='sit');i++)traffic.tick(.05,true);
 assert(traffic.seats.size>0);const occupied=[...traffic.seats.keys()][0],layout=state.layout.map(o=>o.id===occupied?{...o,x:null,y:null}:o);
 const pending=traffic.orders.length+traffic.inbound.filter(x=>x.order&&x.phase!=='receive').length;
 traffic.reconfigure(layout);assert.equal(traffic.seats.size,0);assert.equal(traffic.orders.length,pending);assert(traffic.outbound.every(x=>x.stage==='exit'&&!x.seating));
 for(let i=0;i<1500;i++)traffic.tick(.05,false);assert(!traffic.outbound.some(x=>x.seat?.item.id===occupied));
});
test('unavailable queue always clears and no walking path crosses occupied cells',()=>{
 const state=core.starter(0),traffic=new PlayerTraffic(state.layout,core,globalThis.CafeMotion),ids=new Set();let unavailable=false;
 for(let i=0;i<1600;i++){const poses=traffic.tick(.05,false);poses.forEach(x=>ids.add(x.visualId));unavailable ||= poses.some(x=>x.phase==='unavailable')}
 assert(unavailable&&ids.size>6);assert(traffic.inbound.every(x=>x.elapsed<30));assert.equal(traffic.tokens,0);
 const occupied=new Set(state.layout.flatMap(o=>core.cells(o)).map(p=>p.join(',')));
 const route=routeBetween(core.paths(state.layout).serve,[7,7],state.layout,core);assert(route);assert(route.every(p=>!occupied.has(p.join(','))));
});
test('visual serving and seating never debit stock, revenue or collection twice across reload',async()=>{
 const {storage,g,d,act}=await setup();await act({type:'buy',coffee:20,milk:10});const before=(await g.read()).state,after=(await d.advance(1)).state;
 const t=new PlayerTraffic(after.layout,core,globalThis.CafeMotion);t.addOrders(confirmedOrders(before,after));for(let i=0;i<1800;i++)t.tick(.05,true);
 assert.deepEqual((await g.read()).state,after);
 const req={type:'collect',requestId:'collect-customer-test',expectedVersion:after.version};const result=await g.execute(req);assert.equal(result.snapshot.state.cash,after.totalCash);assert.deepEqual((await g.execute(req)).snapshot,result.snapshot);
 const reload=createHarvestGateway({storage,clock:()=>0});assert.deepEqual((await reload.gateway.read()).state,result.snapshot.state);assert.deepEqual(confirmedOrders(null,(await reload.gateway.read()).state),[]);
});
test('public sellers prepare and handoff in sync without touching player data',()=>{
 const phases=new Set();for(let t=0;t<13;t+=.1){const a=expandedActors({time:t}),vendor=a.find(x=>x.visualId==='vendor-bread'),customer=a.find(x=>x.stallId==='bread');phases.add(vendor.sellerPhase);if(customer.phase==='receive')assert.equal(vendor.sellerPhase,'handoff');if(customer.phase==='wait')assert.equal(vendor.sellerPhase,'preparing')}
 assert(phases.has('accept')&&phases.has('preparing')&&phases.has('handoff'));
});
