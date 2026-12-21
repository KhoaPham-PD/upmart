# TASK-006C.2 — Device readiness & render lifecycle review v0.20
17/12/2026 | Roles: Director, Frontend, QA (session roles, not separate agents).
Owner requested continuation after v0.19. Baseline visual/animation approval v0.18.3 remains; v0.19 and v0.20 are review candidates, not release. No new approval inferred for M01–M04, D/E/U/V or performance. 

## Scope & fixes
- Build preview: previous draw calls C.preview every frame (clone and validation). Cache error by current immutable state reference and exact ghost command coordinates/rotation/SKU/ID/type. Revalidate when state or ghost changes; final command remains authoritative. No cache determines price or ownership.
- Render lifecycle: one requestAnimationFrame while visible; hide cancels, visibility resume restarts with new timing baseline; reduced-motion static renderer redraws on meaningful state/panel/placement changes rather than a repeating 500 ms timer. Observe preference changes live. Does not pause authoritative economy, server polling, or real-time settlement. 
- Pointer mapping: central scenePoint helper maps CSS bounding box contain behavior to logical 1280×800; reject zero-size box and letterbox taps. All existing placement/grid and keyboard inputs remain.
- A11y: accessible labels for panel/modal, cancel autofocus, Escape clears pending modal action and closing panel restores trigger focus. Pressed/controls semantics on toolbar. Minor CSS min-width/grid/overflow-wrap guards prevent intrinsic-width pressure. **No actual browser layout or screen-reader verification**; these are source-level improvements, not a redesign. 
- No new artwork, visual identity, pose, timing, prices, item catalog, economy or game scope. ART payload, core.js, server.js, motion.js, npc_gait.js, articulated_walk.js identical to v0.19; approved motion v0.18.3 remains exact. Same local demo slot as v0.19 when origin permits; file URL storage may differ. Footer version label changed.
- QA-only build design/CA_PHE_NHO_DEVICE_QA_v0.20.html has separate demo save slot cafe-v020-device-qa-v1, a diagnostic details section after gameplay, viewport/target metrics, 15s browser RAF callback interval sampler with explicit interruption on tab hide/resize, C01–C12 manual status fields, notes and local JSON export. It uses no external telemetry. No automatic status pass, no device result fabricated. Report records viewport/DPR, geometry, callback timing, manual observations, test time and optional notes. Do not enter personal data. Browser callback cadence is not GPU FPS; diagnostic build section can affect scrolling (use clean playable for final visual/layout review).
- v0.20 playable design/CA_PHE_NHO_PLAYABLE_v0.20_REVIEW.html is clean standalone demo without diagnostics. Source prototype/v020/. No new runtime dependencies.

## Actual evidence
| Suite | Result | Scope |
|---|---:|---|
| Domain / SQLite / HTTP | 27/27 | Local real execution |
| Economy parity fixtures | 92/92 | Unchanged |
| UI scripts | 16/16 | DOM/canvas mock |
| Walk/art/raster | 10/10 | Includes 32 CPU raster poses |
| Local reliability | 15/15 | Actual HTTP/SQLite, injected losses, simulated DOM |
| Render lifecycle/pointer/focus/save | 12/12 | CPU raster + simulated DOM, scheduling/geometry |
| Device QA tool logic | 6/6 | Simulated diagnostic controls/intervals, JSON export |
| Real browser / physical device | BLOCKED | Local executable missing; cloud browser disallowed opening local file. 0 viewport tests run physically. |
Total 178 automated groups/fixtures; subcases not double-counted. 
- 12 matched full-scene samples from v0.19/v0.20 actual CPU canvas: pixel hashes identical, including walk and build preview. Final sample matched after 120-frame workload.
- Two runs of 120 measured CPU Canvas render frames (warm cache, same scene, sequential same environment): v0.19 120 C.preview calls, p50 1.108 ms, p95 2.177 ms; v0.20 0 C.preview calls, p50 0.780 ms, p95 1.034 ms. Values are local CPU execution (single sample run, not controlled device benchmark, browser FPS, GPU or battery claim).
- 384 inverse-projection cases across six synthetic CSS bounding boxes, including 360/390/430 widths, tested exact logical grid centers. Letterbox exclusion and synthetic click pass. Not actual layout/render or touch gesture test.
- Focus and dialog state through mock; no screen reader or browser focus trap validation.
- First-session scripted purchase/cancel, 1h sale, report/save reload match: 100 → 30 → 93 Cash; 11 sales, remaining stock 25. Humans PT01–07 not yet tested.
- Device QA diagnostic script parsed, 6/6 simulated controls/interval/JSON cases, not measured real viewport.

## Owner device run / gate
1. Download clean playable and QA HTML, open in Chrome desktop. QA build scroll below game to diagnostic details. On mobile transfer file and use a browser that actually executes local HTML/JS; if OS previews as static file, mark blocked (no claim phone runs).
2. Test C01–C12 as applicable. Click “Đo kích thước giao diện”, “Đo nhịp khung 15 giây”; keep tab visible during measure. Check using clean version too. Select manual statuses, then “Xuất báo cáo JSON” or “Xem báo cáo để sao chép”. Send report to assistant; no need for personal info.
3. For browser with installed Playwright + Chromium, run node qa/prototype_v020/check_browser.js (desktop/mobile emulation), then physical checks. During actual user review collect contact/occlusion M01 carry/M02 transitions/M03 HUD/M04 core loop. Device FPS, touch, accessibility and 5-min thermal checks still open. 
4. Full TASK-006C.2 remains in review/blocked on real environment evidence; do not promote review or open 005C/P1/payments/deploy based on source-only QA. Continue auth/deploy design preparation only as separately planned, no real rollout.

## Reproduce
python prototype/v020/bundle.py; python qa/prototype_v020/build_device_qa.py; node qa/prototype_v020/check.js; python qa/prototype_v020/check_economy_parity.py; node qa/prototype_v020/check_ui.js; node qa/prototype_v020/check_walk.js; node qa/prototype_v020/check_local_reliability.js; node qa/prototype_v020/check_render_lifecycle.js; node qa/prototype_v020/check_device_harness.js; node qa/prototype_v020/check_browser.js (BLOCKED here; requires browser).
