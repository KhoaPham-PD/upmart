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

# Cập nhật 18/12/2026 — v0.30 / TASK-007H Customer, Seller & Sales
Frontend candidate In Review: nhập kho bằng CTA; auto demo 25s/giờ giữ nguyên; order đen/sữa + số lượng/giá từ report đã xác nhận; FIFO, seller preparing/handoff, nhiều ghế nhựa giữ chỗ độc lập và takeaway; cất/di chuyển ghế giải phóng chỗ và replan lối ra. Không đổi core/economy, save key/schema, ART_LOCK, sprite/walk, HUD hoặc mở BE/DB/Auth/hosting/payment. Giữ bỏ bóng v0.29.2. Không còn tự áp dụng grant 500.000 cho save mới; số dư save đã chỉnh được giữ nguyên. 51/51 module tests và TypeScript/Vite build pass; bốn viewport đã hoàn tất các gameplay assertions; full runner có lỗi resource 404 cuối lượt. Final smoke sau sửa pass 4/4, 0 lỗi console/page/HTTP; chi tiết qa/frontend_v030/QA_SUMMARY.md. Chưa physical device/Owner approval. Pose ngồi chỉ dùng cho original NPC trên stool r=0; identity/ghế thiếu pose tương thích mua mang đi. Facial smile riêng chưa có asset; không tự tạo mặt mới. Reduced motion giữ chính sách cảnh tĩnh hiện có. Xem tasks/TASK-007H-CUSTOMER-ORDER-SALES.md và qa/frontend_v030/IMPLEMENTATION_NOTES.md. Playable mới: demo/react_v030/CA_PHE_NHO_FRONTEND_v0.30_PLAYABLE.html. Dừng Owner review, không TASK-007I.

---

# Cập nhật 17/12/2026 — v0.29.3 / Ví demo local 500.000
Theo yêu cầu Owner, đặt ví demo dev local lên 500.000 một lần khi tải trang. Giữ tiền chờ thu và tiến trình; không đổi vốn starter/economy. Chỉ Vite DEV, production loại bỏ override. Backup save gốc lưu riêng trong localStorage. 43/43 tests và TypeScript/Vite build pass; chưa quan sát trực tiếp trình duyệt Owner. Xem tasks/TASK-007F9-OWNER-DEV-CASH.md. Không có standalone mới; v0.29.2 giữ nguyên. Reload dev local để áp dụng.

---

# Cập nhật 17/12/2026 — v0.29.2 / Bỏ bóng NPC và vật thể
Owner yêu cầu bỏ đổ bóng NPC và các vật trong môi trường. Đã xóa toàn bộ bóng do world renderer vẽ; giữ nguyên asset gốc (kể cả shading có sẵn trong ảnh), animation, UI, economy/save/API. 42/42 module tests và TypeScript/Vite build pass; visual browser/device chờ review. Xem tasks/TASK-007F8-REMOVE-WORLD-SHADOWS.md. Playable: demo/react_v0292/CA_PHE_NHO_NO_SHADOW_v0.29.2.html. Retain v0.29/v0.29.1 playables và rollback; chưa mở BE/DB/Auth/hosting/payment.

---

# Cập nhật 17/12/2026 — v0.29.1 / NPC shadow review
Theo yêu cầu Owner, chỉ chỉnh bóng NPC: bóng lan mềm về phía dưới phải, tiếp xúc chân gọn và đậm hơn; giữ nguyên sprite, tỷ lệ, animation, gameplay/economy/save/API. Candidate In Review, chưa duyệt visual. 42/42 module checks và TypeScript/Vite build pass; browser/device visual và performance chưa xác nhận. Xem tasks/TASK-007F7-NPC-SHADOW.md, qa/frontend_shadow_v0291/QA_SUMMARY.md. Playable mới: demo/react_v0291/CA_PHE_NHO_SHADOW_REVIEW_v0.29.1.html. Giữ v0.29 rollback; không mở BE/DB/Auth/hosting/payment. Tiếp theo: review bóng khi NPC đi trên cỏ/đường ở desktop/mobile.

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

# Session Handoff — v0.18.1
## Điểm dừng chính xác
- Chủ dự án yêu cầu trả lại hình ảnh NPC cũ sau khi v0.18 proxy khác mẫu đã duyệt. Đã khôi phục đúng atlas/sprites v0.17 và giữ v0.18 park, UI, core/server/controller. Yêu cầu mới nhất: đóng gói ngữ cảnh để không mất khi đổi hội thoại. Không yêu cầu task mới.
- TASK-006B In Review; chờ Owner review bản hiện hành. Không suy diễn từ yêu cầu đóng gói là duyệt M01–M04 hoặc 006C.
- Active build: design/CA_PHE_NHO_PLAYABLE_v0.18.1.html. Mở trực tiếp browser offline; nhập hàng trong Kho, +1h (lab) để test sale, xem report và NPC; demo localStorage chỉ trong origin, không đảm bảo chuyển save từ file URL khác. Không dùng +1h như cơ chế phát hành.
- Source prototype/v0181/*.js, index.template.html, bundle.py; assets active như ART_LOCK.md; v017/v018 chỉ lịch sử đối chiếu. Không thay đổi các file đã khóa để tạo checkpoint.
- Tiếp cận motion: 4 frame DR từ original atlas, 3 hướng dùng idle, carry static, seated hipSeat; vì vậy lướt chân có thể vẫn còn. Ưu tiên identity hơn sửa motion bằng proxy. Art production mới phải đúng mẫu, gửi review trước tích hợp.
## Restore checklist
1. Verify `python qa/verify_checkpoint.py`. Manifest hash để phát hiện thiếu/đổi byte; no signature/authenticity claim. Check active file, ART_LOCK và map.
2. Đọc GAME_PROJECT_CONTEXT, AGENTS, ART_LOCK, DECISIONS, PROJECT_STATUS, ROADMAP và task 006B. Chỉ đọc spec liên quan, không đọc tất cả history; giải quyết xung đột theo nguồn ưu tiên.
3. Rà soát docs/technical/NPC_ART_RESTORE_v0.18.1.md. Báo lại current version, điểm dừng, chưa release; không cần hỏi lại D/E/U.
4. Nếu Owner yêu cầu test/sửa, chạy từ root: Node 24 (node:sqlite), Python 3, Pillow để build. HTML offline không cần dependencies.
   - `node qa/prototype_v0181/check_ui.js` — 15/15 (DOM/canvas mock).
   - `node qa/prototype_v0181/check.js` — 27/27 (domain/SQLite/local HTTP).
   - `python qa/prototype_v0181/check_economy_parity.py` — 92/92 (fixtures).
   - `python prototype/v0181/bundle.py` — rebuild active bundle, Pillow cần cài; không tuỳ tiện sửa những file bị lock. Để so byte, build trong thư mục copy; Pillow version khác có thể ảnh hưởng icon encode.
   - `node prototype/v0181/server.js` — local localhost port 8080; dùng database lab mới, không upload SQLite cá nhân.
5. Browser/device thật, accessibility, FPS, visual foot/seat/carry/turn/occlusion và playtest người thật là pending. Không gọi các fixture là physical QA. Giữ art lock, source unchanged cho tới Owner Review.
6. Nếu được tiếp tục: chỉ làm một task được giao; đưa phương án animation giữ nguyên hình nếu cần, không tự thiết kế hình mới. Ghi lại files changed, test actual, limitation, gate, requirement approval. Update checkpoint version mới, không ghi đè snapshot này.
## Rủi ro/giới hạn cần nhớ
- Chưa có repo GitHub sync xác nhận, autonomous agents, auth/public server/hub/visits/P1, payment/Gold, production art pipeline hoặc license thương mại.
- Cân bằng dài hạn và retention chưa có người chơi thật; docs/PLAYTEST_BACKLOG.md.
- 153/153 checks v0.18 là lịch sử rig proxy đã bị loại khỏi active; 134 active checks là automation chỉ, không release.
