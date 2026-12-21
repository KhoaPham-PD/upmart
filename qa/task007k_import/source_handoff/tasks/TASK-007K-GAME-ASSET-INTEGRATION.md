# TASK-007K — Game Asset Production & Integration
**Owner request:** make all 14 catalog items visually usable in gameplay, keep Vietnamese Street Life + Stylized 3D Cartoon. Agent 04 / 05 / 03 roles; 18/12/2026.

## Status
Asset export + baseline renderer integration done; isolated v0.29 review candidate, not merged into Codex current working tree. Owner review pending.

## Scope
Reuse approved/candidate v0.23 sprite sheet and catalog; export runtime-ready files, map to CATALOG SKU IDs and existing footprints; no new SKU, no new economic benefits, no change to D-001–018/E01–08/U/V, NPC identity, 8x8 plot, Cash/Gold, save schema/gateway/price/demand. No BE/DB/auth/deploy.

## Acceptance
- 14/14 build SKU sprite mapping, all 56 rotation indices produce visible assets; existing cart r0/stool visual unchanged.
- Floor on ground layer before grid; place/preview same presenter, correct alpha; changes to model/layout only through existing domain.
- Placement footprints from core.cells; dimensions not reinterpreted as collision.
- Existing scene order/ground/camera continue; real PNG data uses current anchor; marker positioned above building roof if upgrade artwork active.
- Five product sprites, including distinct black/milk cup; typed visual helper, no invented product order.
- All 37 ART_LOCK files unchanged.
- 45/45 Node tests and production Vite build passed; actual Chromium desktop/mobile independent fixture cases 56/56 each passed. Browser fixtures are QA-only; no new game starting items or unlocked upgrades.
- Remaining: true rear directions, canopy/large building depth contact and exact bench seat contact Owner visual review; merge with TASK-007H and verify its current source on target machine.

## Codex handoff
Read README.md, assets/task007k/manifest.json, docs/technical/PLACEABLE_ART_007K.md and renderer-v029.patch. Copy only new files; merge patch manually with current renderer if changed. Verify build/test, use actual shop/construct/rotate UX in current DEV build. Preserve TASK-007H customer orders, seller motion/seat state and current save keys. Update task/status docs, report exact files/tests and wait Owner review.
