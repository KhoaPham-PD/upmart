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

# v0.25 — Fullscreen & lively world review (17/12/2026)
- Fullscreen responsive camera and floating HUD/panels; 19 desktop, 15 mobile, four stalls, 13 new NPC candidate identities plus locked original.
- New ambient system (visual only), calibrated experimental walk / simple gestures; unchanged P0 core, motion, currency, gameplay, gateway and locked art.
- React build and standalone HTML, package-lock and browser UMD compatibility fix; unit and browser dev evidence in qa/frontend_v025. New art and actual devices pending Owner review.
- FE-01/02, PROC-03; no deploy or backend.
 
# v0.24 — Stage 5 frontend foundation (17/12/2026)
- Owner visual art approval and FE-first start; separate art visual approval manifest.
- React/TS/Vite source, components for five P0 screens, reused Canvas renderer and exact core/art/motion, catalog thumbs.
- Gateway/local persistence and confirmed-only store, 16 module checks pass. Build blocked: tsc missing; no compiled React demo or deployment.
- Original baseline/runtime/locks and all scope/economy decisions preserved.

# v0.23 — Stage 4 visual review & Frontend-first sequencing (17/12/2026)
- Added 9 generated candidate art PNGs, 3 reuse proposals, 23-entry manifest + offline gallery, all 14 build SKU designs.
- Added static v0.20 preview and Stage 5 brief/cost proposal; no React build/deploy.
- PROC-01 Owner sequencing; no change to approved designs, runtime, art locks or gameplay.
- Stage 4 art gate pending review and technical export; integrated QA/security last.

# Changelog tóm tắt (version game/document)
| Phiên bản | Nội dung |
|---|---|
| v0.1–0.2 | GDD/MVP, D-001–018 quyết định |
| v0.3–0.5 | E01–08 thử nghiệm, 90-day simulation, economy specs/catalog/build/recovery/UX handoff |
| v0.6 | UX foundation U01–08 |
| v0.7–0.8 | Vietnamese Street Life + Stylized 3D Cartoon direction, design system |
| v0.9–0.9.1 | UI Kit, simple animation, Cash/Gold V10 |
| v0.10–0.12 | Desktop/Mobile, functional screens, gallery image fix, responsive/handoff |
| v0.13–0.14.1 | Pilot art, calibration, đèn LED Việt Nam approved riêng |
| v0.15–0.16 | Atlas/anchor, ghế x1.20 và bench x1.45, technical camera proxy |
| v0.17 | TASK-006A local playable và architecture proof |
| v0.18 | Controller, park/UI polish, rig candidate (ngoại hình khác art gốc, không active sau rollback) |
| v0.18.1 | Khôi phục NPC gốc v0.17, giữ v0.18 park/UI/core/server/controller; M01–04 pending |
| v0.18.1 checkpoint | Chỉ củng cố docs, context, agent rules, art lock, handoff, integrity và gói đầy đủ; không nâng bản game hay thêm phê duyệt |
Xem docs/history/GAME_PROJECT_CONTEXT_through_v0.18.1.md và quyết định gốc cho chi tiết từng mốc.

## 17/12/2026 v0.18.2 review (không promote)
Original NPC leg motion candidate, separate save and source. Active v0.18.1, artwork lock unchanged, M01–M04 pending. Xem docs/technical/NPC_MOTION_REVIEW_v0.18.2.md.

## 17/12/2026 v0.18.3 walk review (không promote)
Bổ sung vung tay đối nhịp và gập gối 4 hướng, dùng exact atlas. Carry và các trạng thái khác giữ v0.18.2, gameplay và active v0.18.1 không đổi. Xem technical spec mới.

## 17/12/2026 — v0.19 local reliability review
Owner duyệt walk v0.18.3; baseline v0.18.3, v0.18.1 rollback. Thêm validation SKU/envelope, persistence/retry command ID trong session storage, chống GET cũ, xử lý mạng. 160 local checks/fixtures qua; browser blocked, chưa device/release.

## 17/12/2026 — v0.20 device readiness review
Ghost cache, render lifecycle, pointer mapping/ARIA/focus/CSS guard; 178 automation checks, 12 exact scene sample, 384 mapping cases; browser/device blocked. QA HTML riêng xuất report. Giữ nguyên art/motion/core/server/luật.

## 17/12/2026 — v0.21 checkpoint (docs/evidence only)
Owner v0.20 QA report imported exactly; 12/12 manual reported pass, desktop-class geometry and 15s callback measurement; 006C.2 partial evidence. 006C.3 architecture preparation delivered (design only), 20 planned tests NOT_RUN, no new code/art, P0/P1 gate open as pending.

## 17/12/2026 — v0.22 technical validation checkpoint
Owner mobile pass, regression 178/178 rerun + 13 new server integration cases; stack/cost proposal, 007A brief, no runtime changes or deployment. 006C technical deliverables complete, full release gate pending.
