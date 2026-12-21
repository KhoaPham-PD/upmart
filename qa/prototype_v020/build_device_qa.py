from pathlib import Path
R=Path(__file__).resolve().parents[2]
p=R/'design/CA_PHE_NHO_PLAYABLE_v0.20_REVIEW.html'
s=p.read_text().replace("SAVE='cafe-v0183-walk-review-v1'","SAVE='cafe-v020-device-qa-v1'",1)
assert "SAVE='cafe-v020-device-qa-v1'" in s
extra=r'''
<style>
.qa-device{max-width:960px;margin:12px auto 24px;padding:14px;background:#fffaf0;border:1px solid #d2c19c;border-radius:18px;color:#263c30}
.qa-device summary{cursor:pointer;font-weight:800;padding:8px 0;min-height:44px}.qa-device h2{margin:10px 0;font-size:19px}.qa-device p{margin:6px 0}.qa-device .qa-controls{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0}.qa-device button{min-height:44px}.qa-device .qa-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:8px}.qa-device .qa-case{border:1px solid #ded8c8;border-radius:12px;padding:10px}.qa-device label{font-weight:700;display:block;margin-bottom:6px}.qa-device select{margin-top:6px}.qa-device pre{font:12px/1.5 monospace;white-space:pre-wrap;overflow-wrap:anywhere;background:#f4efe2;border-radius:9px;padding:10px}.qa-device textarea{width:100%;min-height:100px;font:13px monospace;resize:vertical;border:1px solid #d6ccb6;border-radius:8px;padding:8px}.qa-device .qa-muted{font-size:13px;color:#53645a}.qa-device .qa-result{background:#e7edda;padding:10px;border-radius:9px}.qa-device .qa-case p{font-size:13px}.qa-device *{box-sizing:border-box}
</style>
<details class="qa-device" id="qaDevice" open><summary>Kiểm thử thiết bị · v0.20 (chỉ dành cho QA)</summary>
 <p>Bản này lưu tiến trình riêng để không ảnh hưởng bản chơi thử chính. Kết quả chỉ nằm trên thiết bị, không tự gửi đi.</p>
 <div class="qa-controls"><button id="qaInspect">Đo kích thước giao diện</button><button id="qaStart">Đo nhịp khung 15 giây</button><button id="qaStop" disabled>Dừng đo</button></div>
 <p class="qa-muted">Khi đo nhịp khung, giữ tab đang hiển thị và có thể cuộn lên chơi hoặc mở bảng xây dựng. Chỉ đo khoảng thời gian giữa các callback trình duyệt, không phải FPS GPU chính xác. Đổi màn hình/ẩn tab sẽ kết thúc phép đo.</p>
 <div class="qa-result" id="qaMetrics" role="status">Chưa đo.</div>
 <h2>Checklist thực tế</h2>
 <p class="qa-muted">Chọn Đạt/Chưa đạt sau khi tự quan sát. Không chọn Đạt chỉ vì kiểm thử tự động đạt.</p>
 <div class="qa-grid" id="qaCases"></div>
 <label for="qaNotes">Ghi chú lỗi (không nhập thông tin cá nhân)</label><textarea id="qaNotes" maxlength="1000" placeholder="Ví dụ: Mobile 390×844, nút xác nhận nằm ngoài khung..."></textarea>
 <div class="qa-controls"><button class="primary" id="qaExport">Xuất báo cáo JSON</button><button id="qaShow">Xem báo cáo để sao chép</button></div>
 <textarea id="qaReport" rows="8" readonly hidden aria-label="Nội dung báo cáo JSON"></textarea>
</details>
<script>
(function(){'use strict';
const by=id=>document.getElementById(id),cases=[
['C01','Khởi động','Xe cà phê, NPC, 100 tiền, kho 0/120, 5 công cụ (khi khởi tạo mới).'],
['C02','Nhập hàng','Nhập 30 cà phê + 10 sữa; hủy không mất tiền; xác nhận còn 30 tiền.'],
['C03','Bán hàng','Thử +1 giờ ở giá mặc định; đối chiếu 93 tiền, 11 ly, kho 25.'],
['C04','NPC & tiếp xúc','Quan sát đi, quay, cầm ly, ngồi, đứng; báo lỗi lướt/chồng hình.'],
['C05','Đổi giá','Đổi 6/8; hủy không đổi; xác nhận rồi +1 giờ để áp dụng.'],
['C06','Xây dựng','Chọn ghế, chọn vị trí không hợp lệ, hủy, thử vị trí hợp lệ; chỉ trừ tiền khi xác nhận.'],
['C07','Lưu lại','Tải lại cùng URL, kiểm tra dữ liệu demo; nếu trình duyệt không hỗ trợ lưu, ghi lỗi.'],
['C08','Responsive & touch','Kiểm tra HUD, công cụ, cuộn bảng, nút, chạm ô, xoay màn hình.'],
['C09','Accessibility','Tab/Escape, focus, đọc tên nút, giảm chuyển động; kiểm tra bằng thiết bị thật.'],
['C10','Server local','Không đo qua HTML độc lập. Chỉ kiểm thử khi được cấp môi trường local server riêng.'],
['C11','Hiệu năng','Chơi 5 phút; đo nhịp khung 15 giây; ghi lại lag, nóng máy (quan sát).'],
['C12','Người chơi mới','Quan sát người chơi thật hoàn thành phiên đầu tiên; không đánh dấu nếu chưa thực hiện.']
];
for(const [id,name,detail] of cases){const card=document.createElement('div');card.className='qa-case';let label=document.createElement('label');label.htmlFor='qa_'+id;label.textContent=id+' · '+name;let p=document.createElement('p');p.textContent=detail;let select=document.createElement('select');select.id='qa_'+id;for(const [v,t] of [['not_tested','Chưa kiểm thử'],['pass','Đạt theo quan sát'],['fail','Chưa đạt'],['blocked','Bị chặn']]){let o=document.createElement('option');o.value=v;o.textContent=t;select.append(o)}card.append(label,p,select);by('qaCases').append(card)}
let geometry=null,samples=null,run=null,raf=0;const round=n=>Math.round(n*100)/100;
function inspect(){const doc=document.documentElement,app=document.querySelector('main.app'),scene=by('scene'),panel=by('panel'),rect=e=>{const r=e.getBoundingClientRect();return {width:round(r.width),height:round(r.height),left:round(r.left),right:round(r.right)}};
const targets=[...document.querySelectorAll('.tool,#stockButton,#closePanel')].filter(e=>e.getClientRects().length).map(e=>({name:e.innerText.trim(),...rect(e)}));
geometry={viewport:{width:innerWidth,height:innerHeight,dpr:devicePixelRatio},app:rect(app),canvas:rect(scene),panel:panel.hidden?null:{...rect(panel),scrollHeight:panel.scrollHeight,clientHeight:panel.clientHeight},appHorizontalOverflow:app.scrollWidth>app.clientWidth+1,documentHorizontalOverflow:doc.scrollWidth>doc.clientWidth+1,toolTargets:targets,toolsBelow44:targets.filter(t=>t.width<44||t.height<44).map(t=>t.name),reducedMotion:matchMedia('(prefers-reduced-motion: reduce)').matches};
display();return geometry}
function display(){const g=geometry;let lines=[];if(g)lines.push('Viewport '+g.viewport.width+' × '+g.viewport.height+' px · DPR '+g.viewport.dpr,'Canvas '+g.canvas.width+' × '+g.canvas.height+' px','Tràn ngang màn hình: '+(g.documentHorizontalOverflow||g.appHorizontalOverflow?'Có':'Không phát hiện')+' · vùng chạm <44px: '+g.toolsBelow44.length);if(run)lines.push('Đang đo nhịp khung · '+run.deltas.length+' mẫu');else if(samples)lines.push('Phép đo: '+samples.status+' · '+samples.frames+' khoảng khung · '+samples.elapsedMs+' ms',samples.approxFps===null?'Chưa đủ mẫu':('Tần số callback ~'+samples.approxFps+' /s · p95 '+samples.p95Ms+' ms · >33.3ms '+samples.over33ms));by('qaMetrics').textContent=lines.join(' | ')||'Chưa đo.'}
function end(status){if(!run)return;cancelAnimationFrame(raf);raf=0;const ds=run.deltas,sorted=ds.slice().sort((a,b)=>a-b),elapsed=ds.reduce((a,b)=>a+b,0);samples={status,frames:ds.length,elapsedMs:round(elapsed),approxFps:elapsed>0?round(ds.length*1000/elapsed):null,p95Ms:ds.length?round(sorted[Math.min(ds.length-1,Math.floor(ds.length*.95))]):null,over33ms:ds.filter(d=>d>33.333).length};run=null;by('qaStart').disabled=false;by('qaStop').disabled=true;display()}
function tick(t){if(!run)return;if(document.hidden)return end('tab_hidden');if(run.last!==null)run.deltas.push(t-run.last);run.last=t;if(run.first===null)run.first=t;if(t-run.first>=15000)return end('completed');raf=requestAnimationFrame(tick)}
by('qaInspect').onclick=inspect;by('qaStart').onclick=()=>{if(run||document.hidden)return;inspect();run={first:null,last:null,deltas:[]};samples=null;by('qaStart').disabled=true;by('qaStop').disabled=false;display();raf=requestAnimationFrame(tick)};
by('qaStop').onclick=()=>end('stopped');document.addEventListener('visibilitychange',()=>{if(document.hidden)end('tab_hidden')});window.addEventListener('resize',()=>{if(run)end('viewport_changed')});
function report(){inspect();return {build:'0.20-device-qa',scope:'User observation and browser callback intervals; no GPU or physical-device certification',createdAt:new Date().toISOString(),geometry,frameMeasurement:samples||{status:'not_tested'},manual:cases.map(([id,name])=>({id,name,status:by('qa_'+id).value})),notes:by('qaNotes').value}}
function show(){const area=by('qaReport');area.value=JSON.stringify(report(),null,2);area.hidden=false;return area.value}
by('qaShow').onclick=()=>{show();by('qaReport').focus();by('qaReport').select()};by('qaExport').onclick=()=>{const payload=show(),a=document.createElement('a'),url=URL.createObjectURL(new Blob([payload],{type:'application/json'}));a.href=url;a.download='CA_PHE_NHO_DEVICE_QA_v0.20_report.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000)};
})();
</script>
'''
s=s.replace('</body></html>',extra+'</body></html>');pout=R/'design/CA_PHE_NHO_DEVICE_QA_v0.20.html';pout.write_text(s)
