// Local presentation only: every delivered cup owns one confirmed sales receipt.
const key=p=>p.join(',');
const dirs=[[1,0],[-1,0],[0,1],[0,-1]];
function blocked(layout,core){return new Set(layout.filter(o=>o.x!==null&&!core.CATALOG[o.sku].floor).flatMap(o=>core.cells(o)).map(key))}
export function routeBetween(start,end,layout,core,avoid=[]){
 const occupied=new Set([...blocked(layout,core),...avoid.map(key)]),q=[start],seen=new Map([[key(start),null]]);
 for(let n=0;n<q.length;n++){
  const p=q[n];if(key(p)===key(end)){const route=[];for(let v=p;v;v=seen.get(key(v)))route.unshift(v);return route}
  for(const [x,y] of dirs){const pt=[p[0]+x,p[1]+y],k=key(pt);if(pt.some(v=>v<0||v>7)||occupied.has(k)||seen.has(k))continue;seen.set(k,p);q.push(pt)}
 }
 return null;
}
export function exitRoute(start,layout,core,avoid=[]){
 for(const end of [[0,0],...[0,7].flatMap(x=>Array.from({length:8},(_,y)=>[x,y])),...[0,7].flatMap(y=>Array.from({length:8},(_,x)=>[x,y]))]){
  const route=routeBetween(start,end,layout,core,avoid);if(!route)continue;
  const [x,y]=end,far=x===0?[-2.5,y]:x===7?[9.5,y]:y===0?[x,-2.5]:[x,9.5];return [...route,far];
 }
 return avoid.length?exitRoute(start,layout,core):[start];
}
export class PlayerTraffic{
 constructor(layout,core,motion,mobile=false){
  this.core=core;this.motion=motion;this.layout=layout;this.paths=core.paths(layout);this.mobile=mobile;
  this.entry=motion.plan([[-2.75,0],[0,0],...this.paths.route.slice(1)]);this.inbound=[];this.outbound=[];this.orders=[];this.seats=new Map();this.id=0;this.time=0;this.spawnCooldown=0;this.thankedUntil=0;
  // Only the original identity has an approved seated sprite/hip marker.
  this.variants=['original',0,'original',3,'original',6,1,5,2,7,4];
  const n=Math.min(mobile?4:5,Math.ceil(this.entry.duration/1.7));
  for(let i=0;i<n;i++)this.spawn(Math.max(0,this.entry.duration-.75-i*1.7));
 }
 reconfigure(layout){
  const old=this.outbound.map(a=>({a,at:a.plan?this.motion.sample(a.plan,a.t).at:a.seat.point}));
  const pending=this.inbound.filter(a=>a.order&&a.phase!=='receive').map(a=>a.order);
  for(const a of this.inbound.filter(a=>a.phase==='receive'))old.push({a:{...a,paid:true},at:this.paths.serve});
  this.layout=layout;this.paths=this.core.paths(layout);this.entry=this.motion.plan([[-2.75,0],[0,0],...this.paths.route.slice(1)]);
  this.orders.unshift(...pending);this.inbound=[];this.outbound=[];this.seats.clear();
  const occupied=blocked(layout,this.core);
  for(const {a,at} of old){
   // Layout commits can put furniture under an actor: resume at the closest
   // reachable free tile, cancel its reservation, and safely take the cup out.
   const points=[];for(let x=0;x<8;x++)for(let y=0;y<8;y++)if(!occupied.has(key([x,y])))points.push([x,y]);
   points.sort((x,y)=>Math.hypot(x[0]-at[0],x[1]-at[1])-Math.hypot(y[0]-at[0],y[1]-at[1]));
   const point=points.find(p=>routeBetween(p,this.paths.serve,layout,this.core));if(!point)continue;
   this.outbound.push({...a,seating:false,seat:null,stage:'exit',plan:this.motion.plan(exitRoute(point,layout,this.core),a.paid),t:0});
  }
  this.spawnCooldown=0;
 }
 get tokens(){return this.orders.length}
 spawn(t=0){const id=this.id++;this.inbound.push({id,variant:this.variants[id%this.variants.length],t,phase:'approach',elapsed:0,moved:true})}
 addOrders(orders){this.orders.push(...orders.map(o=>({...o})))}
 // Compatibility for historical presentation fixtures; runtime uses typed receipts.
 addSales(n){if(Number.isSafeInteger(n)&&n>0)this.addOrders(Array.from({length:n},(_,i)=>({id:'fixture-'+i,product:'black',name:'Cà phê đen',qty:1,price:5})))}
 reserve(a){
  if(a.variant!=='original')return null;
  for(const item of this.layout.filter(o=>o.sku==='stool'&&o.x!==null&&o.r===0)){
   if(this.seats.has(item.id))continue;
   for(const [dx,dy] of dirs){
    const point=[item.x+dx,item.y+dy];if(point.some(v=>v<0||v>7))continue;
    // Stay clear of the queue while walking to a chair.
    const route=routeBetween(this.paths.serve,point,this.layout,this.core,this.paths.route.slice(0,-1));if(!route)continue;
    const queue=new Set(this.paths.route.slice(0,-1).map(key));
    if(route.slice(1).some(p=>queue.has(key(p))))continue;
    const seat={item,point,route};this.seats.set(item.id,a.id);return seat;
   }
  }
  return null;
 }
 out(a,paid){
  const seat=paid?this.reserve(a):null,route=seat?seat.route:exitRoute(this.paths.serve,this.layout,this.core,this.paths.route.slice(0,-1));
  const pose=this.motion.sample(this.entry,this.entry.duration);
  this.outbound.push({...a,paid,seating:!!seat,seat,stage:seat?'seatwalk':'exit',plan:this.motion.plan(route,paid,pose.direction),t:0});
 }
 nextOutbound(a){
  const m=this.motion;
  if(a.stage==='seatwalk'){a.stage='mount';a.plan=m.plan([a.seat.point,[a.seat.item.x,a.seat.item.y]],true,a.plan.heading);a.t=0;return true}
  if(a.stage==='mount'){a.stage='sit';a.plan=null;a.t=0;return true}
  if(a.stage==='sit'){a.stage='stand';a.plan=null;a.t=0;return true}
  if(a.stage==='stand'){a.stage='dismount';a.plan=m.plan([[a.seat.item.x,a.seat.item.y],a.seat.point],true,'dr');a.t=0;return true}
  if(a.stage==='dismount'){
   this.seats.delete(a.seat.item.id);a.seating=false;a.stage='exit';a.plan=m.plan(exitRoute(a.seat.point,this.layout,this.core,this.paths.route.slice(0,-1)),true,'dr');a.t=0;return true;
  }
  return false;
 }
 tick(dt,stock){
  dt=Math.min(.25,Math.max(0,dt||0));this.time+=dt;this.spawnCooldown-=dt;
  const target=stock||this.tokens?this.mobile?5:6:3;
  const first=this.inbound[0];
  if(first&&first.t>=this.entry.duration-1e-6){
   if(first.phase==='approach'){first.phase='wait';first.elapsed=0}
   first.elapsed+=dt;
   if(!first.order&&this.tokens){first.order=this.orders.shift();first.phase='order';first.elapsed=0}
   if(first.phase==='order'&&first.elapsed>=.45){first.phase='wait';first.elapsed=0}
   if(first.phase==='wait'&&first.order&&first.elapsed>=.8){first.phase='receive';first.elapsed=0}
   if(first.phase==='wait'&&!first.order&&((!stock&&first.elapsed>=1)||first.elapsed>=28)){first.phase='unavailable';first.elapsed=0}
   if(first.phase==='unavailable'&&first.elapsed>=.65){this.inbound.shift();this.out(first,false)}
   else if(first.phase==='receive'&&first.elapsed>=.55){this.inbound.shift();this.out(first,true);this.thankedUntil=this.time+.4}
  }
  this.inbound.forEach((a,i)=>{const limit=i===0?this.entry.duration:Math.max(0,this.inbound[i-1].t-1.7),next=Math.min(limit,a.t+dt);a.moved=next>a.t+1e-6;a.t=Math.max(a.t,next)});
  if(this.inbound.length+this.outbound.length<target&&this.spawnCooldown<=0&&(!this.inbound.length||this.inbound.at(-1).t>=1.7)){this.spawn();this.spawnCooldown=2}
  const moving=this.outbound;
  this.outbound=moving.filter(a=>{
   let advance=true;
   if(a.plan&&a.stage==='exit'){
    const current=this.motion.sample(a.plan,a.t).at,next=this.motion.sample(a.plan,a.t+dt).at;
    for(const other of moving){if(other===a||!other.plan||other.stage!=='exit')continue;
     const at=this.motion.sample(other.plan,other.t).at,d=Math.hypot(next[0]-at[0],next[1]-at[1]),old=Math.hypot(current[0]-at[0],current[1]-at[1]);
     if(d<.62&&d<old-1e-6){advance=false;break}
    }
   }
   a.moved=advance;
   if(advance){a.t+=dt;a.blockedFor=0}else a.blockedFor=(a.blockedFor??0)+dt;
   // A narrow crossing must not strand a customer. Yield briefly, then plan
   // a different free grid route out; this changes no economic state.
   if(a.blockedFor>2&&a.stage==='exit'){
    const raw=this.motion.sample(a.plan,a.t).at,start=raw.map(v=>Math.round(v));
    if(start.every(v=>v>=0&&v<8)&&!blocked(this.layout,this.core).has(key(start))){
     const avoid=moving.filter(o=>o!==a&&o.plan).map(o=>this.motion.sample(o.plan,o.t).at.map(Math.round));
     const route=exitRoute(start,this.layout,this.core,avoid);
     a.plan=this.motion.plan(route,a.paid);a.t=0;
    }
    a.blockedFor=0;
   }
   const length=a.plan?a.plan.duration:a.stage==='sit'?12:a.stage==='stand'?.3:1.1;return a.t<length||this.nextOutbound(a);
  });
  return this.poses(stock);
 }
 seller(){
  if(this.time<this.thankedUntil)return {phase:'thanks',gesture:.2};
  const a=this.inbound[0];
  if(!a||a.t<this.entry.duration-1e-6)return {phase:a&&this.entry.duration-a.t<1?'greet':'idle',gesture:a?.t>this.entry.duration-1?.28:0};
  if(a.phase==='order')return {phase:'accept',gesture:.4,nod:Math.sin(Math.PI*Math.min(1,a.elapsed/.45))*1.6};
  if(a.phase==='wait'&&a.order)return {phase:'preparing',gesture:.28+.2*Math.sin(a.elapsed*9)};
  if(a.phase==='receive')return {phase:'handoff',gesture:.95};
  return {phase:'idle',gesture:0};
 }
 poses(stock){
  const m=this.motion,p=this.paths;
  const wrap=(a,pose,phase,product=false)=>({...pose,visualId:'player-customer-'+a.id,role:'customer',variant:a.variant,phase,product,order:a.order??null,gesture:phase==='receive'?.95:phase==='order'?.55:0,seatId:a.seating?a.seat?.item.id:null,drink:phase==='sit'?.5+.5*Math.sin(a.t*2):0});
  const arrive=this.inbound.map(a=>{
   let raw=m.sample(this.entry,a.t),phase=a.phase;
   if(a.phase==='receive')raw=m.pose('receive',p.serve,raw.direction);
   else if(['order','wait','unavailable'].includes(a.phase))raw=m.pose('idle',p.serve,raw.direction);
   else if(!a.moved){raw=m.pose('idle',raw.at,raw.direction);phase=stock||this.tokens?'queue':'approach'}
   return wrap(a,raw,phase,a.phase==='receive');
  });
  const leave=this.outbound.map(a=>{
   let raw=a.plan?m.sample(a.plan,a.t):m.pose('seated',[a.seat.item.x,a.seat.item.y],'dr',{seatItem:a.seat.item});
   if(a.plan&&a.moved===false&&['walk','carry'].includes(raw.kind))raw=m.pose(a.paid?'hold':'idle',raw.at,raw.direction);
   return wrap(a,raw,a.stage==='exit'?'depart':a.stage,a.paid);
  });
  return [...arrive,...leave];
 }
}
