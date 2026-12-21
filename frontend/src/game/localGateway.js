import {core} from './domain.js';
export const DEMO_KEY = 'cafe-v024-react-demo-v1';
const copy=core.clone;
const validEnvelope=x=>x?.version===1&&Number.isSafeInteger(x.now)&&x.now>=0&&Number.isSafeInteger(x.startTime)&&x.startTime<=x.now&&x.state?.schema===1&&Number.isSafeInteger(x.state.version)&&Array.isArray(x.state.layout)&&Array.isArray(x.receipts);
const canonical=x=>JSON.stringify(Object.fromEntries(Object.entries(x).sort(([a],[b])=>a.localeCompare(b))));
const envelopeValid=a=>a&&typeof a==='object'&&!Array.isArray(a)&&typeof a.type==='string'&&Number.isSafeInteger(a.expectedVersion)&&a.expectedVersion>=0&&typeof a.requestId==='string'&&/^[a-zA-Z0-9_-]{8,96}$/.test(a.requestId);
const fresh=now=>({version:1,now,startTime:now,state:core.starter(now),receipts:[]});
/**
 * Device-local demo only. One durable envelope (state, simulated clock, receipts).
 * Never sent to the future backend; balance and timestamps on an online account come from server.
 * Browser storage failures become a visible memory-only demo, not a fake saved state.
 */
export function createLocalGateway({storage,clock=Date.now,key=DEMO_KEY}={}){
  let persistent=!!storage;let data;
  try{const raw=storage?.getItem(key);const parsed=raw?JSON.parse(raw):null;if(parsed&&validEnvelope(parsed)){core.view(parsed.state,parsed.now);core.paths(parsed.state.layout);data=parsed;}else if(raw){persistent=false;}}
  catch{persistent=false;}
  if(!data)data=fresh(clock());
  const commit=next=>{const encoded=JSON.stringify(next);if(persistent){try{storage.setItem(key,encoded)}catch{persistent=false}}data=next;};
  const snap=()=>({state:core.view(data.state,data.now),persistence:persistent?'device':'memory',mode:'demo'});
  if(persistent)commit(data);
  const gate={
    async read(){return snap()},
    async execute(a){
      if(!envelopeValid(a))return {ok:false,code:'INVALID_REQUEST',snapshot:snap()};
      const payload=canonical(a),orig=data.receipts.find(r=>r.id===a.requestId);
      if(orig){if(orig.payload!==payload)return {ok:false,code:'REQUEST_ID_CONFLICT',snapshot:snap()};
        return orig.ok?{ok:true,snapshot:snap()}:{ok:false,code:orig.code,detail:copy(orig.detail??null),snapshot:snap()};
      }
      let next=copy(data),res;
      try{next.state=core.command(next.state,a,next.now);res={ok:true}}
      catch(e){if(!(e instanceof core.GameError))throw e;res={ok:false,code:e.code,detail:e.detail}}
      // Same request never debits twice in this local demo. One commit includes the receipt.
      next.receipts.push({id:a.requestId,payload,...res});commit(next);
      return {...res,snapshot:snap()};
    }
  };
  const demo={
    async advance(hours){if(hours!==1&&hours!==24)throw new Error('INVALID_DEMO_ADVANCE');let n=copy(data);n.now+=hours*core.HOUR;n.state=core.settle(n.state,n.now);commit(n);return snap()},
    async reset(){commit(fresh(clock()));return snap()},
    elapsedHours(){return core.hour(data.now)-core.hour(data.startTime)}
  };
  return {gateway:gate,demo};
}
