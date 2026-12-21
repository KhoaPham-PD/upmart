# Cập nhật 17/12/2026 — v0.23 / Stage 4 review, Stage 5 Frontend-first
Owner yêu cầu hoàn thiện Giai đoạn 4 trước; Giai đoạn 5 ưu tiên FE demo GitHub/Vercel, tiếp theo BE/DB/Auth/Hosting đề xuất tiết kiệm đủ dùng, **QA & Security tổng thể sau khi các phần trên hoàn thành**. Stage 4: 9 mẫu art mới tách sprite + 3 đề xuất reuse asset công viên, gallery 14/14 SKU build, 23 thẻ; A01–A04 chờ review Owner, pivot/scale/direction/occlusion/rights chưa đóng. Giữ nguyên NPC gốc và walk v0.18.3, baseline v0.18.3, candidate v0.20 exact bytes, art locks, mọi quyết định D/E/U/V và luật. Không tự promote nguồn mới. Demo static preview byte-identical v0.20 tại demo/stage5_preview/index.html (chưa React, chưa deploy). Stage 5 đề xuất React/TS/Vite + Canvas/core giữ lại, sau FE mới hạ tầng: Node/Render + Supabase Postgres/Auth, $0 sandbox, $7 controlled staging, $32 base pilot nếu solo Hobby eligible; +$25 nếu Render Pro workspace cần; chưa duyệt/chọn/mua. Không mở P1, Gold, payment. Agent 04/03 đang phụ trách art; Agent 05 kế tiếp; 06 BE; 07 QA cuối. Xem docs/art/STAGE4_ASSET_REVIEW_v0.23.md, docs/technical/STAGE5_FRONTEND_FIRST_v0.23.md, tasks/TASK-005C-STAGE4-COMPLETION-v0.23.md, tasks/TASK-007F-FRONTEND-FIRST-BRIEF-v0.23.md. Mọi status phía dưới là lịch sử.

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

# TASK-005 — Asset Production (Pilot)
16/12/2026 | Agent 04 Art + Agent 03 UX/UI | v0.13. Owner duyệt D.4 ở mức design handoff (“Duyệt nhé”). Không ghi đã duyệt production QA hoặc tech stack.

## Mục tiêu
Tạo asset raster riêng lẻ theo visual master đã duyệt, bắt đầu với bộ nhỏ đủ kiểm màu/chất liệu, camera, scale, alpha, naming và quy trình ghép vào scene. Không biến concept cả màn thành sprite. Không thay D-001–018, E01–08, U01–08, V10; không mở rộng MVP. S01 starter giữ 1 cart 2×1, 2 stool 1×1, plot 8×8; ngoài plot chỉ environment. Tiền giấy xanh hư cấu; no Gold trong MVP.

| Phase | Nội dung | Gate |
|---|---|---|
| 005A | Pilot AP01 nền, AP03 cart/stool, AP10 NPC idle, AP07 Cash | Owner duyệt visual consistency và từng nguồn thử, QA ghi rõ hạn chế |
| 005B | Technical calibration: projection/anchor/depth, 4 hướng, tile seam/scale, crop/packing, NPC animation trial, cup prop, environment pilot và tools/ingredients icon | Chỉ sau visual pilot; engine/render format & budget phối hợp TASK-006, chưa mở |
| 005C | Bulk P0 theo catalog AP02/04/05/06/08/09/11/12/13 | Pilot + technical gate pass; production file per asset, không thêm SKU |
| P1 asset | AP14 snapshot/Hub/visit | Sau high-fi P1/permission; chưa mở |

Nguồn: docs/art/ART_ASSET_GUIDELINES.md, docs/handoff/ASSET_PRODUCTION_BACKLOG.md, docs/ITEM_CATALOG.md, docs/high-fidelity/CURRENCY_VISUAL_DIRECTION.md, references/MAIN_GAMEPLAY_DESKTOP_CONCEPT.png, references/GAME_UI_KIT_CASH_CONCEPT.png.
 
Bộ pilot v0.13 là nguồn PNG alpha thử (không phải sprites/runtime được nghiệm thu): không engine, không rig/sprite motion, không final camera/anchor/texture, chưa license sign-off. Chỉ tạo một mẫu mỗi asset, không gọi rotation r000 khi chưa calibration. Việc ghép trình bày là mock-up kỹ thuật để xem tỷ lệ; logic grid/footprint không đến từ ảnh. Không chạy gameplay.
