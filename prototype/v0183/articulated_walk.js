/* Source-pixel articulation experiment, based on the locked four idle sprites.
 * No new texture, recolor, mirror, or changes to gameplay. Source-space masks,
 * piecewise affine bands with shared joints, immutable head/torso center.
 * Carry poses continue on the prior gait implementation; no free arm swing. */
(function(root,factory){const api=factory();if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.ArticulatedWalk=api})(globalThis,()=>{
'use strict';
const V={dr:[64,32],dl:[-64,32],ur:[64,-32],ul:[-64,-32]},CYCLE=.5;
// Polygon follows the original skin boundary below sleeve. Shoulder/sleeve cap is pinned.
const R={
 dr:{top:223,seam:[[61,223],[60,246],[60,269],[61,288],[64,305],[66,330]],legs:[{hip:[43,223],knee:[42,253],ankle:[40,292],sole:[44,320]},{hip:[81,223],knee:[80,253],ankle:[80,280],sole:[88,303]}],arms:[
 {root:149,elbow:178,wrist:200,end:224,poly:[[10,149],[43,149],[41,163],[35,178],[32,189],[37,199],[39,215],[36,224],[0,224],[0,176]]},
 {root:146,elbow:177,wrist:196,end:213,poly:[[94,146],[123,146],[123,213],[96,213],[95,203],[98,194],[98,183],[95,171]]}],near:0},
 dl:{top:223,seam:[[62,223],[61,246],[62,265],[63,286],[61,299],[48,305],[48,330]],legs:[{hip:[43,223],knee:[44,253],ankle:[43,280],sole:[33,303]},{hip:[79,223],knee:[78,254],ankle:[79,296],sole:[77,320]}],arms:[
 {root:144,elbow:177,wrist:195,end:214,poly:[[0,144],[30,144],[29,163],[26,179],[25,188],[29,199],[26,214],[0,214]]},
 {root:152,elbow:180,wrist:201,end:227,poly:[[77,152],[122,147],[122,227],[82,227],[79,213],[82,202],[85,194],[83,181],[80,165]]}],near:1},
 ur:{top:224,seam:[[61,224],[57,246],[54,265],[53.5,285],[55,299],[55.5,302],[54,308],[51,314],[55,329]],legs:[{hip:[42,224],knee:[38,255],ankle:[36,292],sole:[33,308]},{hip:[79,224],knee:[76,255],ankle:[76,300],sole:[81,320]}],arms:[
 {root:146,elbow:175,wrist:194,end:214,poly:[[0,146],[33,146],[31,162],[26,174],[25,185],[28,196],[26,214],[0,214]]},
 {root:151,elbow:181,wrist:202,end:225,poly:[[80,151],[121,148],[121,225],[93,225],[91,214],[94,202],[93,191],[86,175]]}],near:1},
 ul:{top:224,seam:[[64,224],[65,246],[66,265],[66,285],[65,299],[64.5,302],[66,305],[68,308],[70,311],[72,314],[72,329]],legs:[{hip:[49,224],knee:[48,256],ankle:[48,300],sole:[44,320]},{hip:[81,224],knee:[82,255],ankle:[84,292],sole:[88,309]}],arms:[
 {root:152,elbow:182,wrist:201,end:226,poly:[[0,151],[42,152],[39,167],[33,180],[27,193],[28,207],[28,225],[0,226]]},
 {root:145,elbow:175,wrist:195,end:213,poly:[[96,145],[121,145],[121,213],[97,213],[96,207],[104,198],[109,188],[105,175],[101,163]]}],near:0}
};
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
function smooth(x){x=clamp(x,0,1);return x*x*(3-2*x)}
function envelope(n){if(!Number.isFinite(n.segmentDistance))return 1;return smooth(Math.min(n.distance/.075,(n.segmentDistance-n.distance)/.075))}
function phase(distance,leg){return ((distance/CYCLE+leg*.5)%1+1)%1}
function foot(distance,leg,direction){
 const p=phase(distance,leg),stance=p<.5;let delta,lift;
 if(stance){delta=CYCLE/4-p*CYCLE;lift=0}else{let u=(p-.5)*2;delta=-CYCLE/4+CYCLE/2*u;lift=6*Math.sin(Math.PI*u)}
 const v=V[direction];return {x:v[0]*delta,y:v[1]*delta-lift,stance,phase:p,lift,delta}
}
// Knee target is independent of ankle, swings forward/up when foot lifts. Ankle/shoe
// translates as a unit, preserving the original sole shape. Distances in source px.
function legJoints(n,leg,scale){
 const f=foot(n.distance??0,leg,n.direction),e=envelope(n),v=V[n.direction],sign=Math.sign(v[0]),lift=f.lift/scale;
 const x=f.x/scale*e,y=f.y/scale*e;
 // Stance knee flex is low; swing bends forward significantly, separate ankle motion.
 const flex=(f.stance?1.5*Math.sin(Math.PI*f.phase*2):Math.max(0,lift)*.78)*e;
 return {hip:[0,0],knee:[x*.43+sign*flex,y*.43-flex*.17],ankle:[x,y],sole:[x,y],stance:f.stance,phase:f.phase,lift:f.lift*e};
}
// Opposite to same-side leg; pinned sleeve, small elbow bend, wrist travels further.
function armJoints(n,leg,scale){
 const p=phase(n.distance??0,leg),v=V[n.direction],e=envelope(n);
 const arc=-Math.cos(p*2*Math.PI)*e,sign=Math.sign(v[0]);
 const dx=sign*arc*12,dy=arc*Math.sign(v[1])*4.5;
 // Lift is symmetric in either direction, keeping the upper arm close to body.
 const flex=(1-Math.cos(p*4*Math.PI))*.5*e;
 return {shoulder:[0,0],elbow:[dx*.46,dy*.38-flex*1.8],wrist:[dx,dy-flex*3.2],hand:[dx,dy-flex*3.2],arc};
}
function polygon(ctx,p){p.forEach((v,i)=>i?ctx.lineTo(...v):ctx.moveTo(...v));ctx.closePath()}
function region(r,w,h,leg){let s=r.seam;return leg===0?[[0,r.top],...s,[0,h]]:[s[0],[w,r.top],[w,h],...s.slice().reverse()]}
// Shared-joint band transforms: displacement interpolates continuously across each
// horizontal source row. Use small same-texture overlap to eliminate hairline seams.
function patch(ctx,img,f,poly,bands){
 const [sx,sy,w,h]=f.rect;
 for(let i=0;i<bands.length-1;i++){
  let [a,dx0,dy0]=bands[i],[b,dx1,dy1]=bands[i+1]; if(b<=a)continue;
  let kx=(dx1-dx0)/(b-a),ky=(dy1-dy0)/(b-a);
  ctx.save();ctx.transform(1,0,kx,1+ky,dx0-kx*a,dy0-ky*a);
  ctx.beginPath();polygon(ctx,poly);ctx.clip();
  ctx.beginPath();ctx.rect(-2,a-(i?0.7:0),w+4,b-a+(i?0.7:0)+(i<bands.length-2?0.7:0));ctx.clip();
  ctx.drawImage(img,sx,sy,w,h,0,0,w,h);ctx.restore();
 }
}
function select(n,old){
 if(!n)return null;
 // Walking only: all four headings from exact directional idle atlas. Existing
 // carry/hold/receive/seated/idles stay byte-for-byte prior renderer path.
 if(n.kind==='walk')return {...n,id:'world.npc.idle.'+(n.direction||'dr'),gait:true,articulated:true};
 return old.select(n);
}
function draw(ctx,img,f,n,x,y){
 if(!n.articulated)return false;
 const r=R[n.direction],sc=f.drawScale??(.5*(f.displayScale??1)),[sx,sy,w,h]=f.rect,a=f.anchorPx;if(!r)return false;
 ctx.save();ctx.translate(x-a[0]*sc,y-a[1]*sc);ctx.scale(sc,sc);
 const drawArm=i=>{let arm=r.arms[i],j=armJoints(n,i,sc);patch(ctx,img,f,arm.poly,[[arm.root,...j.shoulder],[arm.elbow,...j.elbow],[arm.wrist,...j.wrist],[arm.end,...j.hand]])};
 // Back arm first, far leg first, body cutout, foreground arm last.
 drawArm(1-r.near);
 for(const i of [1-r.near,r.near]){
  let leg=r.legs[i],j=legJoints(n,i,sc);
  patch(ctx,img,f,region(r,w,h,i),[[r.top,...j.hip],[leg.knee[1],...j.knee],[leg.ankle[1],...j.ankle],[h,...j.sole]]);
 }
 // Body (including head, torso, strap, sleeve caps) remains source pixels; arm
 // regions excluded to prevent duplicate static hand. No underlying art generated.
 ctx.save();ctx.beginPath();ctx.rect(0,0,w,r.top+0.8);ctx.clip();
 ctx.beginPath();ctx.rect(0,0,w,r.top+0.8);for(const arm of r.arms)polygon(ctx,arm.poly);ctx.clip('evenodd');ctx.drawImage(img,sx,sy,w,h,0,0,w,h);ctx.restore();
 // At the hand/hip overlap the locked sprite has no hidden trousers. Extend
 // neighboring original cloth pixels only into the small occluded silhouette,
 // never synthesize a new texture or alter the head. This avoids pinhole gaps.
 const repairs={dr:[[30,196,38,216,40,198]],dl:[[78,174,92,223,64,174]],ur:[[91,199,96,223,79,199]],ul:[[24,183,32,224,38,183]]};
 for(const [l,t,rr,b,srcX,srcY] of repairs[n.direction]){
  ctx.save();ctx.beginPath();polygon(ctx,r.arms[r.near].poly);ctx.clip();ctx.beginPath();ctx.rect(l,t,rr-l,b-t);ctx.clip();
  ctx.drawImage(img,sx+srcX,sy+srcY,rr-l,b-t,l,t,rr-l,b-t);ctx.restore();
 }
 drawArm(r.near);
 ctx.restore();return true;
}
return {R,V,CYCLE,foot,phase,legJoints,armJoints,select,draw};
});
