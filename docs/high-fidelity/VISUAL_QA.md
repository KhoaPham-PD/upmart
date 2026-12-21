# Visual QA — Game UI Kit v0.9

## Cập nhật v0.9.1 — V10 (16/12/2026)
Owner đề xuất thay Coin thành tiền giấy, Gem thành Gold phù hợp Vietnamese Street Life. UI Kit review hiện hành: references/GAME_UI_KIT_CASH_CONCEPT.png. Tên đề xuất Tiền (Cash), Vàng (Gold); Vàng sau MVP, không xuất hiện HUD hiện tại. Chỉ đổi hiển thị, không đổi dữ liệu/giá trị của Coin/Gem, economy, D/E/U, scope. Không xem đây là duyệt tất cả HF/DS. Chi tiết: docs/high-fidelity/CURRENCY_VISUAL_DIRECTION.md. Board cũ được giữ làm lịch sử. D.1 In Review, D.2 chờ duyệt.

16/12/2026 | Visual review, không phải production test.

## Đã đối chiếu
- Board lần 2 lưu tại references/GAME_UI_KIT_CONCEPT.png. Concept gốc vẫn nguyên vẹn.
- 5 công cụ P0 (Xây dựng, Mua sắm, Kho, Menu, Báo cáo); Coin, không Gem/energy/events/quests.
- Sửa bản thử đầu: kho dùng một tổng 40/120, coffee 30 + milk 10; không có capacity từng nguyên liệu. Sữa warning vàng, pending xanh lam, focus xanh lam, valid/invalid có text và icon. Ghế 40 C và cây 120 C khớp catalog thử nghiệm. 
- 65/65 file v0.8 còn đủ, 51 giữ nguyên byte, 14 cập nhật quản trị/handoff. Core GDD, economy/catalog/building/MVP, UX flow/state/inventory, simulations, base tokens, visual master nguyên byte. JSON parse, ZIP kiểm integrity sau đóng gói.
## Giới hạn board (không dùng làm ảnh giao diện runtime)
- Độ sâu, màu gradient trên board là hình tham chiếu, không phải exact token. Viền outline focus và text contrast thực tế cần verify ở screen; contrast check v0.8 chỉ áp dụng token base.
- Board thể hiện milk carton và icon chai khác nhau; khi sản xuất chọn **một** icon sữa carton nhất quán. Popup mua ghế dùng minh họa cốc chung, production phải dùng thumbnail ghế nếu có hoặc không icon. Không lấy board làm sprite. 
- Giá kho thiếu đơn giá và dự toán; 30/10 là ví dụ stock, không phải starter hoặc draft mặc định. Stepper thật chỉnh số lượng draft, không chỉnh confirmed stock. S04 phải có coffee 2 C, milk 1 C, số lượng dự kiến, chi phí/remaining coin và capacity; S05 confirm. Mua đồ → preview vị trí → atomic commit, không mua trước vị trí. Xem v0.8 handoff.
- Không được suy ra selected state, kích thước thật, font hoặc variant đầy đủ từ board. Component Library 21 contract vẫn là chuẩn; P1 tách riêng.
- Không có ảnh gameplay high-fi mới, Figma, game code, production icon/sprite/rig, playable animation hoặc browser QA thực tế. Chưa kiểm chứng device, độ tương phản trên scene, font, motion hoặc usability.
## Gate
Ready with open questions cho review D.1; D.2 chờ Owner duyệt HF01–HF06 và chi tiết DS01–DS07. Không đổi gameplay.
