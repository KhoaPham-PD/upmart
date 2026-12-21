# My Business World — GDD v0.2
15/12/2026 | Định hướng đã duyệt; luật chi tiết và cân bằng còn đề xuất.
## Tầm nhìn
Sáng tạo, quản trị và cộng đồng. Người chơi là chủ, từ xe cà phê trên đất nhỏ tới tự xây cửa hàng, mở rộng và đa ngành. Cà phê ưu tiên MVP 1; tiệm bánh, tiện lợi, nhà hàng, siêu thị, khách sạn, dịch vụ và cửa hàng hoa thuộc roadmap. Tên game chưa chốt.
## Thế giới và trải nghiệm
Shared Hub + Private Plot, isometric 2.5D, grid, camera cố định, responsive web trước, đích web/mobile. P0 kiểm chứng vòng chơi; P1 có tài khoản, hub và tham quan read-only đề xuất. Không MMO realtime, chat, trading hay thanh toán trong MVP.
## Onboarding và vòng lặp
Nhận đất, xe nước, vài ghế và vốn thử nghiệm → nhập hàng → chọn menu/giá → NPC đi qua, ghé mua, tự chế biến/phục vụ → doanh thu → tái đầu tư → tự xây cửa hàng. Mục tiêu thử nghiệm giao dịch đầu trong 5–10 phút; không bắt buộc thao tác liên tục. Tiến trình theo thành tựu và tài chính.
## Luật xây dựng
Grid 8×8 là placeholder; footprint, xoay 90 độ nếu hỗ trợ, không chồng lấn, kiểm tra lối đi, quyền sở hữu. Preview/hủy không trừ tiền; mua và đặt atomic; di chuyển miễn phí, cất kho không hoàn tiền. Đề xuất chỉnh sửa bằng bản nháp và commit layout hợp lệ để không tự đóng cửa trái D-014. Xây tường tự do chưa cam kết; dùng module cửa hàng ở MVP, cần xác nhận trải nghiệm tự xây đủ tốt.
## Vận hành
NPC đi bộ, chọn ghé, đặt hàng, nhận đồ, thanh toán, ngồi hoặc rời đi. Hình ảnh NPC không quyết định số dư. Tự động 24/24 online/offline; không cap; chỉ tự dừng bán khi không còn món đủ nguyên liệu. Món hết hàng bị bỏ qua; món còn hàng tiếp tục bán. Không tự nhập hàng MVP. Đề xuất người chơi có thể chủ động tạm dừng nếu cần, chưa duyệt vì D-014. Giá/menu có hiệu lực sau khi settle thời gian cũ. Không phí định kỳ MVP để tránh nợ vô hạn khi offline.
## Kinh tế
Coin từ bán hàng; vốn ban đầu cấp một lần. Gem mua bằng tiền thật, vật phẩm premium hoặc Coin sau MVP; không khóa gameplay miễn phí. Không cash-out. Cơ chế chuyển đổi chưa duyệt; xem ECONOMY_DESIGN.md. Cứu trợ bằng nguyên liệu khi hết vốn và không thể bán, không cấp tiền lặp vô hạn. Giá, công suất, kho, milestone đều thử nghiệm.
## Dữ liệu và bảo mật
Server giữ thời gian, ledger, kho, layout, menu, catalog version, cursor, unlock; giao dịch atomic, idempotency, ownership, chống replay/concurrency. Offline tính theo tick logic, không chạy NPC 24/24; không dùng đồng hồ client. Snapshot tham quan không có quyền sửa. Không chuyển tài sản giữa người chơi MVP; tiêu dùng giữa người chơi về sau cần rà soát pháp lý Việt Nam và chống abuse.
## UX, art và đo lường
HUD Coin/kho/trạng thái, shop, menu/giá, build preview, báo cáo offline, tutorial, hub/visit. Touch không hover-only; test desktop và mobile. Art modular, chưa chọn style chi tiết. Theo dõi tutorial, sale aggregate, stockout, upgrade, return, visit; không thu PII không cần thiết. Playtest nhỏ, quan sát vòng đầu, hiểu lợi nhuận, muốn quay lại, D1/D7 khi có dữ liệu. Không đặt KPI chính thức trước baseline.
## Gate
TASK-002 đã duyệt định hướng; TASK-003 chờ review thông số. Chưa chọn stack, chưa code, chưa test gameplay. Xem MVP_SCOPE.md và DECISIONS.md.

## Cập nhật v0.4 — TASK-003B
D-001–018/E01–08 giữ nguyên. Ứng viên kinh tế v0.3: kho 600/450 Coin, cầu co giãn hàm mũ, quầy 3500, cửa hàng 14000; chưa duyệt chính thức. Mô phỏng 90 ngày đã chạy, regular xây cửa hàng ngày 17; sink tự nguyện và recovery kho đầy sữa chưa đạt gate. TASK-003B In Review; TASK-004 chưa mở. Xem docs/ECONOMY_BALANCE_V03.md và simulation/*_v03.csv (đường dẫn tính từ gốc dự án). Nội dung v0.2 trước đó là lịch sử nếu mâu thuẫn.

## Cập nhật v0.5 — trạng thái hiện hành (ưu tiên hơn lịch sử)
D-001–018 và E01–08 giữ nguyên. TASK-003C hoàn thành ở mức đặc tả thiết kế, không phải cân bằng phát hành. ITEM_CATALOG, BUILDING_SYSTEM, ECONOMY_SPECIFICATION, UX_HANDOFF, PLAYTEST_BACKLOG là nguồn hiện hành. Recovery bỏ sữa có xác nhận, 4383 nhóm assert tham chiếu pass; dynamic price thử 3 nhóm. Sink hữu hạn 9360 Coin không giải quyết tích lũy dài hạn; chuyển playtest, không phí bắt buộc. Gate thiết kế đủ để mở TASK-004 low-fi; gate release và server chưa đạt. TASK-004 In progress, IA/flow sơ bộ đã có, chưa Figma, chưa code game, chưa GitHub, chưa Agent độc lập. Tiếp theo wireframe responsive và state matrix, Owner review. Các giá trị mới là ứng viên thử nghiệm, không sửa quyết định Owner.
