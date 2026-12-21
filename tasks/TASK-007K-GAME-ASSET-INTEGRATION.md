# TASK-007K — integrate approved art into current frontend v0.31

Owner/role: Human Owner / Agent 05 frontend, single active agent. Date: 18/12/2026. Status: target integration implemented, awaiting Owner review.

## Owner authorization

Owner stated: “Owner đã phê duyệt bộ hình ảnh TASK-007K của dự án UpMart.” Requested all 14 placeable and 5 product sprites, placeholder replacement, shop/build/NPC synchronization, preservation of TASK-007H and current source, ART_LOCK/Economy/MVP, documentation and actual test/build. This is image approval plus implementation authorization; it is not physical-device, release, backend or future-task approval.

The requested sibling directory was absent; the supplied ../UPMART_TASK007K_ASSET_HANDOFF.zip was read and extracted only into qa/task007k_import/source_handoff for provenance. PNG/embedded hashes were verified. Only the three new frontend module/data/test files and the asset directory were imported. The v0.29 patch was not applied; its visual changes were manually adapted to the current renderer.

## Delivered

- 14 item mappings and 5 ingredient/cup/Cash sources; all approved PNG bytes retained.
- Known catalog placeholders replaced by approved pictures; floor on the ground layer. Original cart r0/stool presenter preserved to protect approved visuals/contact.
- Same source pictures in shop and build list/preview; ingredient/Cash/menu/order icons and typed coffee handoff/carry. No duplicate cup overlay on original baked poses.
- Drag picking accounts for imported visual bounds/pivots. Existing grid validation, free owned movement, save and transaction confirmation remain unchanged.
- TASK-007H FIFO, typed confirmed orders, seller nod/preparation/handoff, multiple stool reservations, unavailable/restock, once-only harvest/reload, audio and mobile behavior retained.
- Explicit Owner approval record and current project docs; v0.31 standalone and rollback/checkpoint.

## Files

New: assets/task007k/, frontend/src/art/placeableArt007K.json, frontend/src/world/placeableArt007K.js, frontend/tests/placeableArt007K.test.mjs, frontend/tests/assetIntegration007K.test.mjs, qa/frontend_v031/, docs/technical/PLACEABLE_ART_007K.md.
Manual edits: frontend/src/legacy/worldRenderer.js, frontend/src/world/itemDrag.js, frontend/src/components/ui.tsx, World.tsx, ShopScene.tsx, Panels.tsx, style.css; App footer/index/package version metadata only. Existing core, gateway, session, traffic/order controller, actor walk, audio, original image atlas and 37 ART_LOCK unchanged.
Handoff docs: DECISIONS, context, session, project status, task board, roadmap, changelog, README and checkpoint manifest.

## Validation / review

59/59 Node groups and TypeScript/Vite build pass. Current-renderer 56 rotation indices pass at each of 4 viewports, no known-SKU placeholder. Mouse/touch shop/drag regression 4/4 and approved-cup/service/seating/harvest/reload regression 4/4; zero browser console/page errors. Source preservation: 22 baseline files identical, App footer-only change, 37 art locks pass. Offline standalone smoke 2/2 passes with network disabled; recorded in qa/frontend_v031/offline_results.json. Details and actual evidence boundaries: qa/frontend_v031/QA_SUMMARY.md.

Supplied mirror/front approximations are not true missing rear views. Current original NPC/stool seating policy is retained; no new bench capacity. Physical device, depth/contact and Owner target visual review remain pending. No next task, backend, DB, authentication, hosting, Gold or payment implementation.
