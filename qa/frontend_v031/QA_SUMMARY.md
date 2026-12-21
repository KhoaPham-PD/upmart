# TASK-007K — current frontend integration v0.31 / 18/12/2026

Status: Owner approved the supplied **14 placeable images + 5 product/ingredient/Cash images on 18/12/2026**. Current-target integration is a review candidate, not release acceptance. Approval record: assets/task007k/OWNER_APPROVAL_2026-12-18.json. Original ART_LOCK.md/json and all 37 locked files are unchanged.

## Actual target evidence

- `npm test`: **59/59** Node groups pass: 54 current v0.30.1 tests plus 3 supplied art-adapter groups and 2 current integration groups. Covers all 14 catalog mappings / 56 rotation indices and exact core footprint parity; PNG/embedded source hash equality for all 19 IDs; mirrored bounds; alpha/draw behavior; existing economy, gateway, orders, seating, stock, audio and renderer lifecycle.
- `npm run build`: TypeScript + Vite **pass** on current source. No dependency additions; package version is 0.31.0. Existing large-chunk warning remains (~9.50MB JS). Standalone: demo/react_v031/CA_PHE_NHO_FRONTEND_v0.31_PLAYABLE.html, 9,531,608 bytes.
- `assets-check.cjs`: **56/56 indices on each of four viewports** (1440x900, 1280x720, 390x844, 430x932), current world renderer, placed and ghost presenter. Zero rendered placeholders in the known-SKU fixtures. Isolated legal geometry only; no user save touched or starter upgrades granted. `asset_browser_results.json` records each case.
- `interaction-check.cjs`: **4/4 viewports**, mouse desktop / native CDP touch events on mobile emulation. Existing product bubbles, drag preview without saving, free confirmed move, invalid overlap block, reload retention and all 13 decoded shop pictures contained inside their frames. **0 console/page/HTTP errors** in browser_results.json.
- `service-check.cjs`: **4/4 viewports** on current app with fresh isolated starter (100), real stock purchase and manual +1 demo hour. Both black/milk order pictures match the approved sources; canvas traces show approved cup source drawn at handoff/carry; seller phases present; two original NPC seated simultaneously. Animation leaves economic save exactly unchanged; harvest has five flight elements and no extra revenue; reload retains save and does not replay old orders. **0 errors** in service_results.json. Cup draw counts are drawing calls across frames, not quantities sold.
- Preservation: **22 current baseline modules/lock files byte-identical**, including playerTraffic, salesOrders, actorArt, public crowd, core/gateway/session, audio, shopkeeper and main entry. App changed only footer version. All **37/37 ART_LOCK hashes match**. Details in preservation.json and import_integrity.json.
- Original supplied v0.29 QA remains historical under qa/task007k_import/source_handoff; its test counts and screenshots are not counted as current-target results. The supplied v0.29 renderer patch was read, not applied. No shadows were reintroduced from that patch.

- Offline standalone: **2/2** (1440x900 and 390x844), network disabled, current HTML opens and decodes all 13 shop pictures, no placeholders/errors. offline_results.json.

## Integration and limits

All 14 approved item sources are available in the active visual presenter, shop and build thumbnails. Existing cart r0 and stool keep their legacy atlas presenter and contact calibration; their supplied pictures are used in the build/shop UI. Remaining object pictures replace former placeholder boxes; floor is drawn on ground before grid/actors. Unknown/unsupported IDs retain a defensive fallback, but all current catalog IDs render without placeholders. Drag hit tests use actual imported visual bounds and the same pivots as placed/ghost rendering; collision footprints and path rules still come from core.

The five approved product sources are wired to ingredient/coffee/Cash UI, confirmed order cards and handoff/carry for compatible NPCs. Original baked-cup NPC poses are not overpainted with a second cup. Public decorative product illustrations remain the current TASK-007H.1 UI; they do not become paid private orders.

The handoff has **56 usable rotation indices, not 56 distinct true-view images**. Where rear/side images are missing, it deliberately reuses front/mirror views. Large-building/canopy depth and physical contact remain Owner visual checks. Bench metadata is an estimate; seating is still the verified original-NPC/unrotated-stool behavior from TASK-007H. No new seating benefits or capacity rules were introduced. Existing cart-based service routing is not moved into the new kiosk/shop art by this visual integration.

Chrome results are headless/emulated, not physical device, sound-quality or performance certification. Original sprite identity, walking, cashier scale/gesture, mute, pending-cash, save schema/key, prices, unlocks and MVP scope remain current. No BE/DB/Auth/hosting, Gold/payment or further tasks were opened.

Screenshots include *_integrated_world.png, *_item_frames.png, *_drag_preview.png, *_black_order.png, *_milk_order.png and *_service.png. Existing rollback source and pre-integration manifest are in rollback/.
