import {format} from '../game/presentation.js';
// Presentation only: no commands, storage or invented progression state.
export function walletInfo(currency,balance,pending=0){
 return currency==='cash'?{title:'Cách nhận Cash',text:'Số dư: '+format(balance)+' Cash. '+(pending>0?'Chạm vào số tiền trên xe để thu '+format(pending)+' Cash.':'Bán cà phê rồi chạm vào số tiền trên xe để thu Cash.')}:{title:'Cách nhận Gold',text:'Số dư: '+format(balance)+' Gold. Hiện chưa hỗ trợ nhận hoặc nạp Gold.'};
}
