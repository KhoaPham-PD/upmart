// The approved seated source has a smaller head/torso than the standing atlas.
// Correct display scale only; source pixels and the hip-to-seat contact stay intact.
export const SEATED_SCALE=1.30;
export const npcFrameScale=(frame,id)=>(frame.drawScale??(.5*(frame.displayScale??1)))*(id==='world.npc.action.seated'?SEATED_SCALE:1);
export function seatedRoot(seat,frame,position,id){
 const ss=seat.drawScale??(.5*(seat.displayScale??1)),ns=npcFrameScale(frame,id);
 return position.map((p,i)=>p+(seat.marksPx.seat[i]-seat.anchorPx[i])*ss-(frame.marksPx.hipSeat[i]-frame.anchorPx[i])*ns);
}
