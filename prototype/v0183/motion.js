/* Analytic distance-driven sprite playback and non-economic visual journey. */
(function(root,factory){const api=factory();if(typeof module!=='undefined')module.exports=api;else root.CafeMotion=api})(globalThis,()=>{
'use strict';
const SPEED=.82,STEPS=16,CYCLE=8,TURN=.12,EPS=1e-8;
const dir=(a,b)=>b[0]>a[0]?'dr':b[0]<a[0]?'ul':b[1]>a[1]?'dl':b[1]<a[1]?'ur':null;
const same=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const id=(kind,d,f)=>'motion.'+kind+'_'+d+(f===undefined?'':'_'+f);
function pose(kind,at,d='dr',extra={}){return {id:id(kind,d),at:[...at],direction:d,kind,depth:at[0]+at[1]+.08,...extra}}
function plan(route,carry=false,initial='dr'){
 if(!route?.length)throw Error('EMPTY_ROUTE');let segments=[],t=0,heading=initial;
 for(let i=1;i<route.length;i++){let a=route[i-1],b=route[i],d=dir(a,b),dist=Math.abs(b[0]-a[0])+Math.abs(b[1]-a[1]);if(!d)continue;if((a[0]!==b[0]&&a[1]!==b[1])||Math.abs(dist*STEPS-Math.round(dist*STEPS))>EPS)throw Error('PATH_NOT_GRID');
  if(d!==heading){segments.push({kind:'turn',a,d,start:t,end:t+TURN});t+=TURN}
  segments.push({kind:'move',a,b,d,dist,start:t,end:t+dist/SPEED});t+=dist/SPEED;heading=d}
 return {segments,duration:t,end:[...route.at(-1)],heading,carry,start:[...route[0]]}
}
function sample(p,time){let s=p.segments.find(v=>time<v.end-EPS);if(!s)return pose(p.carry?'hold':'idle',p.end,p.heading);if(s.kind==='turn')return pose(p.carry?'hold':'idle',s.a,s.d);
 let dist=Math.max(0,Math.min(s.dist,(time-s.start)*SPEED)),step=Math.min(Math.round(s.dist*STEPS)-1,Math.floor(dist*STEPS+EPS)),q=dist,u=q/s.dist,at=[s.a[0]+(s.b[0]-s.a[0])*u,s.a[1]+(s.b[1]-s.a[1])*u];let f=step%CYCLE,kind=p.carry?'carry':'walk';
 return {id:id(kind,s.d,f),at,direction:s.d,kind,frame:f,step,distance:q,segmentDistance:s.dist,depth:at[0]+at[1]+.08}
}
class Journey{
 constructor(paths){this.pending=false;this.reset(paths)}
 reset(paths){this.paths=paths;this.pending=false;this.phase='arrival';this.elapsed=0;this.heading='dr';this.current=plan(paths.route,false,this.heading);this.shown=null}
 sale(){this.pending=true}
 begin(name,p,duration,staticPose){this.phase=name;this.elapsed=0;this.current=p;this.duration=duration;this.staticPose=staticPose||null}
 get length(){return this.current?this.current.duration:this.duration}
 next(){const p=this.paths,seat=p.seat.item,seatAt=[seat.x,seat.y],sit=seat.sku==='stool',a=p.seat.point;
  if(this.current)this.heading=this.current.heading;else if(this.staticPose)this.heading=this.staticPose.direction;
  switch(this.phase){
  case 'arrival':if(this.pending){this.pending=false;this.begin('receive',null,.65,pose('receive',p.serve,this.heading))}else this.begin('wait',null,.7,pose('idle',p.serve,this.heading));break;
  case 'wait':if(this.pending){this.pending=false;this.begin('receive',null,.65,pose('receive',p.serve,this.heading))}else this.begin('leave',plan([...p.route].reverse(),false,this.heading));break;
  case 'receive':this.begin('walk-seat',plan(p.toSeat,true,this.heading));break;
  case 'walk-seat':if(sit)this.begin('mount',plan([a,seatAt],true,this.heading));else this.begin('bench-hold',null,1.1,pose('hold',a,this.heading));break;
  // seat contact aligns hip marker in renderer. Only during stationary sit; no idle pose moved.
  case 'mount':this.begin('seated',null,2.0,pose('seated',seatAt,this.heading,{seatItem:seat}));break;
  case 'seated':this.begin('stand',null,.3,pose('hold',seatAt,this.heading));break;
  case 'stand':this.begin('dismount',plan([seatAt,a],true,this.heading));break;
  case 'dismount':case 'bench-hold':this.begin('leave',plan(p.seatExit,true,this.heading));break;
  case 'leave':this.begin('entry-wait',null,.65,pose('idle',p.route[0],this.heading));break;
  default:this.begin('arrival',plan(p.route,false,this.heading));
  }}
 advance(dt){if(!Number.isFinite(dt)||dt<0)dt=0;let remaining=Math.min(dt,.25); // hidden tab/frame stalls never jump through visual states
  for(let n=0;n<30;n++){let left=Math.max(0,this.length-this.elapsed);if(remaining<left-EPS){this.elapsed+=remaining;break}remaining=Math.max(0,remaining-left);this.next();if(remaining<EPS&&this.length>EPS)break}
  this.shown=this.current?sample(this.current,this.elapsed):this.staticPose;return this.shown}
}
return {SPEED,STEPS,CYCLE,TURN,dir,plan,sample,pose,Journey,same};
});
