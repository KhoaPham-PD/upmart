// Extracted from v0.20 renderer; original draw/NPC logic retained, lifecycle now instance-scoped.
import {core as C} from '../game/domain.js';
import {placementHint} from '../game/presentation.js';
import './motion.js';
import './npc_gait.js';
import './articulated_walk.js';
import {exploredCamera,boundedPan,project,unproject,worldPoint,screenPoint} from '../world/camera.js';
import {expandedActors,ALL_STALLS} from '../world/ambient.js';
import {npcFrameScale,seatedRoot,SEATED_SCALE,customerFrame,carriedCupAnchor} from '../world/npcPresentation.js';
import {pickPlacedItem,draggedCell} from '../world/itemDrag.js';
import {orderVisual,drawPublicProduct} from '../world/orderVisual.js';
import {confirmedOrders} from '../world/salesOrders.js';
import {PlayerTraffic} from '../world/playerTraffic.js';
import {DISTRICT_DECOR} from '../world/district.js';
import {drawGround,decor} from '../world/scene.js';
import {placeableSources,placeableFrame,drawPlaceable,drawCarryProduct} from '../world/placeableArt007K.js';
import {makeCandidateArt} from '../world/actorArt.js';
import artCandidate from '../world/artCandidate.json' with {type:'json'};
import marketArt from '../world/marketArt.json' with {type:'json'};
const allArt={...artCandidate,...marketArt};
export function createWorldRenderer(canvas,ART,{onCell=()=>{},onSelect=()=>{},onDragCancel=()=>{},onDrop=()=>{},onError=()=>{},onAnchors=()=>{}}={}){
const M=ART.manifest,ctx=canvas.getContext('2d');
const CafeMotion=globalThis.CafeMotion,OriginalGait=globalThis.OriginalGait,ArticulatedWalk=globalThis.ArticulatedWalk;
let state=null,active=null,ghost=null,busy=false,images={},traffic=null,lastMotionTime=null,layoutKey=null,visualOrders=[],raf=0,sceneReady=false,disposed=false,ghostValidation=null,placeholderCount=0;
let pan=[0,0],drag=null,suppressClick=false;
let viewport=null,groundCache=null,groundView=null,ambientTime=0,previousFrame=null,artwork=null,keeperCache=null,stats={visible:0,total:0,mobile:false};
const resizeObserver=typeof ResizeObserver==='function'?new ResizeObserver(()=>{groundCache=null;invalidateScene()}):null;
resizeObserver?.observe(canvas);
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');let reduce=motionPreference.matches;
function validGhost(){if(!state||!ghost)return '';const key=JSON.stringify(ghost);if(ghostValidation?.state===state&&ghostValidation.key===key)return ghostValidation.error;const error=placementHint(state,ghost)||'';ghostValidation={state,key,error};return error}
function diamond(x,y){const [a,b]=project(x,y);ctx.beginPath();ctx.moveTo(a,b-32);ctx.lineTo(a+64,b);ctx.lineTo(a,b+32);ctx.lineTo(a-64,b);ctx.closePath()}
function sprite(id,x,y,alpha=1){const f=M.frames[id];if(!f||!images[f.page])return;const [a,b,w,h]=f.rect,anchor=f.anchorPx,scale=npcFrameScale(f,id);ctx.save();ctx.globalAlpha*=alpha;ctx.drawImage(images[f.page],a,b,w,h,x-anchor[0]*scale,y-anchor[1]*scale,w*scale,h*scale);ctx.restore()}
function placeholder(o,p){placeholderCount++;ctx.save();ctx.fillStyle='#cfaa71';ctx.strokeStyle='#8b6840';ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(p[0]-47,p[1]-58,94,49,8);ctx.fill();ctx.stroke();ctx.fillStyle='#382c21';ctx.font='bold 13px system-ui';ctx.textAlign='center';ctx.fillText(C.CATALOG[o.sku].name,p[0],p[1]-36,90);ctx.font='11px system-ui';ctx.fillText('Mẫu tạm',p[0],p[1]-19);ctx.restore()}
function center(o){let a=C.cells(o);return [a.reduce((s,v)=>s+v[0],0)/a.length,a.reduce((s,v)=>s+v[1],0)/a.length]}
function visualFrame(o){return o.sku==='cart'&&o.r===0?'world.cart.a':o.sku==='stool'?'world.stool.a':null}
// Preserve owner-approved NPC artwork. Controller poses are independent of art.
function restoreNpcFrame(n){return customerFrame(n,ArticulatedWalk,OriginalGait)}
function customers(t,layout,mobile,stock){
 try{
  const key=JSON.stringify(layout.filter(o=>o.x!==null))+':'+mobile;
  if(key!==layoutKey||!traffic){if(traffic)traffic.reconfigure(layout);else traffic=new PlayerTraffic(layout,C,CafeMotion,mobile);layoutKey=key;lastMotionTime=t}
  if(visualOrders.length){traffic.addOrders(visualOrders);visualOrders=[]}
  const dt=lastMotionTime===null?0:Math.max(0,(t-lastMotionTime)/1000);lastMotionTime=t;
  const raw=reduce?traffic.poses(stock):traffic.tick(dt,stock);
  return raw.map(a=>{
   if(a.variant!=='original'){
    const kind=a.kind==='receive'?'visit':a.kind==='carry'?'walk':a.kind==='seated'?'hold':a.kind;
    return {...a,id:undefined,kind};
   }
   const {variant,...pose}=a;let n=restoreNpcFrame(pose);
   if(n?.seatItem){const o=n.seatItem;n={...n,xy:seatedRoot(M.frames['world.stool.a'],M.frames[n.id],project(o.x,o.y),n.id)}}
   return n;
  }).filter(Boolean);
 }catch(e){console.error(e);return []}
}

function viewportForFrame(){
 const r=canvas.getBoundingClientRect(),w=Math.max(1,r.width),h=Math.max(1,r.height),dpr=Math.min(2,Math.max(1,globalThis.devicePixelRatio||1));
 if(drag?.item&&drag.viewport.width===w&&drag.viewport.height===h)return drag.viewport;
 const panel=active&&typeof document.querySelector==='function'?document.querySelector('#panel'):null;
 const pr=panel?.getBoundingClientRect();
 const next=exploredCamera(w,h,{panel:active==='shop'?null:active,panelWidth:pr?pr.width+24:0,panelHeight:pr?pr.height+88:0},pan);
 const changed=!viewport||Object.keys(next).some(k=>next[k]!==viewport[k])||viewport.dpr!==dpr;
 if(changed){if(!viewport||viewport.width!==w||viewport.height!==h||viewport.dpr!==dpr){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)}viewport={...next,dpr}}
 return viewport;
}
function transform(target,c){target.setTransform(c.scale*c.dpr,0,0,c.scale*c.dpr,c.tx*c.dpr,c.ty*c.dpr)}
function draw(t){if(!state||!images.world||!artwork)return;
 const c=viewportForFrame();placeholderCount=0;const renderedPlaceables=new Set();
 if(!reduce&&previousFrame!==null)ambientTime+=Math.min(.12,Math.max(0,(t-previousFrame)/1000));
 previousFrame=t;
 ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,canvas.width,canvas.height);
 const margin=128;
 if(groundView&&(groundView.scale!==c.scale||groundView.dpr!==c.dpr||groundView.width!==c.width||groundView.height!==c.height||Math.abs(c.tx-groundView.tx)>margin||Math.abs(c.ty-groundView.ty)>margin))groundCache=null;
 if(!groundCache&&typeof document.createElement==='function'){
  groundCache=document.createElement('canvas');groundCache.width=Math.round((c.width+margin*2)*c.dpr);groundCache.height=Math.round((c.height+margin*2)*c.dpr);
  groundView={...c};const gc={...c,width:c.width+margin*2,height:c.height+margin*2,tx:c.tx+margin,ty:c.ty+margin};
  const g=groundCache.getContext('2d');transform(g,gc);drawGround(g,images.park,gc);
 }
 if(groundCache){ctx.drawImage(groundCache,Math.round((c.tx-groundView.tx-margin)*c.dpr),Math.round((c.ty-groundView.ty-margin)*c.dpr))}else{transform(ctx,c);drawGround(ctx,images.park,c)}
 transform(ctx,c);
 ctx.save();ctx.strokeStyle='#f9f7e0';ctx.lineWidth=2;ctx.beginPath();let corners=[[-.5,-.5],[7.5,-.5],[7.5,7.5],[-.5,7.5]];corners.forEach(([x,y],i)=>{let p=project(x,y);if(i===0)ctx.moveTo(...p);else ctx.lineTo(...p)});ctx.closePath();ctx.stroke();ctx.restore();
 for(const o of state.layout){if(o.x===null||!C.CATALOG[o.sku].floor)continue;const p=project(...center(o));if(drawPlaceable(ctx,images,o,...p,(active==='build'&&ghost?.id===o.id) ? .25 : 1))renderedPlaceables.add(o.sku)}
 if(ghost&&C.CATALOG[ghost.sku]?.floor){try{drawPlaceable(ctx,images,ghost,...project(...center(ghost)),.63)}catch{}}
 if(active==='build'){for(let x=0;x<8;x++)for(let y=0;y<8;y++){diamond(x,y);ctx.strokeStyle='#66795c66';ctx.lineWidth=1;ctx.stroke()}}
 const items=[]; // Public landscaping is rearranged; source atlas and plot objects remain unchanged.
 items.push(...decor,...DISTRICT_DECOR,...ALL_STALLS.map(s=>({stall:s.id,at:s.at,depth:s.at[0]+s.at[1]+.03})));
 for(const o of state.layout){if(o.x===null)continue;let at=center(o),cat=C.CATALOG[o.sku];if(cat.floor)continue;items.push({id:visualFrame(o),o,at,depth:at[0]+at[1]+.05})}
 const lk=JSON.stringify(state.layout);
 if(keeperCache?.key!==lk){
 const cart=state.layout.find(o=>o.sku==='cart'&&o.x!==null);
 const cells=cart?C.cells(cart):[[2,3]],occupied=new Set(state.layout.filter(o=>o.x!==null&&!C.CATALOG[o.sku].floor).flatMap(C.cells).map(p=>p.join(',')));
 const route=new Set(C.paths(state.layout).route.map(p=>p.join(',')));
 const candidates=cells.flatMap(([x,y])=>[[x,y-1],[x-1,y],[x+1,y],[x,y+1]]).filter(p=>p.every(q=>q>=0&&q<8)&&!occupied.has(p.join(','))&&!route.has(p.join(',')));
 const cc=cart?center(cart):[2,3];candidates.sort((a,b)=>{const score=p=>(p[0]-cc[0])-(p[1]-cc[1])+.15*((p[0]+p[1])-(cc[0]+cc[1]));return score(b)-score(a)});
 keeperCache={key:lk,at:candidates[0]||[cells[0][0],cells[0][1]-.75]};
 }
 const kp=keeperCache.at;
 const actors=expandedActors({mobile:c.mobile,time:reduce?0:ambientTime,keeperAt:[kp[0]-.08,kp[1]-.1]});
 const patrons=customers(t,state.layout,c.mobile,state.inventory.coffee>0);
 const seller=traffic?.seller()??{phase:'idle',gesture:0};
 if(!reduce){actors[0].kind=seller.phase==='idle'?'idle':'service';actors[0].gesture=seller.gesture;actors[0].sellerPhase=seller.phase;actors[0].nod=seller.nod??0;actors[0].handoffProduct=patrons.find(n=>n.phase==='receive')?.order?.product??null}
 items.push(...actors,...patrons);
 // Semantic DOM markers track camera; position above the actual placed service object.
 const business=['shop','kiosk','cart'].map(sku=>state.layout.find(o=>o.sku===sku&&o.x!==null)).find(Boolean);
 const businessRoot=business?project(...center(business)):null;
 const anchor=(p,lift)=>p?screenPoint(p[0],p[1]-lift,c):null;
 const ordering=patrons.find(n=>n.order&&['order','wait'].includes(n.phase));
 const orderPoint=ordering?anchor(project(...ordering.at),180):null;
 onAnchors({order:ordering?{...ordering.order,at:orderPoint}:null,seller:seller.phase,serviceId:ordering?.visualId??patrons.find(n=>n.phase==='receive')?.visualId??null,cash:anchor(businessRoot,business?.sku==='cart'?204:(placeableFrame(business?.sku,business?.r)?.anchorY??190)+16),store:null,width:c.width,height:c.height});

 items.sort((a,b)=>a.depth-b.depth);
 let visible=0;const population=[];
 function cue(it,p){
  if(it.carryOverlay&&it.product&&it.order){const h=carriedCupAnchor(it,M.frames[it.id],ArticulatedWalk);drawCarryProduct(ctx,images,it.order.product,p[0]+h[0],p[1]+h[1],18)}
  if(it.role==='player-keeper'&&it.handoffProduct)drawCarryProduct(ctx,images,it.handoffProduct,p[0]-13,p[1]-77,23);
  if(it.product&&it.role==='customer'&&it.variant!==undefined&&it.order){
   const left=it.direction==='dl'||it.direction==='ul';drawCarryProduct(ctx,images,it.order.product,p[0]+(left?-13:13),p[1]-77,25);
  }
  if(it.product&&it.variant!==undefined&&it.role!=='customer'){const left=it.direction==='dl'||it.direction==='ul';ctx.save();ctx.translate(p[0]+(left?-13:13),p[1]-77);
   ctx.fillStyle='#a47947';ctx.strokeStyle='#785631';ctx.lineWidth=1.1;ctx.beginPath();ctx.roundRect(-7,-10,14,17,3);ctx.fill();ctx.stroke();ctx.fillStyle='#fff1cf';ctx.fillRect(-5,-9,10,4);ctx.restore()}
  const order=orderVisual(it);
  if(order&&it.role!=='customer'){
   const y=p[1]-174;ctx.save();ctx.translate(p[0],y);ctx.scale(1/c.scale,1/c.scale);ctx.fillStyle='#fff9e9';ctx.strokeStyle='#b6a887';ctx.lineWidth=1.2;ctx.beginPath();ctx.roundRect(-27,-52,54,48,12);ctx.fill();ctx.stroke();ctx.translate(0,-28);drawPublicProduct(ctx,order.product);ctx.restore();return;
  }
  if(it.role==='customer'&&['order','wait','queue'].includes(it.phase))return;
  if(['receive','unavailable'].includes(it.phase)){
   const y=p[1]-174;ctx.save();ctx.fillStyle=it.phase==='receive'?'#dff2d5':'#fff9e9';ctx.strokeStyle='#b6a887';ctx.lineWidth=1.5;ctx.beginPath();ctx.roundRect(p[0]-22,y-13,44,26,13);ctx.fill();ctx.stroke();ctx.font='bold 17px system-ui';ctx.fillStyle=it.phase==='receive'?'#3c7950':'#82673e';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(it.phase==='receive'?'✓':'×',p[0],y);ctx.restore()
  }
 }

 for(const it of items){
  const p=it.xy||project(...it.at),sx=p[0]*c.scale+c.tx,sy=p[1]*c.scale+c.ty;
  // Whole silhouette cull with a margin for tall park props.
  if(sx<-320*c.scale||sx>c.width+320*c.scale||sy<-24*c.scale||sy>c.height+280*c.scale)continue;
  if(it.visualId){population.push({id:it.visualId,role:it.role,variant:it.variant??'original',x:sx,y:sy,at:it.at,direction:it.direction,kind:it.kind,frame:it.id??null,carryOverlay:!!it.carryOverlay,phase:it.phase});
    if(sx>=0&&sx<=c.width&&sy>=0&&sy<=c.height)visible++;
  }
  if(it.stall){artwork.stall(ctx,it.stall,...p);continue}
  if(it.variant!==undefined){artwork.draw(ctx,it,...p);cue(it,p);continue}
  const selected=active==='build'&&!!ghost&&ghost.id!==null&&ghost.id===it.o?.id;if(selected){ctx.save();ctx.globalAlpha=.25}
  if(it.id){
   const drinking=!reduce&&it.phase==='sit'&&it.seatItem;
   if(drinking){const frame=M.frames[it.id],sc=npcFrameScale(frame,it.id),hip=frame.marksPx.hipSeat,hx=p[0]+(hip[0]-frame.anchorPx[0])*sc,hy=p[1]+(hip[1]-frame.anchorPx[1])*sc;ctx.save();ctx.translate(hx,hy);ctx.rotate(((it.drink??.5)-.5)*.012);ctx.translate(-hx,-hy)}
   if(it.o)renderedPlaceables.add(it.o.sku);
   if(!it.gait||!(it.articulated?ArticulatedWalk.draw(ctx,images[M.frames[it.id].page],M.frames[it.id],it,...p):OriginalGait.draw(ctx,images[M.frames[it.id].page],M.frames[it.id],it,...p)))sprite(it.id,...p);
   if(drinking)ctx.restore();if(it.visualId)cue(it,p)
  }else if(it.o){if(drawPlaceable(ctx,images,it.o,...p))renderedPlaceables.add(it.o.sku);else placeholder(it.o,p)}if(selected)ctx.restore();
 }
 stats={visible,total:actors.length+patrons.length,mobile:c.mobile,actors:population};
 if(canvas.dataset){canvas.dataset.originalCarriers=JSON.stringify(population.filter(n=>n.carryOverlay));canvas.dataset.seatedScale=String(SEATED_SCALE);canvas.dataset.sellerPhase=seller.phase;canvas.dataset.playerSeated=String(patrons.filter(n=>n.phase==='sit').length);canvas.dataset.playerTakeaway=String(patrons.filter(n=>n.phase==='depart'&&n.product).length)}
 if(canvas.dataset){canvas.dataset.npcVisible=String(visible);canvas.dataset.npcTarget=String(stats.total);canvas.dataset.panX=String(pan[0]);canvas.dataset.panY=String(pan[1]);canvas.dataset.playerCustomers=String(patrons.length);canvas.dataset.playerServing=String(patrons.filter(n=>n.phase==='order'||n.phase==='wait'||n.phase==='receive').length);canvas.dataset.playerReceived=String(patrons.filter(n=>n.phase==='receive'||n.product).length);canvas.dataset.playerQueue=String(patrons.filter(n=>n.phase==='queue').length)}
 if(canvas.dataset){canvas.dataset.renderedSkus=JSON.stringify([...renderedPlaceables]);canvas.dataset.placeholders=String(placeholderCount);canvas.dataset.publicOrderProducts=JSON.stringify(actors.map(orderVisual).filter(Boolean).map(o=>o.product));canvas.dataset.placementValid=ghost?String(!validGhost()):'';canvas.dataset.ghost=ghost?JSON.stringify(ghost):''}
 if(ghost){try{let valid=!validGhost();for(const [x,y] of C.cells(ghost)){diamond(x,y);ctx.fillStyle=valid?'#498e5266':'#c64a4066';ctx.fill();ctx.strokeStyle=valid?'#2f743d':'#ad2b27';ctx.lineWidth=2;ctx.stroke()}const p=project(...center(ghost));let id=visualFrame(ghost);if(id)sprite(id,...p,.63);else if(!C.CATALOG[ghost.sku]?.floor&&!drawPlaceable(ctx,images,ghost,...p,.63))placeholder(ghost,p)}catch{}}
}
// Do not render while backgrounded; exactly one RAF; teardown before StrictMode/remount.
function invalidateScene(){if(!disposed&&sceneReady&&!document.hidden&&active!=='shop'&&!raf)raf=requestAnimationFrame(tick)}
function stopScene(){if(raf)cancelAnimationFrame(raf);raf=0;lastMotionTime=null;previousFrame=null}
function tick(t){raf=0;if(disposed||!sceneReady||document.hidden||active==='shop')return;draw(t);if(!reduce)invalidateScene()}
const visibility=()=>{if(document.hidden)stopScene();else invalidateScene()};
const preference=e=>{reduce=e.matches;stopScene();invalidateScene()};
document.addEventListener('visibilitychange',visibility);motionPreference.addEventListener?.('change',preference);
const click=e=>{if(suppressClick){suppressClick=false;return}if(!ghost||active!=='build'||busy)return;const p=worldPoint(e.clientX,e.clientY,canvas.getBoundingClientRect(),viewport);if(!p)return;let [gx,gy]=unproject(...p);if(gx>=0&&gx<8&&gy>=0&&gy<8)onCell(gx,gy)};
const pointerdown=e=>{if(e.button!==0||!viewport||busy||active==='shop'||drag||!state)return;suppressClick=false;
 const point=worldPoint(e.clientX,e.clientY,canvas.getBoundingClientRect(),viewport);
 const placed=state.layout.map(o=>ghost?.id===o.id&&Number.isSafeInteger(ghost.x)&&Number.isSafeInteger(ghost.y)?{...o,x:ghost.x,y:ghost.y,r:ghost.r}:o);
 const item=active==='build'?pickPlacedItem(point,placed,C,project,M.frames):null;
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,pan:[...pan],moved:false,item:item?{...item}:null,startCell:point?unproject(...point):null,drop:null,viewport:{...viewport},previousGhost:ghost?{...ghost}:null};
 if(item){onSelect(item.id);canvas.dataset.selectedItem=String(item.id)}
 canvas.setPointerCapture?.(e.pointerId);
};
const pointermove=e=>{if(!drag||drag.id!==e.pointerId||!viewport||busy)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.moved&&Math.hypot(dx,dy)<6)return;drag.moved=true;suppressClick=true;
 if(drag.item){const point=worldPoint(e.clientX,e.clientY,canvas.getBoundingClientRect(),viewport);if(point){const [x,y]=draggedCell(drag.item,drag.startCell,point,unproject);drag.drop={type:'move',sku:drag.item.sku,id:drag.item.id,x,y,r:drag.item.r};onCell(x,y)}canvas.dataset.dragging='item'}
 else{pan=boundedPan(drag.pan[0]-dx/viewport.scale,drag.pan[1]-dy/viewport.scale);canvas.dataset.dragging='true'}invalidateScene()
};
const pointerend=e=>{if(!drag||drag.id!==e.pointerId)return;suppressClick=drag.moved||!!drag.item;const ended=drag;drag=null;if(e.type==='pointercancel'||e.type==='lostpointercapture'){if(ended.item)onDragCancel(ended.previousGhost)}else if(ended.moved&&ended.drop){const point=worldPoint(e.clientX,e.clientY,canvas.getBoundingClientRect(),ended.viewport);if(point){const [x,y]=draggedCell(ended.item,ended.startCell,point,unproject);const drop={...ended.drop,x,y};onCell(x,y);onDrop(drop)}else onDragCancel(ended.previousGhost)}canvas.dataset.dragging='false';if(canvas.hasPointerCapture?.(e.pointerId))canvas.releasePointerCapture(e.pointerId);invalidateScene()};
const keydown=e=>{const v={ArrowLeft:[-110,0],ArrowRight:[110,0],ArrowUp:[0,-110],ArrowDown:[0,110]}[e.key];if(v){e.preventDefault();pan=boundedPan(pan[0]+v[0],pan[1]+v[1]);invalidateScene()}else if(e.key==='Home'){e.preventDefault();pan=[0,0];invalidateScene()}};
const listeners={click,pointerdown,pointermove,pointerup:pointerend,pointercancel:pointerend,lostpointercapture:pointerend,keydown};Object.entries(listeners).forEach(([k,f])=>canvas.addEventListener(k,f));

Promise.all(Object.entries({...ART.sources,...placeableSources,...Object.fromEntries(Object.entries(allArt).map(([k,v])=>[k,v.src]))}).map(([k,v])=>new Promise((resolve,reject)=>{let im=new Image();im.onload=()=>{if(!disposed)images[k]=im;resolve()};im.onerror=reject;im.src=v}))).then(()=>{if(!disposed){artwork=makeCandidateArt(images,allArt);sceneReady=true;invalidateScene()}}).catch(e=>{if(!disposed)onError(e)});
return {
 update(next){if(disposed)return;if(state&&next.state){if(document.hidden||next.active==='shop'){traffic=null;layoutKey=null;visualOrders=[];lastMotionTime=null}else if(next.state.version<state.version){traffic=null;layoutKey=null;visualOrders=[];lastMotionTime=null}else if(next.state.lastHour-state.lastHour>1){traffic=null;layoutKey=null;visualOrders=[];lastMotionTime=null}else visualOrders.push(...confirmedOrders(state,next.state))}
 if(next.active==='build'&&active!=='build')pan=[0,0];state=next.state;active=next.active;ghost=next.ghost;busy=next.busy;if(active==='shop')stopScene();else invalidateScene()},
 getStats(){return {...stats,pan:[...pan]}},
 home(){pan=[0,0];invalidateScene()},
 dispose(){if(disposed)return;resizeObserver?.disconnect();artwork?.clear();groundCache=null;disposed=true;sceneReady=false;stopScene();document.removeEventListener('visibilitychange',visibility);motionPreference.removeEventListener?.('change',preference);Object.entries(listeners).forEach(([k,f])=>canvas.removeEventListener(k,f))}
};
}
