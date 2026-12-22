import {test} from 'node:test';
import assert from 'node:assert/strict';
import {walletInfo} from '../src/ui/walletInfo.js';
test('wallet explanations use confirmed cash/pending and Gold remains an inactive display',()=>{
 assert.match(walletInfo('cash',12500,42).text,/12\.500 Cash/);assert.match(walletInfo('cash',12500,42).text,/thu 42 Cash/);
 assert.match(walletInfo('cash',0).text,/Bán cà phê rồi chạm/);assert.match(walletInfo('gold',0).text,/Hiện chưa hỗ trợ nhận hoặc nạp Gold/);
 assert.match(walletInfo('cash',9999999).text,/9\.999\.999/);
});
