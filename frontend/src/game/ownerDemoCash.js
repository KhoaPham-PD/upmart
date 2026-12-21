import {HARVEST_KEY} from './harvestGateway.js';
const MARKER='cafe-owner-demo-cash-500000-v1';
// Called only by the Vite development entrypoint, before the session mounts.
// Marker retains the original save as rollback evidence. Never adds revenue.
export function applyOwnerDemoCash(storage){
 if(!storage)return false;
 try{
  if(storage.getItem(MARKER))return false;
  const raw=storage.getItem(HARVEST_KEY);if(!raw)return false;
  const data=JSON.parse(raw);
  if(data.version!==2||!Number.isSafeInteger(data.state?.cash)||!Number.isSafeInteger(data.state?.version)||!Number.isSafeInteger(data.uncollected)||data.uncollected<0||data.uncollected>data.state.cash)return false;
  data.state.cash=500000+data.uncollected;data.state.version++;
  // Write backup/marker first: a storage failure must not cause repeated grants.
  storage.setItem(MARKER,raw);
  storage.setItem(HARVEST_KEY,JSON.stringify(data));
  return true;
 }catch{return false}
}
