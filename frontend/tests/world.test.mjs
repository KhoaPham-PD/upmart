import {test} from 'node:test';
import assert from 'node:assert/strict';
import {camera,project,unproject,screenPoint,worldPoint} from '../src/world/camera.js';
import {ambientActors,expectedPopulation,confirmedLiveSale,TRACKS,STALLS} from '../src/world/ambient.js';
import {decor} from '../src/world/scene.js';
import {core} from '../src/game/domain.js';

test('full screen camera preserves projection and accurate input at 4 desktop/mobile viewport sizes, panels and grid cells',()=>{
 for(const [width,height] of [[1440,900],[1280,720],[390,844],[430,932]])for(const panel of [null,'build']){
  const c=camera(width,height,{panel,panelWidth:374,panelHeight:height*.4+88});
  assert(c.scale>0);
  for(let x=0;x<8;x++)for(let y=0;y<8;y++){
   const q=screenPoint(...project(x,y),c);
   assert(q[0]>=0&&q[0]<=width&&q[1]>=0&&q[1]<=height);
   assert.deepEqual(unproject(...worldPoint(q[0]+12,q[1]+6,{left:12,top:6,width,height},c)),[x,y]);
  }
 }
});
test('normal world crowd matches 19 desktop / 15 mobile, unique ids, 5 keepers and 1 original customer supplied separately',()=>{
 for(const mobile of [false,true])for(let t=0;t<120;t+=.37){const a=ambientActors({mobile,time:t});assert.equal(a.length+1,expectedPopulation(mobile));assert.equal(new Set(a.map(x=>x.visualId)).size,a.length);assert.equal(a.filter(x=>x.role.endsWith('keeper')||x.role==='vendor').length,5);assert(a.filter(x=>x.role==='visitor').length===4)}
});
test('crowd roots remain inside normal viewport with safe horizontal margin over 120s',()=>{
 for(const [width,height] of [[1440,900],[1280,720],[390,844],[430,932]]){const c=camera(width,height);
 for(let t=0;t<120;t+=.2){const a=ambientActors({mobile:c.mobile,time:t});const visible=a.filter(p=>{const [x,y]=screenPoint(...project(...p.at),c);return x>=10&&x<=width-10&&y>=0&&y<=height}).length+1;
 assert(visible>=(c.mobile?14:18)&&visible<=(c.mobile?16:20),JSON.stringify({width,height,t,visible}));}}
});
test('ambient routes do not enter plot, walk poses move only along continuous segments',()=>{
 for(const t of TRACKS)for(const [x,y] of t.points)assert(x<-.5||x>7.5||y<-.5||y>7.5);
 for(let time=0;time<120;time+=.1)for(const a of ambientActors({time})){if(a.role==='pedestrian'||a.role==='visitor'){assert(a.at[0]<-.5||a.at[0]>7.5||a.at[1]<-.5||a.at[1]>7.5);if(a.kind==='walk'){assert(a.distance>=0&&a.distance<=a.segmentDistance+1e-6)}}}
});
test('visual crowd isolated from approved domain and gateway; no money, inventory, plot mutation',()=>{
 const s=core.view(core.starter(0),0),before=JSON.stringify(s);for(let t=0;t<300;t+=.08)ambientActors({time:t,keeperAt:[4,3]});assert.equal(JSON.stringify(s),before);
});
test('visual confirmed sale only when new single-hour confirmed state has sales; no replay on stale, same, initial, reset or catch-up',()=>{
 const s={version:5,lastHour:10,sales:10};
 assert(confirmedLiveSale(s,{version:6,lastHour:11,sales:11}));
 for(const a of [s,{version:4,lastHour:11,sales:11},{version:6,lastHour:11,sales:10},{version:6,lastHour:34,sales:50},{version:0,lastHour:11,sales:0}])assert(!confirmedLiveSale(s,a));
 assert(!confirmedLiveSale(null,{version:6,lastHour:11,sales:11}));
});
test('stalls on public land; no ambient root enters a stall or decorative prop footprint',()=>{
 for(const s of STALLS)assert(s.at.some(q=>q<-.5||q>7.5));
 const distance=(a,b,p)=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy)));return Math.hypot(p[0]-a[0]-dx*t,p[1]-a[1]-dy*t)};
 for(const p of [...decor,...STALLS])for(const track of TRACKS)for(let i=1;i<track.points.length;i++)assert(distance(track.points[i-1],track.points[i],p.at)>.55,JSON.stringify({prop:p.id,at:p.at,track:track.id}));
});
