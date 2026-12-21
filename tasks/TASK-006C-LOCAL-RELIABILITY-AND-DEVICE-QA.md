# Cập nhật 17/12/2026 — v0.22 / TASK-006C technical completion
Owner nói “đã sử dụng trên điện thoại, đã đạt” và yêu cầu hoàn thành TASK-006C chủ động. Ghi nhận **mobile Owner review pass tổng quan** (không có JSON/time/viewport riêng), desktop Owner v0.20 12/12 manual positive. TASK-006C.4 thực thi 178/178 regression v0.20 + 13/13 real loopback HTTP/SQLite tests P01–P13 = **191 automated groups/fixtures pass**, concurrent 30 requests một winner, 30 replay một debit, 90d settlement, fault rollback và backup/restore, smoke 500 reads +20 mutations; single plot không auth, không benchmark multiuser. Browser engine local vẫn thiếu, không bịa E2E. Technical deliverables 006C complete; **P0 release gate chưa đủ**: browser/server real, detailed contact/accessibility/5-min, production asset/rights, independent PT01–07 và Owner release approval. Giữ nguyên baseline art/walk v0.18.3 và candidate gameplay v0.20 exact bytes. Stack đề xuất Canvas/Node, PostgreSQL+managed identity (Supabase), Render Singapore candidate; chi phí pilot từ 32 USD/tháng theo giá tham khảo, budget 42–62 dự phòng, chưa mua/chốt/deploy. 007A account/ownership isolated lab brief đã soạn, implementation chỉ khi gate/Owner authorization; không mở P1, Gold/payment, 005C hoặc public hosting. D/E/U/V và ART_LOCK nguyên. Xem docs/technical/P0_FINAL_VALIDATION_v0.22.md, STACK_AND_COST_v0.22.md, qa/final_v022, tasks/TASK-006C4-P0-FINAL-VALIDATION.md, tasks/TASK-007A-ACCOUNT-OWNERSHIP-BRIEF.md. Nội dung dưới là lịch sử.

---

# Cập nhật 17/12/2026 — checkpoint v0.21 / Owner QA và chuẩn bị kiến trúc online
**v0.21 là tài liệu/checkpoint, không có game runtime mới.** Owner cung cấp `CA_PHE_NHO_DEVICE_QA_v0.20_report.json` (raw evidence trong qa/owner_evidence/). Report: viewport 1680×938 CSS px, DPR 2; không tràn ngang, 7 target đo đạt ≥44 px; 900 RAF intervals/15s ~60 callback/s, p95 17.6 ms, 0 >33.33ms; Owner đánh dấu C01–C12 12/12 pass, notes rỗng. Phản hồi desktop-class tích cực, không xác nhận riêng mobile touch, backend browser/server, screen reader, 5 phút, M01–M04 contact subcases hay PT01–07; report standalone không chứng minh C10 server, C12 người mới độc lập. 178 automation v0.20 là chứng cứ từ phiên trước, không cộng manual. TASK-006C.2 **In Review / partial Owner evidence**; không còn chỉ source evidence nhưng gate P0 chưa đóng. Baseline v0.18.3 art/walk đã duyệt; v0.20 candidate giữ nguyên exact bytes; v0.18.1 rollback. TASK-006C.3 **draft delivered / In Review**: thiết kế chuẩn bị account, ownership, authoritative API, schema/replay, Shared Hub/visit read-only, security/privacy/backup, 20 future tests (NOT_RUN), phase gates. Không chốt provider/stack, không triển khai online/005C/P1/payment/deploy. D/E/U/V và ART_LOCK giữ nguyên. Xem docs/technical/OWNER_DEVICE_REVIEW_v0.21.md, ONLINE_ARCHITECTURE_PREP_v0.21.md, tasks/TASK-006C3-ONLINE-READINESS-DESIGN.md. Các trạng thái lịch sử bên dưới không ghi đè cập nhật này.

---

# Cập nhật 17/12/2026 — v0.20 review / TASK-006C.2 (source-level readiness)
Owner yêu cầu tiếp tục task; không suy diễn duyệt riêng v0.19 hay release. Baseline hình/animation v0.18.3 đã duyệt, v0.19/v0.20 là candidate, v0.18.1 rollback. v0.20: cache validation ghost xây dựng, dừng render khi tab ẩn, giảm chuyển động on-demand, mapping tap letterbox, modal/focus/ARIA và CSS guard responsive nhỏ. ART payload/core/server/motion/npc_gait/articulated_walk đúng byte v0.19; 12 frame scene CPU khớp pixel, không đổi art/gameplay/D/E/U/V. 178 nhóm/fixture auto pass (160 regression + 12 render lifecycle + 6 diagnostic); 384 mapping cases và 32 pose là subcases. CPU workload 120 frame: preview 120→0 sau warm cache. Browser local thiếu executable, cloud browser chặn file URL; 0 viewport thật, chưa touch/FPS thực/contact/playtest. Candidate clean design/CA_PHE_NHO_PLAYABLE_v0.20_REVIEW.html và QA-only design/CA_PHE_NHO_DEVICE_QA_v0.20.html với save riêng, đo viewport/RAF + checklist C01–C12, export JSON cục bộ. Source prototype/v020, QA qa/prototype_v020. TASK-006C.2 **In Review / device evidence blocked**, không đóng gate, 005C/P1/payment/deploy chưa mở. Xem docs/technical/DEVICE_READINESS_v0.20.md; cần Owner chạy QA file và gửi báo cáo. Nội dung dưới lịch sử.

---

# TASK-006C — Readiness: local reliability, real browser and device QA
Status: 006C.1 bounded hardening completed for review; full 006C remains gated by device/contact and Owner review.
Owner approves v0.18.3 walk; art and approved gameplay frozen. Report local transactions/first-session tests, no new asset production or deployed service. Agent roles in session: Director, Frontend, Backend, QA (not separate running agents).

## Scope
006C.1: invalid command validation, consistent server state updates, pending/retry-safe local transactions, automated regression, prepare browser script and device checklist. Delivered v0.19 review.
006C.2 (pending): actual browser viewport tests, real mobile/desktop, contact/occlusion, accessibility/performance, capture first-session playtest; separately plan auth and deployment (no production deployment).
Non-goals: changes to D/E/U/V, Cash/Gold, art identity, scope, prices, retention/rebalance, public multiplayer/auth/payment or bulk 005C. Single plot local lab only.

## Acceptance
- Approved ART payload and runtime motion exact; domain rules unchanged; all local QA pass.
- Invalid requests cannot alter cash/stock/layout; pending retries not duplicated, stale GET not applied; ledger persists across restart.
- Desktop and mobile browser/emulation + actual device checklist executed and evidence recorded; physical contact and M01–M04 remaining review; not satisfied currently.
- Owner reviews v0.19 and decides further work; no release claim.
See docs/technical/LOCAL_RELIABILITY_v0.19.md and FIRST_SESSION_DEVICE_QA_v0.19.md.
