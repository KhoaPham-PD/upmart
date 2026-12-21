import {useEffect,useState} from 'react';
import type {CSSProperties} from 'react';
import type {Sku} from '../game/contracts';
import art from '../art/storeInteriorV029.json';
import {SHOP_RECEIPT_STAGES} from '../game/shopAnimation.js';
import {THANKS_TEXT} from '../game/audioEngine.js';
export type ShopReceipt={id:number;sku:Sku;qty:number;amount:number};
type Pose=keyof typeof art.poses;
type Phase=Pose|'nod'|'smile'|'thanks';
const labels:Partial<Record<Phase,string>>={wave:'Chào bạn!',nod:'Bạn chọn món này nhé?',thanks:THANKS_TEXT};
export function Shopkeeper({receipt,selection,onHandoff,onThank,stopVoice}:{receipt:ShopReceipt|null;selection:number;onHandoff:()=>void;onThank:()=>void;stopVoice:()=>void}){
 const [gesture,setGesture]=useState<Phase>('wave'),[transaction,setTransaction]=useState<Phase|null>(null);
 useEffect(()=>{
  const t=window.setTimeout(()=>setGesture(p=>p==='wave'?'idle':p),1250);
  let blinkEnd=0;const blink=window.setInterval(()=>{setGesture(p=>p==='idle'?'blink':p);blinkEnd=window.setTimeout(()=>setGesture(p=>p==='blink'?'idle':p),160)},4100);
  return()=>{window.clearTimeout(t);window.clearInterval(blink);window.clearTimeout(blinkEnd)}
 },[]);
 useEffect(()=>{if(!selection)return;setGesture('nod');const t=window.setTimeout(()=>setGesture('idle'),900);return()=>window.clearTimeout(t)},[selection]);
 useEffect(()=>{
  if(!receipt){setTransaction(null);return}
  setTransaction('smile');
  const timers=SHOP_RECEIPT_STAGES.slice(1).map(s=>window.setTimeout(()=>{setTransaction(s.phase==='idle'?null:s.phase as Phase);if(s.phase==='handoff')onHandoff();if(s.phase==='thanks')onThank()},s.start));
  return()=>{timers.forEach(t=>window.clearTimeout(t));stopVoice()};
 },[receipt]);
 const phase=transaction??gesture;
 const k=art.keeper;
 return <div className="shop-interior" role="img" aria-label="Cửa hàng vật dụng nhìn trực diện, bà chủ chào khách và trao hàng">
  <div className="shop-stage" style={{'--shop-ratio':art.width/art.height,'--keeper-x':k.x,'--keeper-y':k.y,'--keeper-width':k.width,'--keeper-ratio':k.ratio} as CSSProperties}>
   <img className="shop-stage-bg" src={art.src} alt=""/>
   <div className="shopkeeper-anchor" data-phase={phase}>
    <div className="shopkeeper-character">{(Object.keys(art.poses) as Pose[]).map(p=><img key={p} className={'shopkeeper-pose'+((phase==='nod'||phase==='smile'||phase==='thanks'?'idle':phase)===p?' current':'')} src={art.poses[p]} alt="" aria-hidden="true"/>)}</div>
    {labels[phase]&&<div className="shopkeeper-message">{labels[phase]}</div>}
   </div>
   {phase==='handoff'&&receipt&&<div className="shop-motion-prop delivery" key={'goods'+receipt.id}>+{receipt.qty} vật dụng</div>}
  </div>
 </div>
}
