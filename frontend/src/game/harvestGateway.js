// v0.26 additive local transaction boundary. The locked core is not edited.
// core.state.cash remains total business cash; uncollected is reserved inside
// the same atomic save, so spendable + reserved == total.
import {core} from './domain.js';
import {buyItems} from './itemPurchase.js';
import {DEMO_KEY as LEGACY_KEY} from './localGateway.js';
export const HARVEST_KEY='cafe-v026-harvest-demo-v1';
const copy=core.clone;
const canonical=x=>JSON.stringify(Object.fromEntries(Object.entries(x).sort(([a],[b])=>a.localeCompare(b))));
const valid=a=>a&&typeof a==='object'&&!Array.isArray(a)&&typeof a.type==='string'&&Number.isSafeInteger(a.expectedVersion)&&a.expectedVersion>=0&&typeof a.requestId==='string'&&/^[a-zA-Z0-9_-]{8,96}$/.test(a.requestId);
const baseValid=x=>Number.isSafeInteger(x?.now)&&x.now>=0&&Number.isSafeInteger(x.startTime)&&x.startTime<=x.now&&x.state?.schema===1&&Number.isSafeInteger(x.state.version)&&Number.isSafeInteger(x.state.cash)&&x.state.cash>=0&&Number.isSafeInteger(x.state.report?.revenue)&&Array.isArray(x.state.layout)&&Array.isArray(x.receipts);
const verify=x=>{if(!baseValid(x)||x.version!==2||!Number.isSafeInteger(x.uncollected)||x.uncollected<0||x.uncollected>x.state.cash||x.uncollected>x.state.report.revenue)throw Error('INVALID_ENVELOPE');core.view(x.state,x.now);core.paths(x.state.layout);return x};
const fresh=now=>({version:2,now,startTime:now,state:core.starter(now),uncollected:0,receipts:[]});
function settle(n){const before=n.state.report.revenue;n.state=core.settle(n.state,n.now);n.uncollected+=n.state.report.revenue-before;return n}
export function createHarvestGateway({storage,clock=Date.now,key=HARVEST_KEY,legacyKey=LEGACY_KEY}={}){
 let persistent=!!storage,data;
 try{const raw=storage?.getItem(key);if(raw)data=verify(JSON.parse(raw));else if(legacyKey){
  const old=storage?.getItem(legacyKey);if(old){const x=JSON.parse(old);if(x.version===1&&baseValid(x))data=verify({...x,version:2,uncollected:0,receipts:[]})}
 }}catch{persistent=false}
 if(!data)data=fresh(clock());
 const commit=n=>{verify(n);const encoded=JSON.stringify(n);if(persistent){try{storage.setItem(key,encoded)}catch{persistent=false}}data=n};
 const snap=()=>{const v=core.view(data.state,data.now);return {state:{...v,totalCash:v.cash,uncollectedCash:data.uncollected,cash:v.cash-data.uncollected},persistence:persistent?'device':'memory',mode:'demo'}};
 if(persistent)commit(data);
 const gateway={async read(){return snap()},async execute(a){
  if(!valid(a))return {ok:false,code:'INVALID_REQUEST',snapshot:snap()};
  const payload=canonical(a),orig=data.receipts.find(r=>r.id===a.requestId);
  if(orig){if(orig.payload!==payload)return {ok:false,code:'REQUEST_ID_CONFLICT',snapshot:snap()};return orig.ok?{ok:true,snapshot:snap()}:{ok:false,code:orig.code,detail:copy(orig.detail??null),snapshot:snap()}}
  let next=copy(data),res;
  try{
   // The demo's clock is already settled before a mutation. A stale request never collects twice.
   if(a.expectedVersion!==next.state.version)throw new core.GameError('STALE_VERSION',{version:next.state.version});
   if(a.type==='collect'){
    if(!next.uncollected)throw new core.GameError('NOTHING_TO_COLLECT');
    next.uncollected=0;next.state.version++;res={ok:true};
   }else{
    // Recovery eligibility must consider pending proceeds (not an opportunity to claim free stock).
    if(a.type==='recovery'&&!core.recoverInfo(next.state,next.now).eligible)throw new core.GameError('RECOVERY_LOCKED');
    const reserved=next.uncollected,spendable={...next.state,cash:next.state.cash-reserved};
    next.state=a.type==='buyItem'?buyItems(spendable,a):core.command(spendable,a,next.now);next.state.cash+=reserved;res={ok:true};
   }
  }catch(e){if(!(e instanceof core.GameError))throw e;res={ok:false,code:e.code,detail:e.detail};next=copy(data)}
  next.receipts.push({id:a.requestId,payload,...res});commit(next);return {...res,snapshot:snap()}
 }};
 const demo={async advance(hours){if(hours!==1&&hours!==24)throw Error('INVALID_DEMO_ADVANCE');let n=copy(data);n.now+=hours*core.HOUR;settle(n);commit(n);return snap()},async reset(){commit(fresh(clock()));return snap()},elapsedHours(){return core.hour(data.now)-core.hour(data.startTime)}};
 return {gateway,demo}
}
