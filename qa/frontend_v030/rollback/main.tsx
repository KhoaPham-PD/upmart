import { createRoot } from 'react-dom/client';
import { App } from './App';
import {createHarvestGateway} from './game/harvestGateway.js';
import {applyOwnerDemoCash} from './game/ownerDemoCash.js';
import {createGameSession} from './game/sessionStore.js';
import './style.css';
let storage:Storage|undefined;try{storage=window.localStorage}catch{storage=undefined}
let local=createHarvestGateway({storage});
// Owner-requested one-off test wallet; excluded from production builds.
if((import.meta as ImportMeta & {env:{DEV:boolean}}).env.DEV&&applyOwnerDemoCash(storage)){
 local=createHarvestGateway({storage});
}
const {gateway,demo}=local;
const session=createGameSession(gateway,{demo});
createRoot(document.getElementById('root')!).render(<App session={session}/>);
