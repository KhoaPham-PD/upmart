# Cập nhật 17/12/2026 — v0.19 review / TASK-006C.1
Owner xác nhận **“ok duyệt tiếp tục đi”** với HTML v0.18.3 khớp checkpoint. **Baseline playable/art/animation đã duyệt: v0.18.3** (design/CA_PHE_NHO_PLAYABLE_WALK_REVIEW_v0.18.3.html, prototype/v0183/); v0.18.1 giữ rollback. Duyệt walk, không suy diễn toàn bộ M01–M04, device, release, P0/P1, 005C. Đã thực hiện phần 006C.1 local reliability trong khi chờ kiểm thử thiết bị: sửa kiểm tra SKU/envelope, lưu command ID trước gửi, retry cùng request sau mất kết nối/reload, chống đè dữ liệu cũ. Candidate v0.19: design/CA_PHE_NHO_PLAYABLE_v0.19_REVIEW.html, prototype/v019/. ART payload và motion v0.18.3 đúng byte; D/E/U/V, economy, UI và scope giữ nguyên. QA 27/27 domain, 92/92 parity, 16/16 DOM mock, 10/10 walk (32 pose con), 15/15 local reliability = 160 nhóm/case; browser executable thiếu, 0 viewport test, chưa thiết bị thật. 006B walk approved; full gate chưa đóng. 006C.1 In Review; 006C.2 thiết bị/visual contact/performance/accessibility/first-session pending. Không mở 005C, P1, auth/payment/deploy. Xem docs/technical/LOCAL_RELIABILITY_v0.19.md, FIRST_SESSION_DEVICE_QA_v0.19.md, tasks/TASK-006C-LOCAL-RELIABILITY-AND-DEVICE-QA.md. Nội dung dưới là lịch sử, ưu tiên cập nhật ở trên.

---

# Cập nhật phiên review 17/12/2026 — TASK-006B v0.18.3
**Active v0.18.1, candidate v0.18.3; bản v0.18.2 chỉ đối chiếu.** Owner yêu cầu NPC đi tự nhiên: thêm vung nhẹ hai tay ngược nhịp chân và gập khớp gối khi nhấc chân. Đã xác minh checkpoint v0.18.2 (409 file/37 art lock); v0.18.3 dùng atlas gốc 4 hướng, không thay ngoại hình, head pixels giữ nguyên. Chỉ chỉnh walk; carry/receive/hold/idle/seated giữ nhánh motion v0.18.2, core/server/controller/ART payload không đổi. Candidate design/CA_PHE_NHO_PLAYABLE_WALK_REVIEW_v0.18.3.html, A/B design/NPC_MOTION_COMPARISON_v0.18.3.html, GIF/PNG trong design/. Source prototype/v0183/; QA qa/prototype_v0183/: 27/27 domain/server, 92/92 parity, 16/16 DOM mock, 10/10 walk QA (gồm 32 pose raster). Chưa browser/device và Owner motion approval, chưa promote; cần kiểm chứng độ tự nhiên, occlusion, foot contact. TASK-006B In Review; M01–M04 pending; 006C/005C chưa mở. Giữ nguyên D/E/U/V, scope, ART_LOCK. Xem docs/technical/NPC_WALK_REVIEW_v0.18.3.md. Nội dung phía dưới là lịch sử cho rollback, mục cập nhật này ưu tiên khi xung đột.

---

# Cập nhật phiên review 17/12/2026 — TASK-006B v0.18.2 candidate
**Active vẫn v0.18.1; không promote hoặc sửa ART_LOCK.** Owner cung cấp GAME_PROJECT_CONTEXT_CHECKPOINT và SESSION_HANDOFF v0.18.1, yêu cầu tiếp tục. Đã verify checkpoint (384 files/37 art lock), thực hiện review motion riêng bằng original atlas pixels; không tạo nhân vật mới. DR 4 frame gốc, DL/UR/UL và carry animate hai leg patches, continuous root; giữ exact ART payload, core/server, luật, Cash/Gold, HUD/park/layout, D/E/U/V. Candidate: design/CA_PHE_NHO_PLAYABLE_MOTION_REVIEW_v0.18.2.html; review A/B design/NPC_MOTION_COMPARISON_v0.18.2.html; PNG/GIF trong design/. Source prototype/v0182/, QA qa/prototype_v0182/. 10 gait + 64 raster + 16 DOM mock + 27 domain/server + 92 parity = 209 checks/comparisons/fixtures. Chưa actual browser/device (Chromium executable missing), upper-body carry direction, seam/foot/seat contact cần review; chưa M01–M04 approved, 006C/005C chưa mở. Tài liệu docs/technical/NPC_MOTION_REVIEW_v0.18.2.md. Mọi quyết định và game scope giữ nguyên. Nội dung dưới là baseline active để tiếp tục/rollback.

---

# Trạng thái hiện hành — v0.18.1 / TASK-006B NPC Art Restore
16/12/2026 | Owner yêu cầu trả lại hình ảnh nhân vật cũ. **Khôi phục chính xác sprites v0.17; không tự ý thay đổi ngoại hình NPC đã duyệt.** Bộ rig proxy v0.18 không dùng trong playable hiện hành, lưu làm lịch sử kỹ thuật. Giữ nguyên park, UI, Cash/Gold, controller, core/server, D-001–018, E01–08, U01–08 và phạm vi MVP. Bản hiện hành: design/CA_PHE_NHO_PLAYABLE_v0.18.1.html; source prototype/v0181/. QA 15/15 DOM mock, 27/27 domain/server, 92/92 parity; xác minh world atlas và metadata giống v0.17. Hạn chế: art gốc chỉ có walk DR đủ 4 frame; 3 hướng và carry còn khả năng lướt, chưa kiểm thử thiết bị. TASK-006B In Review; TASK-006C/005C chưa mở, không suy diễn phê duyệt M01–M04. Xem docs/technical/NPC_ART_RESTORE_v0.18.1.md. Nội dung bên dưới là lịch sử.

---

# TASK-006B — Motion & Gameplay Hardening
v0.18 · 16/12/2026 · In Review
Owner approved continue after reporting foot sliding. 
- Four-direction walking and carrying actual candidate bake, 80 PNG & atlas, true ground basis; deterministic distance-based controller, stop/turn, queue confirmed sale.
- Candidate richer park surround with unchanged approved cart A/LED/furniture ratio; tactile cream/green controls polish. No new rule; core unchanged.
- 153/153 checks/fixtures across 8 bake, 13 motion, 27 domain/server, 13 DOM mock, 92 Python parity; physical browser QA not run.
- Deliver design/CA_PHE_NHO_PLAYABLE_v0.18.html, NPC_GAIT_4_DIRECTIONS_v0.18.gif, NPC_GAMEPLAY_MOTION_v0.18.gif, PARK_GAMEPLAY_REVIEW_v0.18.png, docs/technical/MOTION_AND_GAMEPLAY_HARDENING_v0.18.md.
- M01–M04 owner review. TASK-005C blocked, P0/P1 not release accepted. Next TASK-006C real device and high-fidelity art integration, seat contact/turn, auth/deployment planning, playtest. See spec limitations.
