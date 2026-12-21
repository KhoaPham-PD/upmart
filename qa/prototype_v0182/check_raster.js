/* Actual pixel checks at logical game scale through @napi-rs/canvas; not browser device QA. */
const fs=require('fs'),path=require('path'),assert=require('node:assert/strict'),{createCanvas,loadImage}=require('@napi-rs/canvas'),G=require('../../prototype/v0182/npc_gait');const R=path.resolve(__dirname,'../..'),F=JSON.parse(fs.readFileSync(path.join(R,'assets/technical_v015/manifest.v0.15.1.json'))).frames;
(async()=>{let img=await loadImage(path.join(R,'assets/technical_v015/atlas_world.png')),checked=0,changed=0,details=[];
for(const [id,r] of Object.entries(G.RIG)){
 for(const d of id==='world.npc.action.carry'?['dr','dl','ur','ul']:[id.split('.').at(-1)]){
 let f=F[id],sc=f.drawScale??(.5*(f.displayScale??1)),[x,y,w,h]=f.rect,base=createCanvas(320,320),b=base.getContext('2d'),ox=160-f.anchorPx[0]*sc,oy=230-f.anchorPx[1]*sc;
 b.drawImage(img,x,y,w,h,ox,oy,w*sc,h*sc);let orig=b.getImageData(0,0,320,320).data,lim=Math.floor(oy+(r.top-3)*sc);
 for(let i=0;i<8;i++){let c=createCanvas(320,320),ctx=c.getContext('2d');G.draw(ctx,img,f,{id,gait:true,distance:i/16,direction:d},160,230);let data=ctx.getImageData(0,0,320,320).data;let diff=0,changedBottom=0;for(let z=0;z<data.length;z+=4){if(data[z]!==orig[z]||data[z+1]!==orig[z+1]||data[z+2]!==orig[z+2]||data[z+3]!==orig[z+3]){if(Math.floor(z/(320*4))<lim)diff++;else changedBottom++}}checked++;if(changedBottom>0)changed++;details.push({id,d,phase:i,upperPixelsChanged:diff,lowerPixelsChanged:changedBottom});assert.equal(diff,0,'Upper torso changed '+id+' '+d+' '+i)}
 }}
 assert.equal(checked,64);assert.equal(changed,64);
 fs.writeFileSync(path.join(__dirname,'raster_qa.json'),JSON.stringify({scope:'Canvas CPU raster on exact atlas; 64 phase comparisons, not browser or human review',checked,changedLower:changed,details},null,2));console.log(checked+'/'+checked,'pixel checks: unchanged upper-body and animated lower-body');
})().catch(e=>{console.error(e);process.exitCode=1});
