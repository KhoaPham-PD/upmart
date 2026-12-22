# v0.31.2 — Customer direction QA / 22 December 2026

- `npm test`: **63/63 pass**, including four-axis paid travel facing, hand/cup anchor bounds, hold/turn facing, unchanged normal/receive/seated selection and yielding stationary then resuming. Existing economy/save/transaction/placement regression remains. module_checks.log.
- `npm run build`: TypeScript/Vite pass. Existing ~9.5 MB embedded art JS bundle warning remains. build.log. New standalone built with the existing /upmart/ base.
- Chrome headless **4/4** service viewports (1440×900, 1280×720, 390×844, 430×932): **all four carrier directions dr/dl/ul/ur observed in each**, matching directional idle atlas selection. Confirmed black/milk cups decoded/drawn, seller preparing/handoff, two seated customers, collection once, no replay on reload and no extra ledger/stock mutation. service_results.json / screenshots.
- **2/2** desktop mouse/mobile native CDP touch regression (1440×900, 390×844): immediate valid drop, invalid overlap rejection, one-button numeric placement, reload, HUD fixed while panning and contained 13 shop images. Zero page/console/HTTP errors. browser_results.json.
- Production single-file offline **2/2** (1440×900, 390×844), zero placeholders and 13 decoded shop images, no console/page errors. offline_results.json.
- **37/37 ART_LOCK** plus 16 baseline art/module hashes unchanged, including core, original motion/gait, domain/gateway/session, source actor art, confirmed sales mapping and approved TASK-007K data. preservation.json.

## Limits
Emulated Chrome headless viewports/input on this Mac; not physical-phone or FPS evidence. Source art and rig remain unchanged. Moving carry now uses a directional idle pose and existing walking articulation with a product anchored to the near hand, rather than a newly drawn raised-arm carry pose. Receive and seated retain their previous original raster paths. Visual cup/hand contact, naturalness at turns, crossings and real-device smoothness need Owner review. No economy/gameplay/path timing/schema/Backend changes; no GitHub work.
