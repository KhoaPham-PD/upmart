# GitHub sync — frontend v0.32.1

Current source includes the UI Kit V3.2, white button labels/icons with shadows, NPC direction and mobile/placement fixes. Owner's uploaded kit and existing Pages workflow are preserved. See [publication notes](GITHUB_PUBLISHING.md) and [sync validation](qa/github_v0321/QA_SUMMARY.md). The existing workflow runs on main pushes; frontend/device review remains pending.

---

# UpMart — frontend v0.32.1 white-label shadow review

Current [playable v0.32.1](demo/react_v0321/CA_PHE_NHO_FRONTEND_v0.32.1_PLAYABLE.html) and [QA](qa/frontend_v0321/QA_SUMMARY.md): white labels/icons retained on green buttons with dark edge/depth shadows. Existing background, sizes, image pixels and actions preserved. Owner visual/device review pending; v0.32.0 remains rollback. Install/dev/build commands below remain valid.

---

# UpMart — frontend v0.32.0 / UI Kit V3.2 review

Latest local [playable v0.32.0](demo/react_v032/CA_PHE_NHO_FRONTEND_v0.32.0_PLAYABLE.html), [QA](qa/frontend_v032/QA_SUMMARY.md), [UI mapping/dependencies](qa/frontend_v032/INTEGRATION_AUDIT.md). Light V3.2 buttons/panels/cards/tabs, Cash/Gold HUD with accessible informational plus buttons; Gold is inactive UI only. Current gameplay and v0.31.2 NPC/placement fixes retained. No invented progression/upgrade rules; Owner visual/device review pending. Previous v0.31.2 remains rollback.

From `frontend/`: `npm ci`, `npm run dev` (open the printed `/upmart/` URL); `npm test`; `npm run build`. Standalone can be opened offline. No backend or real payment. This candidate has not been pushed or deployed. Reference kit lives at [design/UPMART_UI_KIT_V3.2_REVIEW.html](design/UPMART_UI_KIT_V3.2_REVIEW.html); its sample game data is not the live game.

---

# UpMart — frontend v0.31.2 customer motion review

Current [playable v0.31.2](demo/react_v0312/CA_PHE_NHO_FRONTEND_v0.31.2_PLAYABLE.html), [QA](qa/frontend_v0312/QA_SUMMARY.md), [task](tasks/TASK-007K2-CUSTOMER-WALK-DIRECTION.md). Corrects the original customer's front-only carry selection using existing four-direction sprites and walk rig; confirmed cup follows the hand, yielding customers stand still. Owner motion/physical-device review pending. v0.31.1 remains rollback. Run/install/build instructions below remain valid.

---

# UpMart — frontend v0.31.1 Owner review revision

Latest local candidate: [playable v0.31.1](demo/react_v0311/CA_PHE_NHO_FRONTEND_v0.31.1_PLAYABLE.html), [QA](qa/frontend_v0311/QA_SUMMARY.md), [task](tasks/TASK-007K1-OWNER-REVIEW-FIXES.md). Drag owned furniture to a valid cell to save immediately; numeric placement uses one button. Seated scale and mobile pan/HUD revised after Owner feedback on 22/12/2026. Pending Owner visual/physical-device review. v0.31 remains rollback; this candidate has not been pushed or deployed by this task.

Run from `frontend/`: `npm ci`, `npm run dev`; open the URL printed by Vite (current base `/upmart/`). Tests: `npm test`. Production: `npm run build`. No backend or real payment.

---

# UpMart — frontend v0.31

```sh
cd frontend
npm ci
npm run dev
```

Run tests with `npm test` and build with `npm run build` from frontend/. Current [portable playable](demo/react_v031/CA_PHE_NHO_FRONTEND_v0.31_PLAYABLE.html), [QA report](qa/frontend_v031/QA_SUMMARY.md), and [GitHub source/checkpoint notes](GITHUB_PUBLISHING.md).

The repository includes current source, approved assets and review evidence. Large checkpoint ZIPs, dependencies and generated dist remain outside Git tracking. Local browser saves are not included. Integration remains a v0.31 review candidate.

---

# UpMart / Cà Phê Nhỏ — v0.31 TASK-007K review

Current [playable v0.31](demo/react_v031/CA_PHE_NHO_FRONTEND_v0.31_PLAYABLE.html). Approved 14 item sprites + 5 product images integrated into current frontend; existing customer/seller/seating/harvest, audio and drag controls retained. Shop items remain bounded in their frames; Build selects/drags approved art. Current starter/save rules are unchanged.

`frontend/`: `npm ci`, `npm run dev`; validation `npm test`, `npm run build`. Owner image approval is recorded for 18/12/2026; target integration is In Review. See [TASK-007K](tasks/TASK-007K-GAME-ASSET-INTEGRATION.md), [current QA](qa/frontend_v031/QA_SUMMARY.md), and [restore v0.31](checkpoints/RESTORE_v0.31.md). Supplied missing rear angles use front/mirror approximations. Previous checkpoints remain rollback.

---

# v0.30.1 — Product pictures, drag items and contained thumbnails

Current [playable review](demo/react_v0301/CA_PHE_NHO_FRONTEND_v0.30.1_PLAYABLE.html). Open **Xây dựng**, select an item on the map, drag to preview, then confirm to save. Invalid placement cannot commit. Existing moves are free. Shop product images now stay inside their frames. Public order bubbles use product illustrations; private orders still follow confirmed transactions.

54 tests / TypeScript-Vite build / 4 emulated mouse-touch viewport checks / 37 art locks pass. See [QA](qa/frontend_v0301/QA_SUMMARY.md). Owner physical-device review pending; previous checkpoint retained. No TASK-007I.

---

# Checkpoint v0.30 — TASK-007H Frontend Review

Candidate: [Cà Phê Nhỏ v0.30 playable](demo/react_v030/CA_PHE_NHO_FRONTEND_v0.30_PLAYABLE.html).
Run locally from `frontend/`: `npm ci`, then `npm run dev`. Starter is 100 with empty stock. Open **Nhập nguyên liệu**; default automatic demo settlement runs every 25 seconds while visible with stock. This is still a local demo, not real-time 24/24 online service.

Handoff: [TASK-007H](tasks/TASK-007H-CUSTOMER-ORDER-SALES.md), [QA notes](qa/frontend_v030/IMPLEMENTATION_NOTES.md), [Task board](TASK_BOARD.md). Original baseline art/walk and previous playables retained; candidate needs Owner visual/physical device review. No TASK-007I.

Previous checkpoint documentation follows as history.

---

# Cập nhật 17/12/2026 — v0.29 / TASK-007F.6 Retailer Scale & Audio
Owner yêu cầu thu nhỏ bà chủ, bỏ animation nhận/đếm tiền, khi mua chỉ cười → đưa hàng → nói “Cảm ơn quý khách!”, bổ sung audio game. Keeper x=41%, y=62.3% giữ nguyên, width 28%→21% (giảm 25% tương đối), identity/nền giữ nguyên; bỏ pay/count và thanks vẫy tay khỏi runtime hiện hành. Mua thành công mới chạy smile/handoff/thanks/idle; hủy không chạy voice. Audio môi trường công viên và trong tiệm, tap, giao hàng, tiếng ly bán được, thu tiền; lời cảm ơn tiếng Việt bằng giọng cục bộ thiết bị nếu có, asset tổng hợp offline dự phòng. Default bật sau thao tác đầu tiên; nút mute cả hai cảnh, lưu riêng preference, dừng khi ẩn tab. Không đổi luật, giá, save game, API, map, NPC, 37 ART_LOCK, phạm vi MVP. Stage 5 FE In Review, chưa chuyển BE/DB/Auth/Hosting/QA-Security tổng thể. Xem tasks/TASK-007F6-RETAILER-SCALE-AUDIO.md, docs/technical/FRONTEND_RETAILER_AUDIO_v0.29.md, qa/frontend_v029. Playable: demo/react_v029/CA_PHE_NHO_FRONTEND_v0.29_PLAYABLE.html. Giọng tổng hợp cần review chất lượng trên thiết bị thực; nội dung dưới là lịch sử.

QA: 42/42 module checks; 4/4 Chromium emulated viewport regression incl. decoded audio & mute/reload; 37/37 original art hashes. Production build/standalone pass. Physical sound and Owner review pending.

---

# Cập nhật 17/12/2026 — v0.28 / TASK-007F.5 Frontal Retail Shop & Terrain
Owner yêu cầu cửa hàng nhìn trực diện, bà chủ có animation khi mua/thanh toán, bỏ hẳn hình số 4 dãy 1 (chắp tay), bỏ bàn ghế và ống đũa bàn ăn trước quầy vì là tiệm tạp hóa. Đã dựng nền bán lẻ với sàn trống, chủ tiệm tách layer 7 pose (idle/blink/wave/pay/count/handoff/thanks); chọn hàng gật nhẹ CSS từ idle, không chắp tay. Receipt khi gateway buyItem thành công mới kích hoạt chuỗi giao dịch; cancel không chạy pay. Địa hình map thay crop blur bằng cỏ kết cấu rõ, đường lát, 6 ô nền công cộng trang trí và cây/ghế/hoa ở vùng ngoài. Chỉ plot 8×8 ban đầu có thể xây; chưa mua/mở rộng đất, không đổi economy/catalog/game commands/save key. Giữ 37 ART_LOCK và NPC/walk v0.18.3. Stage 5 FE candidate In Review; chưa làm BE/DB/Auth/hosting/Gold/payment/P1 hay QA/security tổng thể. Xem tasks/TASK-007F5-FRONTAL-SHOP-TERRAIN.md, docs/technical/FRONTEND_SHOP_MOTION_TERRAIN_v0.28.md, qa/frontend_v028. Playable: demo/react_v028/CA_PHE_NHO_FRONTEND_v0.28_PLAYABLE.html. Nội dung dưới là lịch sử.

QA: 37/37 module checks; 4/4 Chromium emulated viewport regression; 37/37 art hashes. Production build/standalone pass. Owner visual + physical-device review pending.

---

# Cà Phê Nhỏ — Review v0.27
Mở demo/react_v027/CA_PHE_NHO_FRONTEND_v0.27_PLAYABLE.html bằng Chrome/Edge (offline, không cần Codex). Mua sắm → chọn item/số lượng → Mua hàng → xác nhận → Rời cửa hàng → Xây dựng để đặt. Kho mua 10 cà phê + 10 sữa; khách xếp hàng, demo tự bán sau 25 giây hoặc Demo +1 giờ; nhấn Cash trên xe thu tiền. Auto có thể tắt. File local có thể có storage riêng; chưa server thật. Mã nguồn frontend/ (npm ci, npm test, npm run dev, npm run build).

# Cập nhật 17/12/2026 — v0.27 / TASK-007F.4 Indoor Shop & Player Cafe Traffic
Owner yêu cầu bỏ tiệm vật dụng trong map, Mua sắm vào cảnh nội thất full màn hình (kệ hàng, bà chủ sau quầy), danh sách giá/số lượng/mua bên phải desktop, Rời cửa hàng góc trái. Mobile bảng dưới. 9 quán NPC còn lại, player ưu tiên đông khách: 6 desktop/5 mobile target khi có stock/token, FIFO đến quầy/chờ/nhận/rời; 1 khách mỗi public stall. Chỉ token sale confirmed có sản phẩm, không tăng tiền/giá/demand; auto demo 25 giây/giờ mặc định bật khi có stock và tab hiện, có thể tắt. buyItem mua số lượng vào unplaced layout, kiểm tra unlock/limit/afford và atomic, Xây dựng đặt không trừ lại, upgrade sở hữu như place+stash. v2 save key cũ giữ nguyên cùng origin. Nội thất mới static art candidate; giữ nguyên NPC gốc/walk v0.18.3 + 37 ART_LOCK, không đổi scope hay cung tiền. Stage 5 FE review pending, không BE/DB/Auth/hosting/payment/P1. Xem tasks/TASK-007F4-INDOOR-SHOP-PLAYER-TRAFFIC.md, docs/technical/FRONTEND_INDOOR_SHOP_TRAFFIC_v0.27.md, qa/frontend_v027.
 
---

# Cà Phê Nhỏ — Review v0.26
Mở **demo/react_v026/CA_PHE_NHO_FRONTEND_v0.26_PLAYABLE.html** bằng Chrome/Edge, không cần Codex, npm hay server. Giữ chuột hoặc vuốt để khám phá, Về quán để về nhà. Kho: mua 10 cà phê + 10 sữa, Demo: Thử +1 giờ, nhấn marker Cash trên xe để thu. Tiệm Vật Dụng từ map hoặc Mua sắm, chọn đồ → Mua & đặt → xác nhận. Demo local, không chạy ngoài tab; dữ liệu phụ thuộc trình duyệt/file origin. Frontend source: frontend/ (npm ci, npm test, npm run dev, npm run build). Bản trước lưu rollback. Chưa deploy.

# Cập nhật 17/12/2026 — v0.26 / TASK-007F.3 Explore, Service, Harvest & Shop
Owner yêu cầu bản đồ kéo khám phá, thêm NPC/quán, bóng chân, tương tác mua–chờ–nhận, thu tiền bằng marker Cash và Tiệm Vật Dụng. Stage 5 FE candidate React+TS+Vite: 10 public stalls (gồm tiệm vật dụng), 41 desktop/35 mobile actor toàn map, visible thay đổi; 13 NPC identity v0.25 + NPC gốc, không đổi ART_LOCK/walk v0.18.3. Map giữ đất riêng 8×8, camera pan/touch/Home. Public ambient service visual; quán người chơi chỉ phát animation đại diện sale đã xác nhận. Local demo v2: doanh thu chờ thu, tap chuyển vào ví đúng một lần, animation tiền giấy lên HUD; không tạo tiền mới/đổi giá, timing spendability cần Owner review. Shop map asset + catalog/item detail + placement dùng SKU hiện có. Giờ demo +1/+24, auto 25s/giờ opt-in mặc định tắt; chưa real 24/24. Giữ D-001–018, E01–08, U/V, trừ bổ sung trải nghiệm cash possession đang thử nghiệm theo yêu cầu mới (không sửa decision cũ). Không BE/DB/Auth/hosting/P1/Gold/payment, không chi phí. Chưa duyệt bản v0.26. Xem tasks/TASK-007F3-EXPLORE-SERVICE-HARVEST-SHOP.md, docs/technical/FRONTEND_EXPLORE_HARVEST_v0.26.md, qa/frontend_v026. Dưới đây là lịch sử.

---

# Cà Phê Nhỏ — Review v0.25
**Mở chơi ngay:** giải nén checkpoint và mở `demo/react_v025/CA_PHE_NHO_FRONTEND_v0.25_PLAYABLE.html` bằng Chrome/Edge. Không cần Codex, VS Code, npm, server hoặc internet để chạy file demo. Tùy trình duyệt, file local có thể không lưu được; demo sẽ hiện memory-only. Vào Kho nhập nguyên liệu, mở nút Demo để thử +1 giờ/+24 giờ, vào Báo cáo xem số dư. Đây là thời gian giả lập, chưa phải server 24/24.
**Mã nguồn:** `frontend/` (npm ci, npm test, npm run dev, npm run build). `frontend/dist/` đã build. Chưa host/deploy.
**Review:** ảnh render desktop/mobile trong `qa/frontend_v025/`. Review world density, NPC appearance/gait, visual props, bố cục panel. Duyệt mới tiếp tục FE art calibration; không tự chuyển backend.
 
# Cập nhật 17/12/2026 — v0.25 / TASK-007F.2 Full-screen World & NPC
Owner xác nhận desktop 18–20 NPC, mobile 14–16, yêu cầu thực hiện ở đây không dùng Codex. TASK-007F.2: React+TS+Vite production build thành công (package-lock), HTML playable offline + dist, canvas toàn viewport, HUD overlays desktop/mobile, 4 hàng quán NPC bánh mì/nước mía/trái cây/hoa, 13 identity mới (8 người qua đường + 5 chủ quán, 8 rear view), 19 desktop/15 mobile, tuyến đi riêng + animation thử nghiệm; NPC gốc và core/motion v0.18.3, 37 ART_LOCK, D/E/U/V, Cash, economy, gateway và save schema giữ nguyên. New art review candidate, chưa duyệt final. 23/23 module tests, 4/4 browser viewport/interaction tests (19/15, full viewport, 5 panels, buy/settle/move/reload) + HTTP dist/reduced-motion smoke pass; headless not physical device; evidence qa/frontend_v025. Build-time adapter xử lý UMD browser branch, không sửa file gốc. Existing rotated cart/additional SKU world art calibration vẫn pending. Không có backend/auth/DB/server/deploy hay chi phí hạ tầng; QA & Security tổng thể vẫn sau FE/BE/DB/Auth/Hosting. Không P1/Gold/payment. Xem tasks/TASK-007F2-WORLD-NPC-UX-CHANGE.md và docs/technical/FRONTEND_WORLD_NPC_v0.25.md. Phiên bản dưới chỉ là lịch sử.
 
---

# Cập nhật 17/12/2026 — v0.24 / TASK-007F.1 Frontend Foundation
Owner xác nhận duyệt Giai đoạn 4 và yêu cầu bắt đầu Stage 5 Frontend, đảm bảo tránh viết lại khi có BE. Đóng review visual art v0.23; ART_VISUAL_APPROVAL_v0.24.json lưu source/hash, technical export/scale/rotation/layer/contact/rights còn pending trong FE integration. Baseline art/motion v0.18.3 và v0.20 standalone exact bytes, ART_LOCK 37 cũ nguyên, D/E/U/V và luật/phạm vi nguyên. Agent 05 FE đang thực hiện TASK-007F.1: frontend/ React+TS+Vite source, 5 P0 panels, Canvas lifecycle extract, 14 catalog thumbnails visual approved, original core+motion exact, typed GameGateway + LocalGateway + confirmed-only session store + online durable pending journal seam (no online adapter). 16/16 module checks pass; npm build blocked tsc missing, dependencies/lock/browser chưa có, chưa demo React chạy được, world art còn placeholder. Next dependencies/build + calibrated art integration + review FE. Backend/DB/Auth/Server/hosting không triển khai, không phát sinh phí; QA & Security tổng thể cuối; P1/Gold/payment chưa mở. Xem docs/technical/FRONTEND_FOUNDATION_v0.24.md và tasks/TASK-007F1-FRONTEND-FOUNDATION-v0.24.md. Các trạng thái bên dưới là lịch sử.

---

# Cập nhật 17/12/2026 — v0.23 / Stage 4 review, Stage 5 Frontend-first
Owner yêu cầu hoàn thiện Giai đoạn 4 trước; Giai đoạn 5 ưu tiên FE demo GitHub/Vercel, tiếp theo BE/DB/Auth/Hosting đề xuất tiết kiệm đủ dùng, **QA & Security tổng thể sau khi các phần trên hoàn thành**. Stage 4: 9 mẫu art mới tách sprite + 3 đề xuất reuse asset công viên, gallery 14/14 SKU build, 23 thẻ; A01–A04 chờ review Owner, pivot/scale/direction/occlusion/rights chưa đóng. Giữ nguyên NPC gốc và walk v0.18.3, baseline v0.18.3, candidate v0.20 exact bytes, art locks, mọi quyết định D/E/U/V và luật. Không tự promote nguồn mới. Demo static preview byte-identical v0.20 tại demo/stage5_preview/index.html (chưa React, chưa deploy). Stage 5 đề xuất React/TS/Vite + Canvas/core giữ lại, sau FE mới hạ tầng: Node/Render + Supabase Postgres/Auth, $0 sandbox, $7 controlled staging, $32 base pilot nếu solo Hobby eligible; +$25 nếu Render Pro workspace cần; chưa duyệt/chọn/mua. Không mở P1, Gold, payment. Agent 04/03 đang phụ trách art; Agent 05 kế tiếp; 06 BE; 07 QA cuối. Xem docs/art/STAGE4_ASSET_REVIEW_v0.23.md, docs/technical/STAGE5_FRONTEND_FIRST_v0.23.md, tasks/TASK-005C-STAGE4-COMPLETION-v0.23.md, tasks/TASK-007F-FRONTEND-FIRST-BRIEF-v0.23.md. Mọi status phía dưới là lịch sử.

---

# Cập nhật 17/12/2026 — v0.22 / TASK-006C technical completion
Owner nói “đã sử dụng trên điện thoại, đã đạt” và yêu cầu hoàn thành TASK-006C chủ động. Ghi nhận **mobile Owner review pass tổng quan** (không có JSON/time/viewport riêng), desktop Owner v0.20 12/12 manual positive. TASK-006C.4 thực thi 178/178 regression v0.20 + 13/13 real loopback HTTP/SQLite tests P01–P13 = **191 automated groups/fixtures pass**, concurrent 30 requests một winner, 30 replay một debit, 90d settlement, fault rollback và backup/restore, smoke 500 reads +20 mutations; single plot không auth, không benchmark multiuser. Browser engine local vẫn thiếu, không bịa E2E. Technical deliverables 006C complete; **P0 release gate chưa đủ**: browser/server real, detailed contact/accessibility/5-min, production asset/rights, independent PT01–07 và Owner release approval. Giữ nguyên baseline art/walk v0.18.3 và candidate gameplay v0.20 exact bytes. Stack đề xuất Canvas/Node, PostgreSQL+managed identity (Supabase), Render Singapore candidate; chi phí pilot từ 32 USD/tháng theo giá tham khảo, budget 42–62 dự phòng, chưa mua/chốt/deploy. 007A account/ownership isolated lab brief đã soạn, implementation chỉ khi gate/Owner authorization; không mở P1, Gold/payment, 005C hoặc public hosting. D/E/U/V và ART_LOCK nguyên. Xem docs/technical/P0_FINAL_VALIDATION_v0.22.md, STACK_AND_COST_v0.22.md, qa/final_v022, tasks/TASK-006C4-P0-FINAL-VALIDATION.md, tasks/TASK-007A-ACCOUNT-OWNERSHIP-BRIEF.md. Nội dung dưới là lịch sử.

---

# Cập nhật 17/12/2026 — checkpoint v0.21 / Owner QA và chuẩn bị kiến trúc online
**v0.21 là tài liệu/checkpoint, không có game runtime mới.** Owner cung cấp `CA_PHE_NHO_DEVICE_QA_v0.20_report.json` (raw evidence trong qa/owner_evidence/). Report: viewport 1680×938 CSS px, DPR 2; không tràn ngang, 7 target đo đạt ≥44 px; 900 RAF intervals/15s ~60 callback/s, p95 17.6 ms, 0 >33.33ms; Owner đánh dấu C01–C12 12/12 pass, notes rỗng. Phản hồi desktop-class tích cực, không xác nhận riêng mobile touch, backend browser/server, screen reader, 5 phút, M01–M04 contact subcases hay PT01–07; report standalone không chứng minh C10 server, C12 người mới độc lập. 178 automation v0.20 là chứng cứ từ phiên trước, không cộng manual. TASK-006C.2 **In Review / partial Owner evidence**; không còn chỉ source evidence nhưng gate P0 chưa đóng. Baseline v0.18.3 art/walk đã duyệt; v0.20 candidate giữ nguyên exact bytes; v0.18.1 rollback. TASK-006C.3 **draft delivered / In Review**: thiết kế chuẩn bị account, ownership, authoritative API, schema/replay, Shared Hub/visit read-only, security/privacy/backup, 20 future tests (NOT_RUN), phase gates. Không chốt provider/stack, không triển khai online/005C/P1/payment/deploy. D/E/U/V và ART_LOCK giữ nguyên. Xem docs/technical/OWNER_DEVICE_REVIEW_v0.21.md, ONLINE_ARCHITECTURE_PREP_v0.21.md, tasks/TASK-006C3-ONLINE-READINESS-DESIGN.md. Các trạng thái lịch sử bên dưới không ghi đè cập nhật này.

---

# Cập nhật 17/12/2026 — v0.20 review / TASK-006C.2 (source-level readiness)
Owner yêu cầu tiếp tục task; không suy diễn duyệt riêng v0.19 hay release. Baseline hình/animation v0.18.3 đã duyệt, v0.19/v0.20 là candidate, v0.18.1 rollback. v0.20: cache validation ghost xây dựng, dừng render khi tab ẩn, giảm chuyển động on-demand, mapping tap letterbox, modal/focus/ARIA và CSS guard responsive nhỏ. ART payload/core/server/motion/npc_gait/articulated_walk đúng byte v0.19; 12 frame scene CPU khớp pixel, không đổi art/gameplay/D/E/U/V. 178 nhóm/fixture auto pass (160 regression + 12 render lifecycle + 6 diagnostic); 384 mapping cases và 32 pose là subcases. CPU workload 120 frame: preview 120→0 sau warm cache. Browser local thiếu executable, cloud browser chặn file URL; 0 viewport thật, chưa touch/FPS thực/contact/playtest. Candidate clean design/CA_PHE_NHO_PLAYABLE_v0.20_REVIEW.html và QA-only design/CA_PHE_NHO_DEVICE_QA_v0.20.html với save riêng, đo viewport/RAF + checklist C01–C12, export JSON cục bộ. Source prototype/v020, QA qa/prototype_v020. TASK-006C.2 **In Review / device evidence blocked**, không đóng gate, 005C/P1/payment/deploy chưa mở. Xem docs/technical/DEVICE_READINESS_v0.20.md; cần Owner chạy QA file và gửi báo cáo. Nội dung dưới lịch sử.

---

# Cập nhật 17/12/2026 — v0.19 review / TASK-006C.1
Owner xác nhận **“ok duyệt tiếp tục đi”** với HTML v0.18.3 khớp checkpoint. **Baseline playable/art/animation đã duyệt: v0.18.3** (design/CA_PHE_NHO_PLAYABLE_WALK_REVIEW_v0.18.3.html, prototype/v0183/); v0.18.1 giữ rollback. Duyệt walk, không suy diễn toàn bộ M01–M04, device, release, P0/P1, 005C. Đã thực hiện phần 006C.1 local reliability trong khi chờ kiểm thử thiết bị: sửa kiểm tra SKU/envelope, lưu command ID trước gửi, retry cùng request sau mất kết nối/reload, chống đè dữ liệu cũ. Candidate v0.19: design/CA_PHE_NHO_PLAYABLE_v0.19_REVIEW.html, prototype/v019/. ART payload và motion v0.18.3 đúng byte; D/E/U/V, economy, UI và scope giữ nguyên. QA 27/27 domain, 92/92 parity, 16/16 DOM mock, 10/10 walk (32 pose con), 15/15 local reliability = 160 nhóm/case; browser executable thiếu, 0 viewport test, chưa thiết bị thật. 006B walk approved; full gate chưa đóng. 006C.1 In Review; 006C.2 thiết bị/visual contact/performance/accessibility/first-session pending. Không mở 005C, P1, auth/payment/deploy. Xem docs/technical/LOCAL_RELIABILITY_v0.19.md, FIRST_SESSION_DEVICE_QA_v0.19.md, tasks/TASK-006C-LOCAL-RELIABILITY-AND-DEVICE-QA.md. Nội dung dưới là lịch sử, ưu tiên cập nhật ở trên.

---

# Cập nhật phiên review 17/12/2026 — TASK-006B v0.18.3
**Active v0.18.1, candidate v0.18.3; bản v0.18.2 chỉ đối chiếu.** Owner yêu cầu NPC đi tự nhiên: thêm vung nhẹ hai tay ngược nhịp chân và gập khớp gối khi nhấc chân. Đã xác minh checkpoint v0.18.2 (409 file/37 art lock); v0.18.3 dùng atlas gốc 4 hướng, không thay ngoại hình, head pixels giữ nguyên. Chỉ chỉnh walk; carry/receive/hold/idle/seated giữ nhánh motion v0.18.2, core/server/controller/ART payload không đổi. Candidate design/CA_PHE_NHO_PLAYABLE_WALK_REVIEW_v0.18.3.html, A/B design/NPC_MOTION_COMPARISON_v0.18.3.html, GIF/PNG trong design/. Source prototype/v0183/; QA qa/prototype_v0183/: 27/27 domain/server, 92/92 parity, 16/16 DOM mock, 10/10 walk QA (gồm 32 pose raster). Chưa browser/device và Owner motion approval, chưa promote; cần kiểm chứng độ tự nhiên, occlusion, foot contact. TASK-006B In Review; M01–M04 pending; 006C/005C chưa mở. Giữ nguyên D/E/U/V, scope, ART_LOCK. Xem docs/technical/NPC_WALK_REVIEW_v0.18.3.md. Nội dung phía dưới là lịch sử cho rollback, mục cập nhật này ưu tiên khi xung đột.

---

# Cập nhật phiên review 17/12/2026 — TASK-006B v0.18.2 candidate
**Active vẫn v0.18.1; không promote hoặc sửa ART_LOCK.** Owner cung cấp GAME_PROJECT_CONTEXT_CHECKPOINT và SESSION_HANDOFF v0.18.1, yêu cầu tiếp tục. Đã verify checkpoint (384 files/37 art lock), thực hiện review motion riêng bằng original atlas pixels; không tạo nhân vật mới. DR 4 frame gốc, DL/UR/UL và carry animate hai leg patches, continuous root; giữ exact ART payload, core/server, luật, Cash/Gold, HUD/park/layout, D/E/U/V. Candidate: design/CA_PHE_NHO_PLAYABLE_MOTION_REVIEW_v0.18.2.html; review A/B design/NPC_MOTION_COMPARISON_v0.18.2.html; PNG/GIF trong design/. Source prototype/v0182/, QA qa/prototype_v0182/. 10 gait + 64 raster + 16 DOM mock + 27 domain/server + 92 parity = 209 checks/comparisons/fixtures. Chưa actual browser/device (Chromium executable missing), upper-body carry direction, seam/foot/seat contact cần review; chưa M01–M04 approved, 006C/005C chưa mở. Tài liệu docs/technical/NPC_MOTION_REVIEW_v0.18.2.md. Mọi quyết định và game scope giữ nguyên. Nội dung dưới là baseline active để tiếp tục/rollback.

---

# Cà Phê Nhỏ — Project Checkpoint v0.18.1
**Ngày 16/12/2026 · phiên bản game v0.18.1, chỉ củng cố tài liệu và bàn giao; không đổi gameplay/art/engine.**

## Khôi phục dự án trong hội thoại mới
1. Giải nén ZIP vào thư mục riêng. Không cần các hội thoại cũ hoặc ZIP phiên bản trước.
2. Đọc [GAME_PROJECT_CONTEXT.md](GAME_PROJECT_CONTEXT.md), [SESSION_HANDOFF.md](SESSION_HANDOFF.md), [AGENTS.md](AGENTS.md), [ART_LOCK.md](ART_LOCK.md) và [docs/DECISIONS.md](docs/DECISIONS.md). Đọc task đang active và các spec liên quan trước khi làm.
3. Dùng [RESUME_PROMPT.md](RESUME_PROMPT.md) làm yêu cầu tiếp quản. Agent phải xác nhận phiên bản, điểm dừng, quyết định đã duyệt, blocker; không tự động qua gate.
4. Bản chơi thử chính xác hiện hành: [design/CA_PHE_NHO_PLAYABLE_v0.18.1.html](design/CA_PHE_NHO_PLAYABLE_v0.18.1.html). Mở offline bằng trình duyệt; ảnh ghép xem trước [design/PARK_GAMEPLAY_REVIEW_v0.18.1.png](design/PARK_GAMEPLAY_REVIEW_v0.18.1.png).
5. Từ thư mục gốc: verify `python qa/verify_checkpoint.py` (Python standard library). Test JS, server và parity theo SESSION_HANDOFF. Dùng basename/path chính xác, không tải và dùng nhầm bản v0.18/v0.17.

## Gói chứa gì
- docs/: mọi tài liệu có trong dự án trước checkpoint, kể cả GDD, MVP, economy, UX, high-fidelity, art, technical, agents, lịch sử bất biến.
- assets/: PNG gốc, atlas, manifest, các rig kỹ thuật lịch sử, Blender sources và park.
- references/: concept gốc đã lưu từ quá trình review.
- design/: review offline, PDF, PNG, GIF, tokens, các playable lịch sử và hiện hành.
- prototype/v0181/: nguồn runtime hiện hành; v017, v018 chỉ đối chiếu.
- qa/: kiểm thử và kết quả đã chạy, script verify integrity; simulation/: mô phỏng kinh tế; tasks/: task briefs.
- CHECKPOINT_MANIFEST.json: danh mục SHA-256 và kích thước mọi tệp (trừ chính manifest). ART_LOCK.json: danh sách file baseline không được tự thay đổi.
- docs/history/: các tài liệu context/decisions/status/roadmap/README nguyên bản trước khi củng cố; các mục status cũ trong tài liệu đặc tả khác là lịch sử.

**Điểm dừng:** TASK-006B In Review, owner yêu cầu khôi phục mẫu NPC cũ đã thực hiện v0.18.1. Không mở TASK-006C hay TASK-005C. Không phải bản UI/art cuối hoặc game online production. Bộ nhớ trên file không bảo đảm AI tự nhớ vĩnh viễn; khi đổi chat, cung cấp checkpoint mới nhất. Không có GitHub sync, deploy hoặc agent chạy độc lập đã được xác nhận. Không chứa dữ liệu tiết kiệm tiến trình localStorage cá nhân, secret hay database runtime. Không cần cài Blender/Godot để mở HTML.
