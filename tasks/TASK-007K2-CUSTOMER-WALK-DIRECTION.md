# TASK-007K.2 — Customer walk direction / v0.31.2
Date: 22/12/2026. Role: Frontend, single agent. Status: implemented, awaiting Owner motion review.

## Problem and change
Owner reports sideways customer walking. Locked OriginalGait.select uses world.npc.action.carry for every direction. After a confirmed handoff, the root follows grid paths in dr/dl/ur/ul while the carried raster always faces the same way. The walk-only four-direction override never handled carry/hold.

Add customerFrame presentation adapter: carry/hold select the existing approved directional idle frames. Moving carry reuses the existing ArticulatedWalk rig; stationary hold uses the untouched directional sprite. The existing approved product image is attached to the near hand using rig coordinates and the same animated hand displacement, so there is no baked front cup or duplicate overlay. No new frame, skin, rig, speed or source animation change. Receive/seated and normal walk delegate to the previous selection. v0.31.1 hip contact/scale stays unchanged.

Outbound actors that yield at a blocked crossing show idle/hold at their existing coordinates/heading, then resume the same distance-driven walk as the path clears. Existing route, timing, queue, paid token and reservation logic remain.

## Validation
63/63 module tests; TypeScript/Vite build pass. New tests cover forward displacement and correct directional carry frames on four axes, hand contact envelope, stationary turn/hold, unchanged receive/seated selection, and a blocked customer holding still then resuming. Existing finance/idempotency/gateway/sales tests retained. Browser results and evidence: qa/frontend_v0312/QA_SUMMARY.md.

## Preservation, review and handoff
37 ART_LOCK files and four locked core/motion/gait modules unchanged. Assets, Economy, save key/schema, GameGateway, MVP, other NPC identities and stack unchanged. v0.31.1 one-step placement/mobile HUD retained. No GitHub, next task, Backend/DB/Auth/payment.

Moving carry uses the existing idle sprite/rig with a cup at the near hand; it is not a newly authored bent-arm carry pose. Owner must review arm/cup contact, turns and naturalness in motion on a real phone/desktop. No physical-device/FPS or release acceptance claimed. Keep v0.31.1 rollback. New playable demo/react_v0312/CA_PHE_NHO_FRONTEND_v0.31.2_PLAYABLE.html and checkpoint restore instructions checkpoints/RESTORE_v0.31.2.md.
