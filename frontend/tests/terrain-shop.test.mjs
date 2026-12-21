import test from 'node:test';
import assert from 'node:assert/strict';
import {terrainAt,terrainBounds,PUBLIC_PADS} from '../src/world/scene.js';
import {exploredCamera,unproject,PAN_LIMIT} from '../src/world/camera.js';
import {receiptPhase,SHOP_RECEIPT_STAGES} from '../src/game/shopAnimation.js';
test('terrain strictly preserves the 64 private tiles, public pads separate',()=>{
 let count=0;for(let x=-30;x<=30;x++)for(let y=-30;y<=30;y++)if(terrainAt(x,y)==='private')count++;
 assert.equal(count,64);for(const p of PUBLIC_PADS)for(let x=p.x;x<p.x+p.w;x++)for(let y=p.y;y<p.y+p.h;y++)assert.equal(terrainAt(x,y),'pad');
 assert.equal(terrainAt(-30,-30),'grass');
});
test('screen corners backed by tile terrain at all camera extremes',()=>{
 for(const [width,height] of [[1440,900],[390,844],[1280,720],[430,932]])for(const x of [-PAN_LIMIT.x,0,PAN_LIMIT.x])for(const y of [PAN_LIMIT.yMin,0,PAN_LIMIT.yMax]){
  const c=exploredCamera(width,height,{},[x,y]),b=terrainBounds(c);
  for(const [sx,sy] of [[0,0],[width,0],[0,height],[width,height]]){let [wx,wy]=unproject((sx-c.tx)/c.scale,(sy-c.ty)/c.scale);assert(wx>=b.minX&&wx<=b.maxX&&wy>=b.minY&&wy<=b.maxY)}
 }
});
test('confirmed receipt sequence stages and end',()=>{
 assert.deepEqual(SHOP_RECEIPT_STAGES.map(s=>s.phase),['smile','handoff','thanks','idle']);
 for(const [t,p] of [[-1,'idle'],[0,'smile'],[549,'smile'],[550,'handoff'],[1450,'thanks'],[3499,'thanks'],[3500,'idle']])assert.equal(receiptPhase(t),p);
});
