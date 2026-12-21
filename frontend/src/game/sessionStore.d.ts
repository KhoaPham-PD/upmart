import type {GameGateway,DemoControls,GameAction,Command,Snapshot} from './contracts';
export type SessionSnapshot={snapshot:Snapshot|null;busy:boolean;pending:Command|null;error:string|null;notice:string|null};
export interface GameSession{
 getSnapshot():SessionSnapshot;subscribe(cb:()=>void):()=>void;load():Promise<boolean>;submit(action:GameAction,options?:{expectedVersion?:number}):Promise<boolean>;retry():Promise<boolean>;advance(hours:1|24):Promise<boolean>;reset():Promise<boolean>;elapsedHours():number;hasDemo:boolean;
}
export interface PendingJournal{read():Command|null;write(command:Command):void;clear():void;}
export function createGameSession(gateway:GameGateway,options?:{demo?:DemoControls;idFactory?:()=>string;pendingJournal?:PendingJournal}):GameSession;
