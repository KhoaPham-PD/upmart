/* Independent, read-only visual math; no store, no backend, no economic mutations. */
(function(root){
 const W=1280,H=800,OX=640,OY=180,TW=128,TH=64;
 const dirs=['dr','dl','ul','ur'];
 const pathIn=[[0,0],[1,0],[1,1],[1,2],[1,3]], pathSeat=[[1,3],[1,4],[1,5],[2,5]], pathOut=[...pathSeat].reverse().concat(pathIn.slice(0,-1).reverse()),pathNoCup=[...pathIn].reverse();
 const starts=[0,3.4,4.3,5.4,7.8,10.4,14.8];
 function project(x,y){return [OX+(x-y)*TW/2,OY+(x+y)*TH/2]}
 function unproject(sx,sy){let a=(sx-OX)/(TW/2),b=(sy-OY)/(TH/2);return [(a+b)/2,(b-a)/2]}
 function pick(sx,sy){const [x,y]=unproject(sx,sy).map(v=>Math.floor(v+.5));return x>=0&&x<8&&y>=0&&y<8?[x,y]:null}
 function interp(path,u){const f=Math.max(0,Math.min(1,u))*(path.length-1),i=Math.min(path.length-2,Math.floor(f)),t=f-i;let a=path[i],b=path[i+1];return {x:a[0]+(b[0]-a[0])*t,y:a[1]+(b[1]-a[1])*t,dir:b[0]>a[0]?'dr':b[1]>a[1]?'dl':b[0]<a[0]?'ul':'ur'}}
 const fixed=(x,y,pose,dir='dr')=>({x,y,pose,dir});
 function cycle(t,confirmed=true,reduce=false){
  t=Math.max(0,Math.min(14.8,t)); if(reduce)t=starts.filter(x=>x<=t).pop();
  if(t<3.4)return {...interp(pathIn,t/3.4),pose:'walk'};
  if(t<4.3)return fixed(1,3,'idle');
  if(!confirmed){
   if(t<5.4)return fixed(1,3,'idle');
   return {...interp(pathNoCup,(t-5.4)/9.4),pose:'walk'};
  }
  if(t<5.4)return fixed(1,3,'receive');
  if(t<7.8)return {...interp(pathSeat,(t-5.4)/2.4),pose:'carry'};
  if(t<10.4)return fixed(2,5,'seated');
  return {...interp(pathOut,(t-10.4)/4.4),pose:'carry'};
 }
 function selectFrame(s,t,confirmed,reduce){
  const allowed=confirmed||!['receive','carry','seated'].includes(s.pose);
  if(!allowed)return 'world.npc.idle.'+s.dir;
  if(s.pose==='walk')return !reduce&&s.dir==='dr'?'world.npc.walk.dr.'+(Math.floor(t*6)%4):'world.npc.idle.'+s.dir;
  if(s.pose==='idle')return 'world.npc.idle.'+s.dir;
  // Baked cup, single direction only; no fabricated mirroring or claims of directional clip.
  return 'world.npc.action.'+s.pose;
 }
 function seatPosition(stool,actor,xy){const seat=stool.marksPx.seat,hip=actor.marksPx.hipSeat;
  const sc=stool.displayScale??1,ac=actor.displayScale??1;
  return [xy[0]+((seat[0]-stool.anchorPx[0])*sc-(hip[0]-actor.anchorPx[0])*ac)/2,xy[1]+((seat[1]-stool.anchorPx[1])*sc-(hip[1]-actor.anchorPx[1])*ac)/2];
 }
 function order(list){return [...list].sort((a,b)=>a.depth-b.depth||a.frame.localeCompare(b.frame))}
 const C={W,H,OX,OY,TW,TH,dirs,pathIn,pathSeat,pathOut,pathNoCup,project,unproject,pick,interp,cycle,selectFrame,seatPosition,order};
 if(typeof module!=='undefined')module.exports=C;else root.SceneCore=C;
})(typeof globalThis!=='undefined'?globalThis:this);
