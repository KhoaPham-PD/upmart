# TASK-003 — In Review
Owner role: Agent 08; reviewer: Director; approver: Human Owner. Deliverables: economy spec, agent instructions, baseline simulation CSV/code, notes. Đã tạo baseline; còn mô phỏng hai món, price sensitivity, recovery, paid/free sau khi có giả định, stress test. Không code production. Gate: duyệt catalog thử nghiệm, pacing, recovery và fairness trước engineering.

## Review TASK-003 — 15/12/2026
E01–E08: Owner đồng ý thử nghiệm toàn bộ: vốn 100, cà phê 2/sữa 1, giá 5/7, cầu theo giá, kho 120, recovery 5 cà phê mỗi 24h khi đủ điều kiện, không phí định kỳ, tiếp tục cân bằng. Không phải phê duyệt giá phát hành. Xem docs/ECONOMY_BALANCE_V02.md (hoặc ECONOMY_BALANCE_V02.md trong docs). Mô hình hai món đã chạy; gate chưa đạt, TASK-004 chưa mở.

## Cập nhật v0.4 — TASK-003B
D-001–018/E01–08 giữ nguyên. Ứng viên kinh tế v0.3: kho 600/450 Coin, cầu co giãn hàm mũ, quầy 3500, cửa hàng 14000; chưa duyệt chính thức. Mô phỏng 90 ngày đã chạy, regular xây cửa hàng ngày 17; sink tự nguyện và recovery kho đầy sữa chưa đạt gate. TASK-003B In Review; TASK-004 chưa mở. Xem docs/ECONOMY_BALANCE_V03.md và simulation/*_v03.csv (đường dẫn tính từ gốc dự án). Nội dung v0.2 trước đó là lịch sử nếu mâu thuẫn.

## Cập nhật v0.5 — trạng thái hiện hành (ưu tiên hơn lịch sử)
D-001–018 và E01–08 giữ nguyên. TASK-003C hoàn thành ở mức đặc tả thiết kế, không phải cân bằng phát hành. ITEM_CATALOG, BUILDING_SYSTEM, ECONOMY_SPECIFICATION, UX_HANDOFF, PLAYTEST_BACKLOG là nguồn hiện hành. Recovery bỏ sữa có xác nhận, 4383 nhóm assert tham chiếu pass; dynamic price thử 3 nhóm. Sink hữu hạn 9360 Coin không giải quyết tích lũy dài hạn; chuyển playtest, không phí bắt buộc. Gate thiết kế đủ để mở TASK-004 low-fi; gate release và server chưa đạt. TASK-004 In progress, IA/flow sơ bộ đã có, chưa Figma, chưa code game, chưa GitHub, chưa Agent độc lập. Tiếp theo wireframe responsive và state matrix, Owner review. Các giá trị mới là ứng viên thử nghiệm, không sửa quyết định Owner.
