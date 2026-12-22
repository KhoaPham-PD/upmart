import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {npcFrameScale,seatedRoot} from '../src/world/npcPresentation.js';
const {frames}=JSON.parse(fs.readFileSync(new URL('../src/legacy/art.json',import.meta.url))).manifest;
test('enlarged original seated pose keeps hip on the stool seat at every world position',()=>{
 const id='world.npc.action.seated',f=frames[id],seat=frames['world.stool.a'];
 assert(npcFrameScale(f,id)>npcFrameScale(frames['world.npc.idle.dr'],'world.npc.idle.dr'));
 for(const p of [[640,380],[0,0],[-127,820]]){
  const root=seatedRoot(seat,f,p,id);
  for(let i=0;i<2;i++)assert(Math.abs(root[i]+(f.marksPx.hipSeat[i]-f.anchorPx[i])*npcFrameScale(f,id)-(p[i]+(seat.marksPx.seat[i]-seat.anchorPx[i])*(seat.drawScale??.5*(seat.displayScale??1))))<1e-9);
 }
});
