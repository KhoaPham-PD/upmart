/* P0 loopback integration only. Real Node HTTP/SQLite. Single plot; no authentication,
   no public deployment, no browser engine, no production load claims. Synthetic data only. */
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),{performance}=require('node:perf_hooks');
const {DatabaseSync,backup}=require('node:sqlite'),C=require('../../prototype/v020/core'),{createStore,listen}=require('../../prototype/v020/server');
const results=[],measurements={};let serial=0;
const uid=()=> 'qa022_'+(++serial).toString().padStart(8,'0');
function checkInvariant(s){
 assert(Number.isSafeInteger(s.cash)&&s.cash>=0);
 assert.equal(s.cash,100+s.report.revenue-s.report.purchases-s.report.investments);
 assert(s.used>=0&&s.used<=s.capacity);
 assert.equal(s.used,s.inventory.coffee+s.inventory.milk);
 assert(C.paths(s.layout));
}
async function fixture(fn){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'cafe-p0-'));const dbFile=path.join(dir,'qa.sqlite');
 let clock=1000*C.HOUR,store,server,url;
 async function start(file=dbFile){store=createStore(file,()=>clock);server=await listen(store,0);url='http://127.0.0.1:'+server.address().port;}
 async function stop(){if(server){await new Promise((resolve,reject)=>server.close(e=>e?reject(e):resolve()));server=null;}if(store){store.close();store=null;}}
 const raw=async(route='/api/state',opts={})=>{let r=await fetch(url+route,opts);return {status:r.status,body:await r.json()}};
 const state=async()=>{let r=await raw();assert.equal(r.status,200);return r.body;};
 const post=async(a)=>raw('/api/command',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(a)});
 const command=(s,type,fields={})=>({requestId:uid(),expectedVersion:s.version,type,...fields});
 const buy=(s,coffee=1,milk=0)=>command(s,'buy',{coffee,milk});
 const ledger=()=>store.ledger();
 const execSql=sql=>{const d=new DatabaseSync(dbFile);try{return d.exec(sql)}finally{d.close()}};
 const count=kind=>ledger().filter(x=>x.kind===kind).length;
 try{await start();await fn({dir,dbFile,state,post,command,buy,ledger,count,execSql,advance:h=>{clock+=h*C.HOUR},time:()=>clock,restart:async(file=dbFile)=>{await stop();await start(file)},raw});}
 finally{await stop();fs.rmSync(dir,{recursive:true,force:true});}
}
async function test(id,name,fn){try{await fixture(fn);results.push({id,name,status:'PASS'});console.log(id,'PASS',name)}catch(e){results.push({id,name,status:'FAIL',detail:String(e.stack||e)});console.error(id,'FAIL',e)}}
(async()=>{
await test('P01','Concurrent starter reads: 24 requests, one starter grant',async f=>{
 const z=await Promise.all(Array.from({length:24},()=>f.state()));
 assert(z.every(s=>s.cash===100&&s.version===0));assert.equal(f.count('starter'),1);
});
await test('P02','30 independent requests at identical version: one winner',async f=>{
 const s=await f.state(),reqs=Array.from({length:30},()=>f.buy(s));
 const r=await Promise.all(reqs.map(f.post));assert.equal(r.filter(x=>x.body.ok).length,1);
 assert.equal(r.filter(x=>x.body.code==='STALE_VERSION').length,29);
 const e=await f.state();assert.equal(e.cash,98);assert.equal(e.used,1);assert.equal(f.count('buy'),1);checkInvariant(e);
});
await test('P03','30 simultaneous retries using identical request ID: one debit',async f=>{
 const a=f.buy(await f.state(),3,2),r=await Promise.all(Array.from({length:30},()=>f.post(a)));
 assert(r.every(x=>x.status===200));assert(r.every(x=>JSON.stringify(x)===JSON.stringify(r[0])));
 const s=await f.state();assert.equal(s.cash,92);assert.equal(s.used,5);assert.equal(f.count('buy'),1);checkInvariant(s);
});
await test('P04','Same request ID with different payload rejected even after DB reopen',async f=>{
 const a=f.buy(await f.state());const r=await f.post(a);assert(r.body.ok);await f.restart();
 assert.equal((await f.post({...a,coffee:4})).body.code,'REQUEST_ID_CONFLICT');
 assert.deepEqual(await f.post(a),r);assert.equal((await f.state()).cash,98);assert.equal(f.count('buy'),1);
});
await test('P05','Two devices: old version cannot debit after successful restock',async f=>{
 const a=await f.state(),b=await f.state();assert.deepEqual(a,b);
 assert((await f.post(f.buy(a,30,10))).body.ok);const stale=await f.post(f.buy(b));assert.equal(stale.body.code,'STALE_VERSION');
 assert.equal(stale.body.state.cash,30);assert.equal((await f.state()).used,40);checkInvariant(await f.state());
});
await test('P06','Invalid requests cannot mutate cash/inventory/layout',async f=>{
 const start=await f.state();
 for(const a of [f.buy(start,-1,0),f.buy(start,121,0),f.buy(start,51,0),f.command(start,'prices',{black:100,milk:0}),f.command(start,'place',{sku:'constructor',x:2,y:3,r:0}),f.command(start,'place',{sku:'stool',x:2,y:3,r:0})]){
  const r=await f.post(a);assert.equal(r.status,409);assert.equal(r.body.ok,false);
 }
 assert.deepEqual(await f.state(),start);assert.equal(f.ledger().length,1);
});
await test('P07','Server hour, not client clock, determines sales and price application',async f=>{
 let s=await f.state();assert((await f.post({...f.buy(s,30,10),now:f.time()+1000*C.HOUR,cash:99999})).body.ok);
 s=await f.state();assert.equal(s.cash,30);assert.equal(s.report.revenue,0);
 f.advance(1);s=await f.state();assert.equal(s.cash,93);assert.equal(s.report.revenue,63);assert.equal(s.report.cogs,26);assert.equal(s.used,25);checkInvariant(s);
});
await test('P08','90 days offline: batched server settlement equals incremental core; empty stock no money',async f=>{
 let s=await f.state();const r=await f.post(f.buy(s,30,10));assert(r.body.ok);s=await f.state();let oracle=structuredClone(s);
 for(let i=1;i<=90*24;i++)oracle=C.settle(oracle,f.time()+i*C.HOUR);
 f.advance(90*24);await f.restart();const actual=await f.state();
 for(const k of ['cash','stock','carry','report','lastHour','layout','prices','pending'])assert.deepEqual(actual[k],oracle[k],k);
 assert.equal(actual.inventory.coffee,0);assert.equal(actual.report.black+actual.report.milk,30);assert(actual.report.stockouts>0);
 const cash=actual.cash;f.advance(24);assert.equal((await f.state()).cash,cash);checkInvariant(await f.state());
});
await test('P09','Fault after state + ledger, before receipt commit: transaction rolls back',async f=>{
 const s=await f.state(),a=f.buy(s,5,0);
 f.execSql("CREATE TRIGGER qa_abort_receipt BEFORE INSERT ON commands BEGIN SELECT RAISE(ABORT,'qa injected receipt fault'); END;");
 const r=await f.post(a);assert.equal(r.status,500);assert.deepEqual(await f.state(),s);assert.equal(f.count('buy'),0);
 f.execSql('DROP TRIGGER qa_abort_receipt;');
 const ok=await f.post(a);assert(ok.body.ok);assert.equal(ok.body.state.cash,90);assert.equal(f.count('buy'),1);checkInvariant(ok.body.state);
});
await test('P10','Fault during settlement transaction: no partial hour, recovery when fault removed',async f=>{
 const a=f.buy(await f.state(),20,10);assert((await f.post(a)).body.ok);const previous=await f.state();
 f.execSql("CREATE TRIGGER qa_abort_settle BEFORE INSERT ON ledger WHEN NEW.kind='settle' BEGIN SELECT RAISE(ABORT,'qa injected ledger fault'); END;");
 f.advance(1);assert.equal((await f.raw()).status,500);
 const d=new DatabaseSync(f.dbFile);try{assert.equal(JSON.parse(d.prepare('SELECT state FROM plot WHERE id=1').get().state).lastHour,previous.lastHour)}finally{d.close()}
 f.execSql('DROP TRIGGER qa_abort_settle;');const s=await f.state();assert.equal(s.report.revenue,63);assert.equal(f.count('settle'),1);checkInvariant(s);
});
await test('P11','SQLite online backup and isolated restore preserve ledger and receipt',async f=>{
 const a=f.buy(await f.state(),30,10);const first=await f.post(a);assert(first.body.ok);f.advance(1);const snapshot=await f.state(),ledger=f.ledger();const dest=path.join(f.dir,'backup.sqlite');
 const reader=new DatabaseSync(f.dbFile);try{await backup(reader,dest);}finally{reader.close()}
 await f.restart(dest);
 assert.deepEqual(await f.state(),snapshot);assert.deepEqual(f.ledger(),ledger);assert.deepEqual(await f.post(a),first);
 assert.deepEqual(await f.state(),snapshot);assert.equal(f.count('buy'),1);checkInvariant(snapshot);
});
await test('P12','HTTP API is loopback lab; wrong route and wrong MIME do not affect state',async f=>{
 const s=await f.state();assert.equal((await f.raw('/api/unknown')).status,404);
 assert.equal((await f.raw('/api/command',{method:'POST',headers:{'content-type':'text/plain'},body:'{}'})).status,415);
 assert.equal((await f.raw('/api/command',{method:'POST',headers:{'content-type':'application/json'},body:'{'})).status,400);
 assert.deepEqual(await f.state(),s);
});
await test('P13','500 reads + 20 confirmed mutations: smoke workload, not capacity benchmark',async f=>{
 const timings=[],t0=performance.now();
 for(let wave=0;wave<20;wave++){
  const s=await f.state();assert((await f.post(f.buy(s))).body.ok);
  const batch=await Promise.all(Array.from({length:25},async()=>{const start=performance.now(),state=await f.state();timings.push(performance.now()-start);return state}));
  assert(batch.every(x=>x.cash===100-2*(wave+1)&&x.used===wave+1));
 }
 timings.sort((a,b)=>a-b);measurements.singlePlotLoopback={measuredReads:timings.length,confirmedMutations:20,elapsedMs:+(performance.now()-t0).toFixed(2),readP50Ms:+timings[Math.floor(timings.length*.5)].toFixed(2),readP95Ms:+timings[Math.floor(timings.length*.95)].toFixed(2),note:'One process, single plot, concurrency batch 25; includes HTTP overhead; not production capacity or device FPS.'};
 assert.equal(f.count('buy'),20);checkInvariant(await f.state());
});
const report={scope:'P0 single-plot actual loopback HTTP and SQLite, synthetic data; no browser, real accounts or production',passed:results.filter(x=>x.status==='PASS').length,total:results.length,results,measurements};
fs.writeFileSync(path.join(__dirname,'server_acceptance.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));if(report.passed!==report.total)process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1});
