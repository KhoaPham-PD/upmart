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

# TASK-004 — UX/UI — v0.9

16/12/2026 | Trạng thái hiện hành v0.9, ưu tiên hơn lịch sử.
- TASK-004D.1 — Game UI Kit: Owner cho phép tiếp tục với hai yêu cầu: đồng bộ tất cả button, icon, wrapper, card với concept; animation NPC đơn giản, không phức tạp trong MVP. Đã chuẩn bị hướng hình ảnh UI kit và Simple NPC Animation spec, chờ review HF01–HF06. Không ghi DS01–DS07 đã duyệt từng mục vì chưa có xác nhận riêng.
- TASK-004D.2 — Main Gameplay chờ review UI Kit. D.3 màn chức năng, D.4 responsive/handoff chưa bắt đầu. Chưa asset production (sprites/rig/clip), chưa Figma, chưa game code hoặc repository sync; chưa kiểm thử game.
- D-001–018, E01–08, U01–08 giữ nguyên. V01/V03/V07 đã duyệt về art direction. Không thay đổi luật chơi, economy, catalog hoặc scope. Animation chỉ trình bày sale confirmed, offline vẫn settle độc lập.


---

## Lịch sử (ưu tiên trạng thái v0.9 bên trên)

# TASK-004 — UX/UI — v0.8

16/12/2026 | Trạng thái hiện hành, ưu tiên hơn các mục lịch sử bên dưới.

- TASK-004A: Done ở mức thiết kế (U01–U08 đã duyệt).
- TASK-004B: Done ở mức chọn art direction; Owner chọn Vietnamese Street Life và NPC Cartoon Character, duyệt concept Stylized 3D Cartoon. Concept là tham chiếu thẩm mỹ, không duyệt các tính năng/HUD ngoài MVP.
- TASK-004C: bộ Design System v0.8 đã giao, In Review (DS01–DS07). Palette, font, spacing, motion, quy cách asset là đề xuất chờ duyệt. Xem docs/design-system/REVIEW_CHECKLIST.md.
- TASK-004D High-fidelity screens: blocked đến khi Human Owner duyệt Design System. Chưa code game, chưa làm Figma, chưa tạo asset production, chưa kết nối repository/agent độc lập. Không mở thêm scope.
- D-001–018, E01–08 và U01–08 giữ nguyên. Economy là thông số thử nghiệm; game rule, catalog, scope và UX Foundation vẫn là nguồn chuẩn. Playtest/release QA và server chưa hoàn thành.

---

## Lịch sử giữ nguyên (không dùng trạng thái cũ nếu mâu thuẫn)

# TASK-004 — In progress (kickoff)
Owner role Agent 03; reviewer Agent 01; approver Human Owner. Inputs UX_HANDOFF, ITEM_CATALOG, BUILDING_SYSTEM, ECONOMY_SPECIFICATION. Đã tạo IA sơ bộ và flow trong UX_HANDOFF. Tiếp theo wireframe desktop/mobile, state matrix, prototype; không high-fi hoặc code trước review. P0 trước P1. Acceptance: đủ màn hình, state, touch, no scope creep, Owner review. Chưa có Figma artifact.

## v0.6 — TASK-004A (current)
UX Foundation delivered in docs/ux: IA, journey, flows, 13 views (10 P0, 3 P1), state matrix, responsive static HTML wireframes and Owner review checklist. TASK-004A In Review; TASK-004B Visual Design blocked pending Owner approval. D-001–018/E01–08 unchanged; no new gameplay, no Figma, no game code, no GitHub sync or independent agent. UX proposals only: five tools, panels/sheets, optional contextual tutorial. Hourly settlement vs first-session timing remains playtest issue. Historical status superseded.

## v0.7 — Owner review TASK-004A (15/12/2026)
U01 HUD + 5 tools; U02 desktop side panel/mobile bottom sheet; U03 optional contextual onboarding; U04 grid preview/rotate/move/confirm; U05 inventory/recovery with confirmation; U06 price/demand estimate/effective time; U07 revenue/profit/cost/balance/offline report; U08 account/hub/visit in P1: all approved by Owner, no additional comments. TASK-004A Done at design level; TASK-004B In Review. Visual candidates A/B/C are proposals only; TASK-004C blocked until Owner selects. D-001–018 and E01–08 unchanged. Usability, release economy and server tests remain open. No Figma, game code, GitHub sync or independent agents. See docs/ux/VISUAL_DIRECTION.md. This status supersedes historical entries.
