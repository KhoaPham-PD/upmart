# Trạng thái hiện hành — v0.10 / TASK-004D.2

16/12/2026 | Owner nói "Ok rồi đấy tiếp tục đi" sau bản Cash v0.9.1: chấp nhận hướng UI Kit tiền giấy và cho phép tiếp tục thiết kế D.2. Ghi nhận không suy diễn chấp nhận từng thông số DS01–07, HF01–06 hoặc nghiệm thu runtime. V10: Tiền (Cash) icon tiền giấy hư cấu, Vàng (Gold) là tên/hướng icon sau MVP, không hiện HUD P0/P1. D/E/U, economy, catalog, building, scope không đổi.

- TASK-004D.1: hoàn thành ở mức concept UI Kit và direction, được phép tiếp tục; chi tiết tokens, asset production/QA vẫn pending.
- TASK-004D.2: thiết kế S01 Desktop & Mobile (Default), đồng bộ cash, cùng scene/snapshot mẫu, visual NPC đơn giản, handoff/screen states; In Review MG01–MG05.
- TASK-004D.3: blocked cho tới review D.2; TASK-004D.4: chưa bắt đầu.
- Hình ảnh mockup chưa playable; không Figma, code game, backend, asset tách lớp, animation runtime, QA browser/device. Không thêm action/hệ thống ngoài phạm vi.
- Deliverables: docs/high-fidelity/MAIN_GAMEPLAY_S01.md, MAIN_GAMEPLAY_REVIEW.md, MAIN_GAMEPLAY_VISUAL_QA.md; references/MAIN_GAMEPLAY_DESKTOP_CONCEPT.png và MAIN_GAMEPLAY_MOBILE_CONCEPT.png. Đọc CURRENCY_VISUAL_DIRECTION.md và GAME_UI_KIT.md trước khi handoff. Hình gốc vẫn là aesthetic source, không lấy nguyên UI cũ. 

---

## Lịch sử (trạng thái hiện hành ở đầu tài liệu)

# Review TASK-004D.1 (v0.9)

## Cập nhật v0.9.1 — V10 (16/12/2026)
Owner đề xuất thay Coin thành tiền giấy, Gem thành Gold phù hợp Vietnamese Street Life. UI Kit review hiện hành: references/GAME_UI_KIT_CASH_CONCEPT.png. Tên đề xuất Tiền (Cash), Vàng (Gold); Vàng sau MVP, không xuất hiện HUD hiện tại. Chỉ đổi hiển thị, không đổi dữ liệu/giá trị của Coin/Gem, economy, D/E/U, scope. Không xem đây là duyệt tất cả HF/DS. Chi tiết: docs/high-fidelity/CURRENCY_VISUAL_DIRECTION.md. Board cũ được giữ làm lịch sử. D.1 In Review, D.2 chờ duyệt.

Owner cho phép tiếp tục và xác nhận toàn bộ UI đồng bộ concept, animation MVP đơn giản. DS01–DS07 chi tiết chưa xác nhận riêng, review chung lần này.
| ID | Cần review | Trạng thái |
|---|---|---|
| HF01 | Nút nổi nhẹ, kem/xanh, chữ dễ đọc (DS01–03) | Pending |
| HF02 | Bộ icon 3D cartoon, 5 tool P0; icon nhỏ giản lược (DS03) | Pending |
| HF03 | Panel, wrapper, item card có chiều sâu (DS03–04) | Pending |
| HF04 | States, HUD, Coin, kho/price labels đúng luật (DS05) | Pending |
| HF05 | Simple NPC Animation: reuse, face cơ bản, không phức tạp (DS06) | Hướng xác nhận; danh mục đề xuất review |
| HF06 | Handoff, typography, responsive, kiểm chứng scene thực (DS02/04/07) | Pending |

Sau duyệt style/chi tiết, D.2 gameplay desktop/mobile. D.3 màn chức năng, D.4 responsive/handoff. Không chuyển production trước gate. D-001–018, E01–08, U01–08 unchanged.
