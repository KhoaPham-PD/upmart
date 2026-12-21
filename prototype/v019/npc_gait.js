/* Original raster gait experiment. No new character art, palette or source atlas.
   Only lower-leg pixels of existing idle/carry textures are transformed during motion.
   Candidate only, never overwrite approved baseline. */
(function(root,factory){const api=factory();if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.OriginalGait=api})(globalThis,()=>{
'use strict';
// coordinates in the exact v0.15.1 atlas sprite rect, below hands and bag.
// split follows centerline between lower legs. Larger sole y = nearer leg.
const RIG={
 'world.npc.idle.dr':{top:223,seam:[[61,223],[60,246],[60,269],[61,288],[64,305],[66,330]],feet:[[44,320],[88,303]]},
 'world.npc.idle.dl':{top:223,seam:[[62,223],[61,246],[60,269],[57,288],[55,305],[54,330]],feet:[[33,303],[77,320]]},
 'world.npc.idle.ur':{top:224,seam:[[61,224],[57,246],[54,265],[53.5,285],[55,299],[55.5,302],[54,308],[51,314],[55,329]],feet:[[33,308],[81,320]]},
 'world.npc.idle.ul':{top:224,seam:[[64,224],[65,246],[66,265],[66,285],[65,299],[64.5,302],[66,305],[68,308],[70,311],[72,314],[72,329]],feet:[[44,320],[88,309]]},
 'world.npc.action.carry':{top:222,seam:[[59,222],[57,244],[56,265],[55,285],[56,299],[57.5,305],[61.5,308],[69.5,311],[72,314],[71,332]],feet:[[45,323],[87,310]]}
};
const V={dr:[64,32],dl:[-64,32],ur:[64,-32],ul:[-64,-32]},CYCLE=.5;
function select(n){
 if(!n)return null;
 let d=n.direction||'dr';
 // Original baked four-frame gait stays in the supported direction.
 if(n.kind==='walk'&&d==='dr')return {...n,id:'world.npc.walk.dr.'+Math.floor(n.frame/2),gait:false};
 if(n.kind==='walk')return {...n,id:'world.npc.idle.'+d,gait:true};
 if(n.kind==='carry')return {...n,id:'world.npc.action.carry',gait:true};
 if(n.kind==='hold')return {...n,id:'world.npc.action.carry',gait:false};
 if(n.kind==='receive'||n.kind==='seated')return {...n,id:'world.npc.action.'+n.kind,gait:false};
 return {...n,id:'world.npc.idle.'+d,gait:false};
}
function foot(distance,leg,direction){
 let p=((distance/CYCLE+leg*.5)%1+1)%1,stance=p<.5,delta,lift;
 // Offset measured along route, not wall-clock. In stance offset decreases exactly
 // at root velocity, holding the art's sole marker fixed on the ground.
 if(stance){delta=CYCLE/4-p*CYCLE;lift=0}
 else{const u=(p-.5)*2;delta=-CYCLE/4+(CYCLE/2)*u;lift=5*Math.sin(Math.PI*u)}
 const v=V[direction]||V.dr;
 return {x:v[0]*delta,y:v[1]*delta-lift,stance,phase:p,lift,delta};
}
function region(r,w,h,leg){const s=r.seam;return leg===0?[[0,r.top],...s,[0,h]]:[s[0],[w,r.top],[w,h],...s.slice().reverse()]}
function draw(ctx,img,f,n,x,y){
 const rig=RIG[n.id];if(!rig||!n.gait)return false;
 const [sx,sy,w,h]=f.rect,sc=f.drawScale??(.5*(f.displayScale??1)),a=f.anchorPx;
 ctx.save();ctx.translate(x-a[0]*sc,y-a[1]*sc);ctx.scale(sc,sc);
 // Draw only below the fixed hip seam. Two leg patches are independent.
 // Affine shear+scale pivots on hip seam; no color modification.
 const order=[0,1].sort((i,j)=>rig.feet[i][1]-rig.feet[j][1]);
 for(const i of order){
  const off=foot(n.distance??0,i,n.direction);
  // Blend to the untouched idle pose over a short endpoint zone. Steady stance
  // is anchored; in the blend zone contact is approximate.
  if(Number.isFinite(n.segmentDistance)){const u=Math.max(0,Math.min(1,(n.distance??0)/.075,(n.segmentDistance-(n.distance??0))/.075)),e=u*u*(3-2*u);off.x*=e;off.y*=e}
  const den=rig.feet[i][1]-rig.top;
  const sh=(off.x/sc)/den,vs=1+(off.y/sc)/den;
  ctx.save();ctx.transform(1,0,sh,vs,-sh*rig.top,rig.top*(1-vs));
  ctx.beginPath();const points=region(rig,w,h,i);points.forEach((p,j)=>j?ctx.lineTo(...p):ctx.moveTo(...p));ctx.closePath();ctx.clip();
  ctx.drawImage(img,sx,sy,w,h,0,0,w,h);ctx.restore();
 }
 // Fixed torso including face, clothes, bag and cup from original exact frame.
 ctx.drawImage(img,sx,sy,w,rig.top+1,0,0,w,rig.top+1);
 ctx.restore();return true;
}
return {RIG,V,CYCLE,select,foot,region,draw};
});
