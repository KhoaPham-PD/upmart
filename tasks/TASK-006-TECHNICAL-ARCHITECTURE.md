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

# TASK-006A — Technical Architecture & First Playable Slice
16/12/2026 · v0.17 · In Review, prototype, không phải release. Owner đồng ý tiếp tục sau 005B.3; phê duyệt tiến hành không đồng nghĩa art production gate.
 
## Kết quả
- Web-first candidate: Canvas 2D + HTML/CSS/JS, dùng sprite isometric 2:1 từ manifest v0.15.1 (ghế 120/145%, đèn LED đã duyệt). Core JavaScript dùng chung browser/server.
- HTML standalone self-contained, mở file không cần server; localStorage nếu khả dụng; công cụ kiểm thử giờ giả lập +1h/+24h/reset, không phải game rule. Không claim offline 24/24 thật cho standalone. 
- Node 24.24.0 + SQLite local backend (loopback): clock server, advance elapsed hours, persistent state, transaction, requestId replay/reject, expectedVersion, append-only event ledger. Không auth, multiuser, cloud or real payments. 
- P0 first slice: starter, hai món, kho mua/bỏ, recovery, price pending, report, preview placement & rotation, path validation, stash/place, finite catalog + upgrade rules. Art chưa có dùng ô mẫu tạm; chỉ cart A có art pilot đúng góc, cart xoay mô tả bằng footprint/mẫu tạm. NPC walk DR, idle các hướng khác, receive/carry/seat pose pilot nếu sale confirmed. Không dùng proxy 005B.3 làm art final.
- 27 domain/server/HTTP + 11 standalone mock UI = 38/38 pass. Browser binary vắng, chưa kiểm pixel/touch/device, performance và accessibility. Không tuyên bố P0 full acceptance.
 
## Review
T01 candidate stack; T02 prototype core loop; T03 local server contract; T04 art/render limitations & next steps. Không thay D-001–018, E01–08, U01–08. 
Next TASK-006B: browser/device render QA, authoritative tick equivalence với simulation, first-session playtest, reconnect/pending draft improvements, production art contact/rotation; tham số architecture candidate chưa chốt. TASK-005C bulk vẫn blocked. TASK-007 production coding chưa mở.
