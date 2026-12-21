// All screens share this store. UI emits intentions; only confirmed gateway responses change state.
const newId=()=>globalThis.crypto?.randomUUID?.()||'r_'+Date.now()+'_'+Math.random().toString(36).slice(2);
export function createGameSession(gateway,{demo,idFactory=newId,pendingJournal}={}){
  let model=Object.freeze({snapshot:null,busy:false,pending:null,error:null,notice:null});
  const listeners=new Set();
  function publish(patch){model=Object.freeze({...model,...patch});for(const l of listeners)l()}
  function apply(snapshot,{allowReset=false}={}){
    if(!snapshot)return;
    if(allowReset||!model.snapshot||snapshot.state.version>=model.snapshot.state.version){publish({snapshot});}
  }
  async function load(){if(model.busy||model.pending)return false;publish({busy:true,error:null});try{apply(await gateway.read());if(pendingJournal){try{const old=pendingJournal.read();if(old)publish({pending:old,error:'UNKNOWN_OUTCOME'})}catch{publish({error:'PENDING_STORAGE'});return false}}return true}catch{publish({error:'NETWORK'});return false}finally{publish({busy:false})}}
  // No optimistic balance updates. Unknown transport outcomes retain the identical command for retry.
  async function submit(action,{expectedVersion}={}){
    if(model.busy||model.pending||!model.snapshot)return false;
    if(model.snapshot.mode==='online'&&!pendingJournal){publish({error:'PENDING_STORAGE'});return false;}
    const request={...action,expectedVersion:expectedVersion??model.snapshot.state.version,requestId:idFactory()};
    try{pendingJournal?.write(request)}catch{publish({error:'PENDING_STORAGE'});return false;}
    return execute(request);
  }
  async function execute(request){
    publish({pending:request,busy:true,error:null,notice:null});
    try{const result=await gateway.execute(request);
      if(!result||typeof result.ok!=='boolean'||(result.ok&&!result.snapshot)||(!result.ok&&typeof result.code!=='string'))throw Error('UNKNOWN_RESULT');
      apply(result.snapshot);try{pendingJournal?.clear()}catch{publish({error:'PENDING_STORAGE'});return false;}publish({pending:null,error:result.ok?null:result.code,notice:result.ok?(request.type==='collect'?'Đã thu tiền bán hàng.':request.type==='buyItem'?'Đã mua vật dụng. Vào Xây dựng để đặt.':'Đã lưu thay đổi.'):null});return result.ok;
    }catch{publish({error:'UNKNOWN_OUTCOME'});return false}
    finally{publish({busy:false})}
  }
  async function retry(){if(model.busy||!model.pending)return false;return execute(model.pending)}
  async function advance(hours){if(!demo||model.busy||model.pending||!model.snapshot)return false;publish({busy:true,error:null,notice:null});try{const before=model.snapshot.state.sales;apply(await demo.advance(hours));const sold=model.snapshot.state.sales-before;publish({notice:sold>0?'Đã bán '+sold+' ly · '+(model.snapshot.state.uncollectedCash!==undefined?'Nhấn xe cà phê để thu tiền.':'Tiền và kho đã cập nhật.'):'Đã qua '+hours+' giờ · Không phát sinh giao dịch.'});return true}catch{publish({error:'DEMO_FAILURE'});return false}finally{publish({busy:false})}}
  async function reset(){if(!demo||model.busy||model.pending)return false;publish({busy:true,error:null});try{apply(await demo.reset(),{allowReset:true});publish({notice:'Đã đặt lại bản chơi thử.'});return true}catch{publish({error:'DEMO_FAILURE'});return false}finally{publish({busy:false})}}
  return {getSnapshot:()=>model,subscribe(cb){listeners.add(cb);return()=>listeners.delete(cb)},load,submit,retry,advance,reset,elapsedHours:()=>demo?.elapsedHours()??0,hasDemo:!!demo};
}
