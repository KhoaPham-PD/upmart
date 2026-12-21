const fs=require('fs'),path=require('path'),C=require('./scene_core.js'),m=require('../../assets/technical_v015/manifest.json');
const checks=[];function check(n,a,d){checks.push({check:n,status:a?'PASS':'FAIL',detail:d})}
let ok=true;
for(let x=0;x<8;x++)for(let y=0;y<8;y++){let p=C.project(x,y),q=C.pick(...p);ok&&=q[0]===x&&q[1]===y}
check('64 cell centers roundtrip',ok);
check('Outside plots rejected', C.pick(...C.project(-1,0))===null&&C.pick(...C.project(8,7))===null)
check('All path edges are four-neighbor', [C.pathIn,C.pathSeat,C.pathOut,C.pathNoCup].every(p=>p.slice(1).every((a,i)=>Math.abs(a[0]-p[i][0])+Math.abs(a[1]-p[i][1])===1)));
let collision=new Set(['2,3','3,3','4,5']);let allPaths=[C.pathIn,C.pathSeat,C.pathOut,C.pathNoCup];check('Path avoids cart and second stool',allPaths.every(p=>p.every(a=>!collision.has(a.join(',')))));
check('Seat is terminal waypoint only',C.pathSeat.at(-1).join(',')==='2,5'&&C.pathOut[0].join(',')==='2,5');
let denied=true,valid=true,coords=true,frames=new Set();
for(let confirm of [true,false])for(let r of [true,false])for(let i=0;i<=1480;i++){
 let t=i/100,s=C.cycle(t,confirm,r),f=C.selectFrame(s,t,confirm,r);
 valid&&=!!m.frames[f]&&m.frames[f].page==='world';coords&&=s.x>=0&&s.x<=7&&s.y>=0&&s.y<=7;
 if(!confirm)denied&&=!['receive','carry','seated'].includes(s.pose)&&!['world.npc.action.receive','world.npc.action.carry','world.npc.action.seated'].includes(f);
 frames.add(f);
}
check('5924 sampled states resolve active world frames',valid,frames.size);
check('5924 sampled positions stay inside grid',coords);
check('No receive/carry/seated for unconfirmed',denied);
check('Direct unconfirmed request guarded',C.selectFrame({pose:'carry',dir:'dr'},0,false,false)==='world.npc.idle.dr');
check('Confirmed phases correct',[1,3.8,4.8,6.1,8.5,11.4].map(t=>C.cycle(t,true,false).pose).join() === 'walk,idle,receive,carry,seated,carry');
check('Reduced motion fixed pose between milestones',JSON.stringify(C.cycle(1,true,true))===JSON.stringify(C.cycle(2.9,true,true))&&C.selectFrame({pose:'walk',dir:'dr'},.5,true,true)==='world.npc.idle.dr');
check('Only DR walk cycles, others fallback',C.dirs.slice(1).every(dir=>C.selectFrame({pose:'walk',dir},.5,true,false)==='world.npc.idle.'+dir)&&new Set([0,.2,.4,.55].map(t=>C.selectFrame({pose:'walk',dir:'dr'},t,true,false))).size===4);
const a=m.frames['world.npc.action.seated'],b=m.frames['world.stool.a'],p=C.project(2,5),z=C.seatPosition(b,a,p);
let e=[z[0]+(a.marksPx.hipSeat[0]-a.anchorPx[0])/2-p[0]-(b.marksPx.seat[0]-b.anchorPx[0])/2,z[1]+(a.marksPx.hipSeat[1]-a.anchorPx[1])/2-p[1]-(b.marksPx.seat[1]-b.anchorPx[1])/2];
check('Seat registration marks mathematically align',Math.hypot(...e)<1e-6,e);
check('Stable depth tie and stool before seated actor',C.order([{frame:'actor',depth:7.01},{frame:'stool',depth:7}])[0].frame==='stool');
check('Only approved cart A in scene',m.scene.cart.frame==='world.cart.a'&&m.scene.cart.cells.length===2);
let o={scope:'Node pure-function math and animation sample tests; not browser/renderer/device',checks};fs.writeFileSync(path.join(__dirname,'scene_qa.json'),JSON.stringify(o,null,2)+'\n');console.log('Scene:',checks.filter(c=>c.status==='PASS').length+'/'+checks.length,'PASS');if(checks.some(c=>c.status==='FAIL'))process.exit(1);
