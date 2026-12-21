# TASK-006B — Original NPC Motion Candidate v0.18.2
17/12/2026 | In Review — không phải active/release. Owner yêu cầu kiểm tra checkpoint rồi tiếp tục task. Không suy diễn duyệt M01–04.
## Input được xác thực
Checkpoint v0.18.1: 384 tệp + 37 art locks pass; hai MD đính kèm đọc và khớp trạng thái. Active v0.18.1 (sprites v0.17, unchanged). Giữ D/E/U/V, MVP, ART_LOCK, UI/layout, park, core/server. Không dùng proxy v0.18.
## Candidate
- Source riêng prototype/v0182/, không sửa prototype/v0181 hoặc HTML v0.18.1. Nội dung ART (manifest/atlas/park/HUD/icons) trong candidate **giống hoàn toàn** active. Không tạo ảnh nhân vật mới, không rerender AI.
- Cải thiện root đi liên tục theo thời gian/quãng đường (bản cũ lượng tử 1/16 tile). Frame DR vẫn 4 ảnh walk original/cycle, cadence gắn với khoảng cách; chưa chứng minh tiếp xúc chân vật lý DR. 
- DL/UR/UL trước đây dùng pose idle khi di chuyển. Candidate giữ nguyên pixel phần thân trên, dùng hai vùng chân gốc của từng hướng, shear/scale quanh đường hông. Sole marker được dịch theo quãng đường, một chân stance, một chân swing có độ nâng tối đa 5 logical px. 0.5 tile/cycle; blend endpoint 0.075 tile để về idle khi stop/turn; blend xấp xỉ và có thể còn slip. 
- Carry mọi hướng dùng pose carry gốc, animate legs; dấu hiệu cầm ly giữ nguyên. **Chưa có pose upper-body carry theo bốn hướng**; khi đi UR/UL/DL thân vẫn hướng carry gốc. Không lật gương, không thay tóc/áo/túi. Phần thân trên cố định khi leg graft, chưa có arm swing rear hoặc gập gối rig thật; có thể cứng và có seam/occlusion ở chân khi giao nhau. 
- Nhận ly, hold, ngồi, seat anchor, stop/turn, state machine giữ nguyên. Không sửa economy hoặc bản đồ. Candidate dùng localStorage riêng, không sửa save v0.18.1. Không chuyển tiến trình qua phiên bản này tự động.
## Review trực quan
1. design/NPC_MOTION_COMPARISON_v0.18.2.html: mở offline. Hai canvas cũ/candidate chạy cùng hướng/tuyến/tốc độ. Chọn DR/DL/UR/UL và đi/cầm ly; play/pause/restart. 
2. design/CA_PHE_NHO_PLAYABLE_MOTION_REVIEW_v0.18.2.html: same gameplay, candidate only. Nhập hàng → +1h (lab) → quan sát NPC tại plot. 
3. design/NPC_GAIT_COMPARISON_v0.18.2.png và NPC_MOTION_REVIEW_v0.18.2.gif: raster thật từ atlas và module Canvas CPU/controller; không phải browser screenshot. 
## QA thực tế
- 10/10 checks source, exact embedded ART, unchanged core/server/UI, continuous root, pose mapping, state machine, analytical foot marker steady phase; max numerical drift ~5.96e-15 logical px (không phải pixel foot contact). 
- 64/64 raster comparisons using @napi-rs/canvas: upper-body pixels identical, lower-body pixels changed for 4 idle rigs and carry × 4 directions. 
- 16/16 DOM/Canvas mock incl actual transformed leg draw path; 27/27 domain/server local HTTP/SQLite; 92/92 parity. Tổng 209 kiểm thử/fixtures/comparisons, không phải số case real-browser.
- Bản hệ thống chromium launcher /usr/bin/chromium báo executable /usr/lib/chromium/chromium missing; không browser/device, FPS, actual a11y, commercial rights, player playtest. Không quảng cáo hết foot slide mọi lúc.
## Gate
M01: review gait/carry 4 directions (kỹ thuật candidate, carry orientation open); M02: contact/seat (chưa physical QA); M03: park/HUD giữ nguyên (không tự duyệt); M04: core regression pass, real browser pending. Owner review candidate trước khi promote. Khi cần art bổ sung, đề xuất đúng mẫu, Owner duyệt rõ rồi mới active; không thay lock hiện tại. TASK-006C và TASK-005C vẫn blocked/chưa mở.
## Repro
Node 24, Python3, Pillow, @napi-rs/canvas (QA CPU raster, không cần để mở HTML).
python prototype/v0182/bundle.py
python qa/prototype_v0182/build_review.py
node qa/prototype_v0182/check_gait.js
node qa/prototype_v0182/check_raster.js
node qa/prototype_v0182/check_ui.js
node qa/prototype_v0182/check.js
python qa/prototype_v0182/check_economy_parity.py
node qa/prototype_v0182/render_gait.js --board-only (PNG); bỏ --board-only tạo chuỗi JPG review trong tmp_frames; ghép GIF 12fps và loại temp trước checkpoint.
