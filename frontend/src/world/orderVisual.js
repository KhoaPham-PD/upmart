const PUBLIC_PRODUCTS={bread:['Bánh mì','bread'],juice:['Nước mía','juice'],fruit:['Trái cây','fruit'],flowers:['Hoa tươi','flowers'],pho:['Phở','bowl'],che:['Chè','dessert'],corn:['Bắp nướng','corn'],rolls:['Bánh cuốn','rolls'],coconut:['Dừa tươi','coconut']};
export function orderVisual(actor){
 if(!['order','wait'].includes(actor.phase))return null;
 if(actor.role==='customer')return actor.order?{product:actor.order.product,name:actor.order.name,confirmed:true}:null;
 const p=PUBLIC_PRODUCTS[actor.stallId];return p?{name:p[0],product:p[1],confirmed:false}:null;
}
// Small UI illustrations only; no new world/NPC textures or economic orders.
export function drawPublicProduct(ctx,kind){
 ctx.save();ctx.lineWidth=2;ctx.strokeStyle='#785333';
 const oval=(x,y,rx,ry,color)=>{ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fill()};
 const line=(points,color)=>{ctx.strokeStyle=color;ctx.beginPath();points.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.stroke()};
 if(kind==='bread'){ctx.rotate(-.45);oval(0,0,18,9,'#d9953e');oval(0,-2,16,6,'#f5c878');for(const x of [-9,0,9])line([[x-2,-6],[x+1,0]],'#b37332');line([[-12,3],[12,3]],'#638c48')}
 else if(kind==='fruit'){ctx.fillStyle='#cf6151';ctx.beginPath();ctx.moveTo(-17,-10);ctx.lineTo(17,-10);ctx.lineTo(0,16);ctx.closePath();ctx.fill();line([[-17,-11],[17,-11]],'#588951');for(const [x,y] of [[-6,-3],[5,-3],[0,5]])oval(x,y,1.2,2,'#654331')}
 else if(kind==='flowers'){for(const x of [-8,0,8])line([[0,16],[x,-7]],'#658647');for(const [x,y,c] of [[-10,-6,'#df8d7e'],[0,-12,'#e5b45a'],[10,-5,'#b69ab7']]){for(let i=0;i<5;i++)oval(x+Math.cos(i*1.26)*4,y+Math.sin(i*1.26)*4,4,4,c);oval(x,y,2.5,2.5,'#fff1b8')}}
 else if(kind==='corn'){ctx.rotate(.35);oval(0,0,8,18,'#efc965');for(let y=-12;y<15;y+=5)line([[-5,y],[5,y]],'#c79945');line([[-4,17],[-12,3]],'#659354');line([[4,17],[12,1]],'#659354')}
 else if(kind==='coconut'){oval(0,3,16,14,'#81a75b');oval(0,-7,11,5,'#f8edce');line([[2,-6],[5,-19],[12,-19]],'#88674b')}
 else if(kind==='juice'){ctx.fillStyle='#e2ddb1';ctx.beginPath();ctx.moveTo(-12,-13);ctx.lineTo(12,-13);ctx.lineTo(9,16);ctx.lineTo(-9,16);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#a6bf6b';ctx.fillRect(-8,-7,16,18);line([[3,-7],[5,-21],[12,-21]],'#65834c')}
 else if(kind==='rolls'){oval(0,7,20,8,'#c8d3c1');for(const y of [-6,2,10]){ctx.fillStyle='#fff3db';ctx.beginPath();ctx.roundRect(-14,y-4,28,7,3);ctx.fill();line([[-6,y-1],[8,y-1]],'#b5a87d')}oval(13,-6,3,3,'#6b9250')}
 else{oval(0,4,18,13,kind==='dessert'?'#d9b983':'#aecebb');oval(0,-2,18,6,'#fbedd1');for(const x of [-9,0,9]){if(kind==='dessert')oval(x,-2,3,3,x===0?'#b06957':'#89a36b');else line([[x-3,-2],[x+3,1]],'#c6a465')}line([[9,-5],[18,-18]],'#806343')}
 ctx.restore();
}
