import {placeableFrame} from './placeableArt007K.js';
// Device input only: placementHint/core/gateway retain authority on commit.
export function pickPlacedItem(point,layout,core,project,frames={}){
 if(!point)return null;
 const placed=layout.filter(o=>o.x!==null).sort((a,b)=>Number(!!core.CATALOG[a.sku].floor)-Number(!!core.CATALOG[b.sku].floor)||(b.x+b.y)-(a.x+a.y));
 for(const o of placed){
  const cells=core.cells(o),x=cells.reduce((n,p)=>n+p[0],0)/cells.length,y=cells.reduce((n,p)=>n+p[1],0)/cells.length,p=project(x,y);
  const id=o.sku==='cart'&&o.r===0?'world.cart.a':o.sku==='stool'?'world.stool.a':null,f=frames[id];
  if(f){const sc=f.drawScale??(.5*(f.displayScale??1)),left=p[0]-f.anchorPx[0]*sc,top=p[1]-f.anchorPx[1]*sc;
   if(point[0]>=left&&point[0]<=left+f.rect[2]*sc&&point[1]>=top&&point[1]<=top+f.rect[3]*sc)return o;
  }else if(!core.CATALOG[o.sku].floor){const art=placeableFrame(o.sku,o.r);if(art&&point[0]>=p[0]-art.anchorX&&point[0]<=p[0]-art.anchorX+art.width&&point[1]>=p[1]-art.anchorY&&point[1]<=p[1]-art.anchorY+art.height)return o;}
  if(cells.some(([a,b])=>{const c=project(a,b);return Math.abs(point[0]-c[0])/64+Math.abs(point[1]-c[1])/32<=1}))return o;
 }
 return null;
}
export function draggedCell(origin,startCell,point,unproject){const end=unproject(...point);return [origin.x+end[0]-startCell[0],origin.y+end[1]-startCell[1]]}
