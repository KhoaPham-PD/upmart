# Cà Phê Nhỏ — thiết kế chuẩn bị online v0.21
17/12/2026 · TASK-006C.3 · **Proposed / design only**. Không triển khai P1, không thay stack runtime. Phụ thuộc P0/device/art gates; Owner duyệt riêng stack, identity/data/privacy, hosting và chi phí. Agent 01 Director + Agent 06 Backend + Agent 05 Frontend + Agent 07 QA/Security là vai trò xử lý tài liệu trong phiên, không phải tác nhân độc lập đã chạy.

## 1. Mục tiêu và ranh giới
Chuyển vertical slice đã có sang dịch vụ nhiều người dùng, mỗi người sở hữu một Private Plot 8×8. Giữ trình chơi Canvas 2D + HUD DOM đã duyệt, NPC và Cash, 24/24 không cap offline (chỉ có hàng mới bán), hai món, luật giá/kho/xây dựng/recovery trial. Shared Hub là entrypoint cộng đồng có thể dẫn tới tham quan quán của người khác ở trạng thái read-only; không đồng bộ NPC thời gian thực. D-003/006/011–018 và U08. Không thêm chat, trading, đầu tư đất, chi nhánh, nghề khác, Gold/nạp tiền, friend system, ranking, nội dung user tự viết ngoài spec. P0 vẫn local/lab; P1 implementation chỉ khi Owner mở gate.

## 2. Kiến trúc ứng viên ưu tiên (ít vận hành cho studio nhỏ)
```mermaid
flowchart LR
    W[Web / mobile web: Canvas + DOM] -->|HTTPS same origin| API[Backend API]
    API --> AUTH[Identity + phiên đăng nhập]
    API --> OWNER[Private plot commands]
    OWNER --> CORE[Core kinh tế deterministic]
    CORE --> DB[(Transactional database)]
    DB --> PUB[Public-safe visit projection]
    API --> PUB
    PUB -->|Read-only| W
    API --> OBS[Metrics / log tối thiểu]
```
| Layer | Đề xuất để review | Chưa quyết |
|---|---|---|
| Frontend | Tái sử dụng UI/core adapter v0.20; chỉ server là nguồn có thẩm quyền đối với dữ liệu chơi online | Web wrapper/native sau kiểm thử, không chuyển engine |
| Backend | Tiếp tục JS/Node theo local spike; tách authorization, app service, persistence adapter | Runtime/version production, framework |
| Storage | PostgreSQL hoặc relational DB managed có transaction/unique constraint/backup; SQLite giữ lab | Nhà cung cấp, region, cost, migration |
| Identity | Managed identity/OIDC hoặc dịch vụ tương đương; không tự viết password storage | Provider, account linking, phương thức đăng nhập |
| Networking | Same-origin UI/API nếu khả thi, HTTPS; HTTP request/response | Hosting, DNS, region, rate thresholds |
| Ops | Một backend/service trước; static assets versioned; dev → isolated staging → launch nếu đủ gate | SLO, budget, scaling, retention |
Không cần WebSocket, microservices hay dịch vụ scheduler mỗi NPC. Chọn một provider sau so sánh auth/DB/backup/export/region/privacy/chi phí theo tải thử; không có giá/SLA hiện hành được xác minh trong tài liệu này.

## 3. Logical data model (candidate, không thay schema local)
| Entity | Key & thuộc tính chính | Constraint/permission |
|---|---|---|
| account | account_id nội bộ; identity_provider, subject, created_at, state | unique(provider,subject); không dùng email làm key; không public; server derive identity |
| plot | plot_id, owner_account_id, state_schema, rules_version, version, state_json, settled_hour | unique(owner_account_id) trong MVP; FK; one-time starter atomic; server-owned |
| command_receipt | plot_id, request_id, canonical_hash, expected_version, result_code, result_snapshot/version, created_at | PK(plot_id,request_id); scope auth trước replay; same validated payload → return original; khác → conflict |
| plot_event | event_id, plot_id, version, kind, event_at, request_id nullable, deltas, rules_version | append-only; transaction cùng snapshot/receipt; chỉ owner/admin hạn chế truy cập; ledger không public |
| visit_projection | public_plot_id, plot_id (internal only), projection_version, allowlisted layout snapshot, published flag | unique public ID; không Cash/kho/ledger/session/owner identity; server validate projection; read-only |
| schema_migration | version, applied_at | migrate có test/dry run/restore; không auto import browser save |
Logical schema không phải SQL đã triển khai. Giữ shape core v0.20 cho state snapshot: wallet Cash integer, inventory FIFO lots, capacity, pending prices/effective hour, fractional carry, report, recovery, placed items. Số tiền và SKU lấy server catalog. Dùng DB constraints/serialization + app invariants. Số dư từ client hoặc dữ liệu localStorage demo không là nguồn sự thật. Chỉ chuyển dữ liệu lab nếu Owner có kế hoạch/điều kiện rõ; tài khoản online mới nhận starter đúng một lần. Không tự nhập dữ liệu demo để tránh nhân tiền. Projection chỉ có các trường cần để vẽ quán; Owner cần duyệt policy ai/when được xuất hiện hub; mặc định staging synthetic, không public khi chưa quyết.

## 4. API contract đề xuất
| Method / path | Permission / response |
|---|---|
| GET /api/v1/me | authenticated; account/plot identity nội bộ cho chính mình |
| POST /api/v1/plot/initialize | authenticated; idempotent one-time starter; server derive owner; repeat trả plot hiện hữu |
| GET /api/v1/plot | authenticated owner; settle server clock rồi trả state/schema/version |
| POST /api/v1/plot/command | authenticated owner; body requestId, expectedVersion, type và fields đúng schema; không nhận actor, trusted price hoặc clock từ client |
| GET /api/v1/hub?cursor=… | authenticated; paginated public-safe projections theo policy được duyệt; cursor opaque, bounded page size |
| GET /api/v1/visit/{publicId} | authenticated visitor; projection read-only, public visibility check; không settle thay người khác, không cung cấp owner command route |
Auth callback/logout theo provider đã duyệt, không tự hứa provider cụ thể. Routes có version để migration. Reuse domain command type buy, discard, prices, recovery, place, move, stash theo spec hiện hành. Cố định error envelope {ok,code,state?,detail?}: 400 malformed; 401 unauthenticated; 403 permission/CSRF; 404 unavailable/not-found với visit; 409 stale/domain/reused ID conflict; 413 payload; 415 content type; 429 rate limited; 5xx transient. Không tiết lộ cross-account state/existence; 409 snapshot chỉ trả cho owner. Commands reject field lạ/dangerous property theo schema; validate safe integer, ranges, nested data. P1 API chỉ draft.

### Command processing và đồng bộ hai thiết bị
1. Xác thực phiên + ownership từ server token/session, resolve plot qua account nội bộ, check CSRF/origin theo mô hình cookie; validate shape, body cap, canonical validated payload. Không tin ID plot ví từ browser.
2. Transaction bên DB: lock row plot (hoặc isolation tương đương kèm retry), recheck ownership/active state, tìm receipt theo (plot,requestId); exact replay trả kết quả ban đầu không settle/mutate lần hai; ID trùng khác payload reject. Concurrent unique collision cần reread receipt trong transaction mới khi thích hợp.
3. Compute settle đến giờ server đã hoàn tất bằng core rules_version; không offline cap; tránh clock rollback, không tiêu hao vượt kho, giữ fractional carry. Không dùng client +1h/+24h. Validate expectedVersion sau settle theo behavior v0.20 (stale có thể gồm settlement hợp lệ). Apply command hoặc domain rejection; journal settlement nếu đã xảy ra. Atomic state/event/receipt; storage failure rollback toàn bộ.
4. Return authorized snapshot/version. Client chỉ áp dụng state mới không thấp hơn version đã biết, không tự cộng tiền từ animation. Network timeout: cùng requestId/payload; pending được phân vùng account, clear/isolate khi logout/chuyển account; nếu kết quả chưa rõ không tạo command mới. On stale refresh, show confirmation mới nếu muốn thử lại, requestId mới chỉ khi ý định mới.
5. Public projection được tạo từ state đã commit (immutable version), cập nhật nhất quán hoặc eventual với version monotonic; visitor không đọc private ledger, không ghi command, không thấy thông tin stock/cash. Không làm giá/hiệu ứng kinh tế phụ thuộc projection.
Retention receipt phải đáp ứng retry offline/uncertain, không tái sử dụng ID đã nhận. Cần policy retention/tombstone trước purge, không xóa receipt sớm rồi cho replay tạo debit. Rate limit và chunked long-settle bảo vệ tài nguyên mà không cắt thời gian offline hay thay kết quả; cần test state equivalence trước tối ưu hóa. Không background tick per customer; settle khi hoạt động dựa trên clock server, cân nhắc background worker chỉ nếu có nhu cầu đo được.

## 5. Screen/flow hiện có và online candidate
- Người chơi chưa đăng nhập → sign-in → initialize một lần → Main Gameplay (riêng) → session expiry: giữ draft/awaiting confirmation liên quan account, đăng nhập lại và fetch authoritative snapshot.
- Người chơi đã đăng nhập → Private Plot → Hub → chọn quán → visit read-only → quay về quán. Hub/visit dựa U08; giữ UI visual style. Không chốt layout mới hoặc social feature.
- 2 tab/thiết bị nhận cùng plot: re-fetch sau version conflict; không tự apply cả hai nếu snapshot outdated. offline online-mode: hiện offline/last known, không giả tiền/khẳng định lưu. Tất cả gameplay mutation phải được server xác nhận.
- Demo HTML vẫn standalone phục vụ review, save/schema/asset không sửa. Không mang lab controls hoặc demo reset vào online service.

## 6. Security / privacy / reliability checklist (design, chưa audit)
| Risk | Control candidate / gate |
|---|---|
| Account A đọc, sửa, replay request của B | auth + derive owner + object-level check mỗi request; negative cross-account test trên tất cả route và receipt |
| CSRF/session theft | managed identity; verified issuer/audience/expiry/signature; cookie Secure/HttpOnly/SameSite phù hợp + CSRF/origin; rotate/revoke session; no token in URL/log/localStorage; expiry/logout tests |
| Client forge Cash/price/time/SKU | server catalog + clock + schema whitelist + no client authority, test unknown fields, inherited SKU, overflow, malformed JSON |
| Duplicate debit/concurrency | scoped idempotency, transactional row locks and receipt, stale state handling; simulated disconnect/restart/two clients |
| Injection/XSS | parameterized DB queries, escape text, asset allowlist; CSP plan phù hợp bundle, no arbitrary HTML/user upload, origin checks; test payload |
| Abuse/DoS | cap body, rate limits by actor/IP where appropriate, page limits, bounded time/work queues, no offline cap, stress test before numbers |
| Data leak | public allowlist, no email/stock/Cash/ledger in visit; minimized logs, no secrets or personal data in fixtures, least privilege and vault for secrets |
| Loss/corruption | transactional backups, encrypted transport/storage per provider, migration rollback/restore rehearsal, consistency verification before reopening writes |
| Credential/config incident | revoke/rotate secret/session, isolate service, protect save, incident runbook, logs redacted; cost alarms and review |
Privacy retention/access/delete policies incl account deletion and backup deletion timeline need Owner/provider/legal review before collecting real accounts. No payment or regulated financial service; virtual Cash only. Do not expose v0.20 single-plot unauthenticated Node loopback even for beta.

## 7. Acceptance sequence & deployment plan (not executed)
| Phase | Deliverable | Exit gate |
|---|---|---|
| A: design (006C.3) | this spec, API/schema, risk/test matrix, open decisions | Owner review; no running online |
| B: P0 final acceptance | mobile/desktop actual, contact/occlusion, backend browser flow, PT backlog, asset/rights as relevant | explicit P0 gate + Owner authorizes build |
| C: isolated identity/ownership lab | synthetic accounts A/B, DB migration, scoped API adapter tests | matrix A01–A08, no cross-account leak; no internet |
| D: P1 features in private staging | account + hub/read-only visit, real test browser/device, same core economy | all matrix cases + staging access/privacy/cost review; no public launch |
| E: controlled pilot | small invited external cohort only after access/consent/ops plan | defects resolved, restore test, monitor review; explicit launch approval |
Before each phase tag immutable checkpoint, record exact rules/core SHA and rollback artifact; database migration reversible or plan restore/forward fix with writes paused. No production data or credentials in repo. Deployment config/secrets outside checkpoint. Monitor error rate, request latency, conflict/replay, settlement durations, DB backup status, network/offline UX; synthetic tests use generated data. Set quantitative thresholds after baseline and load budget, no fabricated SLA. On critical auth/ledger issue disable writes/restrict access, preserve evidence, recover tested snapshot if needed with incident review; do not reset player progress casually.

## 8. Test contract (all future / Not Run)
Detailed QA matrix in `qa/online_design_test_matrix_v0.21.csv`. Reuse 178 groups/fixtures from v0.20 on each backend adapter change; run parity on trial rules. Use two independent synthetic accounts, separate sessions/tabs and controllable server clock in lab. Do not conflate desktop Owner review with future P1 evidence.

## 9. Decisions for future Owner review, not approved now
- OD01: managed identity provider / login methods and account linking approach.
- OD02: hosting + DB provider, region/budget/load target, backup retention and restore objectives.
- OD03: hub visibility policy and allowed public fields; how a plot becomes visible, privacy/deletion.
- OD04: pilot access cohort, age/privacy consent if applicable, metrics and playtest; operational support.
- OD05: switch to online implementation only after P0 acceptance and 005C dependencies as required. No change D/E/U/V.
