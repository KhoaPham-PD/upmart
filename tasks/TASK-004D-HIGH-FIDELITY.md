# Trạng thái hiện hành — v0.13 / TASK-005A
16/12/2026 | Owner xác nhận “Duyệt nhé” sau review D.4. Ghi nhận RH01–RH06 **Approved — design handoff**, không phải phê duyệt runtime, engine, license hoặc production QA.

| Hạng mục | Trạng thái hiện hành |
|---|---|
| D.1–D.3 | Đã duyệt hướng UI Kit Cash, main gameplay desktop/mobile, functional screens visual/flow |
| D.4 / RH01–RH06 | **Approved (design handoff)**; giữ open questions QD01–07 và QA runtime chưa chạy |
| TASK-005A | **In Review** — 5 nguồn PNG pilot, AT01–AT06 chờ Owner duyệt visual |
| TASK-005B | Pending — hiệu chỉnh camera, scale, pivot, rotation, tile, NPC motion, thử tích hợp |
| TASK-005C | Blocked — bulk asset chỉ sau gate visual + technical |
| TASK-006 | Chưa chọn stack/engine/backend; phối hợp spike 005B sau duyệt |

Không đổi D-001–018, E01–08, U01–08, V10, GDD, Economy, Item Catalog, Building, scope P0/P1. Vietnamese Street Life + Stylized 3D Cartoon Character, góc nhìn Isometric 2.5D, Cash tiền giấy hư cấu, Gold sau MVP. Starter plot 8×8, xe 2×1, ghế 1×1 (2 ghế), NPC tự động theo luật hiện có. Một asset PNG mỗi loại, không dựng rig, animation, 4 hướng xoay hoặc game chạy.

## Đầu ra hiện tại
- assets/pilot/*.png: xe, ghế, nền, NPC idle, Cash; PNG nguồn độc lập, giữ nguyên output AI-generated.
- assets/pilot/manifest.v0.13.json: thông số đo thực tế, checksum, provenance, trạng thái visual review; geometry/pivot và runtime metadata chưa chốt.
- docs/art/pilot/PILOT_ASSET_SPEC.md: kết quả QA sơ bộ, sai lệch và gate kỹ thuật.
- docs/art/pilot/PILOT_REVIEW.md: AT01–AT06 để Owner review.
- tasks/TASK-005-ASSET-PRODUCTION.md: phase và điều kiện mở bulk.
- design/STARTER_ASSET_PILOT_REVIEW_v0.13.pdf: review độc lập, ảnh nhúng trong PDF, bố cục ghép thử sơ đồ 8×8 không phải gameplay runtime.
- Gallery D.3 cũ được giữ nguyên, các concept gốc không đổi.

Đầu ra là pilot nguồn thiết kế, không gọi asset production-ready. Chưa kiểm nghiệm engine, thiết bị, animation, seam/projection, atlas, license thương mại, repository sync. Ưu tiên chuẩn hóa trước khi bulk.

---
## Lịch sử v0.12 và trước đó (ưu tiên trạng thái hiện hành ở trên)

# Trạng thái hiện hành — v0.12 / TASK-004D.4
16/12/2026 | Owner review PDF v0.11 và xác nhận “Ok đồng ý duyệt”; ghi nhận D.3 GF01–GF06 được duyệt thiết kế tổng thể, tiếp tục Responsive & Developer Handoff theo bước đã thống nhất.

| Hạng mục | Trạng thái hiện hành |
|---|---|
| D.1 Game UI Kit | Hướng visual Cash đã duyệt; DS/HF chi tiết và asset QA còn review |
| D.2 Main Gameplay | Approved visual Desktop & Mobile |
| D.3 Gameplay Functional Screens | **Approved visual & flow direction** GF01–GF06 (không nghiệm thu kỹ thuật/runtime) |
| D.4 Responsive & Developer Handoff | **In Review** RH01–RH06; bộ tài liệu v0.12 đã chuẩn bị |
| TASK-005 Asset Production | Chờ Owner duyệt D.4 design handoff; chưa sản xuất |
| TASK-006 Technical Architecture | Chưa chọn stack/engine/backend; open questions từ D.4 |

D-001–018, E01–08, U01–08 và luật kinh tế/catalog/building/phạm vi MVP không đổi. Vietnamese Street Life, Stylized 3D Cartoon, fixed Isometric 2.5D, UI Kit Cash (Tiền giấy hư cấu), Gold hậu MVP. NPC motion đơn giản, không tạo doanh thu. P0 S00–09, P1 S10–12 riêng chưa high-fi P1, không mở rộng scope. Tất cả concept PNG giữ nguyên; gallery sửa lỗi IMAGE_FIX đã nhúng 11 ảnh, không phụ thuộc folder ảnh ngoài.

Bộ bàn giao v0.12 (đọc trước khi coding):
- docs/handoff/DEVELOPER_HANDOFF_v0.12.md: mapping S00–S12, flow, state, validation, confirmed/draft/pending, quyền và open questions.
- docs/handoff/RESPONSIVE_SPEC_v0.12.md: responsive numbers đề xuất, sheet/side/short landscape, safe area, plot fit, a11y.
- docs/handoff/ASSET_PRODUCTION_BACKLOG.md: AP01–14 pilot & asset backlog, animation đơn giản, naming/metadata, chưa sản xuất.
- docs/handoff/RESPONSIVE_QA_MATRIX.md: 7 viewport × 4 mode tính hình học; 9 cặp màu token tính contrast; 28 case runtime acceptance (Not run). qa/check_responsive_design.py + CSV kết quả. Không xác nhận browser/device/engine/actual accessibility, no runtime.
- design/RESPONSIVE_LAYOUT_REVIEW_v0.12.html: sơ đồ vùng theo phép tính, không phải game/playable hoặc giao diện vẽ mới. design/GAMEPLAY_FUNCTIONAL_REVIEW.html: gallery offline ảnh concept đã duyệt.
- docs/handoff/REVIEW_D4.md: RH01–RH06 cần Owner review. Ready with open questions (planning/spike); Not ready for production. Chưa code game, Figma, engine, API, asset runtime, repository sync.


---

## Lịch sử v0.11 trở về trước (trạng thái trên được ưu tiên)

# Trạng thái hiện hành — v0.11 / TASK-004D.3

16/12/2026 | Owner xác nhận: “Tôi đồng ý với thiết kế Main Gameplay Desktop và Mobile. Hãy cập nhật quyết định và tiếp tục TASK-004D.3 — Gameplay Functional Screens, giữ nguyên phong cách hình ảnh, UI Kit Cash và phạm vi MVP.”

| Hạng mục | Trạng thái hiện hành |
|---|---|
| D.1 Game UI Kit | Hướng visual Cash approved; chi tiết token/material/asset QA chưa duyệt riêng |
| D.2 Main Gameplay | **Approved — visual Desktop & Mobile** (MG01/MG02). MG03–MG05 là các yếu tố trong thiết kế được chấp nhận tổng thể; chưa nghiệm thu kỹ thuật/runtime |
| D.3 Gameplay Functional Screens | **In Review** — 5 màn quản lý S02/S03/S04/S06/S07, các overlay S05/S08/S00/S09, review GF01–GF06 |
| D.4 Responsive & Developer Handoff | Chờ Owner duyệt D.3; chưa bắt đầu |
| TASK-005 | Chưa bắt đầu |

- Giữ Vietnamese Street Life + Stylized 3D Cartoon Character, Isometric 2.5D; HUD Tiền (Cash) với icon tiền giấy hư cấu; Vàng (Gold) hậu MVP, chưa xuất hiện. Không đổi nội bộ Coin/Gem hoặc kinh tế. D-001–018, E01–08 và U01–08 giữ nguyên.
- D.3 dùng lại scene/kit D.2; desktop side panel, mobile bottom sheet. Dữ liệu mẫu thống nhất: 67 tiền, 40/120 kho, 11 ly đã bán. Dự toán phải tách khỏi số đã xác nhận. P1 S10–S12 giữ IA/flow đã duyệt và chưa có concept high-fi riêng, không thêm vào P0.
- Gallery offline: mở design/GAMEPLAY_FUNCTIONAL_REVIEW.html sau khi giải nén ZIP.
- Tài liệu chính: docs/high-fidelity/GAMEPLAY_FUNCTIONAL_SCREENS.md, FUNCTIONAL_REVIEW.md, FUNCTIONAL_VISUAL_QA.md. Hình concept: references/FUNCTION_{SHOP,BUILD,INVENTORY,MENU,REPORT,AUXILIARY}_CONCEPT.png. S01 đã duyệt: MAIN_GAMEPLAY_DESKTOP_CONCEPT.png, MAIN_GAMEPLAY_MOBILE_CONCEPT.png. Hướng visual Cash: GAME_UI_KIT_CASH_CONCEPT.png.
- Artwork là mockup để duyệt, không phải game chạy hoặc asset production; spec ưu tiên hơn sai lệch hình hoặc label. Không Figma/backend/engine/animation runtime/repository sync, chưa test thiết bị. Không mở rộng scope.

---

## Lịch sử v0.10 và trước đó (ưu tiên trạng thái trên)

# Trạng thái hiện hành — v0.10 / TASK-004D.2

16/12/2026 | Owner nói "Ok rồi đấy tiếp tục đi" sau bản Cash v0.9.1: chấp nhận hướng UI Kit tiền giấy và cho phép tiếp tục thiết kế D.2. Ghi nhận không suy diễn chấp nhận từng thông số DS01–07, HF01–06 hoặc nghiệm thu runtime. V10: Tiền (Cash) icon tiền giấy hư cấu, Vàng (Gold) là tên/hướng icon sau MVP, không hiện HUD P0/P1. D/E/U, economy, catalog, building, scope không đổi.

- TASK-004D.1: hoàn thành ở mức concept UI Kit và direction, được phép tiếp tục; chi tiết tokens, asset production/QA vẫn pending.
- TASK-004D.2: thiết kế S01 Desktop & Mobile (Default), đồng bộ cash, cùng scene/snapshot mẫu, visual NPC đơn giản, handoff/screen states; In Review MG01–MG05.
- TASK-004D.3: blocked cho tới review D.2; TASK-004D.4: chưa bắt đầu.
- Hình ảnh mockup chưa playable; không Figma, code game, backend, asset tách lớp, animation runtime, QA browser/device. Không thêm action/hệ thống ngoài phạm vi.
- Deliverables: docs/high-fidelity/MAIN_GAMEPLAY_S01.md, MAIN_GAMEPLAY_REVIEW.md, MAIN_GAMEPLAY_VISUAL_QA.md; references/MAIN_GAMEPLAY_DESKTOP_CONCEPT.png và MAIN_GAMEPLAY_MOBILE_CONCEPT.png. Đọc CURRENCY_VISUAL_DIRECTION.md và GAME_UI_KIT.md trước khi handoff. Hình gốc vẫn là aesthetic source, không lấy nguyên UI cũ. 

---

## Lịch sử (trạng thái hiện hành ở đầu tài liệu)

# TASK-004D — High-Fidelity UI Design

## Cập nhật v0.9.1 — V10 (16/12/2026)
Owner đề xuất thay Coin thành tiền giấy, Gem thành Gold phù hợp Vietnamese Street Life. UI Kit review hiện hành: references/GAME_UI_KIT_CASH_CONCEPT.png. Tên đề xuất Tiền (Cash), Vàng (Gold); Vàng sau MVP, không xuất hiện HUD hiện tại. Chỉ đổi hiển thị, không đổi dữ liệu/giá trị của Coin/Gem, economy, D/E/U, scope. Không xem đây là duyệt tất cả HF/DS. Chi tiết: docs/high-fidelity/CURRENCY_VISUAL_DIRECTION.md. Board cũ được giữ làm lịch sử. D.1 In Review, D.2 chờ duyệt.

16/12/2026 — Owner yêu cầu tiếp tục và bổ sung visual consistency, Simple NPC Animation. Agent 03/04 đảm nhiệm trong phiên.
| Stage | Gate | Status |
|---|---|---|
| D.1 Game UI Kit | board + component treatment, animation spec, review HF01–06 | In Review |
| D.2 Main Gameplay | apply reviewed kit on starter desktop/mobile | Blocked: UI Kit review |
| D.3 Gameplay screens | apply approved components to P0, P1 separate | Not started |
| D.4 Responsive & handoff | screens and device QA + acceptance | Not started |

Không duyệt mặc định DS01–07; review chung trước D.2. Không thêm Gem, energy, XP, quests, events, reward, giao dịch người chơi hoặc ngành khác. Art board only, không Figma hoặc production code/model. Deliverables docs/high-fidelity, docs/art/CHARACTER_DESIGN_GUIDELINES.md, NPC_ANIMATION_CATALOG.md, NPC_BEHAVIOR_STATE_MACHINE.md, ANIMATION_HANDOFF.md.
