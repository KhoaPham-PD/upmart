// New art candidates are separate from the locked original NPC. The original
// continues to use ArticulatedWalk. Candidate walks use calibrated, distance-driven
// cutout deformation (opposite arms, independently flexing knees and planted feet).
const CYCLE=.5,FRAMES=20;
const HIP_FRONT=[.68,.70,.70,.69,.68,.79,.70,.76],HIP_REAR=[.70,.67,.69,.68,.65,.79,.73,.80];
const HEIGHT=[155,164,150,162,155,150,163,156,156,162,157,151,162];
const ARMS_FRONT=[
 [.45,.66,.28,.78],[.45,.70,.28,.76],[.47,.68,.26,.76],[.44,.68,.26,.77],
 [.43,.67,.25,.75],[.45,.69,.29,.77],[.44,.69,.28,.77],[.46,.70,.26,.77]
];
function polygon(ctx,points){ctx.beginPath();points.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.closePath()}
function patch(ctx,img,poly,bands){
 polygon(ctx,poly); // actual clipping is in each transformed band.
 for(let i=0;i<bands.length-1;i++){
  const [a,x0,y0]=bands[i],[b,x1,y1]=bands[i+1];if(b<=a)continue;
  const sx=(x1-x0)/(b-a),sy=(y1-y0)/(b-a);
  ctx.save();ctx.transform(1,0,sx,1+sy,x0-sx*a,y0-sy*a);polygon(ctx,poly);ctx.clip();ctx.beginPath();ctx.rect(-24,a-.6,img.width+48,b-a+1.2);ctx.clip();ctx.drawImage(img,0,0);ctx.restore();
 }
}
function foot(phase,leg,signY){
 const p=(phase+leg*.5)%1;let delta,lift;
 if(p<.5){delta=CYCLE/4-p*CYCLE;lift=0}else{const u=(p-.5)*2;delta=-CYCLE/4+CYCLE/2*u;lift=5*Math.sin(Math.PI*u)}
 return [64*delta,signY*32*delta-lift,lift];
}
function paintFrame(img,variant,rear,phase,amplitude){
 const w=img.width,h=img.height,pad=24,c=document.createElement('canvas');c.width=Math.ceil((w+pad*2)*.66);c.height=Math.ceil((h+pad*2)*.66);
 const ctx=c.getContext('2d'),sc=HEIGHT[variant]/h;ctx.scale(.66,.66);ctx.translate(pad,pad);
 const hip=h*(rear?HIP_REAR[variant]:HIP_FRONT[variant]),split=w*.5;
 const left=[[0,hip],[split,hip],[split,h],[0,h]],right=[[split,hip],[w,hip],[w,h],[split,h]];
 const [start,end,lf,rf]=rear?[.48,.72,.28,.73]:ARMS_FRONT[variant];
 const a=h*start,b=h*end,el=a+(b-a)*.45,wr=a+(b-a)*.83;
 const arms=[[[0,a],[w*lf,a],[w*(lf-.075),el],[w*(lf-.065),wr],[w*(lf+.015),b],[0,b]],[[w*rf,a],[w,a],[w,b],[w*(rf-.025),b],[w*(rf+.04),wr],[w*(rf+.015),el]]].map(poly=>poly.map(([x,y])=>[x,Math.min(y,hip)]));
 const drawArm=i=>{
  const swing=-Math.cos((phase+i*.5)*Math.PI*2)*amplitude;
  let bottom=Math.min(b,hip);if(bottom<=a+2)return;
  const mid=a+(bottom-a)*.48,hand=a+(bottom-a)*.86;
  const dx=swing*5/sc,dy=swing*(rear?-1:1)*1.8/sc;
  patch(ctx,img,arms[i],[[a,0,0],[mid,dx*.45,dy*.4],[hand,dx,dy-1],[bottom,dx,dy-1]]);
 };
 drawArm(rear?0:1);
 for(const i of rear?[0,1]:[1,0]){
  const [x,y,lift]=foot(phase,i,rear?-1:1).map(v=>v/sc*amplitude);
  const knee=hip+(h-hip)*.42,ankle=hip+(h-hip)*.85;
  patch(ctx,img,i===0?left:right,[[hip,0,0],[knee,x*.45+lift*.64,y*.45-lift*.12],[ankle,x,y],[h,x,y]]);
 }
 // Keep the upper body intact except calibrated arm segments.
 ctx.save();ctx.beginPath();ctx.rect(0,0,w,hip+.7);
 for(const poly of arms){poly.forEach((q,i)=>i?ctx.lineTo(...q):ctx.moveTo(...q));ctx.closePath()}
 ctx.clip('evenodd');ctx.drawImage(img,0,0);ctx.restore();drawArm(rear?1:0);
 return {image:c,pad,scale:sc,w,h};
}
export function makeCandidateArt(images,meta){
 const cache=new Map();
 function draw(ctx,actor,x,y){
  const {variant,direction,kind}=actor,rear=(direction==='ur'||direction==='ul')&&variant<8,mirror=direction==='dl'||direction==='ul';
  const key='npc-'+variant+'-'+(rear?'back':'front'),img=images[key],size=meta[key];if(!img||!size)return false;
  const sc=HEIGHT[variant]/size.h;ctx.save();ctx.translate(x,y);if(mirror)ctx.scale(-1,1);
  if(kind==='walk'&&variant<8&&typeof document.createElement==='function'){
   const phase=((actor.distance??0)/CYCLE%1+1)%1;
   const frame=Math.round(phase*FRAMES)%FRAMES;
   const edge=Math.min((actor.distance??0)/.13,((actor.segmentDistance??1)-(actor.distance??0))/.13,1);
   const strength=edge<.28?0:edge<.8?.5:1;
   if(!strength){ctx.drawImage(img,-size.w*sc/2,-size.h*sc,size.w*sc,size.h*sc);ctx.restore();return true}
   const k=key+':'+frame+':'+strength;let f=cache.get(k);
   if(!f){f=paintFrame(img,variant,rear,frame/FRAMES,strength);cache.set(k,f);if(cache.size>192)cache.delete(cache.keys().next().value)}
   ctx.drawImage(f.image,-(f.w/2+f.pad)*sc,-(f.h+f.pad)*sc,(f.w+2*f.pad)*sc,(f.h+2*f.pad)*sc);
  }else if((kind==='visit'||kind==='service')&&actor.gesture>.12){
   // Small hand/forearm articulation. The source and whole-body root remain fixed.
   const w=size.w,h=size.h,shift=actor.gesture*5;
   ctx.save();ctx.translate(-w*sc/2,-h*sc);ctx.scale(sc,sc);
   const top=h*.47,bottom=h*.71,poly=[[w*.75,top],[w,top],[w,bottom],[w*.73,bottom],[w*.77,h*.58]];
   const nod=actor.nod??0,head=[[0,0],[w,0],[w,h*.43],[0,h*.43]];
   ctx.save();ctx.beginPath();ctx.rect(-10,-10,w+20,h+20);poly.forEach((q,i)=>i?ctx.lineTo(...q):ctx.moveTo(...q));ctx.closePath();
   if(nod){head.forEach((q,i)=>i?ctx.lineTo(...q):ctx.moveTo(...q));ctx.closePath()}ctx.clip('evenodd');ctx.drawImage(img,0,0);ctx.restore();
   if(nod)patch(ctx,img,head,[[0,0,nod/sc],[h*.29,0,nod/sc],[h*.43,0,0]]);
   patch(ctx,img,poly,[[top,0,0],[h*.57,shift*.45,-shift*.35],[bottom,shift,-shift]]);
   ctx.restore();
  }else{ctx.drawImage(img,-size.w*sc/2,-size.h*sc,size.w*sc,size.h*sc)}
  ctx.restore();return true;
 }
 function stall(ctx,id,x,y){
  const img=images[id],f=meta[id];if(!img||!f)return false;const scale=id==='supplies'?Math.min(310/f.w,280/f.h):Math.min(190/f.w,222/f.h);
  ctx.drawImage(img,x-f.w*scale/2,y-f.h*scale,f.w*scale,f.h*scale);return true;
 }
 return {draw,stall,clear(){cache.clear()}};
}
