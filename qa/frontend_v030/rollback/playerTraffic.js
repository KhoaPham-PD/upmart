// Local presentation only: service tokens originate from confirmed domain sales.
// Shared path, distance-spaced FIFO, one counter with multiple arrivals/departures.
const same=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const key=p=>p.join(',');
const dirs=[[1,0],[-1,0],[0,1],[0,-1]];
export function exitRoute(start,layout,core){
 const occupied=new Set(layout.filter(o=>o.x!==null&&!core.CATALOG[o.sku].floor).flatMap(o=>core.cells(o)).map(key));
 const q=[start],seen=new Map([[key(start),null]]);
 const edge=([x,y])=>(x===0||y===0||x===7||y===7)&&!(x===0&&y===0);
 let end;
 for(let n=0;n<q.length;n++){
  const p=q[n];if(edge(p)){end=p;break}
  for(const [a,b] of dirs){const pt=[p[0]+a,p[1]+b],k=key(pt);if(pt.some(v=>v<0||v>7)||occupied.has(k)||seen.has(k))continue;seen.set(k,p);q.push(pt)}
 }
 if(!end)end=[0,0];
 const route=[];for(let p=end;p;p=seen.get(key(p)))route.unshift(p);
 const [x,y]=end,far=x===0?[-2.5,y]:x===7?[9.5,y]:y===0?[x,-2.5]:[x,9.5];
 return [...route,far];
}
export class PlayerTraffic{
 constructor(layout,core,motion,mobile=false){
  this.core=core;this.motion=motion;this.layout=layout;this.paths=core.paths(layout);this.mobile=mobile;
  this.entry=motion.plan([[-2.75,0],[0,0],...this.paths.route.slice(1)]);this.inbound=[];this.outbound=[];this.tokens=0;this.id=0;this.time=0;this.spawnCooldown=0;
  this.variants=['original',0,3,6,1,5,2,7,4];
  // First patrons already walking toward the counter, separated by travel time.
  const n=Math.min(mobile?4:5,Math.ceil(this.entry.duration/1.35));
  for(let i=0;i<n;i++)this.spawn(Math.max(0,this.entry.duration-.75-i*1.35));
 }
 spawn(t=0){const id=this.id++;this.inbound.push({id,variant:this.variants[id%this.variants.length],t,phase:'approach',elapsed:0,moved:true})}
 addSales(n){if(Number.isSafeInteger(n)&&n>0)this.tokens=Math.min(24,this.tokens+n)}
 out(a,paid){
  const m=this.motion,p=this.paths;const seated=paid&&a.variant==='original'&&!this.outbound.some(x=>x.seating);
  const route=seated?p.toSeat:exitRoute(p.serve,this.layout,this.core);
  const pose=m.sample(this.entry,this.entry.duration);
  this.outbound.push({...a,paid,seating:seated,stage:seated?'seatwalk':'exit',plan:m.plan(route,paid,pose.direction),t:0});
 }
 nextOutbound(a){
  const p=this.paths,m=this.motion,seat=p.seat.item,seatAt=[seat.x,seat.y];
  if(a.stage==='seatwalk'){
   if(seat.sku==='stool'){a.stage='mount';a.plan=m.plan([p.seat.point,seatAt],true,a.plan.heading);a.t=0;return true}
   a.stage='hold';a.plan=null;a.t=0;return true;
  }
  if(a.stage==='mount'){a.stage='sit';a.plan=null;a.t=0;return true}
  if(a.stage==='sit'){a.stage='dismount';a.plan=m.plan([seatAt,p.seat.point],true,'dr');a.t=0;return true}
  if(a.stage==='hold'||a.stage==='dismount'){a.stage='exit';a.plan=m.plan(exitRoute(p.seat.point,this.layout,this.core),true,'dr');a.t=0;return true}
  return false
 }
 tick(dt,stock){
  dt=Math.min(.25,Math.max(0,dt||0));this.time+=dt;this.spawnCooldown-=dt;
  const target=stock||this.tokens?this.mobile?5:6:3;
  const first=this.inbound[0];
  if(first&&first.t>=this.entry.duration-1e-6){
   if(first.phase==='approach'){first.phase='order';first.elapsed=0}
   first.elapsed+=dt;
   if(first.phase==='order'&&first.elapsed>=.65){first.phase='wait';first.elapsed=0}
   if(first.phase==='wait'&&this.tokens>0&&first.elapsed>=.55){this.tokens--;first.phase='receive';first.elapsed=0}
   if(first.phase==='wait'&&!stock&&!this.tokens&&first.elapsed>=1.0){this.inbound.shift();this.out(first,false)}
   else if(first.phase==='receive'&&first.elapsed>=.8){this.inbound.shift();this.out(first,true)}
  }
  this.inbound.forEach((a,i)=>{const limit=i===0?this.entry.duration:Math.max(0,this.inbound[i-1].t-1.35),next=Math.min(limit,a.t+dt);a.moved=next>a.t+1e-6;a.t=Math.max(a.t,next)});
  if(this.inbound.length+this.outbound.length<target&&this.spawnCooldown<=0&&(!this.inbound.length||this.inbound.at(-1).t>=1.35)){this.spawn();this.spawnCooldown=2.0}
  this.outbound=this.outbound.filter(a=>{a.t+=dt;const length=a.plan?a.plan.duration:a.stage==='sit'?2.0:1.1;return a.t<length||this.nextOutbound(a)});
  return this.poses(stock)
 }
 poses(stock){
  const m=this.motion,p=this.paths;
  const wrap=(a,pose,phase,product=false)=>({...pose,visualId:'player-customer-'+a.id,role:'customer',variant:a.variant,phase,product,gesture:phase==='receive'?.95:phase==='order'?.55:0});
  const arrive=this.inbound.map((a,i)=>{
   let raw=m.sample(this.entry,a.t),phase=a.phase;
   if(a.phase==='receive')raw=m.pose('receive',p.serve,raw.direction);
   else if(a.phase==='order'||a.phase==='wait')raw=m.pose('idle',p.serve,raw.direction);
   else if(!a.moved){raw=m.pose('idle',raw.at,raw.direction);phase=stock||this.tokens?'queue':'approach'}
   return wrap(a,raw,phase);
  });
  const leave=this.outbound.map(a=>{
   const raw=a.plan?m.sample(a.plan,a.t):a.stage==='sit'?m.pose('seated',[p.seat.item.x,p.seat.item.y],'dr',{seatItem:p.seat.item}):m.pose('hold',p.seat.point,'dr');
   return wrap(a,raw,a.stage==='exit'?'depart':a.stage,a.paid)
  });
  return [...arrive,...leave];
 }
}
