// Isolated UI data only. Not imported by the production app or connected to a save.
import {createRoot} from 'react-dom/client';
import {CurrencyWallets} from '../src/components/CurrencyWallets';
import '../src/style.css';
import '../src/ui/ui-kit-v32.css';
const query=new URLSearchParams(location.search),width=Number(query.get('width'))||576,cash=Number(query.get('cash'))||0,gold=Number(query.get('gold'))||0;
createRoot(document.getElementById('root')!).render(<div className="ui-kit-v32" style={{padding:20}}><div className="top" style={{position:'relative',left:0,right:'auto',top:0,width,height:150,pointerEvents:'auto'}}><CurrencyWallets cash={cash} gold={gold} onInfo={value=>{document.getElementById('result')!.textContent=value.text}}/></div><p id="result" role="status"/></div>);
