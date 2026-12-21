import type {Sku,GameView,Ghost,Prices} from './contracts';
export const catalog:Record<Sku,{name:string;price:number;w:number;h:number;need?:number}>;
export const format:(n:number)=>string;
export const cash:(n:number)=>string;
export const errors:Record<string,string>;
export const message:(code:string)=>string;
export function quoteDemand(p:Prices,rate:number):Prices;
export function unlockHint(s:GameView,sku:Sku):string|null;
export function placementHint(s:GameView,g:Ghost):string|null;
