# GitHub sync v0.32.1 — 22/12/2026
Owner yêu cầu push bản hiện tại lên KhoaPham-PD/upmart/main và tiếp tục sau gián đoạn. Source implementation commit cc02335; merge 810dbfe giữ lịch sử/file UI kit/workflow của Owner tại remote 734ae74, không force-push. Metadata publication cập nhật snapshot/inventory hiện hành; ZIP rollback vẫn local/ignored. Không đổi runtime, Economy, save, ART_LOCK hoặc gate review. Workflow .github/workflows/static.yml do Owner có sẵn, giữ nguyên; push main tự kích hoạt Pages build/deploy, không tự chứng nhận deployment đã thành công trước khi có kết quả Actions. Bản frontend vẫn 0.32.1, label/icon trắng + shadow; UI/device review pending. Xem qa/github_v0321/QA_SUMMARY.md và GITHUB_PUBLISHING.md. Yêu cầu push lần này là authorization riêng, thay phần “không push” trong ghi chú task cũ; không mở task gameplay/BE/DB/Auth/payment mới.

---

# White button labels/icons with shadow — 22/12/2026 / v0.32.1 (TASK-007M.1A)
Owner chốt giữ label/icon trắng trên nền xanh và dùng shadow. Bản cuối giữ fill #fff, thêm viền xanh đậm .45px + shadow nhiều lớp cho chữ, drop-shadow/đế đậm cho dấu cộng và shadow nhỏ cho icon PNG/spinner; không recolour ảnh hay đổi nền, layout/44px, disabled hoặc hành vi. Draft đổi fill đậm đã được thay theo chỉ dẫn Owner, không phải checkpoint được duyệt. Build pass; 2/2 viewport desktop/mobile kiểm tra màu trắng/viền/shadow, popup/cancel/save; HTML offline kiểm tra riêng. 74 file frontend baseline +37 ART_LOCK giữ nguyên; App chỉ đổi version label. Xem tasks/TASK-007M1A-GREEN-BUTTON-CONTRAST.md, qa/frontend_v0321/QA_SUMMARY.md. Playable demo/react_v0321/CA_PHE_NHO_FRONTEND_v0.32.1_PLAYABLE.html; giữ v0.32.0 rollback, chờ Owner visual/device review. Không đổi Economy/save/API/NPC/animation, không mở task gameplay mới hoặc push/deploy.

---

# UI Kit V3.2 integration — 22/12/2026 / v0.32.0 (TASK-007M.1)
Owner yêu cầu đọc UI kit mới trên GitHub và tích hợp; đã nhập đúng 2 reference tại commit 734ae74f18f699aac85f673ba882497006751f96, áp giao diện sáng V3.2 lên frontend local v0.31.2, không thay bằng mã remote v0.31.0. Scoped token/style, nút/tab/thẻ/panel/modal/toast/dock; ví Cash→Gold, mặt dấu cộng 22/19/18px trong vùng chạm 44px, co số đầy đủ vi-VN, thông tin ví không gửi command. Gold=0 UI inactive, không ghi save; Player Level/EXP, Store Level, 007L chưa có logic nên không tạo giả. Giữ lối tắt Kho, luồng mua/giá/thu/đặt đồ một bước và sửa NPC/mobile. 64/64 Node tests, TS/Vite build pass; 6/6 viewport, 60 ví container/số dư +24 HUD số dư lớn, 2/2 giao dịch gồm reduced motion, 4/4 service, 2/2 drag/shop, 2/2 tab, 2/2 offline; 37 ART_LOCK +23 file core/art/save/renderer baseline nguyên vẹn. Xem tasks/TASK-007M1-UI-KIT-V32-INTEGRATION.md, qa/frontend_v032/QA_SUMMARY.md và INTEGRATION_AUDIT.md. Playable demo/react_v032/CA_PHE_NHO_FRONTEND_v0.32.0_PLAYABLE.html; giữ v0.31.2 rollback. Candidate chờ Owner visual/thiết bị thật, không tự release/push/deploy; không BE/DB/Auth/payment hoặc 007M.2/007M.3 ngoài task. Warning bundle art lớn còn nguyên.

---

# Customer walk direction revision — 22/12/2026 / v0.31.2 (TASK-007K.2)
Owner yêu cầu sửa khách đi ngang để di chuyển tự nhiên hơn. Đã xác định OriginalGait chọn cùng sprite carry front cho cả 4 hướng; bổ sung adapter hiển thị carry/hold dùng đúng idle 4 hướng đã duyệt và rig ArticulatedWalk hiện có, ly confirmed neo bàn tay theo rig. Khách nhường đường đứng giữ ly, đi tiếp khi thông; không đổi route/tốc độ/thời gian phục vụ, hình nguồn hay animation module khóa. Pose nhận hàng/ngồi và scale ngồi v0.31.1, kéo thả một bước, mobile HUD giữ nguyên. QA: 63/63 Node tests; TS/Vite build pass; 4/4 service viewport quan sát đủ dr/dl/ur/ul, 2/2 interaction desktop/touch, 2/2 HTML offline; 37/37 ART_LOCK và 16 module/art baseline không đổi. Candidate chờ Owner review chuyển động trên thiết bị thật, không tự chứng nhận độ tự nhiên/FPS. Xem tasks/TASK-007K2-CUSTOMER-WALK-DIRECTION.md và qa/frontend_v0312/QA_SUMMARY.md. Playable: demo/react_v0312/CA_PHE_NHO_FRONTEND_v0.31.2_PLAYABLE.html. Giữ rollback v0.31.1. Không đổi Economy/save/API/MVP, không mở TASK-007I/Backend/DB/Auth/payment; không làm GitHub theo yêu cầu Owner.

---

# Owner review revision — 22/12/2026 / v0.31.1 (TASK-007K.1)
Owner trả lời “1. Duyệt”, “4. Duyệt” và yêu cầu sửa riêng: bỏ xác nhận đặt đồ hai lần, kiểm tra khách ngồi nhỏ, sửa mobile kéo map/tràn khung. Ghi nhận đúng phản hồi, không suy diễn duyệt toàn bộ release hoặc thiết bị. Candidate v0.31.1: kéo vật dụng đã sở hữu rồi thả ô hợp lệ lưu ngay; nhập tọa độ/xoay có một nút “Đặt tại đây”, không modal thứ hai. Bounds/overlap/path và gateway version/idempotency giữ nguyên; hủy gesture/thả ngoài canvas không lưu. Pose ngồi gốc hiển thị ×1.30, hông vẫn neo ghế; không đổi ảnh/animation nguồn. Cache nền có vùng đệm và cache đo overlay, camera ổn định khi kéo đồ; HUD/mobile giữ khung. Economy/core/save/API/37 ART_LOCK không đổi. Xem tasks/TASK-007K1-OWNER-REVIEW-FIXES.md và qa/frontend_v0311/QA_SUMMARY.md; playable demo/react_v0311/CA_PHE_NHO_FRONTEND_v0.31.1_PLAYABLE.html. v0.31 giữ rollback; bản sửa chờ Owner review trực quan/thiết bị thật. Không mở task gameplay tiếp theo, Backend/DB/Auth/payment. Không triển khai GitHub Pages trong task sửa UI này; cấu hình base /upmart/ có sẵn ở commit a8140aa được giữ nguyên.

QA thực chạy: 60/60 Node tests; TypeScript/Vite build pass; 6/6 viewport kéo thả/HUD, 4/4 bán hàng/ngồi/thu tiền/reload, 2/2 HTML offline; 37/37 ART_LOCK. Đây là Chrome headless/touch mô phỏng, chưa phải kiểm thử điện thoại thật.

---

# GitHub publication — 21/12/2026
Frontend v0.31 source is published on main at https://github.com/KhoaPham-PD/upmart (source import commit 13aede233a8bc09faf00108d812fdc8c5c026dea). This workspace main tracks origin/main; previous local history is retained at local/pre-github-main-v031 and master. Original checkpoint ZIPs remain local and ignored by Git. No runtime, art/economy/save or review-gate changes. Install/build/dev from frontend/ as documented in README. CHECKPOINT_MANIFEST.json now verifies the Git-tracked source snapshot; original full checkpoint manifests remain in the retained ZIPs and earlier Git history. GITHUB_PUBLISH_MANIFEST.json lists the published inventory and exclusions. Stop for Owner frontend review; no next task/deployment.

---

# Cập nhật 18/12/2026 — v0.31 / TASK-007K integration
Owner đã duyệt hình ảnh TASK-007K ngày 18/12/2026; đã ghép 14 sprite vật dụng + 5 sản phẩm vào frontend v0.30.1 hiện tại bằng merge hiển thị thủ công, không áp patch/ghi đè mã v0.29. Placeholder SKU đã thay bằng art; floor đúng ground layer; ảnh shop/build/menu/kho/Cash/order và giao ly đồng bộ. Renderer gốc cart r0/stool, NPC/walk, TASK-007H, kéo thả/khung ảnh, audio, core/economy/save/API và 37 ART_LOCK giữ nguyên. 59/59 Node tests và TypeScript/Vite build pass; 56/56 chỉ số xoay ở mỗi 4 viewport, 4/4 kéo-shop, 4/4 order/seller/ghế/thu tiền/reload; offline HTML 2/2. Hình ảnh approved; tích hợp và thiết bị thực còn Owner review. Góc thiếu mặt sau dùng front/mirror theo handoff, không tạo ảnh mới. Xem tasks/TASK-007K-GAME-ASSET-INTEGRATION.md, qa/frontend_v031/QA_SUMMARY.md. Playable: demo/react_v031/CA_PHE_NHO_FRONTEND_v0.31_PLAYABLE.html. Không đổi MVP hoặc chuyển BE/DB/Auth/Hosting/payment/next task; giữ rollback v0.30.1.

---

# Cập nhật 18/12/2026 — v0.30.1 / Owner UI revision
Theo yêu cầu Owner: thay dấu chờ của khách NPC bằng minh họa sản phẩm, tăng ảnh ly của đơn cafe đã xác nhận; chọn và kéo vật dụng trong Xây dựng, thả để xem trước rồi xác nhận lưu; ảnh item nằm gọn trong khung. Giữ core/economy/save/API và art/walk; không mở TASK-007I. 54/54 module tests, TypeScript/Vite build, 4/4 Chrome viewport mouse/touch-emulated pass; 37/37 ART_LOCK. Chưa physical-device/Owner visual acceptance. Xem tasks/TASK-007H1-ORDER-DRAG-ITEM-FRAMES.md và qa/frontend_v0301. Playable: demo/react_v0301/CA_PHE_NHO_FRONTEND_v0.30.1_PLAYABLE.html. v0.30 giữ rollback; bản mới là review candidate.

---

# Cập nhật 18/12/2026 — v0.30 / TASK-007H review candidate
TASK-007H triển khai tiếp frontend React/TS/Vite: order theo report đen/sữa và giá đã xác nhận; FIFO, người bán preparing/handoff, original NPC ngồi nhiều stool r=0 được giữ chỗ độc lập, takeaway và xử lý đổi layout. CTA nhập nguyên liệu, starter 100 giữ nguyên; không còn gọi grant 500.000 tự động cho save mới, không sửa save đã boost. Giữ 37 ART_LOCK, core/walk gốc, bỏ bóng v0.29.2, economy/save schema/API. Facial smile mới và pose ngồi cho identity/ghế khác chưa có; không tự tạo art mới. Candidate In Review, chưa release/physical-device approval. Xem tasks/TASK-007H-CUSTOMER-ORDER-SALES.md và qa/frontend_v030. Không TASK-007I hoặc BE/DB/Auth/hosting/payment.

---

# Cập nhật 17/12/2026 — v0.29 / TASK-007F.6 Retailer Scale & Audio
Owner yêu cầu thu nhỏ bà chủ, bỏ animation nhận/đếm tiền, khi mua chỉ cười → đưa hàng → nói “Cảm ơn quý khách!”, bổ sung audio game. Keeper x=41%, y=62.3% giữ nguyên, width 28%→21% (giảm 25% tương đối), identity/nền giữ nguyên; bỏ pay/count và thanks vẫy tay khỏi runtime hiện hành. Mua thành công mới chạy smile/handoff/thanks/idle; hủy không chạy voice. Audio môi trường công viên và trong tiệm, tap, giao hàng, tiếng ly bán được, thu tiền; lời cảm ơn tiếng Việt bằng giọng cục bộ thiết bị nếu có, asset tổng hợp offline dự phòng. Default bật sau thao tác đầu tiên; nút mute cả hai cảnh, lưu riêng preference, dừng khi ẩn tab. Không đổi luật, giá, save game, API, map, NPC, 37 ART_LOCK, phạm vi MVP. Stage 5 FE In Review, chưa chuyển BE/DB/Auth/Hosting/QA-Security tổng thể. Xem tasks/TASK-007F6-RETAILER-SCALE-AUDIO.md, docs/technical/FRONTEND_RETAILER_AUDIO_v0.29.md, qa/frontend_v029. Playable: demo/react_v029/CA_PHE_NHO_FRONTEND_v0.29_PLAYABLE.html. Giọng tổng hợp cần review chất lượng trên thiết bị thực; nội dung dưới là lịch sử.

QA: 42/42 module checks; 4/4 Chromium emulated viewport regression incl. decoded audio & mute/reload; 37/37 original art hashes. Production build/standalone pass. Physical sound and Owner review pending.

---

# Cập nhật 17/12/2026 — v0.28 / TASK-007F.5 Frontal Retail Shop & Terrain
Owner yêu cầu cửa hàng nhìn trực diện, bà chủ có animation khi mua/thanh toán, bỏ hẳn hình số 4 dãy 1 (chắp tay), bỏ bàn ghế và ống đũa bàn ăn trước quầy vì là tiệm tạp hóa. Đã dựng nền bán lẻ với sàn trống, chủ tiệm tách layer 7 pose (idle/blink/wave/pay/count/handoff/thanks); chọn hàng gật nhẹ CSS từ idle, không chắp tay. Receipt khi gateway buyItem thành công mới kích hoạt chuỗi giao dịch; cancel không chạy pay. Địa hình map thay crop blur bằng cỏ kết cấu rõ, đường lát, 6 ô nền công cộng trang trí và cây/ghế/hoa ở vùng ngoài. Chỉ plot 8×8 ban đầu có thể xây; chưa mua/mở rộng đất, không đổi economy/catalog/game commands/save key. Giữ 37 ART_LOCK và NPC/walk v0.18.3. Stage 5 FE candidate In Review; chưa làm BE/DB/Auth/hosting/Gold/payment/P1 hay QA/security tổng thể. Xem tasks/TASK-007F5-FRONTAL-SHOP-TERRAIN.md, docs/technical/FRONTEND_SHOP_MOTION_TERRAIN_v0.28.md, qa/frontend_v028. Playable: demo/react_v028/CA_PHE_NHO_FRONTEND_v0.28_PLAYABLE.html. Nội dung dưới là lịch sử.

QA: 37/37 module checks; 4/4 Chromium emulated viewport regression; 37/37 art hashes. Production build/standalone pass. Owner visual + physical-device review pending.

---

# Cập nhật 17/12/2026 — v0.27 / TASK-007F.4 Indoor Shop & Player Cafe Traffic
Owner yêu cầu bỏ tiệm vật dụng trong map, Mua sắm vào cảnh nội thất full màn hình (kệ hàng, bà chủ sau quầy), danh sách giá/số lượng/mua bên phải desktop, Rời cửa hàng góc trái. Mobile bảng dưới. 9 quán NPC còn lại, player ưu tiên đông khách: 6 desktop/5 mobile target khi có stock/token, FIFO đến quầy/chờ/nhận/rời; 1 khách mỗi public stall. Chỉ token sale confirmed có sản phẩm, không tăng tiền/giá/demand; auto demo 25 giây/giờ mặc định bật khi có stock và tab hiện, có thể tắt. buyItem mua số lượng vào unplaced layout, kiểm tra unlock/limit/afford và atomic, Xây dựng đặt không trừ lại, upgrade sở hữu như place+stash. v2 save key cũ giữ nguyên cùng origin. Nội thất mới static art candidate; giữ nguyên NPC gốc/walk v0.18.3 + 37 ART_LOCK, không đổi scope hay cung tiền. Stage 5 FE review pending, không BE/DB/Auth/hosting/payment/P1. Xem tasks/TASK-007F4-INDOOR-SHOP-PLAYER-TRAFFIC.md, docs/technical/FRONTEND_INDOOR_SHOP_TRAFFIC_v0.27.md, qa/frontend_v027.
QA v0.27: 34/34 module tests; 4/4 Chromium emulated viewport full-screen store, quantity selection/cancel/purchase, free placement, queue/order/receive, harvest, save reload; default auto demo browser smoke confirmed revenue 58 after 25s and receiving NPC, 37/37 original ART_LOCK hashes. Production build passes (inline HTML 8.6MB bundle warning). Chưa physical device/Owner release review.
 
---

# Cập nhật 17/12/2026 — v0.26 / TASK-007F.3 Explore, Service, Harvest & Shop
Owner yêu cầu bản đồ kéo khám phá, thêm NPC/quán, bóng chân, tương tác mua–chờ–nhận, thu tiền bằng marker Cash và Tiệm Vật Dụng. Stage 5 FE candidate React+TS+Vite: 10 public stalls (gồm tiệm vật dụng), 41 desktop/35 mobile actor toàn map, visible thay đổi; 13 NPC identity v0.25 + NPC gốc, không đổi ART_LOCK/walk v0.18.3. Map giữ đất riêng 8×8, camera pan/touch/Home. Public ambient service visual; quán người chơi chỉ phát animation đại diện sale đã xác nhận. Local demo v2: doanh thu chờ thu, tap chuyển vào ví đúng một lần, animation tiền giấy lên HUD; không tạo tiền mới/đổi giá, timing spendability cần Owner review. Shop map asset + catalog/item detail + placement dùng SKU hiện có. Giờ demo +1/+24, auto 25s/giờ opt-in mặc định tắt; chưa real 24/24. Giữ D-001–018, E01–08, U/V, trừ bổ sung trải nghiệm cash possession đang thử nghiệm theo yêu cầu mới (không sửa decision cũ). Không BE/DB/Auth/hosting/P1/Gold/payment, không chi phí. Chưa duyệt bản v0.26. Xem tasks/TASK-007F3-EXPLORE-SERVICE-HARVEST-SHOP.md, docs/technical/FRONTEND_EXPLORE_HARVEST_v0.26.md, qa/frontend_v026. FE regression v0.26: 30/30 module tests; 4/4 Chromium viewport full-screen, drag/swipe, home, stock, sale/pending, five cash flight elements, collect, store category and purchase, save reload; 37/37 locked file hashes. Emulated viewport only, not physical devices. Production build passes; bundle size warning (~8.2 MB single-file HTML). Dưới đây là lịch sử.

---

# Cập nhật 17/12/2026 — v0.25 / TASK-007F.2 Full-screen World & NPC
Owner xác nhận desktop 18–20 NPC, mobile 14–16, yêu cầu thực hiện ở đây không dùng Codex. TASK-007F.2: React+TS+Vite production build thành công (package-lock), HTML playable offline + dist, canvas toàn viewport, HUD overlays desktop/mobile, 4 hàng quán NPC bánh mì/nước mía/trái cây/hoa, 13 identity mới (8 người qua đường + 5 chủ quán, 8 rear view), 19 desktop/15 mobile, tuyến đi riêng + animation thử nghiệm; NPC gốc và core/motion v0.18.3, 37 ART_LOCK, D/E/U/V, Cash, economy, gateway và save schema giữ nguyên. New art review candidate, chưa duyệt final. 23/23 module tests, 4/4 browser viewport/interaction tests (19/15, full viewport, 5 panels, buy/settle/move/reload) + HTTP dist/reduced-motion smoke pass; headless not physical device; evidence qa/frontend_v025. Build-time adapter xử lý UMD browser branch, không sửa file gốc. Existing rotated cart/additional SKU world art calibration vẫn pending. Không có backend/auth/DB/server/deploy hay chi phí hạ tầng; QA & Security tổng thể vẫn sau FE/BE/DB/Auth/Hosting. Không P1/Gold/payment. Xem tasks/TASK-007F2-WORLD-NPC-UX-CHANGE.md và docs/technical/FRONTEND_WORLD_NPC_v0.25.md. Phiên bản dưới chỉ là lịch sử.
 
---

# Cập nhật 17/12/2026 — v0.24 / TASK-007F.1 Frontend Foundation
Owner xác nhận duyệt Giai đoạn 4 và yêu cầu bắt đầu Stage 5 Frontend, đảm bảo tránh viết lại khi có BE. Đóng review visual art v0.23; ART_VISUAL_APPROVAL_v0.24.json lưu source/hash, technical export/scale/rotation/layer/contact/rights còn pending trong FE integration. Baseline art/motion v0.18.3 và v0.20 standalone exact bytes, ART_LOCK 37 cũ nguyên, D/E/U/V và luật/phạm vi nguyên. Agent 05 FE đang thực hiện TASK-007F.1: frontend/ React+TS+Vite source, 5 P0 panels, Canvas lifecycle extract, 14 catalog thumbnails visual approved, original core+motion exact, typed GameGateway + LocalGateway + confirmed-only session store + online durable pending journal seam (no online adapter). 16/16 module checks pass; npm build blocked tsc missing, dependencies/lock/browser chưa có, chưa demo React chạy được, world art còn placeholder. Next dependencies/build + calibrated art integration + review FE. Backend/DB/Auth/Server/hosting không triển khai, không phát sinh phí; QA & Security tổng thể cuối; P1/Gold/payment chưa mở. Xem docs/technical/FRONTEND_FOUNDATION_v0.24.md và tasks/TASK-007F1-FRONTEND-FOUNDATION-v0.24.md. Các trạng thái bên dưới là lịch sử.

---

# Cập nhật 17/12/2026 — v0.23 / Stage 4 review, Stage 5 Frontend-first
Owner yêu cầu hoàn thiện Giai đoạn 4 trước; Giai đoạn 5 ưu tiên FE demo GitHub/Vercel, tiếp theo BE/DB/Auth/Hosting đề xuất tiết kiệm đủ dùng, **QA & Security tổng thể sau khi các phần trên hoàn thành**. Stage 4: 9 mẫu art mới tách sprite + 3 đề xuất reuse asset công viên, gallery 14/14 SKU build, 23 thẻ; A01–A04 chờ review Owner, pivot/scale/direction/occlusion/rights chưa đóng. Giữ nguyên NPC gốc và walk v0.18.3, baseline v0.18.3, candidate v0.20 exact bytes, art locks, mọi quyết định D/E/U/V và luật. Không tự promote nguồn mới. Demo static preview byte-identical v0.20 tại demo/stage5_preview/index.html (chưa React, chưa deploy). Stage 5 đề xuất React/TS/Vite + Canvas/core giữ lại, sau FE mới hạ tầng: Node/Render + Supabase Postgres/Auth, $0 sandbox, $7 controlled staging, $32 base pilot nếu solo Hobby eligible; +$25 nếu Render Pro workspace cần; chưa duyệt/chọn/mua. Không mở P1, Gold, payment. Agent 04/03 đang phụ trách art; Agent 05 kế tiếp; 06 BE; 07 QA cuối. Xem docs/art/STAGE4_ASSET_REVIEW_v0.23.md, docs/technical/STAGE5_FRONTEND_FIRST_v0.23.md, tasks/TASK-005C-STAGE4-COMPLETION-v0.23.md, tasks/TASK-007F-FRONTEND-FIRST-BRIEF-v0.23.md. Mọi status phía dưới là lịch sử.

---

# AGENTS — quy tắc làm việc chung của Cà Phê Nhỏ
Human Owner là người quyết định cuối. Các Agent là mô tả vai trò, có thể làm trên nhiều nền tảng; không tuyên bố chúng chạy độc lập hay đồng bộ khi chưa tích hợp.
## Bắt đầu mỗi phiên
Đọc GAME_PROJECT_CONTEXT.md → SESSION_HANDOFF.md → docs/DECISIONS.md + ART_LOCK.md → docs/PROJECT_STATUS.md → task active → spec liên quan. Kiểm tra baseline đã duyệt v0.18.3 và candidate review v0.20 và Owner report + online design draft v0.21, technical validation v0.22 và 007A brief nếu dùng checkpoint này; v0.18.1 rollback. Không cần lặp lại lịch sử, không hỏi lại quyết định được duyệt.
## Quy tắc bất biến
1. D-001–018, E01–08 trial, U01–08, V01/V03/V07–V10 và các review đã duyệt không tự thay. Không mở rộng MVP/đổi giá, economy, luật, deadline, animation, UX, UI, art, layout, tỷ lệ, màu sắc, asset đã duyệt hay stack production ngoài task. Nếu phải sửa theo yêu cầu rõ, chỉ đúng phần yêu cầu, ghi diff.
2. ART_LOCK.md + ART_LOCK.json là baseline; không sinh hình nhân vật khác, re-render/recolor, scale/replace approved art mà không có Owner review. Cải thiện animation không đồng nghĩa được quyền đổi identity. Proxy lịch sử không dùng runtime.
3. Chỉ làm task được giao; non-goals và gate rõ. Nếu thiếu thông tin có thể gây thay đổi quyết định, xin Owner; không giả định đã duyệt vì user nói “tiếp tục” cho phần khác.
4. Code: không refactor/thêm thư viện/đổi schema/triển khai/ngầm đổi assets nếu không cần. Preserve save schema/compatibility; test server authority, atomic, idempotency, ownership, no negative balance; không secret hoặc dữ liệu cá nhân vào repo.
5. Bằng chứng: tách đề xuất, thử nghiệm, approved design, QA automation, QA actual, release. Không giả kết quả test, môi trường, agent, file, repo hoặc deploy. Report limitation và vấn đề mở.
6. Quản lý đa Agent: Director xác định brief và phân quyền file. Nếu có các Agent độc lập, mỗi vùng file một người sửa, không sửa song song chung schema, leader review merge. Nếu không gọi Agent độc lập, dùng vai trò trong phiên và báo rõ. Git/sync chỉ khi thực tế có repo đã kết nối.
7. Handoff sau task: kết quả/diff/QA/pending/owner decision; update context, status, roadmap, CHANGELOG, decisions/ART_LOCK nếu có duyệt, SESSION_HANDOFF, manifest. Tạo checkpoint mới và retain rollback; không overwrite snapshot. Chuyển task triển khai chỉ khi đủ gate theo yêu cầu Owner; 006C.3 chuẩn bị thiết kế song song được phép trong scope 006C, không mở P1.
## Role registry
| Agent | Trách nhiệm / deliverable |
|---|---|
| 01 Director/Producer | Vision, scope, brief, roadmap, review/gate; change control |
| 02 Game Designer | GDD, core loop, gameplay system, acceptance; phối hợp Economy; không tự đổi luật |
| 03 UX/UI | IA, flow, states, HUD, design system, accessibility/responsive, handoff |
| 04 Art & Content | Style lock, asset spec/manifest, simple animation, review board; không thay nhân vật |
| 05 Frontend | Runtime/render/input/client state, responsive, build/DOM regression |
| 06 Backend | Authority/transactions/API/auth/storage, data integrity, tests; local lab trước |
| 07 QA & Security | Test/repro/QA gate/edge cases, exploit review; không tự chứng nhận release |
| 08 Economy & LiveOps | Mô phỏng, sink/source, fairness, retention/telemetry, playtest; không đổi release values |
Xem docs/agents/AGENT_*.md. Các tài liệu role cũ có status lịch sử; AGENTS + SESSION_HANDOFF ưu tiên hiện hành.
## Task template
ID | Owner/Agent | Mục tiêu | In scope | Non-goals | Inputs/decisions | File ownership | Acceptance criteria | QA | Risks | Review gate | Handoff.
