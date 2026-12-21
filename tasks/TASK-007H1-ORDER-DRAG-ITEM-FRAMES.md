# TASK-007H.1 — Order illustrations, drag placement and item frames / v0.30.1
Date: 18/12/2026. Owner requested three frontend changes; candidate In Review. This is a scoped revision of TASK-007H, not TASK-007I.

## Implemented
- Product illustrations replace public customer order/wait ellipses. All nine decorative stalls map to their corresponding product UI illustration. Private cafe orders retain confirmed black/milk product images, name/qty/price, with larger existing cup images. Unconfirmed private queue/wait does not invent a product or show ellipses. Receive/unavailable indicators remain. No new character images, new NPC or changes to original art/walk.
- In **Xây dựng**, tap/click a placed item on the map to select; drag the item to preview snapped grid coordinates; release then **Xác nhận đặt** and confirm to save. Original item fades during preview. Drag blank map space to pan. Supports mouse, touch, repeated preview selection, existing numeric coordinates/rotation and cancel. Pointer cancellation restores previous preview. Preview does not save, debit or mutate layout. Invalid overlap, bounds or path are rejected by existing placementHint/core/gateway. Existing GameGateway move/version and idempotency unchanged; owned placement/move remains free.
- Shop thumbnails use a fixed containing frame, absolute inset image, contain fit, padding and clipping. Large intrinsic image sizes cannot expand the CSS grid cell or overflow the row. No image re-encoding/cropping or art replacement.

## Validation actually run
- 54/54 Node tests pass; includes 3 new test groups for item picking/floor ordering, grab offset/free moves and invalid previews, and exact product illustration mapping/no false private order.
- TypeScript + Vite production build pass. Existing large bundle warning remains. New offline standalone in demo/react_v0301/CA_PHE_NHO_FRONTEND_v0.30.1_PLAYABLE.html.
- Chrome headless 4/4 viewports pass: 1440x900, 1280x720 mouse; 390x844, 430x932 native CDP touch events. Verified public product badges, drag preview leaves save unchanged, confirmed movement free, overlapping drop disables confirmation, cancel retains saved position, reload retains the valid move, 13 decoded thumbnails bounded and clipped at each viewport. Zero page/console/HTTP errors. Screenshots and browser_results.json are in qa/frontend_v0301.
- 37/37 ART_LOCK hashes and four original core/motion modules unchanged.

## Limits and review
Emulated input/viewports are not physical-device touch/performance QA. Dragging is enabled in Build mode; normal world interaction keeps camera panning. Invalid destination stays a red preview until corrected/cancelled; it is never committed. Public product badges are decorative UI pictures and never mutate player economy. Existing v0.30 seated-art/contact/reduced-motion limitations remain. No backend, save-schema/key change, new dependencies, payments or TASK-007I.

## Files changed
frontend/src/world/orderVisual.js, frontend/src/world/itemDrag.js, frontend/src/legacy/worldRenderer.js/.d.ts, frontend/src/components/World.tsx, frontend/src/components/Panels.tsx, frontend/src/App.tsx, frontend/src/style.css, frontend/tests/itemDrag.test.mjs, frontend/index.html, package version/lock metadata; QA/demo and project handoff docs.

## Checkpoint
v0.30 full checkpoint retained unchanged. v0.30.1 manifest plus delta archive contains changed/new files and current standalone; restore instructions in checkpoints/RESTORE_v0.30.1.md. No automatic promotion to approved art or release.
