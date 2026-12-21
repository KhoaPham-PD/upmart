# TASK-006B — NPC articulated walk review v0.18.3 (17/12/2026)

## Yêu cầu Owner
Đi bộ tự nhiên hơn: tay trái/phải đánh nhẹ luân phiên, chân gập gối ở từng bước. Giữ nguyên NPC đã duyệt và mọi hệ thống MVP. Chỉ chỉnh walk; carry/receive/hold/idle/seated giữ đường render trước đó.

## Phạm vi và cách triển khai
- Active/rollback v0.18.1. Candidate A/B trước v0.18.2, mới v0.18.3; không promote.
- Bốn hướng DR/DL/UR/UL dùng hình nguồn idle chính xác trong atlas v0.15.1. Không sinh sprite, đổi khuôn mặt, tóc, trang phục, tỷ lệ, màu, HUD, bối cảnh, giá hay logic. DR chuyển từ 4 khung đã bake sang thử nghiệm vung tay/gập gối cùng hệ thống với ba hướng còn lại; đây là quyết định thử nghiệm kỹ thuật, không thay art nguồn.
- Mỗi bước: chân trụ bù dịch chuyển root theo quãng đường; chân còn lại nhấc tối đa 6 px logic, gối uốn độc lập cổ chân. Hông neo, giày dịch chuyển cứng theo cổ chân; hai chân xen kẽ. Chu kỳ 0.5 tile; tốc độ route không đổi.
- Hai tay đối nhịp chân cùng bên; vai neo, khuỷu và cổ tay dịch nhẹ theo phase. Cắt vùng da bên dưới tay áo, ba band liên tục, dùng cùng texture. Vùng bị bàn tay che có tái sử dụng pixel vải sát bên để hạn chế lỗ rỗng; không phải hình 3D mới. Biên bắt đầu/dừng làm dịu biên độ. Không animation thân/mặt mới.
- Đổi riêng candidate slot localStorage; không tự chuyển save. core.js, server.js, motion.js, npc_gait.js và ART payload đúng byte v0.18.2. Carry giữ nguyên nhánh renderer trước đó, dù còn hạn chế hướng thân.
- Thay đổi prototype/v0183/articulated_walk.js, ui.js, index.template.html, bundle.py; build HTML; QA, tài liệu. Không cập nhật D/E/U/V, ART_LOCK hay luật chơi.
- A/B design/NPC_MOTION_COMPARISON_v0.18.3.html: cùng tuyến, tốc độ, hướng; 1x/0.5x/0.25x, pause, reset, walk/carry. Bản thử game design/CA_PHE_NHO_PLAYABLE_WALK_REVIEW_v0.18.3.html. GIF kiểm tra tay chân tại điểm neo, chậm hơn mặc định; PNG 8 tư thế mỗi hướng.

## QA đã chạy
- 27/27 domain/server; 92/92 independent economy fixtures.
- 16/16 UI DOM/canvas mock.
- 10/10 source, kinematics, JS parse, raster group checks; trong đó 32 tư thế raster thực tế trên atlas nguồn: vùng đầu giữ pixel, dải tay/chân đổi theo pha. Không cộng 32 case thêm vào 10 như test độc lập.
- Kiểm tra thủ công board render CPU; chưa đánh giá chuyển động trên thiết bị người dùng, chưa test browser/touch/FPS. Hai chiều nhìn sau, che khuất tay/hông, vùng nối chân, bước khởi hành/dừng và tiếp xúc giày cần Owner nhìn thực tế. Cắt lớp 2.5D không có dữ liệu 3D/nội suy phần ẩn hoàn hảo; có thể còn biến dạng nhẹ. Không tuyên bố animation cuối hay hết trượt chân.
- M01–M04 chưa duyệt, 006B In Review. Sau khi Owner xem A/B, giữ hoặc chỉnh theo review, không tự chuyển 006C hay mở 005C.

## Reproduce
python prototype/v0183/bundle.py; python qa/prototype_v0183/build_review.py; node qa/prototype_v0183/check_walk.js (cần @napi-rs/canvas); node qa/prototype_v0183/check_ui.js; node qa/prototype_v0183/check.js; python qa/prototype_v0183/check_economy_parity.py. Board/GIF: node qa/prototype_v0183/render_walk.js (GIF tạo từ 24 PNG, 50 ms/frame).
