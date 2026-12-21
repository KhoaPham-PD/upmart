# TASK-007K — current v0.31 art adapter

Owner visual approval: 18/12/2026, recorded with source ZIP hash and 19 IDs in assets/task007k/OWNER_APPROVAL_2026-12-18.json. Source package was an additive v0.29 handoff; current integration was performed manually into v0.30.1. No v0.29 runtime/controller was copied over the current source.

## Active paths

- assets/task007k/: original PNG bytes and manifest, including raw floor and supplied normalized floor view.
- frontend/src/art/placeableArt007K.json: supplied embedded PNG sources and dimensions/pivots/rotation metadata, unchanged from handoff.
- frontend/src/world/placeableArt007K.js: supplied visual adapter plus thumbnail/product lookup helpers. No layout, money, stock, order or seat authority.
- worldRenderer: register 007k-prefixed images once; draw floor on ground before grid; draw non-legacy objects by depth with same presenter for preview; use type from confirmed receipt for cups. Preserve original cart r0/stool atlas and original baked-cup poses. Cash marker uses the displayed building roof pivot.
- itemDrag: visual hit regions follow frame pivots/mirroring, while legal placement remains core/gateway controlled. Floors are selected by footprint after foreground objects.
- ui/World/ShopScene/Panels: approved product icons, confirmed-order image, shop and build thumbnails. Existing bounded thumbnail CSS is preserved.

## Rotation/contact policy

All 4 rotation indices preserve exact core footprint parity. Current handoff supplies front/flip approximations for some missing true side/rear angles; do not label it 56 unique views or create replacement art silently. Original NPC seat/contact markers stay unchanged. Bench seat metadata does not enable new sitting behavior or change capacity. Never add pay/count/clasp gestures or renderer shadows from the old patch.

## Evidence / restoration

See qa/frontend_v031/QA_SUMMARY.md for target QA and limitations, and qa/task007k_import/source_handoff for immutable source-package documents/evidence. Historical "pending Owner approval" text in that package predates the direct 18/12/2026 image approval; it does not replace the current approval record. Current integration and physical-device visual acceptance still require Owner review.

Run npm test / npm run build from frontend. Offline candidate: demo/react_v031/CA_PHE_NHO_FRONTEND_v0.31_PLAYABLE.html. Current project data key/schema and GameGateway remain unchanged. New checkpoint is a delta on retained v0.30 + v0.30.1; follow checkpoints/RESTORE_v0.31.md.
