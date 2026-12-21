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

# TASK-004D.4 — Developer Handoff v0.12
16/12/2026 | Agent 03 UX/UI Designer + Agent 04 Art Designer (vai trò trong phiên)

**Owner đã duyệt visual TASK-004D.3 (GF01–GF06) dựa trên PDF review.** D.4 bàn giao đặc tả cho Technical Architect, Game Developer, Art Designer và QA. Ready with open questions cho planning/prototype/spike; **Not ready for production implementation** (asset chưa sản xuất; API/engine/auth/scene fit, kiểm thử runtime chưa chốt). Không suy diễn duyệt tổng thể thành duyệt từng DS/HF token.

## 1. Scope và nguồn
P0: S00–S09, private plot xe cà phê; P1 S10–12 account, Hub, visit read-only đã thuộc MVP 1 nhưng chưa có high-fi, cần làm riêng trước P1. Web/mobile. Không thêm ngành, đất, giao dịch người chơi, premium/Gold/Gem, quest, XP, energy, nạp tiền, auto-restock, chat. D-001–018/E01–08/U01–08 bất biến. Visual Vietnamese Street Life + Stylized 3D Cartoon Character + Isometric 2.5D fixed camera; currency label Tiền (Cash) dùng icon giấy hư cấu. 
| Nguồn | Quyền ưu tiên |
|---|---|
| docs/DECISIONS.md, MVP_SCOPE.md, GAME_DESIGN_DOCUMENT.md | Scope và quyết định Owner |
| docs/ECONOMY_SPECIFICATION.md, ITEM_CATALOG.md, BUILDING_SYSTEM.md | Luật, số, ledger, server validation; các số đang là ứng viên thử nghiệm đã thống nhất trước đó |
| docs/ux/SCREEN_INVENTORY.md, USER_FLOWS.md, UI_STATE_MATRIX.md | IA/flow/state U01–08 |
| docs/high-fidelity/MAIN_GAMEPLAY_S01.md, GAMEPLAY_FUNCTIONAL_SCREENS.md, FUNCTIONAL_VISUAL_QA.md | UI chi tiết, sửa sai lệch ảnh |
| docs/design-system/COMPONENT_LIBRARY.md, INTERACTION_STATES.md, MOTION_GUIDELINES.md | Component shared và state/copy/motion đề xuất |
| docs/handoff/RESPONSIVE_SPEC_v0.12.md | Quy cách layout đề xuất, ưu tiên hơn số đo cũ ở mức D.4 review |
| design/design-tokens.json, design/game-ui-kit.visual-tokens.json | Token nguồn; không tự đổi tên hoặc lấy màu từ pixel |
| references/MAIN_GAMEPLAY_*_CONCEPT.png, FUNCTION_*_CONCEPT.png, GAME_UI_KIT_CASH_CONCEPT.png | Concept đã duyệt; không phải asset runtime hoặc Figma |
| docs/art/ART_ASSET_GUIDELINES.md, NPC_ANIMATION_CATALOG.md, NPC_BEHAVIOR_STATE_MACHINE.md, ANIMATION_HANDOFF.md | Art pipeline/animation đơn giản |
Không có Figma, source layers, repo production, engine, API hoặc backend. Gallery HTML nhúng ảnh được giữ nguyên từ IMAGE_FIX; tất cả ảnh gốc được giữ nguyên.

## 2. Screen/component handoff — P0
| Screen / entry | Shared components | Action & expected behavior | State/failure bắt buộc |
|---|---|---|---|
| S00 load/resume | CMP-19 | grant once nếu starter, settle trước khi hiển thị S01/S07; retry cùng ID | pending, offline, stale, không số giả |
| S01 Gameplay | CMP-03/04/05/09/18 | HUD read-only; kho HUD → S04; 5 tool mở S03/S02/S04/S06/S07 | hết cà phê/hết sữa, pending, stale, reduced motion; không thao tác NPC tạo tiền |
| S02 Shop | CMP-06/07/10 | catalog; chọn item available → S03 preview, chưa trừ tiền | thiếu tiền/lock/max owned tách riêng và có lý do; filter chỉ nhóm catalog |
| S03 Build | CMP-02/12/13/11 | chọn/new/owned, snap grid, xoay 90°, xác nhận/hủy; move/stash theo spec | bounds/overlap/path; valid local vs pending; stale refresh/reconfirm, commit atomic |
| S04 Kho | CMP-08/09/10/17 | nhập số nguyên draft, tính cost/post balance/capacity, Tiếp tục S05; discard consent riêng | zero/full/thiếu cash, no negative/fraction, stockout support |
| S05 Confirm | CMP-11 | số lượng + giá + projected wallet/kho; Hủy giữ draft; submit một lần | pending/unknown/reject, refresh/reconfirm; chỉ đổi HUD khi success |
| S06 Menu | CMP-14/01/10 | 2 món, công thức, giá hiện tại, draft, cầu ước tính, xác nhận → pending server | invalid/bounds, hiệu lực giờ server tiếp theo, không auto-price |
| S07 Báo cáo | CMP-15/16/19 | chỉ đọc kỳ, số ly, doanh thu/COGS/gross profit/nhập hàng/đầu tư/số dư/stockout; back hoặc mở Kho | loading, stale, confirmed zero, report error; no claim |
| S08 Recovery | CMP-17/11 | server eligible → 5 cà phê + bỏ đúng lượng sữa thiếu chỗ nếu consent; phí 0 | cooldown 24h theo server, ineligible, cancel, atomic; no direct money |
| S09 Hướng dẫn | CMP-18 | Mở kho S04 hoặc Bỏ qua S01 | dismiss không tự mua/không thưởng; không forced step |
P1 S10/CMP-21/19 auth method TBD; S11/CMP-20/19 browse/publish/hide; S12/CMP-20 view read-only, quay Hub, không buy/build/trade. Hãy thiết kế high-fi & auth/permission khi chuẩn bị P1, không chặn art planning P0.

## 3. Contract tương tác, validation & data
- Chỉ confirmed snapshot cập nhật ví/kho/layout/giá. Dự toán là read-only draft có nhãn “Dự kiến”; không optimistic tiền/kho, không dùng animation làm tick kinh tế. Không convert Coin thành giá trị VND. Hình mẫu S01: 67, kho 40/120 = 30 cà phê +10 sữa, 11 ly. 100 là vốn startup, không phải số dư mọi lúc. Report 63 revenue, 26 COGS, 37 gross, 96 nhập, 0 đầu tư, 67 ví.
- Command intent: draft → local validate → confirm rõ → pending → server settle/validation/version/ownership/atomic commit → confirmed refresh; reject giữ snapshot trước, stale revalidate và yêu cầu xác nhận lại; unknown timeout kiểm tra/retry cùng request ID. Đóng panel không hủy request đã gửi; pending feedback vẫn có chỗ hiển thị. Request ID semantics theo ECONOMY_SPECIFICATION, endpoint/transport/database chưa chọn. Không client quyết định tiền, cooldown, grant, sale, ownership hay permission.
- Build: grid 8×8, entry (0,0), path 4 hướng đến service cell và ghế tiếp cận; floor layer không chặn, fence chặn. Cart 2×1, starter 2 stool 1×1. Đồ mới 40 thử thêm ghế → dự kiến 27, chưa charge; hủy free. Move/stash no fee/no refund, owned count vẫn tính; máy/kho entitlement theo catalog. Không cất sole cart hoặc phá lối/ghế. Server revalidates. Tách ghost khỏi confirmed scene; NPC không biểu diễn dự toán.
- Inventory: cà phê 2, sữa 1; draft integer ≥0, total >0, capacity và tiền xác nhận. Sample +10/+5 tổng 25 → 42 và 55/120 nếu không xen kẽ; current 67/40. Discard đúng số lượng ≤ confirmed, confirm no refund. S08 ví <2, no sellable recipe, cooldown eligible; trường hợp 0 tiền/120 sữa bỏ đúng 5 sữa → nhận 5 cà phê vẫn 120/120, ví 0; nếu thiếu 2 chỗ chỉ bỏ 2. Nếu ví ≥2 và kho đầy sữa, đề nghị bỏ đủ để mua, không tự bỏ.
- Menu: đen 5 cơ sở, giá nguyên 3–8; sữa 7, 4–10. Draft 6/7 dự kiến 5.78/6.22 ly/h từ model đã duyệt thử nghiệm (không đảm bảo bán); pending chỉ khi server nhận, mốc server chính xác. Không disable cả menu; còn coffee có thể bán đen, còn milk+coffee bán sữa.
- Report: số 0 chỉ khi confirmed, offline interval từ server, không cap 48h+, không sales vượt stock; không trừ COGS lần hai. Kỳ/lựa chọn kỳ cụ thể chưa xác định; không tự thêm selector, chart hoặc thời gian giả.
- Loading/error copy đề xuất theo INTERACTION_STATES, thay Coin → Tiền trên UI; nội bộ không đổi. Các state dùng text + icon, không chỉ màu. Chi tiết layout đọc RESPONSIVE_SPEC_v0.12.md.

## 4. Handoff order — chỉ lập kế hoạch, chưa code
1. Agent 04/TASK-005: pilot art pack starter 1 cart/2 stool, tile và park, NPC idle/walk/receive/sit, icon Cash/5 tools/coffee/milk, ghép thử trên 8×8; phê duyệt consistency trước bulk. Danh sách ASSET_PRODUCTION_BACKLOG.md.
2. Technical Architect/TASK-006: chọn engine/rendering stack, sprites hay rig/bake, projection/hit-test/occlusion, asset budget, session/server authority/idempotency/clock, report interval, auth P1. Giải quyết blocking spikes trước production; không chốt lựa chọn ở đây.
3. Game Developer: dựng responsive shell/components và mock adapter không gameplay authoritative để kiểm UI; sau khi architecture, asset và API contract đã được duyệt mới tích hợp game logic. QA acceptance ID theo RESPONSIVE_QA_MATRIX.md.
4. không đổi gameplay rule để sửa layout; không tăng yêu cầu animation phức tạp. Không bán lại, không IAP; Gold sau MVP.
5. P1: high-fi riêng + auth/permissions trước hiện thực, không mở P1 toolbar ở P0.

## 5. Open questions / readiness
| ID | Vấn đề | Owner xử lý / ảnh hưởng |
|---|---|---|
| QD01 | Font Be Vietnam Pro/license, token & material chính xác, DS/HF review còn detail | UX/Art + Owner; không chặn lập kế hoạch, cần trước UI production |
| QD02 | Fit 8×8 + sprite height/occlusion, tile touch nhỏ, keyboard access, compact/zoom fallback, safe area thực | Technical Architect/QA; blocker scene implementation |
| QD03 | Engine/renderer/platform, sprite vs baked 3D, clip/frame/FPS/texture/budget | Art/Technical Architect; blocker asset bulk |
| QD04 | API schema/transport, authoritative snapshots/version/idempotency/clock (contract logic có, implementation chưa) | Technical Architect; blocker server integration |
| QD05 | Report period selector, first-session hourly settle vs onboarding target | Product/Economy + Technical; không thay rule trước quyết định, playtest |
| QD06 | Official auth method/P1 publish+hide permission & high-fi S10–12 | Technical/UX; blocker P1, không bỏ P1 |
| QD07 | Device/browser QA, contrast actual asset, focus/safe-area, test performance | QA; blocker release |
Chưa nghiệm thu runtime. Không tạo game code, asset thật, API, Figma hoặc Git commit. D.4 deliverable design-level: đầy đủ handoff cho planning, mức Ready with open questions; chờ Owner review RH01–RH06 trước TASK-005.
