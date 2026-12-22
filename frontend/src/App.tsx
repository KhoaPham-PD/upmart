import {useEffect,useRef,useState,useSyncExternalStore} from 'react';
import type {CSSProperties} from 'react';
import type {GameAction,Ghost,Panel,Sku} from './game/contracts';
import type {GameSession} from './game/sessionStore.js';
import {catalog,format,message,placementHint} from './game/presentation.js';
import {Icon} from './components/ui';
import {CurrencyWallets} from './components/CurrencyWallets';
import type {WalletInformation} from './components/CurrencyWallets';
import {SoundButton} from './components/SoundButton';
import {createGameAudio,readAudioPreference,saveAudioPreference} from './game/audioEngine.js';
import audioClips from './art/audioV029.json';
import {World} from './components/World';
import {Inventory,Menu,Report,Build} from './components/Panels';
import {ShopScene} from './components/ShopScene';
import type {ShopReceipt} from './components/Shopkeeper';
const titles:Record<Panel,string>={build:'Xây dựng',shop:'Tiệm Vật Dụng',inventory:'Kho nguyên liệu',menu:'Menu & giá bán',report:'Báo cáo kinh doanh'};
const tools=[{id:'build',label:'Xây dựng',icon:'hud.build'},{id:'shop',label:'Mua sắm',icon:'hud.shop'},{id:'inventory',label:'Kho',icon:'hud.inventory'},{id:'menu',label:'Menu',icon:'hud.menu'},{id:'report',label:'Báo cáo',icon:'hud.report'}] as const;
type Confirmation={title:string;text:string;action:GameAction|{type:'reset'};version:number};
export function App({session}:{session:GameSession}){
 const model=useSyncExternalStore(session.subscribe,session.getSnapshot,session.getSnapshot),s=model.snapshot?.state??null;
 const [active,setActive]=useState<Panel|null>(null),[ghost,setGhost]=useState<Ghost|null>(null),[modal,setModal]=useState<Confirmation|null>(null),[revision,setRevision]=useState(0),[artFail,setArtFail]=useState(false);
 const [info,setInfo]=useState<WalletInformation|null>(null),modalTrigger=useRef<HTMLElement|null>(null);
 const wallet=useRef<HTMLDivElement>(null);const [fx,setFx]=useState<{x:number;y:number;dx:number;dy:number;amount:number;id:number}|null>(null);
 const [shopReceipt,setShopReceipt]=useState<ShopReceipt|null>(null),receiptSeq=useRef(0);
 const [autoDemo,setAutoDemo]=useState(true);
 const audioStorage=()=>{try{return window.localStorage}catch{return undefined}};
 const [audioEnabled,setAudioEnabled]=useState(()=>readAudioPreference(audioStorage()));
 const [audio]=useState(()=>createGameAudio({clips:audioClips,enabled:audioEnabled}));
 const lastSale=useRef<number|null>(null);
 useEffect(()=>{
  const gesture=(e:Event)=>{const target=e.target instanceof Element?e.target:null;if(target?.closest('[data-audio-toggle]'))return;audio.activate();if(e.type==='click'&&target?.closest('button:not(:disabled),summary'))audio.effect('tap')};
  const visibility=()=>audio.visibilityChanged();
  window.addEventListener('pointerdown',gesture,true);window.addEventListener('click',gesture,true);window.addEventListener('keydown',gesture,true);document.addEventListener('visibilitychange',visibility);
  return()=>{window.removeEventListener('pointerdown',gesture,true);window.removeEventListener('click',gesture,true);window.removeEventListener('keydown',gesture,true);document.removeEventListener('visibilitychange',visibility);audio.dispose()}
 },[audio]);
 useEffect(()=>audio.setScene(active==='shop'?'indoor':'park'),[active,audio]);
 useEffect(()=>{if(!s)return;const old=lastSale.current;lastSale.current=s.sales;if(old!==null&&s.sales>old&&active!=='shop')audio.effect('sale')},[s?.sales,active,audio]);
 function toggleAudio(){const next=!audioEnabled;audio.setEnabled(next);setAudioEnabled(next);saveAudioPreference(audioStorage(),next);if(next){audio.activate();audio.effect('tap')}}
 const dialog=useRef<HTMLDialogElement>(null),trigger=useRef<HTMLElement|null>(null),cancel=useRef<HTMLButtonElement>(null);
 const locked=model.busy||!!model.pending;
 useEffect(()=>{void session.load()},[session]);
 const hasStock=!!s?.inventory.coffee;
 useEffect(()=>{if(!autoDemo||!session.hasDemo||!hasStock)return;const t=window.setInterval(()=>{if(!document.hidden&&!dialog.current?.open)void session.advance(1)},25000);return()=>window.clearInterval(t)},[autoDemo,session,hasStock]);
 useEffect(()=>{if(!fx)return;const t=window.setTimeout(()=>setFx(null),950);return()=>window.clearTimeout(t)},[fx]);
 async function collect(origin:DOMRect){if(!s||locked||!s.uncollectedCash)return;const before=s.cash,version=s.version;if(await session.submit({type:'collect'},{expectedVersion:version})){
  const after=session.getSnapshot().snapshot?.state.cash??before,amount=after-before,r=wallet.current?.getBoundingClientRect();
  if(amount>0)audio.effect('collect');
  if(amount>0&&r){const x=origin.left+origin.width/2,y=origin.top+origin.height/2;setFx({x,y,dx:r.left+r.width/2-x,dy:r.top+r.height/2-y,amount,id:Date.now()})}
 }}
 useEffect(()=>{const d=dialog.current;if((modal||info)&&!d?.open){modalTrigger.current??=document.activeElement as HTMLElement;d?.showModal();cancel.current?.focus()}else if(!modal&&!info&&d?.open){d.close();modalTrigger.current?.focus();modalTrigger.current=null}},[modal,info]);
 useEffect(()=>{const listener=(e:KeyboardEvent)=>{if(e.key==='Escape'&&active&&!dialog.current?.open){setActive(null);setGhost(null);setShopReceipt(null);trigger.current?.focus()}};window.addEventListener('keydown',listener);return()=>window.removeEventListener('keydown',listener)},[active]);
 function panel(next:Panel|null,from?:HTMLElement){if(!s)return;if(from)trigger.current=from;if(next!==active){setGhost(null);setShopReceipt(null)}setActive(next);if(!next)trigger.current?.focus()}
 function select(sku:Sku,id:number|null=null){const o=id===null?null:s?.layout.find(x=>x.id===id);setGhost({type:id===null?'place':'move',sku,id,x:o?.x??5,y:o?.y??3,r:o?.r??0});setActive('build')}
 function confirm(title:string,text:string,action:GameAction|{type:'reset'}){if(s&&!locked&&!modal&&!info){modalTrigger.current=document.activeElement as HTMLElement;setModal({title,text,action,version:s.version})}}
 function showShopReceipt(a:GameAction){if(a.type==='buyItem')setShopReceipt({id:++receiptSeq.current,sku:a.sku,qty:a.qty,amount:a.qty*catalog[a.sku].price})}
 async function retryShop(){const pending=session.getSnapshot().pending;if(await session.retry()&&pending)showShopReceipt(pending)}
 async function accept(){const m=modal;setModal(null);if(!m)return;if(m.action.type==='reset'){if(await session.reset()){setGhost(null);setRevision(n=>n+1)}}else if(await session.submit(m.action,{expectedVersion:m.version})){setGhost(null);setRevision(n=>n+1);showShopReceipt(m.action)}}
 async function commitPlacement(g:Ghost){
  const latest=session.getSnapshot(),state=latest.snapshot?.state;
  if(!state||latest.busy||latest.pending||modal||placementHint(state,g))return;
  const action:GameAction=g.type==='place'?{type:'place',sku:g.sku,x:g.x,y:g.y,r:g.r}:{type:'move',id:g.id!,x:g.x,y:g.y,r:g.r};
  if(await session.submit(action,{expectedVersion:state.version})){setGhost(null);setRevision(n=>n+1)}
 }
 const status=!s?'Đang nạp':model.error==='NETWORK'||model.error==='UNKNOWN_OUTCOME'?'Mất kết nối':s.inventory.coffee===0?'Hết cà phê':s.inventory.milk===0?'Hết sữa':'Đang mở';
 const toast=artFail?'Không thể nạp tài nguyên hình ảnh.':model.error?message(model.error):model.notice||(!s?'Đang nạp tài nguyên...':s.sales===0&&s.inventory.coffee===0?'Nhập nguyên liệu trong Kho để bắt đầu.':'');
 return <><main aria-busy={model.busy} className={'app ui-kit-v32'+(active==='shop'?' in-store':'')}><header className="top"><div className="brand"><Icon id="hud.coffee"/><h1>Cà phê Nhỏ</h1><span className={'status'+(status!=='Đang mở'?' warn':'')}>{status}</span></div><CurrencyWallets cash={s?.cash??null} pending={s?.uncollectedCash??0} cashRef={wallet} onInfo={(value,button)=>{modalTrigger.current=button;setInfo(value)}}/></header>
 <div className="modebar"><span>{model.snapshot?.mode==='demo'?'Demo local · Giờ giả lập · '+(model.snapshot.persistence==='memory'?'Không lưu được trên trình duyệt':'Không phải server thật'):model.snapshot?.mode==='online'?'Đã kết nối':'Đang kết nối'}</span>{!s&&model.error==='NETWORK'&&<button className="small flat" disabled={model.busy} onClick={()=>void session.load()}>Thử lại</button>}{session.hasDemo&&<details className="lab"><summary>Demo · giờ {format(session.elapsedHours())}</summary><div className="lab-body"><span>Giờ demo {format(session.elapsedHours())}</span><label className="demo-auto"><input type="checkbox" checked={autoDemo} onChange={e=>setAutoDemo(e.currentTarget.checked)}/> Tự thử bán (25 giây = 1 giờ demo)</label><button className="small flat" disabled={!s||locked} onClick={()=>void session.advance(1)}>Thử +1 giờ</button><button className="small flat" disabled={!s||locked} onClick={()=>void session.advance(24)}>Thử +24 giờ</button><button className="small flat" disabled={!s||locked} onClick={()=>confirm('Đặt lại bản thử','Xóa riêng tiến trình demo trên thiết bị này?',{type:'reset'})}>Đặt lại demo</button></div></details>}<SoundButton enabled={audioEnabled} toggle={toggleAudio}/><button type="button" className="stock-shortcut" aria-controls="panel" disabled={!s} onClick={e=>panel('inventory',e.currentTarget)}><Icon id="hud.inventory"/><span>Kho {s?format(s.used)+'/'+format(s.capacity):'—'}</span></button></div>
 <div className={'main'+(active?' open':'')} data-panel={active==='shop'?'':active||''}><World state={s} active={active} ghost={ghost} busy={locked||!!modal||!!info} onCell={(x,y)=>setGhost(g=>g?{...g,x,y}:null)} onSelectItem={id=>{const item=s?.layout.find(o=>o.id===id);if(item)select(item.sku,item.id)}} onDragCancel={setGhost} onDrop={g=>void commitPlacement(g)} onError={()=>setArtFail(true)} toast={toast} onCollect={origin=>void collect(origin)} onRestock={()=>panel('inventory')} onService={phase=>{if(phase==='accept')audio.effect('tap');else if(phase==='preparing')audio.effect('sale');else if(phase==='handoff')audio.effect('parcel')}}/><aside id="panel" className="panel" aria-labelledby="panelTitle" hidden={!active||active==='shop'}><div className="panel-head"><h2 id="panelTitle">{active?titles[active]:''}</h2><button className="flat" aria-label="Đóng bảng" onClick={()=>panel(null)}>Đóng</button></div><div id="panelBody">
 {model.pending&&<div className="notice">Chưa rõ kết quả yêu cầu trước. <button disabled={model.busy} onClick={async()=>{if(await session.retry()){setGhost(null);setRevision(n=>n+1)}}}>Thử lại</button></div>}
 {s&&active==='inventory'&&<Inventory key={'inventory'+revision} state={s} locked={locked} confirm={confirm}/>}
 {s&&active==='menu'&&<Menu key={'menu'+revision} state={s} locked={locked} confirm={confirm}/>}
 {s&&active==='report'&&<Report state={s}/>}
 
 {s&&active==='build'&&<Build onCommit={g=>void commitPlacement(g)} state={s} locked={locked} confirm={confirm} ghost={ghost} onGhost={setGhost} onMove={select} onPanel={panel}/>}
 </div></aside></div>
 {s&&active==='shop'&&<ShopScene state={s} locked={locked} confirm={confirm} exit={()=>panel(null)} notice={model.notice?.startsWith('Đã mua vật dụng')?model.notice:''} error={model.error} pending={!!model.pending} retry={()=>void retryShop()} receipt={shopReceipt} audioEnabled={audioEnabled} toggleAudio={toggleAudio} onHandoff={()=>audio.effect('parcel')} onThank={audio.thank} stopVoice={audio.stopVoice}/>}
 <nav className="toolbar" aria-label="Quản lý cửa hàng">{tools.map(t=><button key={t.id} className={'tool'+(active===t.id?' selected':'')} aria-pressed={active===t.id} aria-controls="panel" disabled={!s} onClick={e=>panel(active===t.id?null:t.id,e.currentTarget)}><Icon id={t.icon}/>{t.label}</button>)}</nav>
 {fx&&<div className="cash-flight-layer" aria-hidden="true" key={fx.id}>{[0,1,2,3,4].map(i=><div className="cash-flight" key={i} style={{left:fx.x,top:fx.y,'--dx':fx.dx+'px','--dy':fx.dy+'px','--spread':(i-2)*32+'px',animationDelay:i*55+'ms'} as CSSProperties}><Icon id="hud.cash"/></div>)}<div className="cash-plus" style={{left:fx.x,top:fx.y}}>+{format(fx.amount)}</div></div>}<footer className="foot">Frontend v0.32.1 · Animation v0.18.3 đã duyệt · NPC gốc · Không giao dịch tiền thật</footer></main>
 <dialog className="ui-kit-v32 kit-modal" ref={dialog} aria-labelledby="confirmTitle" aria-describedby="confirmText" onKeyDown={e=>{if(e.key!=='Tab')return;const nodes=[...e.currentTarget.querySelectorAll<HTMLElement>('button:not(:disabled),input:not(:disabled),select:not(:disabled),[tabindex="0"]')].filter(n=>n.offsetWidth||n.offsetHeight);const first=nodes[0],last=nodes.at(-1);if(!first){e.preventDefault();return}if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}} onCancel={()=>{setModal(null);setInfo(null)}}><h2 id="confirmTitle">{info?.title||modal?.title||'Xác nhận'}</h2><p id="confirmText">{info?.text||modal?.text}</p><div className="actions">{info?<button ref={cancel} className="flat" onClick={()=>setInfo(null)}>Đóng</button>:<><button ref={cancel} className="flat" onClick={()=>setModal(null)}>Hủy</button><button className="primary" disabled={locked} onClick={()=>void accept()}>Xác nhận</button></>}</div></dialog></>
}
