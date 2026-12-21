import {useEffect,useRef} from 'react';
import art from '../legacy/art.json';
import {createWorldRenderer} from '../legacy/worldRenderer.js';
import type {GameView,Ghost,Panel} from '../game/contracts';
import {Icon} from './ui';
import {format} from '../game/presentation.js';
type Props={state:GameView|null;active:Panel|null;ghost:Ghost|null;busy:boolean;onCell:(x:number,y:number)=>void;onError:()=>void;toast:string;onCollect:(origin:DOMRect)=>void};
export function World({state,active,ghost,busy,onCell,onError,toast,onCollect}:Props){
 const canvas=useRef<HTMLCanvasElement>(null),cashMarker=useRef<HTMLButtonElement>(null);
 const renderer=useRef<ReturnType<typeof createWorldRenderer>|null>(null);
 const cell=useRef(onCell),fail=useRef(onError);
 useEffect(()=>{cell.current=onCell;fail.current=onError},[onCell,onError]);
 useEffect(()=>{if(!canvas.current)return;
 const r=createWorldRenderer(canvas.current,art,{onCell:(x:number,y:number)=>cell.current(x,y),onError:()=>fail.current(),onAnchors(a){
  const position=(el:HTMLButtonElement|null,p:[number,number]|null)=>{if(!el||!p)return;const visible=p[0]>=34&&p[0]<=a.width-34&&p[1]>=58&&p[1]<=a.height-45;el.style.visibility=visible?'visible':'hidden';el.style.left=p[0]+'px';el.style.top=p[1]+'px';};
  position(cashMarker.current,a.cash);
 }});renderer.current=r;return()=>{r.dispose();renderer.current=null}},[]);
 useEffect(()=>{renderer.current?.update({state,active,ghost,busy})},[state,active,ghost,busy]);
 const ready=state?.uncollectedCash??0;
 return <section className="world"><canvas id="scene" ref={canvas} width={1280} height={800} tabIndex={0} aria-label="Bản đồ công viên và phố. Giữ chuột hoặc vuốt để kéo bản đồ; dùng phím mũi tên để di chuyển, Home về quán. Khi xây dựng, chạm ô để chọn."/>
 <button id="collect-marker" ref={cashMarker} className="map-marker collect-marker" hidden={!ready||!!active} disabled={busy} onClick={e=>onCollect(e.currentTarget.getBoundingClientRect())} aria-label={'Thu '+format(ready)+' tiền bán hàng'}><Icon id="hud.cash"/><strong>{format(ready)}</strong><span>Thu tiền</span></button>
 <button className="home-camera" onClick={()=>renderer.current?.home()} aria-label="Về quán của tôi"><Icon id="hud.coffee"/><span>Về quán</span></button>
 <span className="world-label">Công viên Hòa Bình · Kéo để khám phá</span>
 <div className="toast" role="status" aria-live="polite">{toast}</div></section>
}
