# Trạng thái hiện hành — v0.18.1 / TASK-006B NPC Art Restore
16/12/2026 | Owner yêu cầu trả lại hình ảnh nhân vật cũ. **Khôi phục chính xác sprites v0.17; không tự ý thay đổi ngoại hình NPC đã duyệt.** Bộ rig proxy v0.18 không dùng trong playable hiện hành, lưu làm lịch sử kỹ thuật. Giữ nguyên park, UI, Cash/Gold, controller, core/server, D-001–018, E01–08, U01–08 và phạm vi MVP. Bản hiện hành: design/CA_PHE_NHO_PLAYABLE_v0.18.1.html; source prototype/v0181/. QA 15/15 DOM mock, 27/27 domain/server, 92/92 parity; xác minh world atlas và metadata giống v0.17. Hạn chế: art gốc chỉ có walk DR đủ 4 frame; 3 hướng và carry còn khả năng lướt, chưa kiểm thử thiết bị. TASK-006B In Review; TASK-006C/005C chưa mở, không suy diễn phê duyệt M01–M04. Xem docs/technical/NPC_ART_RESTORE_v0.18.1.md. Nội dung bên dưới là lịch sử.

---

# Trạng thái hiện hành — v0.18 / TASK-006B
16/12/2026 | Owner quan sát NPC v0.17 lúc đi lúc lướt và đồng ý tiếp tục. **Giữ nguyên D-001–018, E01–08, U01–08, V10, Cash/Gold, luật và phạm vi MVP.** Không suy diễn duyệt UI/art production.

| Task | Status |
|---|---|
| 005B.3 | Technical review accepted to proceed, art gate open |
| 005C | Blocked — production art, license, device |
| 006A | Local playable candidate, tiến hành 006B |
| 006B | In Review — motion+UI hardening v0.18, 153/153 checks/fixtures pass |
| 006C | Next — browser/device real, production art/seat and initial-session QA |

- Lỗi foot sliding v0.17: moving idle/carry poses, clip clock tách tốc độ. v0.18 80 PNG Blender candidate từ proxy IK (4 hướng × 8 walk/8 carry + 16 action), 0.5 tile/cycle, 16 samples/tile, root+pose cùng quãng đường; dừng góc, queue sale confirmed; no economy mutation. Foot stance marker 0.000000 tile drift tới độ chính xác metadata, chưa nghiệm thu motion thực trên browser. Candidate nhân vật khác pilot, không thay approved art.
- Park surround candidate từ approved floor/tree/planter, giữ plot 8×8, ghế đỏ 120%, bench 145%, đèn Việt Nam/xe A; UI tactile polish, retained draft; catalog chưa có asset và cart khác góc placeholder.
- Playable standalone: design/CA_PHE_NHO_PLAYABLE_v0.18.html; GIF gait và journey + PNG park review. Lab +1h/+24h, separate localStorage key. Server loopback chạy node prototype/v018/server.js; no cloud/auth/payment/P1.
- QA 8 bake + 13 motion + 27 domain/server + 13 DOM mock + 92 cross-language settlement fixtures. Core byte-identical. Chromium launcher thiếu executable; browser/device real, FPS, seat/stand continuous contact, art final, rights, P1 still pending. M01–M04 review.
- Spec docs/technical/MOTION_AND_GAMEPLAY_HARDENING_v0.18.md; source prototype/v018/, assets/motion_v018/, QA qa/motion_v018/, qa/prototype_v018/. Không mở bulk.

---
## Lịch sử (trạng thái mới nhất ở trên)

# Trạng thái hiện hành — v0.17 / TASK-006A
16/12/2026 | Owner yêu cầu “ok rồi tiếp tục cho tôi” sau 005B.3. Chấp nhận tiến hành technical architecture; không suy diễn art production đã duyệt. D-001–018, E01–08, U01–08, V10, luật chơi, Cash/Gold hậu MVP, Vietnamese Street Life + Stylized 3D Cartoon giữ nguyên.

| Mục | Trạng thái |
|---|---|
| TASK-005B.3 | Technical review accepted to proceed; chưa production gate |
| TASK-005C | Blocked — master/animation contact/device/license chưa đạt |
| TASK-006A | In Review — first playable local slice, 38/38 automated checks |
| TASK-006B | Next — browser/device, economy/time equivalence, UX hardening; chưa chọn production stack |

- Candidate T01: Canvas 2D + semantic DOM/JS shared deterministic domain; Node 24 + SQLite loopback proof (server clock, persistent transactions, retries/version). Không public online/auth/P1/payment. 
- Bản tự chơi `design/CA_PHE_NHO_PLAYABLE_v0.17.html`, self-contained, demo localStorage + công cụ test +1h/+24h (không phải cơ chế game). Server local chạy `node prototype/v017/server.js` (Node 24). 
- Slice: starter 100 tiền, kho, hai món/giá pending, giao dịch theo giờ, FIFO COGS/report, recovery, build ghost/rotate/stash & path, catalog unlock. 27 domain/SQLite/HTTP + 11 DOM/canvas mock pass. Art pilot đã duyệt (đèn LED, tỷ lệ ghế); cart góc chưa có / SKU chưa có art là mẫu tạm; proxy 005B.3 không thay artwork. 
- Chưa browser/device thật (Chromium thiếu binary), FPS, production DB/auth/licensing, cross-language economy equivalence, full recovery/first session playtest. Chưa nghiệm thu P0/P1. 
- Contract `docs/technical/TECHNICAL_ARCHITECTURE_v0.17.md`; task `tasks/TASK-006-TECHNICAL-ARCHITECTURE.md`; source `prototype/v017/`, QA `qa/prototype_v017/`. Review T01–T04. Next 006B, không mở bulk.

---
## Lịch sử (trạng thái mới nhất ở trên)

# Trạng thái hiện hành — v0.16 / TASK-005B.3
16/12/2026 | Owner xác nhận “ok rồi tiếp tục đi” sau review kích thước ghế. **Điều chỉnh tỷ lệ ghế đã duyệt:** ghế đỏ x1.20, ghế công viên x1.45. Footprint/vị trí/asset PNG/luật chơi không đổi; manifest active `assets/technical_v015/manifest.v0.15.1.json`; bản cảnh `design/TECHNICAL_ASSET_REVIEW_v0.15.1.html`. QA tích hợp 20/20 DOM/canvas mock. Không suy diễn phê duyệt AC/TC tổng thể.
 
| Hạng mục | Trạng thái |
|---|---|
| TASK-005B / 005B.2 | In Review; riêng đèn LED và tỷ lệ ghế đã duyệt visual |
| TASK-005B.3 | In Review — camera/direction spike 42/42 checks pass (17 camera/atlas, 17 mock DOM/canvas, 8 Godot headless resources) |
| TASK-005C | Blocked — production gate chưa đạt |
| TASK-006 | Đề xuất tiếp architecture/vertical slice spike, chưa chọn engine/backend |

- Cùng một camera orthographic 45°/30°, diamond 2:1; Blender source + 25 PNG (4 cart, 4 idle, 16 walk, 1 cup) + atlas 2048², alpha trim và anchor. **3D proxy kỹ thuật cách ly**, không thay asset duyệt hoặc thêm animation phức tạp. 
- Review HTML offline `design/CAMERA_DIRECTION_REVIEW_v0.16.html`, ảnh PNG và GIF cùng thư mục. Contract/gate `docs/art/calibration/CAMERA_DIRECTION_CONSISTENCY_v0.16.md`; tỷ lệ ghế `docs/art/calibration/FURNITURE_SCALE_APPROVAL_v0.15.1.md`. QA/scripts `qa/camera_v016/` và `qa/technical_v0151/`.
- Còn thiếu master production đúng art đã duyệt, foot-lock/seat/hand contact, occlusion/tile repeat, browser/device thực, performance/accessibility và license. Godot headless chỉ resource spike, chưa phải chọn engine. CD01–CD04 chờ review, không mở bulk. 
- Giữ nguyên D-001–D-018, E01–E08, U01–U08, V10, tất cả quyết định đã phê duyệt, GDD, economy, item catalog/building, UI Cash và Gold hậu MVP. Không mở rộng MVP.

---
## Lịch sử (trạng thái mới nhất ở trên)

# Trạng thái hiện hành — v0.15 / TASK-005B.2
16/12/2026 | Owner yêu cầu tiếp tục task sau bản v0.14.1. Bắt đầu và thực hiện technical calibration spike. Không suy diễn phê duyệt AC01–AC06; đèn LED đã duyệt visual giữ nguyên.

| Hạng mục | Trạng thái |
|---|---|
| TASK-005B.2 | In Review — technical spike, 61/61 kiểm tra pass (22 pack + 15 logic + 15 DOM/canvas mock + 9 Godot headless) |
| TASK-005B / AC01–AC06 | In Review; riêng đèn LED AC05 Approved visual; TC01–TC04 pending |
| TASK-005C | Blocked — production gate chưa đạt |
| TASK-006 | Chưa chọn stack/engine; đề xuất camera/rotation consistency spike và QD02/03/07 |

- `assets/technical_v015/manifest.json`, atlas world/HUD, ground surface, atlas candidate: 29 vùng active (19 world + 10 HUD), 4 mẫu cart cách ly; active estimate 18 MiB decoded RGBA (~75% giảm so với nạp toàn bộ 12 source gốc, KHÔNG benchmark runtime). 12 PNG master và quyết định cũ còn nguyên.
- `design/TECHNICAL_ASSET_REVIEW_v0.15.html`, `design/TECHNICAL_ASSET_SCENE_v0.15.png`, `design/TECHNICAL_ASSET_MOTION_v0.15.png`: review offline và hình ghép raster; không phải game chạy kinh tế hay screenshot engine.
- `docs/art/calibration/TECHNICAL_ASSET_CALIBRATION_v0.15.md`, `REVIEW_005B_2.md`: contract, visual/technical QA, handoff, gate. `qa/technical_v015/`: scripts tái tạo & JSON QA; Godot 4.8 headless resource spike chỉ để kiểm load/scene, không chọn engine; Chromium binary thiếu, browser/device QA chưa chạy.
- Pending: camera 4 hướng cart thật, walk 4 hướng, prop ly độc lập, foot/seat contact, tile repeat, occlusion rộng, thiết bị/viewport/performance/contrast/focus, license thương mại. Chỉ render thử 2:1, không sửa luật game hay scope MVP.
- D-001–018, E01–08, U01–08, V10, GDD, economy, item catalog/building, Vietnamese Street Life + Stylized 3D Cartoon Character, Cash tiền giấy hư cấu và Gold hậu MVP giữ nguyên. Next: review TC01–04, tiếp technical camera/direction + TASK-006 spike; không mở bulk.

---
## Lịch sử v0.14.1 và trước đó (trạng thái mới nhất ở trên)

# Trạng thái hiện hành — v0.14.1 / TASK-005B
16/12/2026 | Owner phản hồi đèn đường cũ không hợp cảnh quan Việt Nam, sau đó xác nhận “ok duyệt nhé” với mẫu đèn LED thay thế. **AC05 — riêng mẫu đèn: Approved visual.** Không suy diễn phê duyệt toàn AC05 hoặc AC01–AC06 và không thay gameplay.

- Mẫu đang dùng: cột thép xám một cần cong, chóa LED dẹt, đế bê tông nhỏ; Vietnamese Street Life + Stylized 3D Cartoon. Trang trí ngoài plot, không tương tác, không thêm hệ thống ánh sáng.
- PNG đã duyệt nguyên bản: `assets/calibration/lamp_vietnamese_led_candidate_v002.png`. Manifest hiện hành: `assets/calibration/manifest.v0.14.1.json`, ánh xạ environment:2 → lamp_vn:0. Sheet đèn cũ và các output v0.14 giữ để truy vết, không dùng đèn cũ trong preview hiện hành. Các asset khác giữ nguyên.
- Bản review hiện hành: `design/ASSET_CALIBRATION_REVIEW_v0.14.1.html` (ảnh nhúng offline) và `design/ASSET_CALIBRATION_REVIEW_v0.14.1.pdf`. 12 nguồn PNG, 29 vùng hiển thị. PDF ghép sơ đồ, không ảnh chụp engine.
- QA: `qa/calibration_logic_qa_v0.14.1.json`, 24/24 kiểm tra Node VM với DOM/canvas mô phỏng (21 baseline + 3 kiểm tra thay đèn). PDF đã render để kiểm tra. Chưa chạy trình duyệt thực, chưa nghiệm thu engine, pivot/scale, performance, thiết bị hoặc license thương mại.
- TASK-005B còn In Review; AC01–AC06 tổng thể chưa duyệt. Bước kế: review các hạng mục còn lại rồi 005B.2 technical remediation; 005C vẫn blocked. D-001–018, E01–08, U01–08, V10, phạm vi MVP và các phê duyệt trước đó giữ nguyên.

---
## Lịch sử v0.14 và trước đó (trạng thái mới nhất ở trên)

# Trạng thái hiện hành — v0.14 / TASK-005B
16/12/2026 | Owner duyệt AT01–AT06 “Duyệt nhé”, sau đó yêu cầu “ok tiếp tục task tiếp theo cho tôi đi”. AT approved visual only. Không suy diễn phê duyệt kỹ thuật.

| Hạng mục | Trạng thái |
|---|---|
| TASK-004D.4 / RH01–RH06 | Approved design handoff |
| TASK-005A / AT01–AT06 | Approved visual (nguồn PNG pilot), runtime chưa nghiệm thu |
| TASK-005B / AC01–AC06 | Prototype v0.14 In Review; 6 sheet PNG, 29 vùng, HTML offline + PDF, 21/21 kiểm tra logic JS pass |
| TASK-005B.2 | Pending technical remediation phối hợp QD02/QD03/QD07 |
| TASK-005C | Blocked tới technical gate; không bulk |
| TASK-006 | Architecture chưa chọn stack/engine/backend; spike liên quan QD02/03 sau review |

D-001–018, E01–08, U01–08, V10 và gameplay, GDD, economy, item catalog, building, art direction/UX visual duyệt đều giữ nguyên. Starter 8×8, cart 2×1, 2 stool 1×1, cash tiền giấy hư cấu; Gold hậu MVP. Animation hiển thị độc lập kinh tế, không feature mới.

- design/ASSET_CALIBRATION_REVIEW_v0.14.html: prototype offline canvas tự chứa ảnh; play/pause/reset, pose, grid, confirmed mẫu, reduced motion.
- design/ASSET_CALIBRATION_REVIEW_v0.14.pdf: 4 trang review tĩnh, nhúng hình.
- docs/art/calibration/ASSET_CALIBRATION_SPEC.md và REVIEW_005B.md: đo/camera/anchor/animation/QA và AC01–06.
- assets/calibration/manifest.v0.14.json, SOURCE_PROMPTS.json, 6 PNG sheet: walk/action/NPC directions/cart directions/environment/icons. Giữ nguyên nguồn v0.13.
- qa/calibrate_assets.py, build_calibration_review.py, build_calibration_pdf.py, check_calibration_logic.js, calibration_logic_qa_v0.14.json, check_calibration_review.py.
- QA thực: 11 PNG RGBA, BBox tile 1.99739:1, 29 vùng, Node VM 21/21. Chromium thiếu binary; browser QA chưa chạy, không xác nhận mobile/desktop rendering, runtime/performance. Chưa chốt pivot/seat, seamless, 4 hướng xoay cart thật, full 4 hướng walk, prop ly độc lập, atlas, license thương mại và engine. User visual review không thay gate kỹ thuật.

---
## Lịch sử v0.13 và trước đó (ưu tiên trạng thái hiện hành trên)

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

# Master Project Context — v0.9

## Cập nhật v0.9.1 — V10 (16/12/2026)
Owner đề xuất thay Coin thành tiền giấy, Gem thành Gold phù hợp Vietnamese Street Life. UI Kit review hiện hành: references/GAME_UI_KIT_CASH_CONCEPT.png. Tên đề xuất Tiền (Cash), Vàng (Gold); Vàng sau MVP, không xuất hiện HUD hiện tại. Chỉ đổi hiển thị, không đổi dữ liệu/giá trị của Coin/Gem, economy, D/E/U, scope. Không xem đây là duyệt tất cả HF/DS. Chi tiết: docs/high-fidelity/CURRENCY_VISUAL_DIRECTION.md. Board cũ được giữ làm lịch sử. D.1 In Review, D.2 chờ duyệt.

16/12/2026 | Trạng thái hiện hành v0.9, ưu tiên hơn lịch sử.
- TASK-004D.1 — Game UI Kit: Owner cho phép tiếp tục với hai yêu cầu: đồng bộ tất cả button, icon, wrapper, card với concept; animation NPC đơn giản, không phức tạp trong MVP. Đã chuẩn bị hướng hình ảnh UI kit và Simple NPC Animation spec, chờ review HF01–HF06. Không ghi DS01–DS07 đã duyệt từng mục vì chưa có xác nhận riêng.
- TASK-004D.2 — Main Gameplay chờ review UI Kit. D.3 màn chức năng, D.4 responsive/handoff chưa bắt đầu. Chưa asset production (sprites/rig/clip), chưa Figma, chưa game code hoặc repository sync; chưa kiểm thử game.
- D-001–018, E01–08, U01–08 giữ nguyên. V01/V03/V07 đã duyệt về art direction. Không thay đổi luật chơi, economy, catalog hoặc scope. Animation chỉ trình bày sale confirmed, offline vẫn settle độc lập.

## Current deliverables
- docs/high-fidelity/GAME_UI_KIT.md (21 visual treatments, review status) + REVIEW_CHECKLIST.md
- design/game-ui-kit.visual-tokens.json (extension đề xuất; base design-tokens.json giữ nguyên)
- references/GAME_UI_KIT_CONCEPT.png (board minh họa; không làm asset hoặc giao diện cuối)
- docs/art/CHARACTER_DESIGN_GUIDELINES.md, NPC_ANIMATION_CATALOG.md, NPC_BEHAVIOR_STATE_MACHINE.md, ANIMATION_HANDOFF.md.
- tasks/TASK-004D-HIGH-FIDELITY.md. Đọc spec economy/building/catalog, UX Foundation và Design System trước khi triển khai gameplay. 

---

## Lịch sử (ưu tiên trạng thái v0.9 bên trên)

# Master Project Context — v0.8

16/12/2026 | Trạng thái hiện hành, ưu tiên hơn các mục lịch sử bên dưới.

- TASK-004A: Done ở mức thiết kế (U01–U08 đã duyệt).
- TASK-004B: Done ở mức chọn art direction; Owner chọn Vietnamese Street Life và NPC Cartoon Character, duyệt concept Stylized 3D Cartoon. Concept là tham chiếu thẩm mỹ, không duyệt các tính năng/HUD ngoài MVP.
- TASK-004C: bộ Design System v0.8 đã giao, In Review (DS01–DS07). Palette, font, spacing, motion, quy cách asset là đề xuất chờ duyệt. Xem docs/design-system/REVIEW_CHECKLIST.md.
- TASK-004D High-fidelity screens: blocked đến khi Human Owner duyệt Design System. Chưa code game, chưa làm Figma, chưa tạo asset production, chưa kết nối repository/agent độc lập. Không mở thêm scope.
- D-001–018, E01–08 và U01–08 giữ nguyên. Economy là thông số thử nghiệm; game rule, catalog, scope và UX Foundation vẫn là nguồn chuẩn. Playtest/release QA và server chưa hoàn thành.

## Đọc dự án theo thứ tự
1. docs/DECISIONS.md (chọn và xác nhận); docs/GAME_DESIGN_DOCUMENT.md + docs/MVP_SCOPE.md.
2. docs/ECONOMY_SPECIFICATION.md, docs/ITEM_CATALOG.md, docs/BUILDING_SYSTEM.md và docs/PLAYTEST_BACKLOG.md.
3. docs/ux/UX_FOUNDATION.md, USER_FLOWS.md, SCREEN_INVENTORY.md, UI_STATE_MATRIX.md, WIREFRAMES.md và VISUAL_DIRECTION.md trong docs/ux.
4. docs/design-system/DESIGN_SYSTEM.md, COMPONENT_LIBRARY.md, RESPONSIVE_RULES.md, INTERACTION_STATES.md, MOTION_GUIDELINES.md, DEVELOPER_HANDOFF.md, DESIGN_QA.md.
5. docs/art/ART_ASSET_GUIDELINES.md và ART_ASSET_MANIFEST.template.json; design/design-tokens.json + .css; design/DESIGN_SYSTEM_REVIEW.html; references/VISUAL_MASTER_REFERENCE.png.
6. tasks/TASK-004C-DESIGN-SYSTEM.md, docs/design-system/REVIEW_CHECKLIST.md; reviewer là Human Owner.

Định vị đề xuất: Cozy Business Tycoon / Business Management Simulation; chưa đặt tên thương mại. MVP 1 P0: kinh doanh xe cà phê, đất 8×8, 2 ghế, hai món, Coin, kho, giá, build, báo cáo và phục hồi. P1: account, shared hub và read-only visit. Gem/thanh toán, giao dịch người chơi, chi nhánh, ngành khác không nằm trong MVP. Không tự đổi cân bằng, không biến asset/hình ảnh thành luật game.

---

## Lịch sử giữ nguyên (không dùng trạng thái cũ nếu mâu thuẫn)

# Master Project Context v0.5

## Cập nhật v0.5 — trạng thái hiện hành (ưu tiên hơn lịch sử)
D-001–018 và E01–08 giữ nguyên. TASK-003C hoàn thành ở mức đặc tả thiết kế, không phải cân bằng phát hành. ITEM_CATALOG, BUILDING_SYSTEM, ECONOMY_SPECIFICATION, UX_HANDOFF, PLAYTEST_BACKLOG là nguồn hiện hành. Recovery bỏ sữa có xác nhận, 4383 nhóm assert tham chiếu pass; dynamic price thử 3 nhóm. Sink hữu hạn 9360 Coin không giải quyết tích lũy dài hạn; chuyển playtest, không phí bắt buộc. Gate thiết kế đủ để mở TASK-004 low-fi; gate release và server chưa đạt. TASK-004 In progress, IA/flow sơ bộ đã có, chưa Figma, chưa code game, chưa GitHub, chưa Agent độc lập. Tiếp theo wireframe responsive và state matrix, Owner review. Các giá trị mới là ứng viên thử nghiệm, không sửa quyết định Owner.

---
## Lịch sử dự án (các trạng thái cũ không còn hiệu lực)
# MASTER PROJECT CONTEXT — v0.2
15/12/2026. Phần hiện hành dưới đây và các file v0.2 ưu tiên hơn mọi đề xuất lịch sử. Human Owner quyết định cuối cùng; không tự mở rộng scope.

# Decision log — 15/12/2026
| ID | Quyết định | Trạng thái |
|---|---|---|
| D-001 | AI hybrid nhiều nền tảng | Approved |
| D-002 | Git repository và tài liệu chung | Approved |
| D-003 | Shared Hub + Private Plot | Approved |
| D-004 | Hybrid operation A3 | Approved |
| D-005 | Isometric 2.5D B1 | Approved |
| D-006 | Web và Mobile | Approved |
Nguồn: xác nhận Human Owner trong cuộc trò chuyện, tổng hợp trong GAME_PROJECT_CONTEXT.md. Ngày trên là ngày cập nhật tài liệu, không phải ngày từng quyết định.

## Đề xuất chưa duyệt
P-001 Cafe P0 riêng, P1 Hub + read-only visit; P-002 grid/fixed camera và menu nhỏ; P-003 offline cap và cứu trợ; P-004 responsive web trước. Không ghi thành Approved cho tới khi Owner xác nhận. Stack và monetization vẫn mở.

## Review 15/12/2026 — Approved
| ID | Hạng mục | Quyết định |
|---|---|---|
| D-007 | Trải nghiệm | Sáng tạo + kinh doanh + cộng đồng |
| D-008 | Ngành nghề | Cà phê ưu tiên MVP 1; các ngành đã đề xuất là roadmap |
| D-009 | Khởi đầu | Đất nhỏ, xe nước đơn giản, vài ghế; tự xây cửa hàng bằng tiền bán hàng |
| D-010 | Xây dựng | Grid, camera cố định, bố trí và nâng cấp theo đề xuất |
| D-011 | Vận hành | Chủ quyết định; NPC đi lại, ghé mua; chế biến và phục vụ tự động; mở rộng automation sau MVP 1 |
| D-012 | Khách | NPC trước; tiêu dùng giữa người chơi là tầm nhìn dài hạn, chưa triển khai |
| D-013 | Tiền tệ | Coin từ bán hàng; Gem mua bằng tiền thật, mua vật phẩm hoặc đổi Coin; không gây bất lợi cho người không nạp |
| D-014 | Offline | Hoạt động 24/24, chỉ tự dừng khi hết nguyên liệu; không cap thời gian |
| D-015 | Phục hồi | Có thua lỗ nhưng có đường phục hồi |
| D-016 | Cộng đồng | Hub và tham quan P1; các tính năng xã hội khác theo roadmap |
| D-017 | Tiến trình | Thành tựu kinh doanh và điều kiện tài chính |
| D-018 | MVP | P0 trước P1, responsive web trước; web và mobile là đích |

D-014 thay thế mọi đề xuất cap offline. D-013 là định hướng, chưa duyệt tỷ giá hay thanh toán. D-012 không phải phê duyệt giao dịch tài sản ảo. Các thông số TASK-003 đều Proposed.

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

# Project status — 15/12/2026
TASK-002: định hướng đã duyệt, tài liệu v0.2 đã cập nhật. TASK-003: bản economy v0.1 và mô phỏng baseline đã tạo, chờ review; chưa cân bằng đầy đủ. D-001–018 giữ nguyên. Chưa code game, chưa chọn stack, chưa chạy Agent độc lập, chưa cập nhật GitHub. Tiếp theo: duyệt giả định kinh tế, kiểm chứng hai món và recovery, sau đó UX/UI.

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

## Phụ lục lịch sử — không dùng làm luật hiện hành
Các đề xuất cap offline, quán có sẵn, chưa duyệt MVP/Gem trong tài liệu cũ đã bị thay thế bởi D-007–018. Giữ phụ lục để bảo toàn nghiên cứu, vai trò 8 Agent và workflow.
# GAME PROJECT CONTEXT — Virtual Business Game Studio

Cập nhật: 15/12/2026 | Giai đoạn: Pre-production | Trạng thái: tài liệu tổng hợp, chưa phải GDD được duyệt.

## 1. Mục đích và cách sử dụng
Tài liệu này lưu ngữ cảnh dự án để chuyển giữa ChatGPT, Codex, Claude Code và các Agent mà không phải giải thích lại. Đọc toàn bộ trước khi thực hiện task. Phân biệt quyết định đã xác nhận, đề xuất và công việc chưa thực hiện. Human Owner có quyền quyết định cuối cùng. Không suy diễn đề xuất thành quyết định đã duyệt.

## 2. Tầm nhìn sản phẩm
Tên làm việc (chưa chốt): My Business World / Virtual Business Game Studio.
Mục tiêu: một cá nhân sử dụng AI để phát triển game online đơn giản, có khả năng thương mại hóa, chi phí phát triển và vận hành thấp. Người chơi xây dựng sự nghiệp kinh doanh ảo từ một cửa hàng nhỏ đến chuỗi cơ sở kinh doanh.
- Tự chọn mô hình: cà phê, quán ăn, thời trang, cửa hàng hoa, siêu thị mini, dịch vụ…
- Mua/thuê đất từ hệ thống, xây dựng cửa hàng, mua nguyên liệu, thiết lập sản phẩm và giá bán, vận hành, kiếm lợi nhuận.
- Dùng lợi nhuận để nhập hàng, mua thiết bị, trang trí, mở rộng mặt bằng và chi nhánh.
- Tham quan cửa hàng của người khác, thể hiện thương hiệu và thành quả.
- Ý tưởng doanh thu ban đầu của chủ dự án: bán Coin và/hoặc Gem bằng tiền thật. Phương án cụ thể chưa duyệt.

## 3. Cơ sở tâm lý và giả thuyết thị trường
Self-Determination Theory: quyền tự chủ (Autonomy), năng lực (Competence), kết nối (Relatedness). Các động lực phù hợp: sở hữu, sáng tạo, thành tựu, cạnh tranh, sưu tầm, thư giãn và giao lưu. Phân khúc tham khảo: Achievers, Socializers, Explorers, Competitors, Collectors, Relaxation players. Không phải phân loại tính cách cố định.
Giả thuyết giá trị: người chơi gắn bó với cửa hàng tự xây, thấy tiến bộ rõ ràng, muốn thể hiện phong cách và mở rộng thương hiệu. Sẵn sàng trả tiền cho trang trí, cá nhân hóa, tiện ích và nội dung có giá trị. Chưa có dữ liệu người chơi thực tế chứng minh nhu cầu hoặc doanh thu.
Tham khảo concept: Clash of Clans (sở hữu/tiến trình), Stardew Valley (thư giãn), Roblox (cá nhân hóa/xã hội). Nghiên cứu tham khảo đã thảo luận: Hamari và cộng sự (2017), Why do players buy in-game content?; các nghiên cứu về SDT và cosmetic microtransactions năm 2025. Cần kiểm tra lại nguồn gốc khi dùng làm báo cáo học thuật.
Đề xuất nghiên cứu: phỏng vấn 15–20 người thuộc nhóm miễn phí, từng mua, mua thường xuyên; hỏi lần mua đầu tiên, lý do quay lại, giá trị đáng tiền, lý do bỏ game. Thử nghiệm prototype với 10–15 người rồi nhóm 30–50 người nếu khả thi. Đây là kế hoạch, chưa thực hiện.

## 4. Decision Log — Đã xác nhận bởi Human Owner
| ID | Quyết định | Trạng thái |
|---|---|---|
| D-001 | Kết hợp nhiều nền tảng AI | Approved |
| D-002 | Dùng chung một Git repository và bộ tài liệu | Approved |
| D-003 | Thế giới C: Shared Hub + Private Business Plot | Approved |
| D-004 | Vận hành A3: Hybrid, tự động kết hợp quyết định của người chơi | Approved |
| D-005 | Hình ảnh B1: Isometric 2.5D | Approved |
| D-006 | Nền tảng Web và Mobile | Approved |
Các quyết định D-004–006 đã được người dùng xác nhận trong chat nhưng chưa xác nhận ghi thành công vào bộ ZIP v3 hoặc repository thực tế. Web và Mobile không đồng nghĩa đã chọn PWA, native app hay engine cụ thể.

## 5. Kiến trúc thế giới
- Shared Hub: khu trung tâm chung để khám phá, tham quan, tìm cửa hàng nổi bật, hoạt động cộng đồng. Đề xuất ban đầu: danh mục cửa hàng hoặc plaza nhẹ, không yêu cầu MMO realtime.
- Private Plot: khu đất riêng, nơi xây dựng, bố trí nội thất, nhập hàng, vận hành và mở rộng.
- Shop Visit: đề xuất tải snapshot hoặc phiên tham quan riêng; chưa chốt quyền tương tác, lượt khách đồng thời, likes/rating.
- Tầm nhìn dài hạn: nhiều ngành nghề, nhiều chi nhánh, khu thương mại. Không mặc định đưa tất cả vào MVP.

## 6. Gameplay — bản nháp GDD
### Product pillars
Sở hữu và thể hiện cá tính; quyết định kinh doanh có ý nghĩa; tiến trình nhìn thấy được; khám phá xã hội; vận hành dễ tiếp cận.
### Core loop
Xem tình trạng quán → chọn sản phẩm, giá bán, nguyên liệu và bố trí → nhập hàng → mở cửa → khách NPC được mô phỏng tự động → ghi nhận doanh thu, chi phí, tồn kho → xem kết quả → tái đầu tư, nâng cấp, trang trí → mục tiêu tiếp theo.
### Long-term loop
Khởi nghiệp → phát triển quán → mở rộng mặt bằng → mở chi nhánh → phát triển thương hiệu → mở ngành mới.
### Hybrid operation (đã duyệt ở cấp định hướng)
Tự động hóa khách đến, phục vụ, tiêu hao nguyên liệu và tính doanh thu. Người chơi quyết định menu, giá, nhập hàng, thiết bị, bố trí, nâng cấp và chiến lược. Không yêu cầu bấm phục vụ từng khách liên tục. Offline earnings và giới hạn tích lũy chưa chốt.
### Các hệ thống cần đặc tả
Business, Land, Construction, Inventory, Production/Menu, Customer & Sales, Economy, Progression, Social, Account/Persistence. Mỗi spec phải có mục tiêu, luật chơi, trạng thái, input/output, ngoại lệ, phụ thuộc và acceptance criteria.

## 7. Kinh tế và monetization
Coin: tiền vận hành; nguồn từ bán hàng, nhiệm vụ, thành tích; tiêu vào nguyên liệu, mặt bằng, thiết bị, nội thất, nâng cấp, chi phí vận hành nếu phù hợp.
Gem: tiền cao cấp; đề xuất dùng cho skin, trang trí cao cấp, cá nhân hóa, tiện ích tùy chọn. Không ép mua để tiến bộ. Việc bán Coin trực tiếp là ý tưởng của chủ dự án nhưng cần kiểm tra ảnh hưởng đến cân bằng và pay-to-win trước khi quyết định. Không mặc định bán Gem trong prototype.
Money faucet/sink: cân bằng lượng tiền tạo ra và tiêu đi; tránh lạm phát, tăng trưởng tài sản vô hạn, thiếu mục tiêu cuối game. Mọi con số giá, doanh thu, thời gian và tỷ lệ chuyển đổi hiện chưa duyệt.
Ví dụ doanh thu gộp minh họa: 100 người mua × 50.000đ/tháng = 5 triệu đồng/tháng, chưa trừ phí, thuế, marketing, vận hành. Không phải dự báo.
Rủi ro: bot, gian lận client, nhân bản giao dịch, mất cân bằng ngành nghề, pay-to-win, gameplay lặp lại, chi phí asset/server, khó thu hút cộng đồng, chi phí hỗ trợ web/mobile.
Pháp lý: đã thảo luận Điều 57 Nghị định 147/2024/NĐ-CP tại Việt Nam; cần kiểm tra văn bản hiện hành và tư vấn chuyên môn trước khi phát hành, đặc biệt về tiền/vật phẩm ảo, giao dịch giữa người chơi, phân loại G1/G2/G3/G4 và thủ tục phát hành. Không giả định được phép cash-out hoặc giao dịch tài sản giữa người chơi. Tham khảo thêm Roblox Creator Hub về Balance Virtual Economies.

## 8. MVP — đề xuất chưa được duyệt
Mục tiêu: kiểm chứng người chơi thích xây dựng và vận hành một quán cà phê trước khi đầu tư vào thành phố lớn.
### Must-have cho vertical slice
- Một danh tính người chơi, lưu và khôi phục tiến trình.
- Một khu đất và một quán cà phê.
- Isometric 2.5D, camera cố định đề xuất, bộ asset nhỏ tái sử dụng.
- Đặt/sắp xếp đồ vật, kiểm tra vị trí hợp lệ.
- Mua nguyên liệu, kho hàng, menu nhỏ, thiết lập giá trong giới hạn.
- Mở/dừng kinh doanh, khách NPC tự động, ghi nhận doanh thu/chi phí/tiêu hao.
- Coin, ít nhất một nâng cấp có ý nghĩa.
- Tương tác chuột và cảm ứng, giao diện responsive, trạng thái lỗi cơ bản.
### Should-have nếu chi phí thấp
Shared Hub nhẹ, danh sách cửa hàng, tham quan read-only, bảng xếp hạng hoặc phản ứng xã hội. Cần chốt có bắt buộc trong MVP online đầu tiên hay chỉ sau prototype riêng.
### Chưa làm
Nhiều ngành nghề, nhiều chi nhánh, giao dịch người chơi, đấu giá đất, MMO realtime, chat/guild, PvP, Gem trả tiền, quản lý nhân sự phức tạp, chuỗi cung ứng sâu, camera 3D tự do.
### Acceptance criteria đề xuất
- Đặt vật phẩm hợp lệ trong đất sở hữu; từ chối vị trí sai, lưu layout qua reload.
- Mua nguyên liệu khi đủ Coin; trừ tiền và cộng kho đúng một lần; báo thiếu tiền/stock rõ ràng.
- Mở/dừng quán; doanh thu và tiêu hao đúng luật, có báo cáo giải thích được.
- Server xác thực quyền sở hữu, giá, tồn kho và giao dịch; request lặp hoặc đồng thời không nhân bản tiền/vật phẩm.
- Khôi phục đúng layout, số dư, kho, trạng thái kinh doanh.
- Luồng chính dùng được trên desktop và touch, không phụ thuộc hover.
- Không còn lỗi critical đã biết trong phạm vi kiểm thử; playtest và Human Owner duyệt trước khi mở rộng.

## 9. Kỹ thuật — chưa chốt stack
Ứng viên: React + Phaser.js cho client, Supabase + PostgreSQL cho backend, Vercel cho hosting. Cần đánh giá trước khi chọn. Web responsive/PWA hoặc đóng gói mobile là lựa chọn mở. Ưu tiên scene riêng cho Hub/Plot, asset 2D modular, grid hoặc slot placement (chưa chốt).
Server authoritative: client không quyết định Coin/Gem, giá, quyền sở hữu, tồn kho, doanh thu, phần thưởng. Giao dịch atomic, idempotency khi cần, ledger, xác thực quyền, backup và logging. Không đưa secret vào repo. Không thao tác production khi chưa duyệt.

## 10. Đội ngũ AI Agent
| Agent | Trách nhiệm | Đầu ra |
|---|---|---|
| 01 Game Director / Producer | Điều phối, vision, roadmap, ưu tiên, review | Task brief, decision log, roadmap |
| 02 Game Designer | Gameplay, luật, đất, xây dựng, kinh doanh, tiến trình | GDD, system specs, acceptance criteria |
| 03 UX/UI Designer | Flow, HUD, shop, inventory, build mode, trạng thái | Wireframe, prototype, UI spec |
| 04 Art & Content Designer | Art direction, asset modular, nội dung | Art guideline, asset catalog, prompts |
| 05 Frontend Developer | Rendering, input, UI, client state | Game client, tests |
| 06 Backend Developer | Auth, database, API, economy, persistence | Backend, schema, tests |
| 07 QA & Security | Kiểm thử độc lập, edge cases, exploit, regression | Test matrix, bug report |
| 08 Economy & LiveOps Analyst | Mô phỏng giá, nguồn/tiêu tiền, retention, sự kiện | Economy model, analytics, event plan |
Human Owner: duyệt sản phẩm, kiến trúc, ngân sách, phát hành. Game Designer thiết kế luật; Economy Analyst kiểm chứng cân bằng. QA không tự tuyên bố chứng nhận bảo mật.
### Chỉ dẫn Agent 01
Đọc context và quyết định đã duyệt. Với mỗi yêu cầu: tóm tắt kết quả mong muốn → đánh giá giá trị người chơi, thương mại, độ khó, rủi ro → đề xuất scope/non-goals → phân công → acceptance criteria → quyết định cần duyệt. Không tự sửa code hoặc báo hoàn thành khi thiếu bằng chứng.
### Chỉ dẫn Agent 02
Thiết kế vòng lặp nhỏ nhất có giá trị trước. Định nghĩa player need, hành động, luật, trạng thái, input/output, ngoại lệ, phụ thuộc, MVP/later, rủi ro kinh tế, acceptance criteria. Số liệu chưa duyệt phải đánh dấu placeholder. Không tự quyết định sản phẩm, không viết production code nếu chưa được giao. Phối hợp Economy, UX, Art, Dev, QA. Bàn giao GDD và specs cho Director review, Human Owner duyệt.
### Phân bổ nền tảng
ChatGPT: Director, Game Designer, Economy và tài liệu. Codex/Claude Code: engineering, review, test. Figma: UX/UI, prototype, art direction. GitHub: nguồn dữ liệu chung. Các nền tảng không tự đồng bộ bộ nhớ hoặc tự giao việc nếu chưa có tích hợp/orchestrator. Hồ sơ Agent là chỉ dẫn, không phải bằng chứng đã tạo các Agent chạy độc lập.

## 11. Repository và quy tắc làm việc
Cấu trúc đề xuất:
```text
AGENTS.md
CLAUDE.md
README.md
PROJECT_CONTEXT.md
docs/
  DECISIONS.md
  PROJECT_STATUS.md
  ROADMAP.md
  WORKFLOW.md
  GAME_WORLD_FOUNDATION.md
  GAMEPLAY_LOOP.md
  GAME_DESIGN_DOCUMENT.md
  MVP_SCOPE.md
  GAME_SYSTEMS/
  agents/ (8 role files)
tasks/
  BACKLOG.md
  IN_PROGRESS.md
  DONE.md
  TASK-002-GDD-MVP.md
game-client/ (sau khi duyệt kiến trúc)
game-server/
tests/
```
Đọc AGENTS.md, context, status, decisions và task trước khi làm. Chỉ làm đúng scope; không tự thêm hiệu ứng, thư viện, tính năng, refactor, đổi schema hay deploy. Nếu mâu thuẫn tài liệu, hỏi Human Owner. Một owner cho mỗi vùng file; tránh sửa đồng thời cùng file/schema. Dùng Git để review và rollback. Báo cáo file thay đổi, test đã chạy, kết quả, giới hạn và việc còn lại.
Task lifecycle: Proposed → Ready for approval → Approved → In progress → In review → Done/Blocked.
Task brief: ID, mục tiêu, context, owner, scope, non-goals, dependencies, affected files, acceptance criteria, test expectations, approval required.

## 12. Roadmap đề xuất
Phase 0: chốt định hướng (đã xong 4 lựa chọn chính), GDD, MVP, kiến trúc.
Phase 1: vertical slice một quán, xây dựng, nhập hàng, kinh doanh, Coin, save/load, responsive, playtest.
Phase 2: online foundation, account, authoritative economy, Hub, shop visits, social giới hạn.
Phase 3: ngành nghề, đất, chi nhánh, nội dung, LiveOps, monetization sau kiểm chứng và rà soát pháp lý.
Chỉ số: onboarding completion, D1/D7/D30 retention, session length, expansion rate, purchase conversion, repeat purchase, ARPPU, ARPDAU. D30 chỉ đo được sau đủ thời gian quan sát. Chưa có baseline hoặc mục tiêu định lượng đã duyệt.

## 13. Trạng thái thực tế và việc còn dang dở
- Starter kit v1 (19 file) và v2 từng được tạo thành công trong cuộc trò chuyện. v2 cập nhật mô hình C và chỉ dẫn Agent 02, world foundation, gameplay loop nháp.
- v3 chưa được tạo thành công do lỗi công cụ. Không có xác nhận repository thực tế đã được khởi tạo hoặc cập nhật, không có game code đã triển khai, không có Agent độc lập đã được kích hoạt.
- Tài liệu này tổng hợp nội dung và các bản nháp đã thảo luận; không thay thế toàn bộ byte/nội dung nguyên bản của các file ZIP.
- Cần cập nhật DECISIONS.md (D-004–006), PROJECT_STATUS.md, ROADMAP.md, README.md; hoàn thiện GAME_DESIGN_DOCUMENT.md v0.1, MVP_SCOPE.md, GAMEPLAY_LOOP.md, TASK-002-GDD-MVP.md.
- Game Designer cần đặc tả first-session journey, cafe, placement, menu, inventory, customer simulation, economy, progression và các edge case. Director review, Human Owner duyệt trước coding.
- Các câu hỏi mở: Hub bắt buộc trong MVP online hay sau prototype? Visit read-only hay tương tác? Offline earnings có không và giới hạn? Grid hay predefined slots? Mobile browser/PWA/native wrapper? Engine, backend, giá và pacing, moderation, privacy, pháp lý.

## 14. Prompt tiếp tục dự án
Hãy đóng vai Agent 01 Game Director và sử dụng GAME_PROJECT_CONTEXT.md làm nguồn ngữ cảnh. Giữ nguyên các quyết định D-001–006. Tiếp tục TASK-002: phối hợp theo vai trò Agent 02 Game Designer để hoàn thiện GDD v0.1 và đề xuất MVP có acceptance criteria. Phân biệt rõ quyết định đã duyệt và đề xuất. Rà soát mâu thuẫn, chỉ hỏi các câu hỏi thực sự cần thiết. Chưa viết production code, chưa chọn stack cuối cùng, chưa tự mở rộng scope. Báo cáo công việc thực tế đã làm, những việc chưa làm và quyết định cần Human Owner duyệt. Nếu không có cơ chế gọi Agent độc lập, hãy thực hiện theo vai trò trong phiên hiện tại và nói rõ điều đó.

## Review TASK-003 — 15/12/2026
E01–E08: Owner đồng ý thử nghiệm toàn bộ: vốn 100, cà phê 2/sữa 1, giá 5/7, cầu theo giá, kho 120, recovery 5 cà phê mỗi 24h khi đủ điều kiện, không phí định kỳ, tiếp tục cân bằng. Không phải phê duyệt giá phát hành. Xem docs/ECONOMY_BALANCE_V02.md (hoặc ECONOMY_BALANCE_V02.md trong docs). Mô hình hai món đã chạy; gate chưa đạt, TASK-004 chưa mở.

## Cập nhật v0.4 — TASK-003B
D-001–018/E01–08 giữ nguyên. Ứng viên kinh tế v0.3: kho 600/450 Coin, cầu co giãn hàm mũ, quầy 3500, cửa hàng 14000; chưa duyệt chính thức. Mô phỏng 90 ngày đã chạy, regular xây cửa hàng ngày 17; sink tự nguyện và recovery kho đầy sữa chưa đạt gate. TASK-003B In Review; TASK-004 chưa mở. Xem docs/ECONOMY_BALANCE_V03.md và simulation/*_v03.csv (đường dẫn tính từ gốc dự án). Nội dung v0.2 trước đó là lịch sử nếu mâu thuẫn.

## Cập nhật v0.5 — trạng thái hiện hành (ưu tiên hơn lịch sử)
D-001–018 và E01–08 giữ nguyên. TASK-003C hoàn thành ở mức đặc tả thiết kế, không phải cân bằng phát hành. ITEM_CATALOG, BUILDING_SYSTEM, ECONOMY_SPECIFICATION, UX_HANDOFF, PLAYTEST_BACKLOG là nguồn hiện hành. Recovery bỏ sữa có xác nhận, 4383 nhóm assert tham chiếu pass; dynamic price thử 3 nhóm. Sink hữu hạn 9360 Coin không giải quyết tích lũy dài hạn; chuyển playtest, không phí bắt buộc. Gate thiết kế đủ để mở TASK-004 low-fi; gate release và server chưa đạt. TASK-004 In progress, IA/flow sơ bộ đã có, chưa Figma, chưa code game, chưa GitHub, chưa Agent độc lập. Tiếp theo wireframe responsive và state matrix, Owner review. Các giá trị mới là ứng viên thử nghiệm, không sửa quyết định Owner.

## v0.6 — TASK-004A (current)
UX Foundation delivered in docs/ux: IA, journey, flows, 13 views (10 P0, 3 P1), state matrix, responsive static HTML wireframes and Owner review checklist. TASK-004A In Review; TASK-004B Visual Design blocked pending Owner approval. D-001–018/E01–08 unchanged; no new gameplay, no Figma, no game code, no GitHub sync or independent agent. UX proposals only: five tools, panels/sheets, optional contextual tutorial. Hourly settlement vs first-session timing remains playtest issue. Historical status superseded.

## v0.7 — Owner review TASK-004A (15/12/2026)
U01 HUD + 5 tools; U02 desktop side panel/mobile bottom sheet; U03 optional contextual onboarding; U04 grid preview/rotate/move/confirm; U05 inventory/recovery with confirmation; U06 price/demand estimate/effective time; U07 revenue/profit/cost/balance/offline report; U08 account/hub/visit in P1: all approved by Owner, no additional comments. TASK-004A Done at design level; TASK-004B In Review. Visual candidates A/B/C are proposals only; TASK-004C blocked until Owner selects. D-001–018 and E01–08 unchanged. Usability, release economy and server tests remain open. No Figma, game code, GitHub sync or independent agents. See docs/ux/VISUAL_DIRECTION.md. This status supersedes historical entries.
