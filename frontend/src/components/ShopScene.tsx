import {useEffect,useRef,useState} from 'react';
import type {GameView,Sku} from '../game/contracts';
import {catalog,format,cash,unlockHint,message} from '../game/presentation.js';
import {maxPurchase} from '../game/itemPurchase.js';
import {Icon} from './ui';
import {SoundButton} from './SoundButton';
import type {Confirm} from './Panels';
import {placeableThumbnail} from '../world/placeableArt007K.js';
import {Shopkeeper} from './Shopkeeper';
import type {ShopReceipt} from './Shopkeeper';
const categories:{id:string;name:string;items:Sku[]}[]=[
 {id:'all',name:'Tất cả',items:(Object.keys(catalog) as Sku[]).filter(k=>k!=='cart')},
 {id:'furniture',name:'Bàn ghế',items:['stool','table','bench']},
 {id:'business',name:'Thiết bị',items:['machine','storage','kiosk','shop']},
 {id:'decor',name:'Trang trí',items:['plant','lamp','sign','floor','fence','canopy']}
];
type Props={state:GameView;locked:boolean;confirm:Confirm;exit:()=>void;notice:string;error:string|null;pending:boolean;retry:()=>void;receipt:ShopReceipt|null;audioEnabled:boolean;toggleAudio:()=>void;onHandoff:()=>void;onThank:()=>void;stopVoice:()=>void};
export function ShopScene({state:s,locked,confirm,exit,notice,error,pending,retry,receipt,audioEnabled,toggleAudio,onHandoff,onThank,stopVoice}:Props){
 const [category,setCategory]=useState('all'),[selected,setSelected]=useState<Sku>('stool'),[quantity,setQuantity]=useState('1'),[selection,setSelection]=useState(0);
 const exitRef=useRef<HTMLButtonElement>(null);useEffect(()=>{exitRef.current?.focus()},[]);
 const group=categories.find(c=>c.id===category)??categories[0],item=catalog[selected],reason=unlockHint(s,selected),limit=maxPurchase(s,selected),qty=Number(quantity),valid=Number.isSafeInteger(qty)&&qty>=1&&qty<=limit;
 function choose(sku:Sku){setSelected(sku);setQuantity('1');setSelection(i=>i+1)}
 const owned=s.layout.filter(o=>o.sku===selected).length;
 return <section className="indoor-shop" aria-label="Không gian cửa hàng vật dụng">
  <Shopkeeper receipt={receipt} selection={selection} onHandoff={onHandoff} onThank={onThank} stopVoice={stopVoice}/>
  <header className="indoor-top"><button ref={exitRef} className="leave-store" onClick={exit}><span className="leave-arrow" aria-hidden="true">‹</span> Rời cửa hàng</button><div className="indoor-name">Tiệm Vật Dụng</div><SoundButton enabled={audioEnabled} toggle={toggleAudio}/></header>
  <aside className="indoor-catalog" aria-label="Danh sách sản phẩm">
   <div className="indoor-catalog-head"><div><h2>Vật dụng</h2><p>Chọn đồ cho quán của bạn</p></div><div className="store-cash"><Icon id="hud.cash"/><strong>{format(s.cash)}</strong></div></div>
   <div className="indoor-tabs" role="group" aria-label="Danh mục vật dụng">{categories.map(c=><button key={c.id} aria-pressed={c.id===category} onClick={()=>{setCategory(c.id);if(!c.items.includes(selected))choose(c.items[0])}}>{c.name}</button>)}</div>
   <div className="indoor-products" aria-label="Kệ hàng">{group.items.map(k=>{const c=catalog[k],u=unlockHint(s,k);return <button type="button" key={k} className={'indoor-product'+(selected===k?' selected':'')} aria-pressed={selected===k} onClick={()=>choose(k)}><div className="product-image"><img src={placeableThumbnail(k)} alt=""/></div><div className="product-title"><b>{c.name}</b><span>{u?message(u):c.w+'×'+c.h+' ô'}</span></div><div className="product-price"><Icon id="hud.cash"/><strong>{format(c.price)}</strong></div><span className="product-check" aria-hidden="true">{selected===k?'✓':'›'}</span></button>})}</div>
   <div className="indoor-purchase">
    <div className="selection-title"><div><b>{item.name}</b><small>Đang sở hữu {owned}</small></div><strong>{cash(item.price)}</strong></div>
    <div className="selection-qty"><label htmlFor="store-qty">Số lượng</label><div className="quantity-stepper"><button type="button" aria-label="Giảm số lượng" disabled={locked||qty<=1} onClick={()=>setQuantity(String(Math.max(1,qty-1)))}>−</button><input id="store-qty" type="number" min={1} max={Math.max(1,limit)} step={1} value={quantity} onChange={e=>setQuantity(e.currentTarget.value)}/><button type="button" aria-label="Tăng số lượng" disabled={locked||!valid||qty>=limit} onClick={()=>setQuantity(String(qty+1))}>+</button></div></div>
    <div className="purchase-total"><span>Tổng</span><strong><Icon id="hud.cash"/>{cash(Number.isSafeInteger(qty)&&qty>0?qty*item.price:0)}</strong></div>
    {reason&&<p className="store-feedback error">{message(reason)}</p>}
    {!reason&&!limit&&<p className="store-feedback error">Không đủ tiền trong ví.{s.uncollectedCash?' Hãy thu tiền tại quán.':''}</p>}
    {!reason&&limit>0&&!valid&&<p className="store-feedback error">Chọn từ 1 đến {limit} vật dụng.</p>}
    {error&&<p className="store-feedback error" role="alert">{message(error)}</p>}
    {pending&&<button onClick={retry} disabled={locked&&!pending}>Thử lại giao dịch</button>}
    {notice&&<p className="store-feedback ok" role="status">{notice}</p>}
    <button className="primary indoor-buy" disabled={locked||!valid||!!reason} onClick={()=>confirm('Xác nhận mua', 'Mua '+qty+' × '+item.name+' với '+cash(qty*item.price)+'. Vật dụng sẽ vào kho xây dựng.',{type:'buyItem',sku:selected,qty})}>Mua hàng</button>
    <small>Vật dụng đã mua sẽ có trong Xây dựng để bạn đặt.</small>
   </div>
  </aside>
 </section>
}
