import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {pickPlacedItem,draggedCell} from '../src/world/itemDrag.js';
import {orderVisual} from '../src/world/orderVisual.js';
import {core} from '../src/game/domain.js';
import {project,unproject} from '../src/world/camera.js';
import {placementHint} from '../src/game/presentation.js';
const frames=JSON.parse(fs.readFileSync(new URL('../src/legacy/art.json',import.meta.url))).manifest.frames;
test('picking selects only owned placed items, supports sprite body and flooring behind furniture',()=>{
 const s=core.starter(0),before=JSON.stringify(s),chair=s.layout.find(o=>o.id===2),p=project(chair.x,chair.y);
 assert.equal(pickPlacedItem([p[0],p[1]-45],s.layout,core,project,frames)?.id,chair.id);
 assert.equal(pickPlacedItem(project(7,7),s.layout,core,project,frames),null);
 const extra=[...s.layout,{id:10,sku:'stool',x:null,y:null,r:0},{id:11,sku:'floor',x:2,y:5,r:0}];
 assert.equal(pickPlacedItem(p,extra,core,project,frames).id,chair.id);assert.equal(pickPlacedItem(project(3,6),extra,core,project,frames).id,11);
 assert.equal(JSON.stringify(s),before);
});
test('drag preserves grab offset; illegal preview cannot mutate economy/layout and valid move is free',()=>{
 const s=core.starter(0),before=JSON.stringify(s),item=s.layout.find(o=>o.id===2),grab=project(2,4),target=project(5,5);
 const [x,y]=draggedCell(item,unproject(...grab),target,unproject);assert.deepEqual([x,y],[5,6]);
 const valid={type:'move',id:item.id,sku:item.sku,x,y,r:item.r};assert.equal(placementHint(core.view(s,0),valid),null);
 for(const [x,y] of [[-1,5],[8,5],[2,3]])assert(placementHint(core.view(s,0),{...valid,x,y}));
 assert.equal(JSON.stringify(s),before);
 const moved=core.command(s,{...valid,expectedVersion:s.version},0);assert.equal(moved.cash,s.cash);assert.equal(moved.report.investments,s.report.investments);assert.deepEqual(moved.layout.find(o=>o.id===2),{...item,x:5,y:6});
});
test('illustrations correspond to public products; unconfirmed private queue never invents an order',()=>{
 const products={bread:'bread',juice:'juice',fruit:'fruit',flowers:'flowers',pho:'bowl',che:'dessert',corn:'corn',rolls:'rolls',coconut:'coconut'};
 for(const [stallId,product] of Object.entries(products))assert.equal(orderVisual({role:'visitor',phase:'wait',stallId}).product,product);
 assert.equal(orderVisual({role:'customer',phase:'wait'}),null);assert.equal(orderVisual({role:'customer',phase:'queue'}),null);
 const order={product:'milk',name:'Cà phê sữa'};assert.deepEqual(orderVisual({role:'customer',phase:'order',order}),{...order,confirmed:true});assert.equal(orderVisual({role:'customer',phase:'receive',order}),null);
});
