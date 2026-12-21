# UpMart · TASK-007K — Game Asset Production & Integration
**18/12/2026 · Review candidate · additive package against v0.29.** This is not v0.30 / TASK-007H and must not overwrite Codex's active checkout.

## Import with Codex
1. Extract this ZIP into a folder outside the active repo. Read tasks/TASK-007K-GAME-ASSET-INTEGRATION.md.
2. Compare current repo and AGENTS.md. Copy only new files: frontend/src/art/placeableArt007K.json, frontend/src/world/placeableArt007K.js, frontend/tests/placeableArt007K.test.mjs, assets/task007k/.
3. Review renderer-v029.patch; apply it only if baseline unchanged. Otherwise port its visual changes into the current renderer manually; preserve TASK-007H, typed order events, seller/seat logic, audio, UI and all state/gateway behavior. Do not overwrite worldRenderer.js with v0.29.
4. Run npm test and npm run build in frontend; verify ART_LOCK.
5. Merge documentation changes (CONTEXT_APPEND.md) into current handoff/status/task board. Do not reset version or promote without Owner review. Do not push automatically.

## Includes
- 14 placeable sprites, 4 rotation indexes for each, 5 product/ingredient/Cash sprites, 1 normalized terrain sprite.
- Transparent PNGs and manifest (source SHA256; sizes; world width/height; ground pivot; footprint; rotation flags). Data-URI runtime JSON permits Vite and single-file offline build.
- Candidate renderer adapter and tested baseline diff; Node test and real Chromium browser QA. The gallery and playable HTML are separate deliverables; preview fixture images are evidence only, not starter state or save data.
- Original approved cart r0 and stool rendering unchanged. Park scenery, NPC appearance, motion, source atlas, core, save keys and layout restrictions unchanged.
- The source sheet and sprites are reused from v0.23; no new AI art or licensing claim.

## Important limitations
Visual rotation is front-view/flip approximation for missing true rear angles (cart, storage, kiosk, shop, canopy, bench, fence, etc.). All 56 rotation indices render and footprint parity follows core; not 56 unique images. No false claim of 4-direction production art. Bench seat contact estimate is metadata only, not a new seating mechanic. Kiosk/shop service routing still follows existing core/cart and is not upgraded by this visual-only patch. TASK-007H must own order/seat/owner animation. New drawCarryProduct takes confirmed black/milk product ID; anonymous tokens in old v0.29 keep generic cup. Existing baked original NPC cup unchanged. Do not mutate sale state or animate fake transactions. Physical device and actual v0.30 merge need review. Commercial-use rights review pending.
