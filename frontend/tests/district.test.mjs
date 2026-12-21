import {test} from 'node:test';
import assert from 'node:assert/strict';
import {ALL_STALLS,expandedActors,visitorAt} from '../src/world/ambient.js';
import {boundedPan,exploredCamera,project,screenPoint,worldPoint,unproject} from '../src/world/camera.js';
import {core} from '../src/game/domain.js';
test('expanded scene population and public stalls remain distinct and outside private plot',()=>{
 assert.equal(ALL_STALLS.length,9);assert.equal(ALL_STALLS.filter(s=>s.shop).length,0);
 for(const mobile of [false,true])for(let t=0;t<70;t+=.2){const a=expandedActors({mobile,time:t});assert.equal(a.length,mobile?30:36);assert.equal(new Set(a.map(v=>v.visualId)).size,a.length);assert.equal(a.filter(x=>x.role==='vendor').length,9);assert.equal(a.filter(x=>x.role==='visitor').length,9);for(const v of a.filter(v=>v.role!=='player-keeper'))assert(v.at.some(q=>q<-.5||q>7.5),JSON.stringify(v))}
});
test('service cycle orders, waits, receives, carries and returns; public activity cannot mutate economy',()=>{
 const phases=['approach','order','wait','receive','depart','return'],s=core.starter(0),before=JSON.stringify(s);
 for(const shop of ALL_STALLS){const points=[.6,2.6,4.2,6.4,8,11.8].map(t=>visitorAt(shop,t,1));assert.deepEqual(points.map(p=>p.phase),phases);assert.equal(points[2].product,false);assert.equal(points[3].product,true);assert.equal(points[4].product,true);assert.deepEqual(points[1].at,points[2].at);assert.deepEqual(points[2].at,points[3].at);for(let t=0;t<30;t+=.07)expandedActors({time:t})}
 assert.equal(JSON.stringify(s),before);
});
test('exploration camera has bounded panning and preserves the exact grid inverse',()=>{
 assert.deepEqual(boundedPan(9999,-9999),[1500,-870]);assert.deepEqual(boundedPan(-9999,9999),[-1500,1350]);
 for(const [w,h] of [[1440,900],[390,844]])for(const pan of [[100,100],[-100,-100],[0,0]]){const c=exploredCamera(w,h,{},pan),p=screenPoint(...project(3,3),c);assert.deepEqual(unproject(...worldPoint(...p,{left:0,top:0,width:w,height:h},c)),[3,3])}
});
