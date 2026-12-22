# TASK-007K.1 — Owner review fixes / v0.31.1
Date: 22/12/2026. Role: Frontend, one agent in this session. Candidate awaiting Owner review.

## Scope and behavior
Owner feedback items 1/4: approved as stated; do not infer broader release acceptance. Items 2/3/5 authorize the following changes only.

- Drag an owned placed item in Build and drop on a valid grid location to submit one move immediately, free as before. Manual coordinates/rotation use one “Đặt tại đây” button, no second modal. Invalid bounds/overlap/path remain a preview and never commit. Cancel/lost capture or release outside canvas retains the previous preview without submission. Existing optimistic version/pending/idempotency gateway handles persistence; no direct save mutation. Purchase and destructive action confirmations remain.
- The approved seated raster has a smaller head/torso than the standing original (comparison qa evidence). Render seated at 1.30 times previous scale, using the same original bytes. Recalculate root from hip/seat marks and rotate drinking about the corrected hip. Standing scale and gait remain unchanged. No new animation/image.
- Freeze the drag camera while the selection panel changes size. Terrain cache has a 128 CSS-pixel overscan region so nearby panning reuses tiles. Overlay obstruction rectangles are cached until resize/panel/visibility changes. Fix active marker transform jumping, constrain small-screen HUD, numeric text, labels and shop scroll/frames. Canvas owns pan gestures; panels retain vertical scroll.
- Standalone bundler resolves built asset paths from the existing /upmart/ Vite base so new offline HTML works. This preserves the Owner's local Pages-base commit a8140aa; no deployment/settings change.

## Non-goals / preservation
No changes to ART_LOCK or source images, original core/motion/gait modules, Economy, stock/sale logic, save key/schema, GameGateway contract, React/TypeScript/Vite stack, Backend/Auth/DB/payments or next gameplay task. Preserve v0.31 playables and Git history. No physical-device or FPS claim from headless automation.

## Acceptance and evidence
See qa/frontend_v0311/QA_SUMMARY.md for actual commands/results, emulated input and remaining review. Review drop UX, seated size/hip contact, phone scroll/pan/viewport browser bars. Stop after this candidate; deployment remains separate from UI revision.
