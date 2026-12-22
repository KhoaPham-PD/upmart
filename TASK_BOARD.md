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

# Current — v0.31 / TASK-007K

| Hạng mục | Trạng thái | Evidence / gate |
|---|---|---|
| TASK-007K hình ảnh | Owner approved 18/12/2026 | 14 vật dụng + 5 sản phẩm, assets/task007k/OWNER_APPROVAL_2026-12-18.json |
| TASK-007K tích hợp current frontend | Implemented / Owner review pending | qa/frontend_v031, 59 tests/build pass, 4 viewport asset/interaction/service checks, offline 2/2 |
| TASK-007H + v0.30.1 UI revision | Preserved | 22 baseline files identical, current browser regression pass |
| Device/contact/true missing rear-angle review | Pending | Supplied front/mirror approximations; original NPC seating policy unchanged |
| Next tasks / backend / hosting | Not opened by this task | Stop for Owner integration review |

---

# Current revision — v0.30.1

TASK-007H.1: product illustrations, drag placement and item containment implemented / Owner review pending. 54/54 module tests, build and 4/4 emulated viewport checks pass. Previous v0.30 checkpoint retained. TASK-007I not started.

---

# Task board — 18/12/2026

| Task | State | Evidence / next gate |
|---|---|---|
| TASK-007F.6 / v0.29 audio | Implemented, Owner/device review pending | qa/frontend_v029 |
| v0.29.2 no runtime world shadows | Retained | qa/frontend_no_shadow_v0292 |
| v0.29.3 local owner wallet | Existing adjusted saves retained; automatic override removed from bootstrap in H01 | qa/frontend_dev_cash_v0293 |
| TASK-007H / v0.30 customer, seller, sales | Candidate In Review; 51/51 module + build pass; 4 viewport behavior assertions; final smoke 4/4 pass; full-run resource failure retained in QA notes | tasks/TASK-007H-CUSTOMER-ORDER-SALES.md, qa/frontend_v030 |
| TASK-007I | Not started | Stop for Owner review |

No backend, DB, auth, hosting, Gold, payment or release authorization inferred.
