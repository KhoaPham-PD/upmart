// The approved seated source has a smaller head/torso than the standing atlas.
// Correct display scale only; source pixels and the hip-to-seat contact stay intact.
export const SEATED_SCALE=1.30;
export const npcFrameScale=(frame,id)=>(frame.drawScale??(.5*(frame.displayScale??1)))*(id==='world.npc.action.seated'?SEATED_SCALE:1);
export function seatedRoot(seat,frame,position,id){
 const ss=seat.drawScale??(.5*(seat.displayScale??1)),ns=npcFrameScale(frame,id);
 return position.map((p,i)=>p+(seat.marksPx.seat[i]-seat.anchorPx[i])*ss-(frame.marksPx.hipSeat[i]-frame.anchorPx[i])*ns);
}

// Carry atlas is front-only. Reuse the approved four directional idle sprites
// and existing walk rig, then attach the confirmed cup to the moving near hand.
export function customerFrame(pose,walk,gait){
 if(!pose)return null;
 if(pose.kind==='carry'||pose.kind==='hold'){
  const moving=pose.kind==='carry';
  return {...pose,id:'world.npc.idle.'+(pose.direction||'dr'),gait:moving,articulated:moving,carryOverlay:true};
 }
 return walk.select(pose,gait);
}
export function carriedCupAnchor(pose,frame,walk){
 const rig=walk.R[pose.direction||'dr'],arm=rig.arms[rig.near],points=arm.poly.filter(p=>p[1]>=arm.end-14);
 const x=points.reduce((n,p)=>n+p[0],0)/points.length,y=(arm.wrist+arm.end)/2;
 const joints=pose.articulated?walk.armJoints(pose,rig.near,npcFrameScale(frame,pose.id)).hand:[0,0];
 const sc=npcFrameScale(frame,pose.id);
 return [(x+joints[0]-frame.anchorPx[0])*sc,(y+joints[1]-frame.anchorPx[1])*sc];
}
