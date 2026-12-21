// Public FE boundary; not a production server schema. Preserve P0 state and commands.
export type Sku = 'cart'|'stool'|'machine'|'storage'|'kiosk'|'shop'|'table'|'plant'|'lamp'|'sign'|'floor'|'fence'|'bench'|'canopy';
export type Ingredient = 'coffee'|'milk';
export type Rotation = 0|1|2|3;
export type LayoutItem = {id:number;sku:Sku;x:number|null;y:number|null;r:Rotation};
export type Prices = {black:number;milk:number};
export type GameView = {
  schema:1;version:number;cash:number;capacity:number;rate:number;used:number;sales:number;
  uncollectedCash?:number;totalCash?:number;
  layout:LayoutItem[];inventory:Record<Ingredient,number>;prices:Prices;
  pending:null|{prices:Prices;effectiveHour:number};lastHour:number;
  recovery:{eligible:boolean;drop:number;next:number|null};
  demand:Prices;
  report:{revenue:number;cogs:number;purchases:number;investments:number;black:number;milk:number;stockouts:number;recovery:number;discardCost:number;discarded:number};
};
export type GameAction =
  | {type:'collect'}
  | {type:'buyItem';sku:Sku;qty:number}
  | {type:'buy';coffee:number;milk:number}
  | {type:'discard';item:Ingredient;qty:number;confirm:true}
  | {type:'prices';black:number;milk:number}
  | {type:'recovery';confirm:true;drop:number}
  | {type:'place';sku:Sku;x:number;y:number;r:Rotation}
  | {type:'move';id:number;x:number;y:number;r:Rotation}
  | {type:'stash';id:number};
export type Command = GameAction & {requestId:string;expectedVersion:number};
export type Snapshot = {state:GameView; persistence:'device'|'memory'|'server'; mode:'demo'|'online'};
export type CommandResult = {ok:true;snapshot:Snapshot}|{ok:false;code:string;detail?:unknown;snapshot?:Snapshot};
// Future HTTP adapter implements these methods; React components cannot access transport/storage.
export interface GameGateway {
  read():Promise<Snapshot>;
  execute(request:Command):Promise<CommandResult>;
}
export interface DemoControls {
  advance(hours:1|24):Promise<Snapshot>;
  reset():Promise<Snapshot>;
  elapsedHours():number;
}
export type Ghost = {sku:Sku;id:number|null;x:number;y:number;r:Rotation;type:'place'|'move'};
export type Panel = 'build'|'shop'|'inventory'|'menu'|'report';
