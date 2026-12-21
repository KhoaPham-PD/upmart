# Trạng thái hiện hành — v0.10 / TASK-004D.2

16/12/2026 | Owner nói "Ok rồi đấy tiếp tục đi" sau bản Cash v0.9.1: chấp nhận hướng UI Kit tiền giấy và cho phép tiếp tục thiết kế D.2. Ghi nhận không suy diễn chấp nhận từng thông số DS01–07, HF01–06 hoặc nghiệm thu runtime. V10: Tiền (Cash) icon tiền giấy hư cấu, Vàng (Gold) là tên/hướng icon sau MVP, không hiện HUD P0/P1. D/E/U, economy, catalog, building, scope không đổi.

- TASK-004D.1: hoàn thành ở mức concept UI Kit và direction, được phép tiếp tục; chi tiết tokens, asset production/QA vẫn pending.
- TASK-004D.2: thiết kế S01 Desktop & Mobile (Default), đồng bộ cash, cùng scene/snapshot mẫu, visual NPC đơn giản, handoff/screen states; In Review MG01–MG05.
- TASK-004D.3: blocked cho tới review D.2; TASK-004D.4: chưa bắt đầu.
- Hình ảnh mockup chưa playable; không Figma, code game, backend, asset tách lớp, animation runtime, QA browser/device. Không thêm action/hệ thống ngoài phạm vi.
- Deliverables: docs/high-fidelity/MAIN_GAMEPLAY_S01.md, MAIN_GAMEPLAY_REVIEW.md, MAIN_GAMEPLAY_VISUAL_QA.md; references/MAIN_GAMEPLAY_DESKTOP_CONCEPT.png và MAIN_GAMEPLAY_MOBILE_CONCEPT.png. Đọc CURRENCY_VISUAL_DIRECTION.md và GAME_UI_KIT.md trước khi handoff. Hình gốc vẫn là aesthetic source, không lấy nguyên UI cũ. 

---

## Lịch sử (trạng thái hiện hành ở đầu tài liệu)

# TASK-004D.1 — Game UI Kit v0.9

## Cập nhật v0.9.1 — V10 (16/12/2026)
Owner đề xuất thay Coin thành tiền giấy, Gem thành Gold phù hợp Vietnamese Street Life. UI Kit review hiện hành: references/GAME_UI_KIT_CASH_CONCEPT.png. Tên đề xuất Tiền (Cash), Vàng (Gold); Vàng sau MVP, không xuất hiện HUD hiện tại. Chỉ đổi hiển thị, không đổi dữ liệu/giá trị của Coin/Gem, economy, D/E/U, scope. Không xem đây là duyệt tất cả HF/DS. Chi tiết: docs/high-fidelity/CURRENCY_VISUAL_DIRECTION.md. Board cũ được giữ làm lịch sử. D.1 In Review, D.2 chờ duyệt.

16/12/2026 • In Review • Agent 03 UX/UI + Agent 04 Art (vai trò thiết kế).

## Mục tiêu
UI high-fidelity phải là một phần của thế giới miniature Vietnamese Street Life, không phải dashboard website đè lên game. Concept gốc ở references/VISUAL_MASTER_REFERENCE.png; UI board mới là đề xuất thẩm mỹ, không thay spec D/E/U. Owner cho phép tiếp tục; DS01–DS07 chưa được duyệt từng mục. Review kết hợp DS và HF tại đây.

## Visual language
- Tactile cozy: khối mềm, viền kem ấm, mặt nhấn xanh lá #386B52, highlight trên-trái, bóng nâng nhỏ. Nút nhấn xuống 1–2px; giữ nền đọc rõ; không neon hoặc glass.
- Panel/sheet nền đục #FFFDF7; viền #C8C2B3; cream rim 1–2px và shadow thân thiện. Card item phân tầng bằng viền & nền, không cần mọi card bevel.
- Icon chính là stylized 3D render riêng, cùng chất liệu/camera/hướng sáng với cart và NPC, bóng ngắn, silhouette rõ. Icon chức năng nhỏ (đóng, cộng, trừ, xoay, check, lỗi) giản lược phẳng để dễ đọc nhưng bo tròn, nét nhất quán; không trộn các thư viện khác nhau.
- Coin tròn vàng #E4B95B, dấu riêng chưa chốt, không dùng tiền thật hoặc Gem. Label luôn có chữ; không tình trạng chỉ bằng màu.
- Typography Be Vietnam Pro đề xuất, tabular numerals; font chưa được Owner xác nhận. Không bake chữ vào hình icon. Kích thước và contrast giữ token gốc. Chữ/giá AI board chỉ minh họa; source spec luôn ưu tiên.
- Background scene phải nhìn rõ 8×8, một cart và 2 stool starter; không dựng asset environment mới trong D.1.

## Visual treatment by component (contract giữ nguyên)
| Component (CMP) | Treatment high-fidelity | Hành vi / nghiệm thu theo contract |
|---|---|---|
| 01 Button | mặt xanh/kem, layer cạnh dưới 2px, label đậm; pressed thu bóng | default/hover/focus/pressed/disabled/pending; giữ text contrast |
| 02 IconButton | nền kem, nét tối 20–24px; shape rõ | min target 44px, accessible name, không hover-only |
| 03 HUD | pill Coin vàng + status label và kho | chỉ confirmed; không fake count-up, không CTA nạp |
| 04 Toolbar | 5 khối cream, icon 3D 24–32px; selected xanh + chữ trắng | build/shop/kho/menu/report; không cộng đồng P0 |
| 05 Status/Alert | tint nhẹ + biểu tượng và text | warning món hết vẫn bán món khả dụng; error khác pending |
| 06 ItemCard | thumbnail vật phẩm 3D nền kem; tên/giá/footprint | lấy catalog, khóa + lý do; preview trước chi Coin |
| 07 CategoryTabs | pill kem, active xanh; focus | filter danh mục sẵn có |
| 08 QuantityStepper | nút ± nổi thấp, số giữa | int, giới hạn kho và Coin, 44px mỗi nút |
| 09 CapacityBar | inset track, xanh net bar; label count | phân biệt confirmed/draft; không quá tổng |
| 10 Panel/Sheet | cream, radius lg/xl; header + scroll body + footer | desktop cạnh phải, mobile bottom, đóng giữ quy tắc draft |
| 11 ConfirmDialog | title/summary, CTA nổi, nền scrim | confirm/cancel; focus restore, lỗi/pending |
| 12 PlacementGhost | overlay rõ, viền xanh lam hoặc đỏ, check/cross | snap, xoay 90°, valid chưa đồng nghĩa mua; server authoritative |
| 13 BuildInspector | cream mini-panel, thumbnail, rotate, stash | điều kiện đường và service/ghế như spec |
| 14 PriceField | input số trên nền kem trắng + badge chờ | số nguyên, effective time; không auto-price |
| 15 ReportMetric | số lớn tabular + label nhỏ | không zero giả, stale rõ |
| 16 ReportSection | nhóm metric, thẻ summary | offline settle không claim lại |
| 17 RecoveryCard | warning surface, CTA xanh; discard dialog | chỉ khi đủ điều kiện; không cấp Coin |
| 18 TutorialCallout | cream speech panel nhỏ, CTA bỏ qua | optional, không reward |
| 19 Loading/Empty | silhouette tĩnh, message | retry, offline, disabled mutation |
| 20 ShopSnapshot P1 | thumbnail read-only, panel cream | P1 only |
| 21 AccountForm P1 | cream field, focus, error | P1 only; auth TBD |

## Icon production checklist
Không tái sử dụng ảnh board như sprite. Tạo từng icon có transparency và source provenance ở TASK-005. Nhóm chính: hammer, basket, box, Vietnamese coffee cup, bar chart, coin, bean, milk, cart, stool, plant và catalog còn lại. Control nhỏ: +/−, ×, check, warning, info, rotate, back. 128×128 nguồn thử, 32/48/64px target tùy case; icon static không cần 3D runtime; đo readability 24/32px & DPR 1/2. Asset format/atlas ở TASK-005/006.

## Review
HF01 materials/tactile buttons; HF02 original 3D icon family; HF03 panel/wrapper/cards; HF04 state clarity; HF05 Simple NPC Animation; HF06 quality/consistency desktop/mobile. Owner review hiện tại là Game UI Kit, không phải 13 màn high-fi hoàn chỉnh.
Handoff readiness: Ready with open questions cho review; not ready sản xuất. Chưa có icon cắt riêng, Figma, browser render thực tế, game engine, animation sprites/rig hoặc endpoint. Behavior theo COMPONENT_LIBRARY.md và DEVELOPER_HANDOFF.md.

## Visual reference / QA
![Game UI Kit — proposal](../../references/GAME_UI_KIT_CONCEPT.png)
Board dùng màu/vật liệu minh họa, không dùng trực tiếp làm asset. Những khác biệt cần chỉnh khi sản xuất (milk icon, confirmation icon, số liệu draft/confirmed, unit price, touch/focus và contrast) ghi ở VISUAL_QA.md. Cần xét trên scene thật tại D.2.
