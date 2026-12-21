# TASK-006C.1 — Local reliability & first-session QA readiness
17/12/2026 · v0.19 review · Roles in this session: Director, Frontend, Backend, QA.

## Owner decision & gate
Owner reply “ok duyệt tiếp tục đi” with exact v0.18.3 playable: approve the walk animation and permit continuation. v0.18.3 is the approved playable visual/animation baseline; v0.18.1 remains rollback. No implication that entire M01–M04, physical device, production art, economy release, P0/P1 or 005C passed. The full 006C integration gate is not closed; undertake bounded local readiness/hardening work while device QA waits. v0.19 is a review candidate.

## What changed (not game rules)
- Core validation checks own catalog SKU keys; previously inherited names such as constructor could yield NaN cash and invalid layout. Invalid values now reject atomically; normal SKU, price, stock, demand, recovery, offline settlement and build rules remain identical. Reject null/non-object command envelope; validate requestId and non-negative integer expectedVersion.
- Local HTTP checks exact JSON media type (optional parameters allowed). No server exposure: still binds 127.0.0.1, single plot, local SQLite; no auth or cloud.
- Server-mode client saves pending request ID + exact command to sessionStorage BEFORE POST. If storage not writable, no new POST. A transport error, 5xx or malformed acknowledgement keep pending; retry reuses original command, including version. Confirmed business rejection clears pending, fetches latest server state. On reload in same tab, restore pending and expose retry. New commands blocked until resolved. Session storage is per tab/origin, not durable through all browser closure or device changes; not an offline transactional queue. Retry after known success is idempotent in SQLite. Browser storage clearing or database deletion can invalidate assumptions; production auth, request scoping and retention not implemented.
- GET/POST ordering: newer request sequence invalidates older in-flight GET; stale lower version ignored. Offline blocks new server mutations, successful reload updates controls. Network requests bounded by a 10-second abort timeout in supporting browsers. If confirmed mutation succeeds but refetch fails, display confirmation with stale/disconnected state, rather than claiming refreshed state.
- Exact original ART payload, motion.js, npc_gait.js, articulated_walk.js identical to approved v0.18.3. No change to HUD layout, art, NPC design, camera, timings or gameplay. Footer only labels current candidate. Same demo key on same origin; new file URL may have separate browser storage. The local standalone HTML still forces demo mode; do not use +1h/+24h in production.
- No new dependency in runtime; Playwright optional QA only.

## Repro
Standalone game: design/CA_PHE_NHO_PLAYABLE_v0.19_REVIEW.html, double click file. For local real server: from extracted root, set a new disposable CAFE_DB path if needed and run node prototype/v019/server.js (Node 24 + node:sqlite). Open http://127.0.0.1:8080; lab buttons hidden, clock real. Do not publish host or port. Do not use production/personal DB. Prior v0.18.3 and v0.18.1 retained for rollback.
Tests: node qa/prototype_v019/check.js; python qa/prototype_v019/check_economy_parity.py; node qa/prototype_v019/check_ui.js; node qa/prototype_v019/check_walk.js (requires @napi-rs/canvas); node qa/prototype_v019/check_local_reliability.js. Optional real browser: install Playwright/Chromium in an authorized dev environment, run node qa/prototype_v019/check_browser.js or set CHROMIUM_PATH. Do not claim device testing from emulation.

## QA evidence
| Group | Result | Scope |
|---|---|---|
| Domain, SQLite, HTTP regression | 27/27 | actual local execution |
| Independent economy reference | 92/92 | fixtures, no rebalance |
| UI bundled scripts | 16/16 | DOM/canvas mock |
| Walk/source/kinematics/raster | 10/10 | includes 32 CPU raster poses; same art/animation |
| Real local HTTP + VM client failure/reload | 15/15 | invalid SKU, input, server restart, actual transactions, injected response loss/500/stale GET/storage, no duplicate |
| Browser | BLOCKED | executable missing; 0 viewport tests run |
Total 160 automated groups/fixtures; do not double-count the 32 pose subcases. No real browser, FPS, touch, device, accessibility or playtest pass.
See qa/prototype_v019/*_qa.json.

## Review and next actions
1. Owner can review offline candidate with normal purchase/settlement/build loop; art and walking approved unchanged. Test exact stock 30 coffee + 10 milk; bill 70, cash 30; +1h at default price/relevant fixture => cash 93, 11 sales, remaining stock 25. The demo start time is current local wall clock; order of service parity can affect some other fixtures.
2. Execute browser script and actual physical desktop/mobile checklist in FIRST_SESSION_DEVICE_QA_v0.19.md. Need visual motion M01 carry, M02 contact/turn, M03 park/UI, M04 core loop validation; no auto-promote v0.19 from automated result.
3. Continue 006C remaining accessibility/performance/contact, deployment/auth plan (no live deployment) only after results and Owner decision. Keep 005C bulk, P1 and monetization implementation blocked until their own gates.
