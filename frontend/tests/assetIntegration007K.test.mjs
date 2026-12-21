import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import crypto from 'node:crypto';
import {placeableSources,placeableFrame,placeableThumbnail,productImage} from '../src/world/placeableArt007K.js';
import {pickPlacedItem} from '../src/world/itemDrag.js';
import {core} from '../src/game/domain.js';
import {project} from '../src/world/camera.js';
const manifest=JSON.parse(fs.readFileSync(new URL('../../assets/task007k/manifest.json',import.meta.url)));
test('approved PNG bytes equal embedded world/shop/build/product sources for all 19 approved IDs',()=>{
 assert.equal(Object.keys(manifest.placeables).length,14);assert.equal(Object.keys(manifest.products).length,5);
 for(const [group,entries] of Object.entries({placeables:manifest.placeables,products:manifest.products}))for(const [sku,item] of Object.entries(entries)){
  const png=fs.readFileSync(new URL('../../assets/task007k/'+item.file,import.meta.url));assert.equal(crypto.createHash('sha256').update(png).digest('hex'),item.sha256);
  assert.deepEqual(Buffer.from(placeableSources['007k-'+sku].split(',')[1],'base64'),png);
  assert.equal(group==='placeables'?placeableThumbnail(sku):productImage(sku),placeableSources['007k-'+sku]);
 }
 assert.equal(placeableThumbnail('unknown'),undefined);assert.equal(productImage('unknown'),undefined);
});
test('large and mirrored visual hit regions follow actual approved pivots without changing core footprints',()=>{
 for(const sku of ['shop','canopy','lamp','bench','cart'])for(let r=0;r<4;r++){
  const o={id:20,sku,x:3,y:3,r},frame=placeableFrame(sku,r),cells=core.cells(o),at=project(cells.reduce((n,p)=>n+p[0],0)/cells.length,cells.reduce((n,p)=>n+p[1],0)/cells.length);
  const point=[at[0]-frame.anchorX+frame.width*.5,at[1]-frame.anchorY+frame.height*.3];
  assert.equal(pickPlacedItem(point,[o],core,project)?.id,20,sku+':'+r);assert.deepEqual(frame.footprint,r%2?[core.CATALOG[sku].h,core.CATALOG[sku].w]:[core.CATALOG[sku].w,core.CATALOG[sku].h]);
 }
});
