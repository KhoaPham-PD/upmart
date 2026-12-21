import type {GameGateway,DemoControls} from './contracts';
export const HARVEST_KEY:string;
export function createHarvestGateway(options?:{storage?:Pick<Storage,'getItem'|'setItem'>;clock?:()=>number;key?:string;legacyKey?:string|null}):{gateway:GameGateway;demo:DemoControls};
