import {project,unproject} from './camera.js';
// Extra scenery is renderer-only. Reuse approved trees/benches/lights as-is.
const p=(id,x,y)=>({id,at:[x,y],depth:x+y});
const tree=(x,y)=>p('world.park.tree',x,y),planter=(x,y)=>p('world.park.planter',x,y),lamp=(x,y)=>p('world.park.lamp',x,y),bench=(x,y)=>p('world.park.bench',x,y);
export const decor=[
 // Keep tall props outside the busy paths and away from the five service counters.
 tree(-8.7,-6),tree(-5,-8),tree(-2,-8),tree(2,-8),tree(7,-6),tree(10,-3),
 tree(-8.4,2),tree(-8.2,7),tree(-4,11),tree(0,14),tree(4,15),tree(9,15),tree(15.6,11),tree(15.6,4),tree(15,-4),
 tree(-10,-10),tree(-9,-12),tree(-12,-7),tree(17,18),tree(16,14),tree(19,16),
 // Quiet landscaped outer park, beyond the active market paths.
 tree(25,4),tree(26,8),tree(29,4),tree(25,17),tree(29,13),tree(29,18),tree(25,-5),tree(20,-10),
 tree(-18,8),tree(-18,12),tree(-19,-8),tree(-13,-17),tree(-7,-19),tree(4,-20),tree(13,-19),
 planter(25,5),planter(28,11),planter(25,16),planter(-18,10),planter(-13,-16),planter(13,-18),
 bench(24,5),bench(28,15),bench(-17,10),bench(12,-18),
 planter(-4,-.8),planter(-.5,-2.9),planter(6.5,-4.3),planter(-4.1,4.5),
 planter(1.5,8.15),planter(6.8,8.35),planter(8.2,8.4),planter(11.6,10.5),
 planter(-5,-7.2),planter(-4.1,-7.2),planter(-4,-6.3),planter(9.3,14.1),planter(10.2,14.1),
 lamp(-4.0,-1.7),lamp(5.2,-4.2),lamp(-2.8,8.3),lamp(7.8,11.7),lamp(11.3,3.5),
 bench(-4,5.7),bench(6.9,-4.2),bench(6.4,11.4),bench(10.8,2.4),bench(-4.6,-6.4),
];
// Render real terrain all the way to the exploration camera bounds. Future public
// paved pads are decorative only; ownership/build commands still check the 8×8 plot.
export const PUBLIC_PADS=[{x:-13,y:9,w:4,h:3},{x:-5,y:-14,w:3,h:3},{x:18,y:-5,w:4,h:4},{x:7,y:18,w:4,h:4},{x:25,y:0,w:4,h:3},{x:25,y:12,w:3,h:3}];
export function terrainAt(x,y){
 if(x>=0&&x<8&&y>=0&&y<8)return 'private';
 if(PUBLIC_PADS.some(p=>x>=p.x&&x<p.x+p.w&&y>=p.y&&y<p.y+p.h))return 'pad';
 if((x===-7||x===-6||x===13||x===14)&&y>=-16&&y<=24)return 'road';
 if((x>=23&&x<=24&&y>=0&&y<=14)||(y>=0&&y<=1&&x>=15&&x<=24)||(y>=12&&y<=13&&x>=23&&x<=24)||(y>=8&&y<=9&&x>=-13&&x<=-4)||(x>=-5&&x<=-4&&y>=-11&&y<=-6)||(x>=18&&x<=19&&y>=-1&&y<=7)||(x>=9&&x<=10&&y>=12&&y<=17)||x>=-5&&x<=11&&y>=-5&&y<=11 || (x>=-2&&x<=2&&y>=-20&&y<=28)||(y>=7&&y<=10&&x>=-22&&x<=28) || (x>=-15&&x<=-5&&y>=-6&&y<=6) || (x>=0&&x<=13&&y>=-14&&y<=-5) || (x>=15&&x<=23&&y>=7&&y<=15) || (x>=10&&x<=16&&y>=-3&&y<=12))return 'paved';
 return 'grass';
}
export function terrainBounds(c){
 const x0=-c.tx/c.scale,y0=-c.ty/c.scale,w=c.width/c.scale,h=c.height/c.scale;
 const points=[[x0-64,y0-32],[x0+w+64,y0-32],[x0-64,y0+h+32],[x0+w+64,y0+h+32]].map(v=>unproject(...v));
 return {x0,y0,w,h,minX:Math.min(...points.map(p=>p[0]))-1,maxX:Math.max(...points.map(p=>p[0]))+1,minY:Math.min(...points.map(p=>p[1]))-1,maxY:Math.max(...points.map(p=>p[1]))+1};
}
const noise=(x,y)=>{let f=Math.sin(x*27.13+y*91.7)*43758.5453;return f-Math.floor(f)};
let grassCanvas=null;
function grassFill(ctx){
 // High-frequency, deterministic blade marks. No enlarged raster crop or blur.
 if(!grassCanvas&&typeof document.createElement==='function'){
  const tex=document.createElement('canvas');tex.width=256;tex.height=256;
  const g=tex.getContext('2d');if(!g)return '#86a35b';
  g.fillStyle='#89a95f';g.fillRect(0,0,256,256);
  const shades=['#6e924c','#789c51','#97b76a','#a1bc73','#668b4b'];
  // Tileable brush marks. Use seeded coordinates and wrap at edges.
  for(let i=0;i<2800;i++){
   const x=noise(i,13)*256,y=noise(23,i)*256,l=1.6+noise(i,8)*3.7,dx=(noise(i,6)-.5)*3;
   g.strokeStyle=shades[i%shades.length];g.lineWidth=.75+noise(i,4)*.7;g.globalAlpha=.40+noise(i,5)*.35;
   for(const ox of [-256,0,256])for(const oy of [-256,0,256]){
    if(x+ox<-7||x+ox>263||y+oy<-7||y+oy>263)continue;
    g.beginPath();g.moveTo(x+ox,y+oy);g.lineTo(x+ox+dx,y+oy-l);g.stroke();
   }
  }
  g.globalAlpha=1;grassCanvas=tex;
 }
 return grassCanvas?(ctx.createPattern(grassCanvas,'repeat')||'#86a35b'):'#86a35b';
}
function diamond(ctx,a,b){ctx.beginPath();ctx.moveTo(a,b-32);ctx.lineTo(a+64,b);ctx.lineTo(a,b+32);ctx.lineTo(a-64,b);ctx.closePath()}
function curb(ctx,a,b,x,y,type){
 // Side coordinates in the same isometric projection. Edge treatment is only
 // where lawn meets pavement or an unowned pad; never inside a walking lane.
 const edges=[[[1,0],[0,32],[64,0]],[[0,1],[-64,0],[0,32]],[[-1,0],[0,-32],[-64,0]],[[0,-1],[64,0],[0,-32]]];
 for(const [d,v,w] of edges){const other=terrainAt(x+d[0],y+d[1]);if(type==='pad'?other==='pad':other!=='grass')continue;ctx.beginPath();ctx.moveTo(a+v[0],b+v[1]);ctx.lineTo(a+w[0],b+w[1]);ctx.strokeStyle=type==='pad'?'#ae8e63':'#b0ad88';ctx.lineWidth=2.5;ctx.stroke()}
}
function turfAccent(ctx,a,b,x,y){
 // Sparse clover and grass clumps are drawn in world units, not a blur layer.
 if(noise(x,y)<.83)return;
 const u=(noise(x+13,y)-.5)*54,v=(noise(x,y+29)-.5)*24;const px=a+u,py=b+v;
 ctx.save();ctx.strokeStyle='#597d46';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(px-4,py);ctx.lineTo(px-7,py-6);ctx.moveTo(px,py);ctx.lineTo(px+1,py-8);ctx.moveTo(px+4,py);ctx.lineTo(px+8,py-4);ctx.stroke();
 if(noise(x+87,y)>.57){ctx.fillStyle='#e8e7b0';for(let j=0;j<3;j++){ctx.beginPath();ctx.arc(px-5+j*4,py-4-noise(j,x)*5,1.7,0,Math.PI*2);ctx.fill()}}
 ctx.restore();
}
export function drawGround(ctx,park,c){
 const {x0,y0,w,h,minX,maxX,minY,maxY}=terrainBounds(c);
 const grass=grassFill(ctx);ctx.fillStyle=grass;ctx.fillRect(x0,y0,w,h);
 for(let x=minX;x<=maxX;x++)for(let y=minY;y<=maxY;y++){
  const [a,b]=project(x,y);if(a+65<x0||a-65>x0+w||b+35<y0||b-35>y0+h)continue;
  const n=noise(x,y),kind=terrainAt(x,y);
  if(kind==='grass'){
   // Tiny hue variation, plus sharp, sparse blades; no visible checkerboard.
   if(n>.55){diamond(ctx,a,b);ctx.fillStyle=n>.8?'#9dc3750b':'#41663309';ctx.fill()}
   turfAccent(ctx,a,b,x,y);continue;
  }
  const color=kind==='road'?['#747870','#777a71','#797c74'][Math.floor(n*3)]:kind==='pad'?['#d8c5a6','#d4bfa0','#d2bc9b'][Math.floor(n*3)]:['#c3baa8','#c7bfad','#c4bcaa','#c0b9a8','#c6bdac'][Math.floor(n*5)];
  diamond(ctx,a,b);ctx.fillStyle=color;ctx.fill();
  if(kind!=='road'){ctx.strokeStyle=kind==='pad'?'#bba487a0':'#a7a29180';ctx.lineWidth=.7;ctx.stroke();curb(ctx,a,b,x,y,kind)}
 }
 ctx.save();ctx.lineWidth=3;ctx.strokeStyle='#e9e4cc9c';
 for(const x of [-6.5,13.5]){ctx.setLineDash([18,28]);ctx.beginPath();ctx.moveTo(...project(x,-16));ctx.lineTo(...project(x,24));ctx.stroke()}
 ctx.restore();
 // Preserve the approved original plot and its position.
 ctx.save();ctx.beginPath();[[-.5,-.5],[7.5,-.5],[7.5,7.5],[-.5,7.5]].forEach((p,i)=>{const q=project(...p);i?ctx.lineTo(...q):ctx.moveTo(...q)});ctx.closePath();ctx.clip();ctx.drawImage(park,0,0,1280,800);ctx.restore();
}
