import {core} from './domain.js';
// Purchase owned objects into existing unplaced layout inventory. The original
// core's limits, prerequisites, prices and ownership-based upgrade effects apply.
export function buyItems(source,a){
 const c=typeof a.sku==='string'&&Object.hasOwn(core.CATALOG,a.sku)?core.CATALOG[a.sku]:null;
 if(!c||a.sku==='cart')throw new core.GameError('INVALID_SKU');
 if(!Number.isSafeInteger(a.qty)||a.qty<1||a.qty>(c.once?1:c.max??1))throw new core.GameError('INVALID_QUANTITY');
 const s=core.clone(source);
 for(let i=0;i<a.qty;i++){
  const reason=core.unlock(s,a.sku);if(reason)throw new core.GameError(reason);
  if(s.cash<c.price)throw new core.GameError('INSUFFICIENT_CASH');
  s.layout.push({id:s.nextId++,sku:a.sku,x:null,y:null,r:0});
  s.cash-=c.price;s.report.investments+=c.price;
  if(a.sku==='storage')s.capacity=600;
  if(a.sku==='machine')s.rate=18;
 }
 core.paths(s.layout);s.version++;return s;
}
export function maxPurchase(s,sku){
 const c=typeof sku==='string'&&Object.hasOwn(core.CATALOG,sku)?core.CATALOG[sku]:null;
 if(!c||core.unlock(s,sku))return 0;
 const count=s.layout.filter(o=>o.sku===sku).length;
 return Math.max(0,Math.min((c.once?1:c.max??1)-count,Math.floor(s.cash/c.price)));
}
