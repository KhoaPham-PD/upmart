import {useEffect,useRef} from 'react';
import art from '../legacy/art.json';
import {productImage} from '../world/placeableArt007K.js';
import {createWorldRenderer} from '../legacy/worldRenderer.js';
import type {GameView,Ghost,Panel} from '../game/contracts';
import {Icon} from './ui';
import {format} from '../game/presentation.js';
type Props={state:GameView|null;active:Panel|null;ghost:Ghost|null;busy:boolean;onCell:(x:number,y:number)=>void;onSelectItem:(id:number)=>void;onDragCancel:(g:Ghost|null)=>void;onDrop:(g:Ghost)=>void;onError:()=>void;toast:string;onCollect:(origin:DOMRect)=>void;onRestock:()=>void;onService:(phase:string)=>void};
export function World({state,active,ghost,busy,onCell,onSelectItem,onDragCancel,onDrop,onError,toast,onCollect,onRestock,onService}:Props){
 const canvas=useRef<HTMLCanvasElement>(null),cashMarker=useRef<HTMLButtonElement>(null);
 const renderer=useRef<ReturnType<typeof createWorldRenderer>|null>(null);
 const orderBubble=useRef<HTMLDivElement>(null),orderIcon=useRef<HTMLImageElement>(null),orderName=useRef<HTMLSpanElement>(null),orderPrice=useRef<HTMLElement>(null);
 const anchorLayout=useRef<{dirty:boolean;rects:DOMRect[];cashWidth:number}>({dirty:true,rects:[],cashWidth:104});
 useEffect(()=>{anchorLayout.current.dirty=true},[active,!!ghost,state?.uncollectedCash]);
 useEffect(()=>{const observer=new ResizeObserver(()=>{anchorLayout.current.dirty=true});for(const el of document.querySelectorAll('.top,.modebar,.toolbar,#panel,.collect-marker'))observer.observe(el);const invalidate=()=>{anchorLayout.current.dirty=true};window.addEventListener('resize',invalidate);return()=>{observer.disconnect();window.removeEventListener('resize',invalidate)}},[]);
 const service=useRef(onService),lastService=useRef('');
 service.current=onService;
 const selectItem=useRef(onSelectItem),cancelDrag=useRef(onDragCancel);selectItem.current=onSelectItem;cancelDrag.current=onDragCancel;
 const drop=useRef(onDrop);drop.current=onDrop;
 const cell=useRef(onCell),fail=useRef(onError);
 useEffect(()=>{cell.current=onCell;fail.current=onError},[onCell,onError]);
 useEffect(()=>{if(!canvas.current)return;
 const r=createWorldRenderer(canvas.current,art,{onCell:(x:number,y:number)=>cell.current(x,y),onSelect:(id:number)=>selectItem.current(id),onDragCancel:(g:Ghost|null)=>cancelDrag.current(g),onDrop:(g:Ghost)=>drop.current(g),onError:()=>fail.current(),onAnchors(a){
  const layout=anchorLayout.current;if(layout.dirty){layout.rects=[...document.querySelectorAll('.top,.modebar,.toolbar,.panel:not([hidden])')].map(el=>el.getBoundingClientRect());layout.cashWidth=cashMarker.current?.offsetWidth||104;layout.dirty=false}
  const position=(el:HTMLButtonElement|null,p:[number,number]|null)=>{if(!el||!p)return;const half=layout.cashWidth/2+8;const visible=p[0]>=half&&p[0]<=a.width-half&&p[1]>=58&&p[1]<=a.height-45;el.style.visibility=visible?'visible':'hidden';el.style.left=p[0]+'px';el.style.top=p[1]+'px';};
  position(cashMarker.current,a.cash);
  const bubble=orderBubble.current,o=a.order;
  if(bubble){
   let visible=!!o&&!!o.at&&o.at[0]>=100&&o.at[0]<=a.width-100&&o.at[1]>=110&&o.at[1]<=a.height-110;
   if(o?.at){bubble.style.left=o.at[0]+'px';bubble.style.top=o.at[1]+'px';bubble.dataset.product=o.product;if(orderIcon.current)orderIcon.current.src=productImage(o.product==='milk'?'coffee_milk':'coffee_black')??'';if(orderName.current)orderName.current.textContent=o.name+' ×'+o.qty;if(orderPrice.current)orderPrice.current.textContent=format(o.price*o.qty)+' tiền';
    let x=o.at[0],y=o.at[1];
    const half=a.width<600?60:94;
    if(a.cash&&Math.abs(x-a.cash[0])<half+62&&Math.abs(y-a.cash[1])<80){
     const cashHalf=layout.cashWidth/2,left=a.cash[0]-cashHalf-half-8;
     if(left>=half+8)x=left;else if(a.cash[0]+cashHalf+half+8<=a.width-half-8)x=a.cash[0]+cashHalf+half+8;else y=Math.min(y,a.cash[1]-75);
     bubble.style.left=x+'px';bubble.style.top=y+'px';visible=visible&&y>=110;
    }
    for(const r of layout.rects){if(x+half+2>r.left&&x-half-2<r.right&&y>r.top&&y-72<r.bottom)visible=false}
   }
   bubble.hidden=!visible;
  }
  const event=a.serviceId+':'+a.seller;
  if(lastService.current!==event){lastService.current=event;if(a.serviceId)service.current(a.seller??'idle')}
 }});renderer.current=r;return()=>{r.dispose();renderer.current=null}},[]);
 useEffect(()=>{renderer.current?.update({state,active,ghost,busy})},[state,active,ghost,busy]);
 const ready=state?.uncollectedCash??0;
 return <section className="world"><canvas id="scene" ref={canvas} width={1280} height={800} tabIndex={0} aria-label="Bản đồ công viên và phố. Giữ chuột hoặc vuốt để kéo bản đồ; dùng phím mũi tên để di chuyển, Home về quán. Khi xây dựng, chạm ô để chọn."/>
 <div ref={orderBubble} className="customer-order" hidden role="status" aria-label="Đơn hàng đã xác nhận"><img className="icon-img" ref={orderIcon} alt=""/><span ref={orderName}/><strong ref={orderPrice}/></div>
 <button id="collect-marker" ref={cashMarker} className="map-marker collect-marker" hidden={!ready||!!active} disabled={busy} onClick={e=>onCollect(e.currentTarget.getBoundingClientRect())} aria-label={'Thu '+format(ready)+' tiền bán hàng'}><Icon id="hud.cash"/><strong>{format(ready)}</strong><span>Thu tiền</span></button>
 <button className="home-camera" onClick={()=>renderer.current?.home()} aria-label="Về quán của tôi"><Icon id="hud.coffee"/><span>Về quán</span></button>
 <span className="world-label">Công viên Hòa Bình · Kéo để khám phá</span>
 {!active&&state&&state.inventory.coffee===0&&<div className="restock-guide"><span>Hết cà phê — nhập nguyên liệu để quán tự bán.</span><button onClick={onRestock}>Nhập nguyên liệu</button></div>}
 {!active&&state&&state.inventory.coffee>0&&state.inventory.milk===0&&<div className="stock-guide">Hết sữa · Quán vẫn bán cà phê đen.</div>}
 <div className="toast" role="status" aria-live="polite">{toast}</div></section>
}
