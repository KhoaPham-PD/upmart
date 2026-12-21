'use strict';
const C=CafeCore,M=ART.manifest,$=id=>document.getElementById(id),fmt=n=>Number(n).toLocaleString('vi-VN'),demo=location.protocol==='file:'||new URLSearchParams(location.search).get('demo')==='1',SAVE='cafe-v0183-walk-review-v1',titles={build:'Xây dựng',shop:'Mua sắm',inventory:'Kho nguyên liệu',menu:'Menu & giá bán',report:'Báo cáo kinh doanh'};
const errors={INSUFFICIENT_CASH:'Không đủ tiền.',CAPACITY:'Kho không đủ chỗ.',LOCKED:'Chưa đạt điều kiện mở khóa.',LIMIT:'Đã đạt giới hạn sở hữu.',OUT_OF_BOUNDS:'Vật thể nằm ngoài đất.',OVERLAP:'Vật thể chồng lên nhau.',PATH_BLOCKED:'Cần giữ lối vào, lối phục vụ và ghế tiếp cận.',INVALID_PRICE:'Giá không hợp lệ.',STALE_VERSION:'Dữ liệu vừa thay đổi. Hãy kiểm tra và xác nhận lại.',RECOVERY_LOCKED:'Chưa đủ điều kiện nhận hỗ trợ.',INVALID_QUANTITY:'Nhập số lượng nguyên hợp lệ.',CONFIRM_DISCARD:'Cần xác nhận số sữa phải bỏ.',INVALID_DISCARD:'Số lượng bỏ không hợp lệ.',INVALID_REQUEST:'Yêu cầu không hợp lệ.',INVALID_COMMAND:'Thao tác không hợp lệ.',INVALID_SKU:'Vật phẩm không hợp lệ.',UNKNOWN_ITEM:'Không tìm thấy vật phẩm.',INVALID_LAYOUT:'Vị trí vật phẩm không hợp lệ.',INSUFFICIENT_STOCK:'Không đủ nguyên liệu.',INVALID_TIME:'Thời gian không hợp lệ.',REQUEST_ID_CONFLICT:'Mã yêu cầu đã được sử dụng.',NETWORK:'Mất kết nối. Dữ liệu có thể đã cũ.'};
let state=null,now=Date.now(),active=null,ghost=null,busy=false,connected=true,unknown=null,confirmAction=null,images={},journey=null,lastMotionTime=null,layoutKey=null,visualSale=false,storageOK=true,raf=0,sceneReady=false;let drafts={};const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');let reduce=motionPreference.matches;let ghostValidation=null;
const canvas=$('scene'),ctx=canvas.getContext('2d'),O=[640,180],project=(x,y)=>[O[0]+(x-y)*64,O[1]+(x+y)*32],unproject=(x,y)=>{let a=(x-O[0])/64,b=(y-O[1])/32;return [Math.floor((a+b)/2+.5),Math.floor((b-a)/2+.5)]};
const esc=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
function notify(t){$('toast').textContent=t}
function save(){if(!demo)return;try{localStorage.setItem(SAVE,JSON.stringify({state,now}));storageOK=true}catch(e){storageOK=false;$('modeLabel').textContent='Demo giờ giả lập · Không thể lưu trên trình duyệt này'}}
function snapshot(s,announce=true){let previous=state?.sales??s.sales;state=s;if(announce&&s.sales>previous){visualSale=true;notify('Đã bán '+fmt(s.sales-previous)+' ly · Tiền và kho đã cập nhật.')}hud();invalidateScene()}
function hud(){if(!state)return;$('cash').textContent=fmt(state.cash);$('stock').textContent=fmt(state.used)+'/'+fmt(state.capacity);$('status').textContent=!connected?'Mất kết nối':state.inventory.coffee===0?'Hết cà phê':state.inventory.milk===0?'Hết sữa':'Đang mở';$('status').classList.toggle('warn',!connected||!state.inventory.coffee||!state.inventory.milk);$('worldState').textContent=state.inventory.coffee?'Đang phục vụ':state.cash>=2?'Cần nhập nguyên liệu':'Cần hỗ trợ nguyên liệu';$('labHour').textContent='Giờ demo '+fmt(state.lastHour-C.hour(startTime));$('lab').hidden=!demo;for(const el of document.querySelectorAll('.tool,#stockButton'))el.disabled=!state;for(const el of document.querySelectorAll('#hourBtn,#dayBtn,#resetBtn'))el.disabled=busy}
let startTime=now;
const PENDING='cafe-v019-local-pending-v1';let refreshSequence=0;
function rememberPending(a){try{sessionStorage.setItem(PENDING,JSON.stringify(a));return true}catch{return false}}
function clearPending(){try{sessionStorage.removeItem(PENDING)}catch{}unknown=null}
function loadPending(){try{const raw=sessionStorage.getItem(PENDING);if(!raw)return null;const a=JSON.parse(raw);return a&&typeof a.requestId==='string'&&typeof a.type==='string'&&Number.isSafeInteger(a.expectedVersion)?a:null}catch{return null}}
function validView(s){return !!s&&Number.isSafeInteger(s.version)&&Number.isSafeInteger(s.cash)&&s.cash>=0&&!!s.inventory&&!!s.report&&Array.isArray(s.layout)}
async function apiJSON(url,options={}){const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),10000);try{const response=await fetch(url,{...options,signal:controller.signal});if(response.status>=500)throw Error('Server unavailable');const body=await response.json();return {response,body}}finally{clearTimeout(timeout)}}

function demoInit(){try{const old=JSON.parse(localStorage.getItem(SAVE)||'null');if(old&&old.state?.schema===1&&Number.isFinite(old.now)){now=old.now;startTime=old.state.demoStart??now;state=C.view(old.state,now);return}}catch(e){storageOK=false}let s=C.starter(now);s.demoStart=now;startTime=now;state=C.view(s,now);save()}
async function refresh(){
 const seq=++refreshSequence;
 try{const {response,body:s}=await apiJSON('/api/state',{cache:'no-store'});if(!response.ok||!validView(s))throw Error('Invalid state');
  if(seq!==refreshSequence)return false;
  if(state&&s.version<state.version)return false;
  const changed=!state||s.version!==state.version,wasDisconnected=!connected;connected=true;snapshot(s);
  if(active&&!busy&&(changed||wasDisconnected)){if(changed)notify('Dữ liệu đã cập nhật · Kiểm tra lại trước khi xác nhận.');render()}
  return true;
 }catch(e){if(seq!==refreshSequence)return false;connected=false;hud();notify(errors.NETWORK);if(active&&!busy)render();return false}
}
function newId(){return globalThis.crypto?.randomUUID?.()||'r_'+Date.now()+'_'+Math.random().toString(36).slice(2)}
async function send(action,retry=false){
 if(!state||busy)return;if(unknown&&!retry){notify('Có một yêu cầu chưa rõ kết quả. Thử lại yêu cầu cũ trước.');if(!active)panel('inventory');else render();return}
 if(!demo&&!retry&&!connected){notify(errors.NETWORK);render();return}
 const a=retry?unknown:{...action,expectedVersion:action.expectedVersion??state.version,requestId:newId()};if(!a)return;
 if(!demo&&!rememberPending(a)){notify('Không thể lưu mã giao dịch để thử lại. Chưa gửi yêu cầu.');return}
 if(!demo){unknown=a;refreshSequence++}
 busy=true;hud();render();
 try{
  if(demo){const n=C.command(state,a,now);snapshot(C.view(n,now));save();unknown=null}
  else{
   const {response:r,body:z}=await apiJSON('/api/command',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(a)});
   const accepted=r.ok&&z?.ok===true&&validView(z.state),rejected=r.status===409&&z?.ok===false&&typeof z.code==='string'&&Object.hasOwn(errors,z.code);
   if(!accepted&&!rejected)throw Error('Unconfirmed command outcome');
   connected=true;clearPending();if(validView(z.state)&&z.state.version>=state.version)snapshot(z.state);
   if(!z.ok){await refresh();throw Object.assign(new Error(z.code),{code:z.code})}
   const refreshed=await refresh();if(!refreshed)notify('Đã xác nhận giao dịch · Chưa thể tải dữ liệu mới.');
  }
  if(a.type==='buy'){delete drafts.qc;delete drafts.qm}else if(a.type==='prices'){delete drafts.pb;delete drafts.pm}else if(a.type==='discard'){delete drafts.discardQty;delete drafts.discardType}ghost=null;if(connected)notify('Đã lưu thay đổi.');
 }catch(e){if(!demo&&!e.code){unknown=a;connected=false;notify('Chưa rõ kết quả giao dịch. Hãy thử lại cùng yêu cầu.');if(!active)panel('inventory')}else notify(errors[e.code]||e.message||'Không thực hiện được.')}
 finally{busy=false;hud();render()}
}
function advance(n){if(!demo||busy)return;let prev=state.sales;now+=n*C.HOUR;snapshot(C.view(C.settle(state,now),now));save();render();if(prev===state.sales)notify('Đã qua '+n+' giờ · Không phát sinh giao dịch.')}
function confirm(title,text,a){if($('confirmDialog').open||busy)return;confirmAction={...a,expectedVersion:state?.version};$('confirmTitle').textContent=title;$('confirmText').textContent=text;$('confirmDialog').showModal();$('cancelConfirm').focus()}
$('confirmDialog').addEventListener('cancel',()=>{confirmAction=null});
$('cancelConfirm').onclick=()=>{$('confirmDialog').close();confirmAction=null};$('acceptConfirm').onclick=()=>{const a=confirmAction;$('confirmDialog').close();confirmAction=null;if(a?.reset){now=Date.now();startTime=now;let s=C.starter(now);s.demoStart=now;snapshot(C.view(s,now),false);journey=null;layoutKey=null;visualSale=false;drafts={};save();ghost=null;notify('Đã đặt lại bản chơi thử.');render()}else if(a)send(a)};
$('hourBtn').onclick=()=>advance(1);$('dayBtn').onclick=()=>advance(24);$('resetBtn').onclick=()=>confirm('Đặt lại bản thử','Xóa riêng tiến trình demo trên thiết bị này?',{reset:true});
function panel(which){if(!state)return;if(active!==which)ghost=null;active=which;$('panel').hidden=!which;$('main').classList.toggle('open',!!which);$('main').dataset.panel=which||'';document.querySelectorAll('.tool').forEach(b=>{const on=b.dataset.panel===which;b.classList.toggle('selected',on);b.setAttribute('aria-pressed',String(on))});render()}
let panelTrigger=null;
function closePanel(){let old=active;panel(null);(panelTrigger||document.querySelector('.tool[data-panel="'+old+'"]'))?.focus();panelTrigger=null}
document.querySelectorAll('.tool').forEach(b=>{b.setAttribute('aria-controls','panel');b.setAttribute('aria-pressed','false');b.onclick=()=>{if(active===b.dataset.panel)closePanel();else{panelTrigger=b;panel(b.dataset.panel)}}});
$('stockButton').setAttribute('aria-controls','panel');$('stockButton').onclick=()=>{panelTrigger=$('stockButton');panel('inventory')};$('closePanel').onclick=closePanel;
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('confirmDialog').open&&active)closePanel()});
const ic=(id)=>'<img class="icon-img" alt="" src="'+ART.icons[id]+'">',disable=b=>b?' disabled':'',cash=n=>fmt(n)+' tiền',wrap=(x)=>'<div class="group">'+x+'</div>',line=(l,r)=>'<div class="line"><span>'+l+'</span><strong>'+r+'</strong></div>';
function qtyInput(id,initial=0,max=600){return '<input class="qty" id="'+id+'" aria-label="'+(id==='qc'?'Số lượng cà phê':id==='qm'?'Số lượng sữa':'Số lượng')+'" type="number" min="0" max="'+max+'" step="1" value="'+initial+'">'}
function setGhost(sku,id=null){const o=id===null?null:state.layout.find(x=>x.id===id);ghost={type:id===null?'place':'move',sku,id,x:o?.x??5,y:o?.y??3,r:o?.r??0};active='build';$('main').dataset.panel='build';$('panelTitle').textContent=titles.build;document.querySelectorAll('.tool').forEach(b=>{const on=b.dataset.panel==='build';b.classList.toggle('selected',on);b.setAttribute('aria-pressed',String(on))});render()}
function validGhost(){
 if(!ghost)return '';
 const key=JSON.stringify([ghost.type,ghost.sku,ghost.id,ghost.x,ghost.y,ghost.r]);
 if(ghostValidation?.state===state&&ghostValidation.key===key)return ghostValidation.error;
 let error='';try{C.preview(state,ghost)}catch(e){error=errors[e.code]||e.code||'Vị trí không hợp lệ.'}
 ghostValidation={state,key,error};return error
}
function render(){invalidateScene();if(!active||!state)return;const B=$('panelBody');$('panelTitle').textContent=titles[active];let html='';const locked=busy||(!demo&&!connected)||!!unknown;
 if(unknown)html+='<div class="notice">Chưa rõ kết quả yêu cầu trước. <button id="retry"'+disable(busy)+'>Thử lại</button></div>';
 if(active==='inventory'){
  let f=Math.min(100,100*state.used/state.capacity);
  html+=wrap(line('Sức chứa chung',fmt(state.used)+' / '+fmt(state.capacity))+'<div class="track"><span style="width:'+f+'%"></span></div>');
  html+=wrap('<div class="line"><div class="row">'+ic('hud.coffee_black')+'<div><b>Cà phê</b><div class="sub">Có '+fmt(state.inventory.coffee)+' · 2 tiền/đv</div></div></div>'+qtyInput('qc',0,state.capacity)+'</div><div class="line"><div class="row">'+ic('hud.milk')+'<div><b>Sữa</b><div class="sub">Có '+fmt(state.inventory.milk)+' · 1 tiền/đv</div></div></div>'+qtyInput('qm',0,state.capacity)+'</div><div id="estimate"></div><button class="primary wide" id="buyConfirm" disabled>Tiếp tục</button>');
  html+=wrap('<b>Bỏ nguyên liệu</b><p class="sub">Không hoàn tiền.</p><div class="line"><select id="discardType" aria-label="Loại nguyên liệu bỏ"><option value="coffee">Cà phê</option><option value="milk">Sữa</option></select>'+qtyInput('discardQty',1,state.capacity)+'</div><button id="discard" class="danger wide"'+disable(locked)+'>Xác nhận bỏ</button>');
  if(!state.inventory.coffee){let r=state.recovery;html+=wrap('<b>Hỗ trợ nguyên liệu</b><p>'+(r.eligible?'Nhận 5 cà phê miễn phí.'+(r.drop?' Cần bỏ '+r.drop+' sữa để đủ chỗ.':''):state.cash>=2?'Bạn vẫn có thể nhập cà phê bằng số tiền hiện có.':r.next?'Có thể nhận lại khi đủ 24 giờ kể từ lần trước.':'Chưa đủ điều kiện.')+'</p><button id="recovery" class="primary wide"'+disable(locked||!r.eligible)+'>Nhận 5 cà phê</button>')}
 }else if(active==='menu'){
  let p=state.pending?.prices||state.prices;html+=wrap('<div class="line"><div class="row">'+ic('hud.coffee_black')+'<div><b>Cà phê đen</b><div class="sub">Hiện tại '+cash(state.prices.black)+' · 1 cà phê</div></div></div><input id="pb" class="qty" aria-label="Giá cà phê đen" type="number" min="3" max="8" value="'+p.black+'"></div><div class="line"><div class="row">'+ic('hud.coffee_milk')+'<div><b>Cà phê sữa</b><div class="sub">Hiện tại '+cash(state.prices.milk)+' · Cà phê + sữa</div></div></div><input id="pm" class="qty" aria-label="Giá cà phê sữa" type="number" min="4" max="10" value="'+p.milk+'"></div><p id="demand" class="sub"></p><button class="primary wide" id="savePrices" disabled>Lưu giá</button>');
  if(state.pending)html+='<p class="notice">Giá chờ áp dụng: đen '+state.pending.prices.black+' · sữa '+state.pending.prices.milk+'; từ biên giờ tiếp theo.</p>';
 }else if(active==='report'){
  let r=state.report;html+='<p class="sub">Từ lúc mở quán · Dữ liệu đã xác nhận</p><div class="stats">'+[['Doanh thu',r.revenue],['Giá vốn',r.cogs],['Lợi nhuận gộp',r.revenue-r.cogs],['Số dư',state.cash],['Tiền nhập hàng',r.purchases],['Đầu tư',r.investments]].map(([k,v])=>'<div class="stat">'+k+'<b>'+fmt(v)+'</b><small>tiền</small></div>').join('')+'</div>'+wrap(line('Cà phê đen',fmt(r.black)+' ly')+line('Cà phê sữa',fmt(r.milk)+' ly')+line('Đã bán',fmt(state.sales)+' ly')+line('Đơn không phục vụ',fmt(r.stockouts))+line('Hỗ trợ',fmt(r.recovery)+' cà phê')+line('Giá vốn hàng đã bỏ',cash(r.discardCost)))+'<p class="sub">Số dư = 100 + doanh thu − nhập hàng − đầu tư. Giá vốn không bị trừ lần hai.</p>';
 }else if(active==='shop'){
  html+='<p class="sub">Chọn vật phẩm rồi đặt trên đất; chỉ trừ tiền khi xác nhận. Mô hình chưa có art dùng ô nhãn tạm.</p><div class="catalog">'+Object.entries(C.CATALOG).filter(([k])=>k!=='cart').map(([k,c])=>{let u=C.unlock(state,k);return '<div class="sku"><b>'+esc(c.name)+'</b><span>'+cash(c.price)+'</span><small>'+c.w+'×'+c.h+(c.need?' · '+fmt(c.need)+' ly':'')+'</small>'+(u?'<small>'+esc(errors[u])+'</small>':'')+'<button data-buy="'+k+'"'+disable(locked||!!u||state.cash<c.price)+'>Chọn</button></div>'}).join('')+'</div>';
 }else if(active==='build'){
  if(!ghost){html+='<p class="sub">Chọn vật phẩm sở hữu để di chuyển hoặc cất. Vị trí chưa thay đổi khi xem trước.</p>'+state.layout.map(o=>wrap('<div class="line"><div><b>'+esc(C.CATALOG[o.sku].name)+'</b><div class="sub">'+(o.x===null?'Trong kho':'Ô '+(o.x+1)+', '+(o.y+1))+'</div></div><button class="small" data-move="'+o.id+'"'+disable(locked)+'>Đặt</button></div>'+(o.sku!=='cart'&&o.x!==null?'<button class="flat small wide" data-stash="'+o.id+'"'+disable(locked)+'>Cất vào kho</button>':''))).join('')+'<button id="goShop" class="primary wide">Mua thêm vật phẩm</button>'}
  else{let error=validGhost();html+=wrap('<b>'+esc(C.CATALOG[ghost.sku].name)+'</b><p class="sub">'+(ghost.type==='place'?cash(C.CATALOG[ghost.sku].price):'Di chuyển miễn phí')+' · Chạm ô trên đất hoặc chọn tọa độ.</p><div class="coords"><label>Cột (1–8)<input id="gx" type="number" min="1" max="8" value="'+(ghost.x+1)+'"></label><label>Hàng (1–8)<input id="gy" type="number" min="1" max="8" value="'+(ghost.y+1)+'"></label></div><p id="ghostError" class="'+(error?'error':'sub')+'">'+esc(error||'Vị trí hợp lệ')+'</p><div class="actions"><button id="rotate" class="flat">Xoay 90°</button><button id="cancelGhost" class="flat">Hủy</button></div><button id="commitGhost" class="primary wide"'+disable(locked||!!error)+'>Xác nhận đặt</button>')}
 }
 B.innerHTML=html;
 for(const key of active==='inventory'?['qc','qm','discardType','discardQty']:active==='menu'?['pb','pm']:[]){let el=$(key);if(!el)continue;if(Object.hasOwn(drafts,key))el.value=drafts[key];el.onchange=()=>{drafts[key]=el.value}}
 if($('retry'))$('retry').onclick=()=>send(null,true);
 if(active==='inventory'){
  const calc=()=>{let c=+$('qc').value,m=+$('qm').value,cost=c*2+m,valid=$('qc').value!==''&&$('qm').value!==''&&Number.isInteger(c)&&Number.isInteger(m)&&c>=0&&m>=0&&c+m>0&&state.used+c+m<=state.capacity&&cost<=state.cash;$('estimate').innerHTML=line('Tổng chi phí',cash(cost))+line('Tiền sau nhập',cash(state.cash-cost))+(valid||c+m===0?'':'<p class="error">Kiểm tra số lượng, sức chứa và số dư.</p>');$('buyConfirm').disabled=!valid||locked};$('qc').oninput=()=>{drafts.qc=$('qc').value;drafts.qm=$('qm').value;calc()};$('qm').oninput=()=>{drafts.qc=$('qc').value;drafts.qm=$('qm').value;calc()};$('discardQty').oninput=()=>{drafts.discardQty=$('discardQty').value};calc();$('buyConfirm').onclick=()=>{let c=+$('qc').value,m=+$('qm').value;confirm('Nhập nguyên liệu','Nhập '+c+' cà phê và '+m+' sữa, chi '+cash(c*2+m)+'.',{type:'buy',coffee:c,milk:m})};
  $('discard').onclick=()=>{let item=$('discardType').value,n=+$('discardQty').value;if(!Number.isInteger(n)||n<1||n>state.inventory[item])return notify('Số lượng bỏ không hợp lệ.');confirm('Bỏ nguyên liệu','Bỏ '+n+' '+(item==='coffee'?'cà phê':'sữa')+'. Không hoàn tiền.',{type:'discard',item,qty:n,confirm:true})};
  if($('recovery'))$('recovery').onclick=()=>confirm('Hỗ trợ nguyên liệu','Nhận 5 cà phê.'+(state.recovery.drop?' Bỏ '+state.recovery.drop+' sữa, không hoàn tiền.':''),{type:'recovery',confirm:true,drop:state.recovery.drop});
 }
 if(active==='menu'){const calc=()=>{let b=+$('pb').value,m=+$('pm').value,v=Number.isInteger(b)&&Number.isInteger(m)&&b>=3&&b<=8&&m>=4&&m<=10,base=state.pending?.prices||state.prices;if(v){let d=C.demand({black:b,milk:m},state.rate);$('demand').textContent='Ước tính nhu cầu: '+d.black.toFixed(1)+' đen · '+d.milk.toFixed(1)+' sữa/giờ. Chưa tính tồn kho.'}else $('demand').textContent='Giá ngoài phạm vi cho phép.';$('savePrices').disabled=locked||!v||b===base.black&&m===base.milk};$('pb').oninput=()=>{drafts.pb=$('pb').value;drafts.pm=$('pm').value;calc()};$('pm').oninput=()=>{drafts.pb=$('pb').value;drafts.pm=$('pm').value;calc()};calc();$('savePrices').onclick=()=>confirm('Đổi giá bán','Đen '+$('pb').value+' tiền, sữa '+$('pm').value+' tiền. Áp dụng từ giờ tiếp theo.',{type:'prices',black:+$('pb').value,milk:+$('pm').value})}
 B.querySelectorAll('[data-buy]').forEach(b=>b.onclick=()=>setGhost(b.dataset.buy));B.querySelectorAll('[data-move]').forEach(b=>b.onclick=()=>{let o=state.layout.find(x=>x.id===+b.dataset.move);setGhost(o.sku,o.id)});B.querySelectorAll('[data-stash]').forEach(b=>b.onclick=()=>confirm('Cất vật phẩm','Không hoàn tiền. Lối phục vụ phải còn hợp lệ.',{type:'stash',id:+b.dataset.stash}));
 if($('goShop'))$('goShop').onclick=()=>panel('shop');if(ghost&&active==='build'){$('rotate').onclick=()=>{ghost.r=(ghost.r+1)%4;render()};$('cancelGhost').onclick=()=>{ghost=null;render()};const coord=()=>{ghost.x=+$('gx').value-1;ghost.y=+$('gy').value-1;let e=validGhost();$('ghostError').textContent=e||'Vị trí hợp lệ';$('ghostError').className=e?'error':'sub';$('commitGhost').disabled=locked||!!e;invalidateScene()};$('gx').oninput=coord;$('gy').oninput=coord;$('commitGhost').onclick=()=>confirm('Xác nhận vị trí',C.CATALOG[ghost.sku].name+' · '+(ghost.type==='place'?'Chi '+cash(C.CATALOG[ghost.sku].price):'Miễn phí'),{...ghost})}
}
function diamond(x,y){const [a,b]=project(x,y);ctx.beginPath();ctx.moveTo(a,b-32);ctx.lineTo(a+64,b);ctx.lineTo(a,b+32);ctx.lineTo(a-64,b);ctx.closePath()}
function sprite(id,x,y,alpha=1){const f=M.frames[id];if(!f||!images[f.page])return;const [a,b,w,h]=f.rect,anchor=f.anchorPx,scale=f.drawScale??(.5*(f.displayScale??1));ctx.save();ctx.globalAlpha=alpha;ctx.drawImage(images[f.page],a,b,w,h,x-anchor[0]*scale,y-anchor[1]*scale,w*scale,h*scale);ctx.restore()}
function placeholder(o,p){ctx.save();ctx.fillStyle='#cfaa71';ctx.strokeStyle='#8b6840';ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(p[0]-47,p[1]-58,94,49,8);ctx.fill();ctx.stroke();ctx.fillStyle='#382c21';ctx.font='bold 13px system-ui';ctx.textAlign='center';ctx.fillText(C.CATALOG[o.sku].name,p[0],p[1]-36,90);ctx.font='11px system-ui';ctx.fillText('Mẫu tạm',p[0],p[1]-19);ctx.restore()}
function center(o){let a=C.cells(o);return [a.reduce((s,v)=>s+v[0],0)/a.length,a.reduce((s,v)=>s+v[1],0)/a.length]}
function visualFrame(o){return o.sku==='cart'&&o.r===0?'world.cart.a':o.sku==='stool'?'world.stool.a':null}
// Preserve owner-approved NPC artwork. Controller poses are independent of art.
function restoreNpcFrame(n){return ArticulatedWalk.select(n,OriginalGait)}
function npc(t,layout){
 try{
  const key=JSON.stringify(layout);if(key!==layoutKey||!journey){const p=C.paths(layout);journey=new CafeMotion.Journey(p);layoutKey=key;lastMotionTime=t}
  if(visualSale){journey.sale();visualSale=false}
  if(reduce)return restoreNpcFrame(CafeMotion.pose('idle',journey.paths.route[0]));
  let dt=lastMotionTime===null?0:Math.max(0,(t-lastMotionTime)/1000);lastMotionTime=t;
  let n=restoreNpcFrame(journey.advance(dt));
  if(n?.seatItem){let o=n.seatItem,f=M.frames['world.stool.a'],a=M.frames[n.id],sc=f.displayScale??1,ac=a.displayScale??1,pos=project(o.x,o.y);
    n={...n,xy:[pos[0]+(f.marksPx.seat[0]-f.anchorPx[0])*sc/2-(a.marksPx.hipSeat[0]-a.anchorPx[0])*ac/2,pos[1]+(f.marksPx.seat[1]-f.anchorPx[1])*sc/2-(a.marksPx.hipSeat[1]-a.anchorPx[1])*ac/2]};
  }
  return n
 }catch(e){console.error(e);return null}
}

function draw(t){if(!state||!images.world)return;ctx.clearRect(0,0,1280,800);ctx.drawImage(images.park,0,0,1280,800);
 ctx.save();ctx.strokeStyle='#f9f7e0';ctx.lineWidth=2;ctx.beginPath();let corners=[[-.5,-.5],[7.5,-.5],[7.5,7.5],[-.5,7.5]];corners.forEach(([x,y],i)=>{let p=project(x,y);if(i===0)ctx.moveTo(...p);else ctx.lineTo(...p)});ctx.closePath();ctx.stroke();ctx.restore();
 if(active==='build'){for(let x=0;x<8;x++)for(let y=0;y<8;y++){diamond(x,y);ctx.strokeStyle='#66795c66';ctx.lineWidth=1;ctx.stroke()}}
 const items=[...M.scene.props,...M.scene.decorCandidate].map(p=>({id:p.frame,at:p.at,depth:p.depth}));for(const o of state.layout){if(o.x===null)continue;let at=center(o),c=C.CATALOG[o.sku];if(c.floor){for(const pt of C.cells(o)){diamond(...pt);ctx.fillStyle='#dbca9e88';ctx.fill()}continue}items.push({id:visualFrame(o),o,at,depth:at[0]+at[1]+.05})}
 let n=npc(t,state.layout);if(n)items.push(n);items.sort((a,b)=>a.depth-b.depth);for(const it of items){let p=it.xy||project(...it.at);if(it.id){const f=M.frames[it.id];if(f&&!it.xy){let n=f.rect[2]*(f.drawScale??(.5*(f.displayScale??1)));ctx.save();ctx.fillStyle='rgba(53,48,30,.12)';ctx.beginPath();ctx.ellipse(p[0]+3,p[1]+3,Math.max(10,Math.min(n*.24,43)),Math.max(4,Math.min(n*.09,14)),0,0,Math.PI*2);ctx.fill();ctx.restore()}if(!it.gait||!(it.articulated?ArticulatedWalk.draw(ctx,images[M.frames[it.id].page],M.frames[it.id],it,...p):OriginalGait.draw(ctx,images[M.frames[it.id].page],M.frames[it.id],it,...p)))sprite(it.id,...p)}else placeholder(it.o,p)}
 if(ghost){try{let valid=!validGhost();for(const [x,y] of C.cells(ghost)){diamond(x,y);ctx.fillStyle=valid?'#498e5266':'#c64a4066';ctx.fill();ctx.strokeStyle=valid?'#2f743d':'#ad2b27';ctx.lineWidth=2;ctx.stroke()}const p=project(...center(ghost));let id=visualFrame(ghost);if(id)sprite(id,...p,.63);else placeholder(ghost,p)}catch{}}
}
// Single RAF when visible. Reduced motion renders only on meaningful scene changes.
function invalidateScene(){if(sceneReady&&!document.hidden&&!raf)raf=requestAnimationFrame(tick)}
function stopScene(){if(raf)cancelAnimationFrame(raf);raf=0;lastMotionTime=null}
function tick(t){raf=0;if(!sceneReady||document.hidden)return;draw(t);if(!reduce)invalidateScene()}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopScene();else invalidateScene()});
motionPreference.addEventListener?.('change',e=>{reduce=e.matches;stopScene();invalidateScene()});
function scenePoint(clientX,clientY,r){const scale=Math.min(r.width/1280,r.height/800);if(!Number.isFinite(scale)||scale<=0)return null;
 const x=(clientX-r.left-(r.width-1280*scale)/2)/scale,y=(clientY-r.top-(r.height-800*scale)/2)/scale;
 return x>=0&&x<=1280&&y>=0&&y<=800?[x,y]:null
}
canvas.addEventListener('click',e=>{if(!ghost||active!=='build'||busy)return;const p=scenePoint(e.clientX,e.clientY,canvas.getBoundingClientRect());if(!p)return;let [gx,gy]=unproject(...p);if(gx>=0&&gx<8&&gy>=0&&gy<8){ghost.x=gx;ghost.y=gy;render()}});
async function init(){document.querySelectorAll('[data-icon]').forEach(e=>e.src=ART.icons[e.dataset.icon]);await Promise.all(Object.entries(ART.sources).map(([k,v])=>new Promise((resolve,reject)=>{let im=new Image();im.onload=()=>{images[k]=im;resolve()};im.onerror=reject;im.src=v})));if(demo){$('modeLabel').textContent='Demo local · Giờ giả lập · Không phải server thật';demoInit();hud();notify('Nhập nguyên liệu trong Kho để bắt đầu.');save()}else{$('modeLabel').textContent='Server local · Giờ thực · Một plot thử nghiệm';unknown=loadPending();await refresh();if(unknown&&state){panel('inventory');notify('Có giao dịch chưa rõ kết quả. Thử lại cùng yêu cầu.')}else if(state)notify('Nhập nguyên liệu trong Kho để bắt đầu.');setInterval(async()=>{if(!busy){await refresh();if(unknown&&state&&!active)panel('inventory')}},10000)}sceneReady=true;invalidateScene();window.__cafeReady=true}
init().catch(e=>{notify('Không thể nạp bản chơi thử.');console.error(e)});
window.__cafeProbe={get state(){return state},get active(){return active},get ghost(){return ghost},get journey(){return journey},draw,advance,panel};
