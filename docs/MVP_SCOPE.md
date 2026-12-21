# MVP Scope v0.2
Định hướng được duyệt 15/12/2026. P0 là prototype, P1 là online MVP 1.
| Hệ thống | P0 | P1 |
|---|---|---|
| Đất nhỏ, xe cà phê, ghế | Có | Có |
| Grid, xây dựng module, trang trí | Có | Có |
| Kho, menu, giá, NPC tự động | Có | Có |
| Coin, nâng cấp, phục hồi | Có | Có |
| 24/24 không cap, lưu tiến trình | Có (backend tin cậy) | Có |
| Responsive desktop/touch | Có | Có |
| Tài khoản chính thức, Hub, tham quan | Không | Có |
| Gem thật, giao dịch người chơi, đa ngành, chi nhánh, MMO | Không | Không |
## Acceptance criteria
- Người mới nhận starter assets đúng một lần; thấy NPC mua hàng và có thể tái đầu tư.
- Đặt đồ hợp lệ, không chồng lấn/ngoài đất/chặn lối đi; reload giữ layout; hủy preview không mất Coin.
- Mua hàng atomic; kho và Coin không âm; bán đúng công thức; hết một món không ngừng món khác.
- Offline 48h hoặc lâu hơn không cap thời gian, nhưng không bán vượt kho; online/offline cùng đầu vào cho cùng kết quả; reload/replay/concurrency không nhân đôi.
- Báo cáo doanh thu, giá vốn, lợi nhuận và số dư phân biệt rõ; recovery không farm được vô hạn bằng request lặp.
- Touch và chuột hoàn thành vòng chơi; P1 có auth, ownership, hub và visit read-only; không sửa shop người khác.
- Playtest bên ngoài, không lỗi nghiêm trọng, Human Owner duyệt trước chuyển phase. Chưa kiểm thử thực tế.

## Cập nhật v0.4 — TASK-003B
D-001–018/E01–08 giữ nguyên. Ứng viên kinh tế v0.3: kho 600/450 Coin, cầu co giãn hàm mũ, quầy 3500, cửa hàng 14000; chưa duyệt chính thức. Mô phỏng 90 ngày đã chạy, regular xây cửa hàng ngày 17; sink tự nguyện và recovery kho đầy sữa chưa đạt gate. TASK-003B In Review; TASK-004 chưa mở. Xem docs/ECONOMY_BALANCE_V03.md và simulation/*_v03.csv (đường dẫn tính từ gốc dự án). Nội dung v0.2 trước đó là lịch sử nếu mâu thuẫn.

## Cập nhật v0.5 — trạng thái hiện hành (ưu tiên hơn lịch sử)
D-001–018 và E01–08 giữ nguyên. TASK-003C hoàn thành ở mức đặc tả thiết kế, không phải cân bằng phát hành. ITEM_CATALOG, BUILDING_SYSTEM, ECONOMY_SPECIFICATION, UX_HANDOFF, PLAYTEST_BACKLOG là nguồn hiện hành. Recovery bỏ sữa có xác nhận, 4383 nhóm assert tham chiếu pass; dynamic price thử 3 nhóm. Sink hữu hạn 9360 Coin không giải quyết tích lũy dài hạn; chuyển playtest, không phí bắt buộc. Gate thiết kế đủ để mở TASK-004 low-fi; gate release và server chưa đạt. TASK-004 In progress, IA/flow sơ bộ đã có, chưa Figma, chưa code game, chưa GitHub, chưa Agent độc lập. Tiếp theo wireframe responsive và state matrix, Owner review. Các giá trị mới là ứng viên thử nghiệm, không sửa quyết định Owner.
