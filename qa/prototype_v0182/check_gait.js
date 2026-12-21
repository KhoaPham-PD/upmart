'use strict';
const assert=require('node:assert/strict'),fs=require('fs'),path=require('path'),G=require('../../prototype/v0182/npc_gait'),M=require('../../prototype/v0182/motion'),C=require('../../prototype/v0182/core');
const R=path.resolve(__dirname,'../..'),A=JSON.parse(fs.readFileSync(path.join(R,'assets/technical_v015/manifest.v0.15.1.json'))),checks=[];
function check(name,f){try{f();checks.push({name,status:'PASS'})}catch(e){checks.push({name,status:'FAIL',detail:e.message});console.error(name,e)}}
const dirs=['dr','dl','ur','ul'],vectors={dr:[1,0],dl:[0,1],ur:[0,-1],ul:[-1,0]},project=(a)=>[64*(a[0]-a[1]),32*(a[0]+a[1])];
const read=(f)=>fs.readFileSync(path.join(R,f));
function art(f){return JSON.parse(read('design/'+f).toString().split('const ART=')[1].split(';</script>')[0].split(';\n')[0])}
const old=art('CA_PHE_NHO_PLAYABLE_v0.18.1.html'),candidate=art('CA_PHE_NHO_PLAYABLE_MOTION_REVIEW_v0.18.2.html');
check('No art changes: exact entire embedded ART payload, original packed atlas and park',()=>assert.deepEqual(candidate,old));
check('Economy domain and server byte-identical',()=>{for(const f of ['core.js','server.js'])assert.deepEqual(read('prototype/v0181/'+f),read('prototype/v0182/'+f))});
check('Only UI change outside renderer is isolated save key; no layout/visual control change',()=>{
 const a=read('prototype/v0181/index.template.html').toString(),b=read('prototype/v0182/index.template.html').toString();assert.equal(b,a.replace('v0.18.1 · NPC gốc v0.17 · Chưa phải art cuối','v0.18.2 · Motion candidate · NPC gốc v0.17 · Chờ duyệt'));
 let u=read('prototype/v0182/ui.js').toString(),v=read('prototype/v0181/ui.js').toString();
 assert.equal(u.slice(0,u.indexOf('// Preserve owner-approved')).replace('cafe-v0182-motion-review-v1','cafe-v018-lab-v1'),v.slice(0,v.indexOf('// Preserve owner-approved')));
});
check('All four heading routes use continuous root, frame remains discrete',()=>{for(const d of dirs){let p=M.plan([[2,2],[2+vectors[d][0],2+vectors[d][1]]],false,d);let n=M.sample(p,.123),v=M.sample(p,.126);assert(n.frame===v.frame);assert(n.distance<v.distance);assert.notDeepEqual(n.at,v.at);assert.equal(n.segmentDistance,1)}});
let max=0;check('Mathematical steady stance marker displacement < 1e-9 logical px; excludes endpoint blend/DR baked',()=>{for(const d of dirs)for(const leg of [0,1])for(let i=1;i<499;i++){const a=i/1000,b=a+.0002,f=G.foot(a,leg,d),g=G.foot(b,leg,d);if(f.stance&&g.stance){const v=G.V[d],drift=Math.hypot((b-a)*v[0]+g.x-f.x,(b-a)*v[1]+g.y-f.y);max=Math.max(max,drift)}}assert(max<1e-9)});
check('Moving DL/UR/UL plus carrying all headings use two leg patches, DR original frames',()=>{for(const d of dirs){for(let i=0;i<8;i++){const n=G.select({kind:'walk',direction:d,frame:i,distance:i/16});assert.equal(n.gait,d!=='dr');assert(A.frames[n.id]);let carry=G.select({kind:'carry',direction:d,frame:i});assert.equal(carry.id,'world.npc.action.carry');assert(carry.gait);}}});
check('Idle/turn/receive/hold/sit remain exact source frame and no deformation',()=>{for(const d of dirs)for(const k of ['idle','hold','receive','seated']){const n=G.select({kind:k,direction:d});assert(!n.gait);assert(A.frames[n.id])}});
check('Leg seam coords within source rectangles; source sole markers below hip',()=>{for(const [k,r] of Object.entries(G.RIG)){const [,,w,h]=A.frames[k].rect;assert(r.top>200);for(const [x,y] of [...r.seam,...r.feet])assert(x>=0&&x<=w&&y>=r.top&&y<=h)}});
check('Journey progresses as prior state machine including confirmed receive seat leave',()=>{let j=new M.Journey(C.paths(C.starter(0).layout)),ph=new Set();j.sale();for(let i=0;i<1600;i++){let n=j.advance(.025);ph.add(j.phase);assert(Number.isFinite(n.at[0])&&Number.isFinite(n.at[1]));assert(A.frames[G.select(n).id])}for(const s of ['arrival','receive','walk-seat','mount','seated','stand','dismount','leave','entry-wait'])assert(ph.has(s),s)});
check('Reduced motion and stop remain original still sprite',()=>{const n=G.select(M.pose('idle',[0,0],'dr'));assert.equal(n.id,'world.npc.idle.dr');assert(!n.gait)});
fs.writeFileSync(path.join(__dirname,'gait_qa.json'),JSON.stringify({scope:'Source/asset hashes, pure controller math & mapping, not physical foot contact or browser.',max_steady_stance_marker_drift:max,checks},null,2));console.log(checks.filter(c=>c.status==='PASS').length+'/'+checks.length, 'stance math',max);if(checks.some(c=>c.status==='FAIL'))process.exitCode=1
