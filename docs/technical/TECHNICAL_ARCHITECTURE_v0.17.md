# Cà Phê Nhỏ — Technical Architecture v0.17
16/12/2026 | TASK-006A | Candidate implementation / In Review

## 1. Architecture decision candidate T01
Ưu tiên web-first để phát hành Web trước, hỗ trợ mobile web; front-end Canvas 2D + semantic HTML/CSS/JS không dependency runtime, dùng sprite PNG/atlas theo isometric 2:1. Không dùng ảnh concept làm tile-map. Dùng cùng core deterministic (JS) ở browser demo và server. Backend thử nghiệm Node 24 + SQLite, local single process và single plot. Đây là lựa chọn để kiểm chứng nhanh, không phải stack sản xuất đã khóa. 
| Candidate | Lợi thế ngay | Bất lợi / gate |
|---|---|---|
| Canvas 2D + DOM (đã spike) | Ít phụ thuộc, HUD responsive, dễ mở HTML, dùng atlas hiện có | Phải tự làm scene/input/depth; cần device FPS và accessibility |
| Godot 2D | Scene editor, node, animation; đã spike AtlasTexture headless | Chưa thực hiện export web/device; cần chọn integration UI/backend |
| 3D runtime | Geometry/rotation thực, art pipeline 3D | Tăng phức tạp và budget animation/render; chưa cần cho MVP đơn giản |
Chọn thử Canvas cho vertical slice; đánh giá lại khi có dữ liệu device. Mobile native packaging, database production, hosting, auth, monitoring là quyết định sau.

## 2. Boundary / data flow
Browser HUD / toolbar ⇄ API adapter (demo/local server) ⇄ deterministic core ⇄ SQLite transaction + journal. Canvas scene chỉ nhận snapshot và phản hồi ghost, không ghi wallet. NPC nhận/carry/ngồi được kích hoạt bằng chênh lệch sales đã xác nhận, không sinh tiền. 
- `prototype/v017/core.js`: starter/stock lots/carry/price pending/settle/recovery/capacity/catalog/path validation, không DOM/storage.
- `server.js`: Node HTTP, GET /api/state, POST /api/command, chỉ 127.0.0.1, DB SQLite WAL, BEGIN IMMEDIATE, server clock. Một plot ID=1, chưa auth/authorization multiuser, không đưa ra internet. 
- `ui.js`, `index.template.html`, `bundle.py`: view/state/confirmation, data URI source từ approved manifest, responsive rules và controls. `index.html`: server client; `design/CA_PHE_NHO_PLAYABLE_v0.17.html`: force demo standalone không kết nối backend.
- `qa/prototype_v017/check.js` & `check_ui.js`: domain/SQLite/HTTP và DOM/canvas VM mocks.

## 3. Data contract / authoritative command
Plot state: schema/version, nextId, cash, capacity, rate, FIFO stock lots (qty/cost), prices/pending(effectiveHour), carry, lastHour, lastRecovery, layout (id/sku/x/y/rotation), report totals. Derived inventory/used/sales/demand/recovery in view. No credit, Gold, nạp, giữa người chơi.
Tables: plot(id,state JSON); commands(id,payload,result JSON) lưu replay; ledger(seq,kind,version,at,detail) append-only event intent/delta. Một transaction kiểm clock, settle, validate version, apply, persist, log/result. Duplicate request ID/payload trả response cũ, ID/payload khác reject. Stale version không apply và trả snapshot mới; API có thể commit settlement trước rejection. Không tin browser time; request replay không nhân đôi. Server loopback là technical spike, chưa security hardened hoặc multi-platform. Ledger event delta không phải hệ thống auditing production; cần đầy đủ row-level lot/ownership/command retention và backup trước launch.
 - GET /api/state: settle đến biên giờ đã hoàn tất.
 - POST /api/command: requestId, expectedVersion, type, payload. Types buy(coffee,milk), discard(item,qty,confirm), prices(black,milk), recovery(confirm,drop), place(sku,x,y,r), move(id,x,y,r), stash(id).
 - 200 success/409 domain rejection: ok, state hoặc code/detail. Request ID mismatch không trả state. Network uncertain: retry cùng ID; client không tự tạo request mới khi trạng thái chưa rõ. JS UI draft retention còn hạn chế khi lỗi/refresh; không phải production UX.
 
## 4. Economy baseline and scope protection
D-001–018, E01–08, U01–08, V10 và catalog/economy/building spec giữ nguyên. Cash unit UI là “tiền” với icon tiền giấy. 100 starter, không nguyên liệu miễn phí ban đầu; kho 120, giá mua 2/1; đen 5, sữa 7; price ranges 3–8/4–10; demand exponential theo spec, rate 12/18, fractional carry; thứ tự ưu tiên luân phiên parity giờ tuyệt đối. Tick ứng viên: giờ UTC hoàn tất (elapsed hour end index); giá pending bắt đầu biên tiếp theo. Không cap offline, stockout mất order, không auto restock, không phí định kỳ. Recovery 5 coffee chi phí 0, cooldown rolling 24 giờ, nếu thiếu chỗ yêu cầu bỏ đúng milk số lượng đã xác nhận. FIFO COGS và discard cost tách riêng.
- Inventory buys explicit confirm, price effective pending, report since start, layout preview ghost, confirm atomic, cancel giữ ví/layout. Path BFS 4 hướng từ (0,0), phục vụ/tiếp cận ghế; floor separate layer. All catalog SKU rules in core including thresholds, limit, tier dependency.
- 90-day equivalence test tick batching vs incremental on same input; 90-day repeated restock invariants; 42 valid price pairs. Chưa kiểm cross-language entire simulation v0.3 parity (absolute-hour parity vs index convention + rounding epsilon); trước release cần golden fixtures và time boundaries (partial first hour, prices/upgrade timing, long absence).
- MVP P0 đầy đủ chưa nghiệm thu: tutorial S09 mới là thông báo, scene art pilot, missing full retry/pending UI states; server clock only local proof, P1 Shared Hub/auth/visit read-only chưa làm.
 
## 5. Art / UX implementation and limitations
Sprite active from v0.15.1; starter cart A, 2 stools, tree, bench, planter, Vietnamese LED. Scale furniture unchanged. Canvas grid 8×8, rotated footprint 2×1 / 1×2 and BFS. Only cart rotation A art available; other directions and non-starter SKUs use labeled temporary geometric blocks (not production art, do not substitute proxy). NPC DR gait 4 frames; DL/UL/UR static pose + translation; receive/carry/seated confirmed sale, seat marker hip correction provisional; one representative customer, no 1:1 count. Prop baked pilot, no independent production prop or complex animation. Reduced motion static NPC. Touch input canvas + numeric coordinate fallback, no free camera/zoom.
Desktop side panel, mobile stacked compact panel, 5 toolbar actions, cream/green palette and original HUD icons Cash. Keyboard coordinate fields and button focus styling. Fonts system fallback unless Be Vietnam Pro present; license, 320/390/768/1280 viewport real test, contrast, focus, safe area pending. Visual not equivalent to high-fi rich park concept; actual rendered asset scene simpler at this stage. Chromium wrapper found but binary absent; no real screenshot/device performance.
 
## 6. How to run
A. Open self-contained HTML in modern browser. No installation. Demo: start 100, open Kho, buy 30 coffee +10 milk (70), click test +1 hour → at default prices approximately 11 cups first hour (7 black+4 milk), remaining cash 93, store 25 units. Price/stock/report/placement available. +24h exercises stockout and report. Reset explicitly confirms; localStorage per origin/file may be unavailable. Artificial clock persists only when demo storage support; **not real 24/24 runtime**.
B. Developer local authoritative server (Node 24 tested): from studio, `node prototype/v017/server.js`, open http://127.0.0.1:8080. Actual hours, no lab buttons; local database persists, resumes elapsed hours. Optional PORT, CAFE_DB env. No external exposure. 
C. Rebuild: `python prototype/v017/bundle.py` (Pillow), tests `node qa/prototype_v017/check.js`, `node qa/prototype_v017/check_ui.js`. No DB saved in package; tests use temp dirs.
 
## 7. QA & gates
38/38 actual automated tests: 27 domain + SQLite + real loopback HTTP, 11 DOM/canvas mock on embedded standalone scripts. Not a browser E2E test. See QA JSON. 
| Open gate | Current | Next |
|---|---|---|
| QD02 viewport/input | geometry and fallback trial | browser desktop/mobile real test |
| QD03 engine & asset | candidate Canvas & actual atlas preview | FPS/memory and compare before final |
| QD04 contract | local version/idempotency/clock transaction | auth/security, multi-client, backend deployment, server load |
| QD05 timing/report | since-start totals + hourly test | actual first session and playtest |
| QD01/06/07 | still open | font/license, P1 permissions, accessibility/device QA |
005B.3 technical review accepted to proceed; AC/TC production gate unchanged. 005C blocked. TASK-006A In Review, TASK-006B next hardening; don't open TASK-007 full implementation or release before gates.
