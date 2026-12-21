import type {GameView,Sku} from './contracts';
export function maxPurchase(s:GameView,sku:Sku):number;
export function buyItems(source:unknown,a:{sku:Sku;qty:number}):unknown;
