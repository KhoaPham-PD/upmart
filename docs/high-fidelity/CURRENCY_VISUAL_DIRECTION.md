# Currency Visual Direction — v0.9.1
16/12/2026 | V10 — đề xuất của Owner: chuyển Coin sang tiền giấy và Gem sang Gold để gần gũi bối cảnh Việt Nam. Board tiền giấy đã cập nhật để review; không suy diễn duyệt toàn bộ UI Kit.

| Vai trò | Tên hiển thị đề xuất | Hình ảnh | Phạm vi |
|---|---|---|---|
| Soft currency (Coin trong spec cũ) | Tiền / Cash | Hai tờ tiền giấy hư cấu xanh lá trầm, viền kem, dấu lá, 3D cartoon; disabled grayscale | P0/MVP |
| Premium currency (Gem trong spec cũ) | Vàng / Gold | Thỏi vàng nhỏ bo góc, sáng ấm, cùng style | Sau MVP; chỉ art direction, không thêm HUD hoặc cơ chế |

- Giá trị số và mọi quy tắc D/E/U, số dư, giá, nhu cầu, recovery, progression, xác nhận mua, server authoritative, fair play giữ nguyên. Internal names hiện có trong tài liệu/simulation giữ nguyên để tránh đổi logic; schema triển khai chưa chốt. 100 Coin trước đây = 100 Tiền ở giao diện, không chuyển đổi giá trị hay tạo tỷ giá. Không sử dụng VND, ₫, USD hoặc mô tả đổi thành tiền thật.
- Wallet, card giá, báo cáo, tooltip, toast, cảnh báo thiếu tiền, dialog và tutorial dùng tên Tiền hoặc icon tiền giấy + số. Accessible name đầy đủ: 'Số dư: 100 tiền', 'Giá: 40 tiền'. Text nút thiếu khả năng chi trả: 'Chưa đủ tiền'. Khi không có icon, dùng '40 tiền'. Định dạng số vi-VN như spec, không ký hiệu C trong UI mới.
- Giữ nguyên sematics warning/error/focus và tất cả layout/element không liên quan. Board cũ references/GAME_UI_KIT_CONCEPT.png là lịch sử. Board mới references/GAME_UI_KIT_CASH_CONCEPT.png là nguồn visual review hiện hành, không phải asset tách riêng. Không dùng nguyên ảnh board làm sprite.
- Vàng không xuất hiện trong P0/P1, không thêm cửa hàng Vàng, thanh toán, trao đổi người chơi, tỷ giá hoặc gacha; xem phạm vi trước đó. Tên Vàng/Gold về art, mô hình monetization chưa duyệt chi tiết.
- Cần chuẩn hóa icon tiền giấy ở asset production và test readable @24/32px, contrast trên scene, accessible label, mọi state. Hình thỏi vàng hiện chỉ có art brief, chưa có asset riêng.
- D.1 vẫn In Review (HF01–06 và DS chi tiết), D.2 sau khi duyệt. Không start production.
