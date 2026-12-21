// World coordinates retain the original 64×32 half-tile projection.
export const project=(x,y)=>[640+(x-y)*64,180+(x+y)*32];
export const unproject=(x,y)=>{const a=(x-640)/64,b=(y-180)/32;return [Math.floor((a+b)/2+.5),Math.floor((b-a)/2+.5)]};
export function camera(width,height,{panel=null,panelWidth=0,panelHeight=0}={}){
 const mobile=width<=800;
 const safeWidth=Math.max(160,width-(!mobile&&panel?panelWidth:0));
 const safeHeight=Math.max(120,height-(mobile&&panel?panelHeight:0));
 const scale=Math.min(safeWidth/(mobile?1160:1940),safeHeight/(mobile&&panel?630:mobile?1300:1390));
 // A full-canvas camera; overlays only change the focal point when necessary.
 const cx=safeWidth/2,cy=mobile&&panel?Math.min(safeHeight*.57,safeHeight-30):height*.51;
 const focalY=mobile&&panel?340:380;
 return {width,height,mobile,scale,tx:cx-640*scale,ty:cy-focalY*scale};
}
export function worldPoint(clientX,clientY,rect,c){
 if(!c||!c.scale||rect.width<=0||rect.height<=0)return null;
 const x=(clientX-rect.left)*c.width/rect.width,y=(clientY-rect.top)*c.height/rect.height;
 if(x<0||y<0||x>c.width||y>c.height)return null;
 return [(x-c.tx)/c.scale,(y-c.ty)/c.scale];
}
export const screenPoint=(x,y,c)=>[x*c.scale+c.tx,y*c.scale+c.ty];
// Bounded exploration camera, in the existing projected world coordinate system.
export const PAN_LIMIT={x:1500,yMin:-870,yMax:1350};
export function boundedPan(x,y){return [Math.max(-PAN_LIMIT.x,Math.min(PAN_LIMIT.x,x)),Math.max(PAN_LIMIT.yMin,Math.min(PAN_LIMIT.yMax,y))]}
export function exploredCamera(width,height,options={},pan=[0,0]){
 const c=camera(width,height,options),[x,y]=boundedPan(...pan);return {...c,tx:c.tx-x*c.scale,ty:c.ty-y*c.scale}
}
