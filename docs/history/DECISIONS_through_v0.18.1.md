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

## Quyết định bổ sung — v0.13
| ID | Quyết định | Trạng thái |
|---|---|---|
| RH01–RH06 | Owner duyệt D.4 theo xác nhận “Duyệt nhé” | Approved design handoff; kỹ thuật còn mở |
| AT01–AT06 | Visual pilot tài nguyên starter | Pending Owner review; không chốt kỹ thuật |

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

## Quyết định bổ sung — không thay D/E/U
| ID | Nội dung | Trạng thái |
|---|---|---|
| GF01–GF06 | Owner đồng ý duyệt bộ Gameplay Functional Screens qua PDF v0.11 | Approved visual/flow direction; chi tiết runtime/QA chưa duyệt |
| RH01–RH06 | Responsive measurements, grid fit, handoff, asset backlog, QA/readiness | Pending Owner review |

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

## Quyết định bổ sung (không thay D-001–018)
| ID | Nội dung | Trạng thái |
|---|---|---|
| MG01 | Chủ dự án đồng ý concept Main Gameplay Desktop | Approved visual |
| MG02 | Chủ dự án đồng ý concept Main Gameplay Mobile | Approved visual |
| MG03–MG05 | HUD, NPC, interaction theo thiết kế tổng thể S01 được dùng tiếp | Approved direction; chi tiết kỹ thuật pending |
| V10 | Giữ UI Kit Cash, Gold hậu MVP | Reaffirmed |
| GF01–GF06 | Các màn chức năng, overlay/state và layout D.3 đề xuất | Pending Owner review |

---

## Lịch sử v0.10 và trước đó (ưu tiên trạng thái trên)

# Trạng thái hiện hành — v0.10 / TASK-004D.2

16/12/2026 | Owner nói "Ok rồi đấy tiếp tục đi" sau bản Cash v0.9.1: chấp nhận hướng UI Kit tiền giấy và cho phép tiếp tục thiết kế D.2. Ghi nhận không suy diễn chấp nhận từng thông số DS01–07, HF01–06 hoặc nghiệm thu runtime. V10: Tiền (Cash) icon tiền giấy hư cấu, Vàng (Gold) là tên/hướng icon sau MVP, không hiện HUD P0/P1. D/E/U, economy, catalog, building, scope không đổi.

- TASK-004D.1: hoàn thành ở mức concept UI Kit và direction, được phép tiếp tục; chi tiết tokens, asset production/QA vẫn pending.
- TASK-004D.2: thiết kế S01 Desktop & Mobile (Default), đồng bộ cash, cùng scene/snapshot mẫu, visual NPC đơn giản, handoff/screen states; In Review MG01–MG05.
- TASK-004D.3: blocked cho tới review D.2; TASK-004D.4: chưa bắt đầu.
- Hình ảnh mockup chưa playable; không Figma, code game, backend, asset tách lớp, animation runtime, QA browser/device. Không thêm action/hệ thống ngoài phạm vi.
- Deliverables: docs/high-fidelity/MAIN_GAMEPLAY_S01.md, MAIN_GAMEPLAY_REVIEW.md, MAIN_GAMEPLAY_VISUAL_QA.md; references/MAIN_GAMEPLAY_DESKTOP_CONCEPT.png và MAIN_GAMEPLAY_MOBILE_CONCEPT.png. Đọc CURRENCY_VISUAL_DIRECTION.md và GAME_UI_KIT.md trước khi handoff. Hình gốc vẫn là aesthetic source, không lấy nguyên UI cũ. 

| ID | Quyết định bổ sung | Trạng thái |
|---|---|---|
| V10 | UI dùng tiền giấy, Gold thay tên Gem định hướng hậu MVP; giữ nguyên giá trị/luật | Owner đồng ý tiếp tục sau board sửa; chỉ hướng visual |
| MG01–MG05 | Main Gameplay desktop/mobile concept, HUD, NPC, interaction | Pending review |

---

## Lịch sử (trạng thái hiện hành ở đầu tài liệu)

# Decision Log — v0.9

## Cập nhật v0.9.1 — V10 (16/12/2026)
Owner đề xuất thay Coin thành tiền giấy, Gem thành Gold phù hợp Vietnamese Street Life. UI Kit review hiện hành: references/GAME_UI_KIT_CASH_CONCEPT.png. Tên đề xuất Tiền (Cash), Vàng (Gold); Vàng sau MVP, không xuất hiện HUD hiện tại. Chỉ đổi hiển thị, không đổi dữ liệu/giá trị của Coin/Gem, economy, D/E/U, scope. Không xem đây là duyệt tất cả HF/DS. Chi tiết: docs/high-fidelity/CURRENCY_VISUAL_DIRECTION.md. Board cũ được giữ làm lịch sử. D.1 In Review, D.2 chờ duyệt.

16/12/2026 | Trạng thái hiện hành v0.9, ưu tiên hơn lịch sử.
- TASK-004D.1 — Game UI Kit: Owner cho phép tiếp tục với hai yêu cầu: đồng bộ tất cả button, icon, wrapper, card với concept; animation NPC đơn giản, không phức tạp trong MVP. Đã chuẩn bị hướng hình ảnh UI kit và Simple NPC Animation spec, chờ review HF01–HF06. Không ghi DS01–DS07 đã duyệt từng mục vì chưa có xác nhận riêng.
- TASK-004D.2 — Main Gameplay chờ review UI Kit. D.3 màn chức năng, D.4 responsive/handoff chưa bắt đầu. Chưa asset production (sprites/rig/clip), chưa Figma, chưa game code hoặc repository sync; chưa kiểm thử game.
- D-001–018, E01–08, U01–08 giữ nguyên. V01/V03/V07 đã duyệt về art direction. Không thay đổi luật chơi, economy, catalog hoặc scope. Animation chỉ trình bày sale confirmed, offline vẫn settle độc lập.

## Owner quyết định bổ sung
| ID | Nội dung | Trạng thái |
|---|---|---|
| V08 | Toàn bộ UI element (nút, icon, wrapper, card) đồng bộ visual concept; UI là một phần thế giới game | Approved về định hướng |
| V09 | Simple NPC Animation trong MVP, ưu tiên đi bộ/nhận sản phẩm, biểu cảm cơ bản; không yêu cầu animation phức tạp | Approved về định hướng |
| HF01–HF06 | Review board, material, component và art/animation handoff | Pending |
Nguồn: Owner xác nhận trong hội thoại ngày 16/12/2026. Không coi style/clip list/asset format/font/kích thước chưa duyệt là Approved. D/E/U bất biến.

---

## Lịch sử (ưu tiên trạng thái v0.9 bên trên)

# Decision Log — v0.8

16/12/2026 | Trạng thái hiện hành, ưu tiên hơn các mục lịch sử bên dưới.

## Visual decision / Owner review
| ID | Nội dung | Trạng thái |
|---|---|---|
| V01 | Vietnamese Street Life | Approved |
| V02 | Be Vietnam Pro và hierarchy | Proposed DS02 |
| V03 | NPC Cartoon Character, concept Stylized 3D Cartoon Character | Approved về hướng hình ảnh |
| V04 | UI hiện đại tối giản kiểu Việt; mật độ và component | Proposed DS03–DS05 |
| V05 | Warm Natural Vietnamese palette với semantic colors | Proposed DS01 |
| V06 | Isometric 2.5D, fixed camera (D-005/D-010); tỷ lệ tile 2:1/128×64 thử nghiệm | Approved hướng camera; technical trial DS06 |
| V07 | Concept đã duyệt làm visual master reference | Approved về thẩm mỹ |

Nguồn: Owner xác nhận trong hội thoại và yêu cầu tiếp tục TASK-004C. Không suy diễn phê duyệt Gem, energy, daily rewards, events, giá HUD hoặc số ghế trong concept thành gameplay. DS01–DS07 Pending, xem docs/design-system/REVIEW_CHECKLIST.md. U01–08 giữ trạng thái Approved; D/E không thay đổi. 
- TASK-004A: Done ở mức thiết kế (U01–U08 đã duyệt).
- TASK-004B: Done ở mức chọn art direction; Owner chọn Vietnamese Street Life và NPC Cartoon Character, duyệt concept Stylized 3D Cartoon. Concept là tham chiếu thẩm mỹ, không duyệt các tính năng/HUD ngoài MVP.
- TASK-004C: bộ Design System v0.8 đã giao, In Review (DS01–DS07). Palette, font, spacing, motion, quy cách asset là đề xuất chờ duyệt. Xem docs/design-system/REVIEW_CHECKLIST.md.
- TASK-004D High-fidelity screens: blocked đến khi Human Owner duyệt Design System. Chưa code game, chưa làm Figma, chưa tạo asset production, chưa kết nối repository/agent độc lập. Không mở thêm scope.
- D-001–018, E01–08 và U01–08 giữ nguyên. Economy là thông số thử nghiệm; game rule, catalog, scope và UX Foundation vẫn là nguồn chuẩn. Playtest/release QA và server chưa hoàn thành.

---

## Lịch sử giữ nguyên (không dùng trạng thái cũ nếu mâu thuẫn)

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

## Review TASK-003 — 15/12/2026
E01–E08: Owner đồng ý thử nghiệm toàn bộ: vốn 100, cà phê 2/sữa 1, giá 5/7, cầu theo giá, kho 120, recovery 5 cà phê mỗi 24h khi đủ điều kiện, không phí định kỳ, tiếp tục cân bằng. Không phải phê duyệt giá phát hành. Xem docs/ECONOMY_BALANCE_V02.md (hoặc ECONOMY_BALANCE_V02.md trong docs). Mô hình hai món đã chạy; gate chưa đạt, TASK-004 chưa mở.

## Cập nhật v0.4 — TASK-003B
D-001–018/E01–08 giữ nguyên. Ứng viên kinh tế v0.3: kho 600/450 Coin, cầu co giãn hàm mũ, quầy 3500, cửa hàng 14000; chưa duyệt chính thức. Mô phỏng 90 ngày đã chạy, regular xây cửa hàng ngày 17; sink tự nguyện và recovery kho đầy sữa chưa đạt gate. TASK-003B In Review; TASK-004 chưa mở. Xem docs/ECONOMY_BALANCE_V03.md và simulation/*_v03.csv (đường dẫn tính từ gốc dự án). Nội dung v0.2 trước đó là lịch sử nếu mâu thuẫn.

## Cập nhật v0.5 — trạng thái hiện hành (ưu tiên hơn lịch sử)
D-001–018 và E01–08 giữ nguyên. TASK-003C hoàn thành ở mức đặc tả thiết kế, không phải cân bằng phát hành. ITEM_CATALOG, BUILDING_SYSTEM, ECONOMY_SPECIFICATION, UX_HANDOFF, PLAYTEST_BACKLOG là nguồn hiện hành. Recovery bỏ sữa có xác nhận, 4383 nhóm assert tham chiếu pass; dynamic price thử 3 nhóm. Sink hữu hạn 9360 Coin không giải quyết tích lũy dài hạn; chuyển playtest, không phí bắt buộc. Gate thiết kế đủ để mở TASK-004 low-fi; gate release và server chưa đạt. TASK-004 In progress, IA/flow sơ bộ đã có, chưa Figma, chưa code game, chưa GitHub, chưa Agent độc lập. Tiếp theo wireframe responsive và state matrix, Owner review. Các giá trị mới là ứng viên thử nghiệm, không sửa quyết định Owner.

## v0.7 — Owner review TASK-004A (15/12/2026)
U01 HUD + 5 tools; U02 desktop side panel/mobile bottom sheet; U03 optional contextual onboarding; U04 grid preview/rotate/move/confirm; U05 inventory/recovery with confirmation; U06 price/demand estimate/effective time; U07 revenue/profit/cost/balance/offline report; U08 account/hub/visit in P1: all approved by Owner, no additional comments. TASK-004A Done at design level; TASK-004B In Review. Visual candidates A/B/C are proposals only; TASK-004C blocked until Owner selects. D-001–018 and E01–08 unchanged. Usability, release economy and server tests remain open. No Figma, game code, GitHub sync or independent agents. See docs/ux/VISUAL_DIRECTION.md. This status supersedes historical entries.
