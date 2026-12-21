import test from 'node:test';
import assert from 'node:assert/strict';
import {core} from '../src/game/domain.js';
import {placeableFrame,placeableManifest,placeableSources,drawPlaceable,drawCarryProduct} from '../src/world/placeableArt007K.js';
test('14 SKUs, all 56 rotation indexes match locked footprint',()=>{
 assert.deepEqual(Object.keys(placeableManifest).sort(),Object.keys(core.CATALOG).sort());
 for(const [sku,c] of Object.entries(core.CATALOG)) for(let r=0;r<4;r++){
  const f=placeableFrame(sku,r);assert.ok(f);assert.deepEqual(f.footprint,r%2?[c.h,c.w]:[c.w,c.h]);
  assert.ok(f.width>0&&f.height>0&&f.anchorX>=0&&f.anchorX<=f.width&&f.anchorY>=0&&f.anchorY<=f.height);
  assert.ok(placeableSources[f.key].startsWith('data:image/png;base64,'));
 }
 assert.equal(placeableFrame('not-real'),null);assert.equal(placeableFrame('cart',4),null);
});
test('render all placeables, ghost alpha and flipped anchor without domain mutation',()=>{
 const ctx={globalAlpha:1,save(){},restore(){},translate(){},scale(){},drawImage(...args){this.calls.push(args)},calls:[]};
 const images=Object.fromEntries(Object.keys(placeableSources).map(k=>[k,{}]));
 for(const sku of Object.keys(placeableManifest))for(let r=0;r<4;r++){const o={sku,r,x:2,y:3},before=JSON.stringify(o);ctx.globalAlpha=1;assert.ok(drawPlaceable(ctx,images,o,300,200,.63));assert.equal(JSON.stringify(o),before)}
 assert.equal(ctx.calls.length,56);assert.equal(drawPlaceable(ctx,{}, {sku:'machine',r:0},0,0),false);
 assert.equal(drawCarryProduct(ctx,images,'black',0,0),true);assert.equal(drawCarryProduct(ctx,images,'milk',0,0),true);
 assert.equal(drawCarryProduct(ctx,images,true,0,0),false);
});
test('legacy cart/stool pivots and scale preserved; ground asset exact 2x2',()=>{
 let f=placeableFrame('cart',0);assert.equal(f.width,183);assert.equal(f.anchorX,91.5);assert.equal(f.anchorY,212.04);
 f=placeableFrame('stool',0);assert.ok(Math.abs(f.width-82.2)<1e-9);assert.ok(Math.abs(f.anchorY-62.22)<1e-9);
 f=placeableFrame('floor',0);assert.deepEqual([f.width,f.height,f.anchorX,f.anchorY,f.layer],[256,128,128,64,'ground']);
});
