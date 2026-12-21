const {chromium}=require('/opt/codex/cua_node/lib/node_modules/playwright');
const {pathToFileURL}=require('node:url'),path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:'/tmp/chromium',headless:true,args:['--no-sandbox','--disable-dev-shm-usage','--no-zygote','--disable-gpu']});try{
 const p=await b.newPage({viewport:{width:1280,height:720}});await p.goto(pathToFileURL(path.resolve(__dirname,'../../demo/react_v027/CA_PHE_NHO_FRONTEND_v0.27_PLAYABLE.html')).href);
 await p.waitForFunction(()=>document.querySelector('#scene')?.dataset.playerCustomers);
 await p.getByRole('navigation').getByRole('button',{name:'Kho',exact:true}).click();
 await p.getByLabel('Số lượng cà phê').fill('10');await p.getByLabel('Số lượng sữa').fill('10');await p.getByRole('button',{name:'Tiếp tục',exact:true}).click();await p.locator('dialog').getByRole('button',{name:'Xác nhận',exact:true}).click();await p.getByRole('button',{name:'Đóng bảng'}).click();
 await p.waitForFunction(()=>JSON.parse(localStorage.getItem('cafe-v026-harvest-demo-v1')).uncollected>0,{},{timeout:40000});
 await p.waitForFunction(()=>+document.querySelector('#scene').dataset.playerReceived>0,{},{timeout:10000});
 let s=await p.evaluate(()=>JSON.parse(localStorage.getItem('cafe-v026-harvest-demo-v1')));assert.equal(s.state.cash-s.uncollected,70);console.log(JSON.stringify({auto:true,revenue:s.uncollected,wallet:s.state.cash-s.uncollected,received:true}));fs.writeFileSync(path.join(__dirname,'auto_demo_result.json'),JSON.stringify({auto:true,revenue:s.uncollected,wallet:s.state.cash-s.uncollected,received:true}));
}finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)})
