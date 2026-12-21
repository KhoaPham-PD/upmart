import type {ReactNode} from 'react';
import art from '../legacy/art.json';
export function Icon({id}:{id:keyof typeof art.icons}){return <img className="icon-img" alt="" src={art.icons[id]}/>}
export function Group({children}:{children:ReactNode}){return <div className="group">{children}</div>}
export function Line({label,value}:{label:ReactNode;value:ReactNode}){return <div className="line"><span>{label}</span><strong>{value}</strong></div>}
export function Qty({label,value,min=0,max,onChange}:{label:string;value:string;min?:number;max:number;onChange:(s:string)=>void}){return <input className="qty" aria-label={label} type="number" step={1} min={min} max={max} value={value} onChange={e=>onChange(e.currentTarget.value)}/>}
