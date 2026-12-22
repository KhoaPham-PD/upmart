import {useLayoutEffect,useRef} from 'react';
import type {RefObject} from 'react';
import {Icon} from './ui';
import {format} from '../game/presentation.js';
import {walletInfo} from '../ui/walletInfo.js';
export type WalletInformation={title:string;text:string};
type Props={cash:number|null;gold?:number;pending?:number;cashRef?:RefObject<HTMLDivElement|null>;onInfo:(info:WalletInformation,trigger:HTMLButtonElement)=>void};
export function CurrencyWallets({cash,gold=0,pending=0,cashRef,onInfo}:Props){
 const root=useRef<HTMLDivElement>(null);
 useLayoutEffect(()=>{
  let frame=0;
  const fit=()=>{for(const card of root.current?.querySelectorAll<HTMLElement>('.wallet')??[]){
   const number=card.querySelector<HTMLElement>('strong'),box=card.querySelector<HTMLElement>('.wallet-number');if(!number||!box)continue;
   card.style.removeProperty('--counter-extra');number.style.removeProperty('font-size');
   const base=parseFloat(getComputedStyle(number).fontSize),available=Math.max(1,box.clientWidth-4);
   if(number.scrollWidth>available)number.style.fontSize=Math.max(10,Math.min(base,base*available/number.scrollWidth))+'px';
   if(number.scrollWidth>box.clientWidth-4)card.style.setProperty('--counter-extra',Math.ceil(number.scrollWidth-box.clientWidth+4)+'px');
  }};
  const queue=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(fit)};
  const observer=new ResizeObserver(queue);if(root.current)observer.observe(root.current);
  for(const box of root.current?.querySelectorAll('.wallet-number')??[])observer.observe(box);
  fit();return()=>{observer.disconnect();cancelAnimationFrame(frame)};
 },[cash,gold]);
 return <div className="wallets" ref={root} aria-label="Ví tiền">{(['cash','gold'] as const).map(currency=>{
  const value=currency==='cash'?cash:gold,label=currency==='cash'?'Cash':'Gold';
  return <div className={'wallet '+currency+'wallet'} key={currency} ref={currency==='cash'?cashRef:undefined} id={currency==='cash'?'wallet-cash':'wallet-gold'} aria-label={label+': '+(value===null?'Đang nạp':format(value))}>
   {currency==='cash'?<Icon id="hud.cash"/>:<span className="goldbars" aria-hidden="true"><i/><i/><i/></span>}
   <div className="wallet-number"><strong>{value===null?'—':format(value)}</strong></div>
   <button type="button" className="wallet-plus" aria-label={'Cách nhận '+label} disabled={value===null} onPointerDown={e=>e.stopPropagation()} onPointerMove={e=>e.stopPropagation()} onPointerUp={e=>e.stopPropagation()} onClick={e=>{e.stopPropagation();onInfo(walletInfo(currency,value??0,pending),e.currentTarget)}}><span className="wallet-plus-face" aria-hidden="true"><i/></span></button>
  </div>
 })}</div>
}
