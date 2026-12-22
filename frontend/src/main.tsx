import { createRoot } from 'react-dom/client';
import { App } from './App';
import {createHarvestGateway} from './game/harvestGateway.js';
import {createGameSession} from './game/sessionStore.js';
import './style.css';
import './ui/ui-kit-v32.css';
let storage:Storage|undefined;try{storage=window.localStorage}catch{storage=undefined}
const {gateway,demo}=createHarvestGateway({storage});
const session=createGameSession(gateway,{demo});
createRoot(document.getElementById('root')!).render(<App session={session}/>);



