import type {GameGateway,DemoControls} from './contracts';
export const DEMO_KEY:string;
export function createLocalGateway(options?:{storage?:Pick<Storage,'getItem'|'setItem'>;clock?:()=>number;key?:string}):{gateway:GameGateway;demo:DemoControls};
