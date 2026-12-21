# TASK-003 — Economy Design v0.1 (Proposed)
## Catalog thử nghiệm
Vốn 100 Coin; xe, đất, ghế miễn phí một lần. Kho tối đa 120 đơn vị tổng; cà phê 2 Coin, sữa 1 Coin; mua từng đơn vị. Cà phê đen dùng 1 cà phê, giá mặc định 5 (3–8); cà phê sữa dùng 1 cà phê + 1 sữa, giá 7 (4–10). Không phí định kỳ, không bán lại hàng. Giá vốn lịch sử theo lô hoặc giá cố định MVP. Mua nguyên liệu trừ Coin ngay; bán cộng toàn bộ giá bán, không trừ giá vốn lần hai.
## Nhu cầu và công suất
Tick logic 10 giây; dùng accumulator fractional để tránh làm tròn mất khách. Nhu cầu cơ sở 6 ly/giờ mỗi món bật; hệ số giá clamp(1 - 0.15*(giá - giá chuẩn), 0.25, 1.5); công suất tổng 12 ly/giờ ban đầu, 18 sau máy nâng cấp. Khi cầu vượt công suất, phân bổ theo nhu cầu tương đối; thứ tự deterministic và không bán vượt kho. NPC đi lại là biểu diễn, không cấp tiền. Trang trí ảnh hưởng cầu tối đa +10% là đề xuất chưa đưa vào mô phỏng. Cần kiểm thử giá tối ưu và tránh exploit tắt/bật menu.
## Tiến trình thử nghiệm
Máy nâng cấp 120 Coin, yêu cầu 20 lượt bán; module quầy 250 Coin, 60 lượt; module cửa hàng 600 Coin, 150 lượt. Hai module sau là mục tiêu xây dựng, chưa tăng công suất trong mô phỏng. Không chi nhánh trong MVP. Kho mở rộng 240 đơn vị giá 180 Coin là phương án nghiên cứu, chưa mô phỏng. Mục tiêu dài hạn 30/90 ngày cần thêm sink/content; không tự thêm scope.
## Offline
Không cap thời gian; settle từ cursor server đến hiện tại, theo từng khoảng cấu hình bất biến. Khi hết món khả dụng, nhảy cursor qua thời gian không bán; nhập hàng sau settle không được bán hồi tố. Tính batch thay vì chạy NPC liên tục. Transaction lock/version + idempotency, ledger và cursor commit cùng nhau. Online/offline phải tương đương.
## Recovery
Đề xuất cấp 5 đơn vị cà phê khi không còn món bán được và Coin <2, không có giao dịch đang chờ; tối đa một lần mỗi 24h server, không bán lại, không chuyển nhượng. Nếu vẫn mắc kẹt có hỗ trợ thủ công; test người chơi cố tình tiêu hết tiền để farm. Không tự động trừ tiền/nợ.
## Monetization
Gem sau MVP; vật phẩm cosmetic ưu tiên. D-013 cho phép đổi Gem sang Coin về định hướng, nhưng mua Coin tạo lợi thế tốc độ; chưa có tỷ giá. Đề xuất giới hạn theo tài khoản/chu kỳ và so sánh cohort free/paid trước duyệt; không xếp hạng cạnh tranh dựa trên tài sản mua được, không khóa công suất độc quyền, không tăng giá/giảm thưởng free. Nếu không thể đảm bảo công bằng, trình Owner sửa cơ chế, không tự bỏ quyết định. Pháp lý và thanh toán là gate riêng.
## Simulation baseline
Chỉ bán cà phê đen giá 5, vốn 100, nhu cầu 6/giờ (một món), công suất 12/18 nên máy chưa tăng doanh thu nếu không tăng cầu. Người chơi nhập hàng tối đa theo kho và tiền ở mỗi lần check-in; mua nâng cấp khi đủ điều kiện và còn 20 Coin dự phòng. Không trang trí bonus, không recovery, không Gem. Cohort 1/2/4 lần/ngày; kết quả CSV là mô hình deterministic, không dự báo retention. Máy chưa có lợi ích ở baseline một món là điểm cần chỉnh hoặc giải thích bằng menu mở rộng. Xem SIMULATION_NOTES.md.
## Tests cần thực hiện
Stockout, giá biên, hai món tranh nguyên liệu, tick fractional, offline 90 ngày, đổi giá giữa kỳ, đồng thời nhập hàng/settle, replay, catalog migration, recovery abuse, free/paid pacing. Chưa có implementation để chạy integration tests.

## Review TASK-003 — 15/12/2026
E01–E08: Owner đồng ý thử nghiệm toàn bộ: vốn 100, cà phê 2/sữa 1, giá 5/7, cầu theo giá, kho 120, recovery 5 cà phê mỗi 24h khi đủ điều kiện, không phí định kỳ, tiếp tục cân bằng. Không phải phê duyệt giá phát hành. Xem docs/ECONOMY_BALANCE_V02.md (hoặc ECONOMY_BALANCE_V02.md trong docs). Mô hình hai món đã chạy; gate chưa đạt, TASK-004 chưa mở.

## Cập nhật v0.4 — TASK-003B
D-001–018/E01–08 giữ nguyên. Ứng viên kinh tế v0.3: kho 600/450 Coin, cầu co giãn hàm mũ, quầy 3500, cửa hàng 14000; chưa duyệt chính thức. Mô phỏng 90 ngày đã chạy, regular xây cửa hàng ngày 17; sink tự nguyện và recovery kho đầy sữa chưa đạt gate. TASK-003B In Review; TASK-004 chưa mở. Xem docs/ECONOMY_BALANCE_V03.md và simulation/*_v03.csv (đường dẫn tính từ gốc dự án). Nội dung v0.2 trước đó là lịch sử nếu mâu thuẫn.

## Cập nhật v0.5 — trạng thái hiện hành (ưu tiên hơn lịch sử)
D-001–018 và E01–08 giữ nguyên. TASK-003C hoàn thành ở mức đặc tả thiết kế, không phải cân bằng phát hành. ITEM_CATALOG, BUILDING_SYSTEM, ECONOMY_SPECIFICATION, UX_HANDOFF, PLAYTEST_BACKLOG là nguồn hiện hành. Recovery bỏ sữa có xác nhận, 4383 nhóm assert tham chiếu pass; dynamic price thử 3 nhóm. Sink hữu hạn 9360 Coin không giải quyết tích lũy dài hạn; chuyển playtest, không phí bắt buộc. Gate thiết kế đủ để mở TASK-004 low-fi; gate release và server chưa đạt. TASK-004 In progress, IA/flow sơ bộ đã có, chưa Figma, chưa code game, chưa GitHub, chưa Agent độc lập. Tiếp theo wireframe responsive và state matrix, Owner review. Các giá trị mới là ứng viên thử nghiệm, không sửa quyết định Owner.
