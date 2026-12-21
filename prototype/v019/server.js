/* Local authoritative spike; bind loopback only. No auth, public deployment or payment. */
'use strict';
const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),{DatabaseSync}=require('node:sqlite'),C=require('./core');
function createStore(filename=':memory:',clock=Date.now){
 const db=new DatabaseSync(filename);db.exec('PRAGMA journal_mode=WAL; CREATE TABLE IF NOT EXISTS plot (id INTEGER PRIMARY KEY CHECK(id=1), state TEXT NOT NULL); CREATE TABLE IF NOT EXISTS commands (id TEXT PRIMARY KEY, payload TEXT NOT NULL, result TEXT NOT NULL); CREATE TABLE IF NOT EXISTS ledger (seq INTEGER PRIMARY KEY AUTOINCREMENT, kind TEXT NOT NULL, version INTEGER NOT NULL, at INTEGER NOT NULL, detail TEXT NOT NULL)');
 const read=()=>JSON.parse(db.prepare('SELECT state FROM plot WHERE id=1').get().state),write=s=>db.prepare('UPDATE plot SET state=? WHERE id=1').run(JSON.stringify(s));
 const log=(k,s,t,detail)=>db.prepare('INSERT INTO ledger(kind,version,at,detail) VALUES(?,?,?,?)').run(k,s.version,t,JSON.stringify(detail));
 const tx=f=>{db.exec('BEGIN IMMEDIATE');try{const v=f();db.exec('COMMIT');return v}catch(e){db.exec('ROLLBACK');throw e}};
 tx(()=>{if(!db.prepare('SELECT 1 FROM plot WHERE id=1').get()){const t=clock(),s=C.starter(t);db.prepare('INSERT INTO plot VALUES(1,?)').run(JSON.stringify(s));log('starter',s,t,{cash:100})}});
 function sync(t){const prev=read(),s=C.settle(prev,t);if(s.version!==prev.version){write(s);log('settle',s,t,{from:prev.lastHour,to:s.lastHour,revenue:s.report.revenue-prev.report.revenue,sales:s.report.black+s.report.milk-prev.report.black-prev.report.milk,cogs:s.report.cogs-prev.report.cogs,stockouts:s.report.stockouts-prev.report.stockouts})}return s}
 return {
  get:()=>tx(()=>{const t=clock();return C.view(sync(t),t)}),
  mutate:a=>tx(()=>{const t=clock();if(!a||typeof a!=='object'||Array.isArray(a)||typeof a.type!=='string'||!Number.isSafeInteger(a.expectedVersion)||a.expectedVersion<0||typeof a.requestId!=='string'||!/^[a-zA-Z0-9_-]{8,96}$/.test(a.requestId))return {ok:false,code:'INVALID_REQUEST'};
   // Store canonical command body to reject reuse with changed payload. Client supplies no time.
   const payload=JSON.stringify(Object.fromEntries(Object.entries(a).sort(([x],[y])=>x.localeCompare(y))));const old=db.prepare('SELECT payload,result FROM commands WHERE id=?').get(a.requestId);
   if(old)return old.payload===payload?JSON.parse(old.result):{ok:false,code:'REQUEST_ID_CONFLICT'};
   let s=sync(t),res;
   try{const next=C.command(s,a,t);write(next);log(a.type,next,t,{command:a,deltaCash:next.cash-s.cash,deltaStock:C.total(next)-C.total(s)});res={ok:true,state:C.view(next,t)}}catch(e){if(!(e instanceof C.GameError))throw e;res={ok:false,code:e.code,detail:e.detail,state:C.view(s,t)}}
   db.prepare('INSERT INTO commands VALUES(?,?,?)').run(a.requestId,payload,JSON.stringify(res));return res}),
  ledger:()=>db.prepare('SELECT * FROM ledger ORDER BY seq').all(), close:()=>db.close()
 }
}
function listen(store,port=8080){const server=http.createServer(async(req,res)=>{
 const reply=(status,body)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});res.end(JSON.stringify(body))};
 try{const u=new URL(req.url,'http://localhost');if(req.method==='GET'&&u.pathname==='/api/state')return reply(200,store.get());
 if(req.method==='POST'&&u.pathname==='/api/command'){if(String(req.headers['content-type']).split(';')[0].trim().toLowerCase()!=='application/json')return reply(415,{code:'CONTENT_TYPE'});let buf='';for await(const b of req){buf+=b;if(buf.length>16000)return reply(413,{code:'BODY_TOO_LARGE'})}let a;try{a=JSON.parse(buf)}catch{return reply(400,{code:'INVALID_JSON'})}const r=store.mutate(a);return reply(r.ok?200:409,r)}
 if(req.method==='GET'&&u.pathname==='/'){res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'});return res.end(fs.readFileSync(path.join(__dirname,'index.html')))}
 return reply(404,{code:'NOT_FOUND'})}catch(e){console.error(e);if(!res.headersSent)reply(500,{code:'INTERNAL_ERROR'});else res.end()}
 });return new Promise(resolve=>server.listen(port,'127.0.0.1',()=>resolve(server)))}
if(require.main===module){const store=createStore(process.env.CAFE_DB||path.join(__dirname,'cafe-local.sqlite'));listen(store,Number(process.env.PORT||8080)).then(s=>console.log('Cà Phê Nhỏ local lab: http://127.0.0.1:'+s.address().port))}
module.exports={createStore,listen};
