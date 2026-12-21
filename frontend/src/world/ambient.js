import {DISTRICT_STALLS,DISTRICT_WALKS} from './district.js';
// Renderer-only presentation. No gateway, storage, ledger or economic mutations.
export const STALLS=[
 {id:'bread',name:'Bánh mì',at:[-4,-3],vendor:[-2.75,-3.3],variant:9},
 {id:'juice',name:'Nước mía',at:[2,-3.5],vendor:[2.9,-3.6],variant:10},
 {id:'fruit',name:'Trái cây',at:[-3.5,2],vendor:[-2.55,1.65],variant:12},
 {id:'flowers',name:'Hoa tươi',at:[9.5,9.5],vendor:[10.3,9.5],variant:11}
];
const walk=(id,variant,points,{speed=.64,phase=0,stop=0}={})=>({id,variant,points,speed,phase,stop});
// Separate tracks around the plaza. Endpoints are visual pauses at stalls or paths.
// Tracks never enter the private plot. All core routes remain untouched.
export const TRACKS=[
 walk('bread-visitor',0,[[-1.65,-4.35],[-1.65,-3.6],[-1.65,-4.35]],{phase:.8,stop:1.7}),
 walk('juice-visitor',3,[[4.6,-2.65],[4.6,-3.5],[4.6,-2.65]],{phase:2.1,stop:2}),
 walk('fruit-visitor',1,[[-3.1,4.25],[-3.1,3.3],[-3.1,4.25]],{phase:3.8,stop:2}),
 walk('flowers-visitor',5,[[9.5,11.8],[9.5,10.8],[9.5,11.8]],{phase:1.5,stop:2.1}),
 walk('north-path',2,[[-5,-1],[-5,-5],[.5,-5],[.5,-1.7],[.5,-5],[-5,-5],[-5,-1]],{phase:1.9,speed:.55,stop:.5}),
 walk('upper-right-path',6,[[1.1,-2],[5.9,-2],[5.9,-1.4],[1.1,-1.4],[1.1,-2]],{phase:3.1,speed:.72}),
 walk('left-path',4,[[-1.3,4.8],[-1.3,6],[-1.8,6],[-1.8,4.8],[-1.3,4.8]],{phase:4.9,speed:.57}),
 walk('south-path',7,[[2.6,9],[5.8,9],[5.8,10.2],[2.6,10.2],[2.6,9]],{phase:5.4,speed:.69}),
 walk('right-path',0,[[8.8,1.8],[8.8,6.4],[9.5,6.4],[9.5,1.8],[8.8,1.8]],{phase:2.5,speed:.69}),
 walk('north-east',5,[[5.9,-3],[7.9,-3],[7.9,-.8],[7.9,-3],[5.9,-3]],{phase:3.1,speed:.75,stop:.8}),
 walk('north-west',6,[[-6,0],[-6,3],[-4.8,3],[-4.8,0],[-6,0]],{phase:6.5,speed:.61}),
 walk('south-west',3,[[.8,11.2],[3.7,11.2],[3.7,12.2],[.8,12.2],[.8,11.2]],{phase:2.4,speed:.62}),
 walk('south-east',2,[[10.5,5.8],[10.5,8.3],[11.4,8.3],[11.4,5.8],[10.5,5.8]],{phase:2.5,speed:.58})
];
export const expectedPopulation=mobile=>mobile?15:19;
const makePose=(id,role,variant,at,direction='dr',kind='idle',distance=0,segmentDistance=1)=>({visualId:id,role,variant,at,direction,kind,distance,segmentDistance,depth:at[0]+at[1]+.08});
function direction(a,b){return b[0]>a[0]?'dr':b[0]<a[0]?'ul':b[1]>a[1]?'dl':'ur'}
function sample(track,time){
 const a=track.points;let segs=[],total=0;
 for(let i=1;i<a.length;i++){const d=Math.abs(a[i][0]-a[i-1][0])+Math.abs(a[i][1]-a[i-1][1]);const duration=d/track.speed;segs.push({a:a[i-1],b:a[i],d,start:total,end:total+duration});total+=duration+(i===1?track.stop:0)}
 let elapsed=((time+track.phase)%total+total)%total;const role=track.id.includes('visitor')?'visitor':'pedestrian';
 for(const s of segs){if(elapsed<s.start)return {...makePose(track.id,role,track.variant,s.a,direction(s.b,s.a),role==='visitor'?'visit':'idle'),gesture:Math.sin(elapsed*3.3)*.5+.5};
  if(elapsed<=s.end){const q=(elapsed-s.start)*track.speed,u=q/s.d;return makePose(track.id,role,track.variant,[s.a[0]+(s.b[0]-s.a[0])*u,s.a[1]+(s.b[1]-s.a[1])*u],direction(s.a,s.b),'walk',q,s.d)}}
 const end=a.at(-1);return makePose(track.id,role,track.variant,end);
}
export function ambientActors({mobile=false,time=0,keeperAt=[2.6,2.2],keeperDirection='dr'}={}){
 const visitors=TRACKS.slice(0,mobile?9:13).map(t=>sample(t,time));
 return [makePose('player-keeper','player-keeper',8,keeperAt,keeperDirection),
 ...STALLS.map(s=>{const v=visitors.find(p=>p.visualId===s.id+'-visitor'&&p.kind==='visit');return {...makePose('vendor-'+s.id,'vendor',s.variant,s.vendor,'dr',v?'service':'idle'),gesture:v?.gesture||0}}),
 ...visitors];
}
export function confirmedLiveSale(before,after){
 // One bounded representative animation, never replay a long catch-up or stale snapshots.
 return !!(before&&after&&after.version>before.version&&after.lastHour>before.lastHour&&after.lastHour-before.lastHour<=1&&after.sales>before.sales);
}

export const ALL_STALLS=[...STALLS,...DISTRICT_STALLS];
// Phase-resolved scene transaction animation: visiting stall, ordering, waiting,
// receiving and walking away carrying. No economic effects for public stalls.
export function visitorAt(stall,time,variant,delay=0){
 const [vx,vy]=stall.vendor,fruit=stall.id==='fruit',serve=fruit?[vx,vy+1.05]:[vx+1.0,vy+.25],entry=fruit?[vx,vy+2.45]:[vx+2.4,vy+.25],exit=fruit?[vx-1.25,vy+2.45]:[vx+2.4,vy+1.5];
 const mix=(a,b,f)=>[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];
 const cycle=12.8,t=((time+delay)%cycle+cycle)%cycle;
 let at,d=fruit?'ur':'ul',kind='walk',phase='approach',distance=0,segmentDistance=1,gesture=0,product=false;
 if(t<2.1){let f=t/2.1;at=mix(entry,serve,f);distance=f*1.4;segmentDistance=1.4}
 else if(t<3.1){at=serve;kind='visit';phase='order';gesture=.7}
 else if(t<5.7){at=serve;kind='idle';phase='wait'}
 else if(t<6.65){at=serve;kind='visit';phase='receive';gesture=.9;product=t>6.04}
 else if(t<8.8){let f=(t-6.65)/2.15;at=mix(serve,entry,f);d=fruit?'dl':'dr';distance=f*1.4;segmentDistance=1.4;product=true;phase='depart'}
 else if(t<10.7){let f=(t-8.8)/1.9;at=mix(entry,exit,f);d=fruit?'ul':'dl';distance=f*1.25;segmentDistance=1.25;product=true;phase='depart'}
 else{let f=(t-10.7)/2.1;at=mix(exit,entry,f);d=fruit?'dr':'ur';distance=f*1.25;segmentDistance=1.25;phase='return'}
 return {...makePose(stall.id+'-visitor','visitor',variant,at,d,kind,distance,segmentDistance),phase,gesture,product,stallId:stall.id};
}
export function expandedActors({mobile=false,time=0,keeperAt=[2.6,2.2],keeperDirection='dr'}={}){
 const base=ambientActors({mobile,time,keeperAt,keeperDirection});
 // Replace previous 'pause-only' visitors, not add duplicates.
 const visitors=ALL_STALLS.map((s,i)=>visitorAt(s,time,[0,3,1,5,6,4,2,7,0][i],i*1.43+1.6));
 const walking=base.filter(a=>a.role==='pedestrian');
 const outer=DISTRICT_WALKS.slice(0,mobile?6:8).map(t=>sample(t,time));
 const vendors=ALL_STALLS.map(s=>{const v=visitors.find(a=>a.stallId===s.id);return {...makePose('vendor-'+s.id,'vendor',s.variant,s.vendor,'dr',['order','wait','receive'].includes(v.phase)?'service':'idle'),sellerPhase:v.phase==='receive'?'handoff':v.phase==='order'?'accept':v.phase==='wait'?'preparing':'idle',gesture:v.phase==='receive'?.95:v.phase==='order'?.46:v.phase==='wait'?.25+.15*Math.sin(time*5):0}});
 return [base[0],...vendors,...visitors,...walking,...outer]
}
