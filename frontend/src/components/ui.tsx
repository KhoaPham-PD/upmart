import type {ReactNode} from 'react';
import art from '../legacy/art.json';
import {productImage} from '../world/placeableArt007K.js';
const products:Partial<Record<keyof typeof art.icons,string>>={'hud.coffee':'coffee','hud.coffee_black':'coffee_black','hud.coffee_milk':'coffee_milk','hud.milk':'milk','hud.cash':'cash'};
export function Icon({id}:{id:keyof typeof art.icons}){return <img className="icon-img" alt="" src={(products[id]&&productImage(products[id]))||art.icons[id]}/>}
export function Group({children}:{children:ReactNode}){return <div className="group">{children}</div>}
export function Line({label,value}:{label:ReactNode;value:ReactNode}){return <div className="line"><span>{label}</span><strong>{value}</strong></div>}
export function Qty({label,value,min=0,max,onChange}:{label:string;value:string;min?:number;max:number;onChange:(s:string)=>void}){return <input className="qty" aria-label={label} type="number" step={1} min={min} max={max} value={value} onChange={e=>onChange(e.currentTarget.value)}/>}
