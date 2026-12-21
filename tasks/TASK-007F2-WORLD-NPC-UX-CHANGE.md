# TASK-007F.2 — Full-screen Gameplay, Lively Park & NPC Diversity
**Owner feedback confirmed 17/12/2026 | Addendum to v0.24 | Status: implemented in v0.25 review candidate (not yet Owner visual acceptance).**

## 1. Goal and scope
The currently reviewed local frontend feels like a technical demo: world is constrained in a framed region, too much empty landscape, only one recurring NPC walking in/out. Owner explicitly confirms:
- Full-device-screen gameplay; UI elements overlay the scene.
- More lively landscape, additional NPC-run shops around the player's plot.
- NPC owners/proprietors must be distinguishable from customers; diverse gender, age, clothing, hair and skin tones, all within the approved Vietnamese Street Life + Stylized 3D Cartoon visual style.

Change only these areas. Keep player plot 8×8, existing economy, Cash, catalog SKU values, domain rules, NPC identity of approved original, walk v0.18.3, existing UI Kit and functional screens, ART_LOCK and all other decisions. This is a visual/interaction presentation change, not an expansion into online multiplayer, NPC commerce simulation, or staff management. Owner subsequently asked to implement entirely here without Codex. Implemented in a new v0.25 snapshot, no changes to the Owner local repo. This supersedes the addendum-only status.

## 2. Full-screen Gameplay (UX/UI — Agent 03; Frontend — Agent 05)
- Canvas/world is the primary viewport, extending edge-to-edge horizontally and vertically; no isolated gameplay card or toolbar/footer consuming a separate large part of the game viewport. Respect safe areas and dynamic mobile viewport height. No page scroll caused by the world itself; individual panels may scroll.
- HUD/commands float on top of world. Keep existing icon/style/token hierarchy, Cash and stock/status, Build, Shop, Inventory, Menu, Report; position by desktop and mobile safe areas. Reuse signed-off components and states; avoid unnecessary new controls.
- On desktop, functional panels use overlay side panels when appropriate; on mobile, overlays/bottom sheets. Panel dismissal returns focus; world controls beneath modal should not accept accidental placement; ensure usable plot positioning when sheet opens.
- Fixed isometric 2.5D orientation, consistent projection and art scale. Increase visible surrounding area/layout, not the logical plot footprint. Maintain whole plot and entrance visible at supported aspect ratios; fit or reposition camera without image stretching. Do not merely stretch v0.20's park background; prepare extended scenery with suitable art and tiling.
- Preserve responsive input and coordinate transforms; canvas CSS size, DPR/backing store, pointer and projected grid must agree after resize and panel changes. Keep reduced-motion and pause hidden-tab rendering.

## 3. Lively park surroundings (Art — Agent 04; FE — Agent 05)
- Player's plot remains the most recognisable and accessible focal point. Arrange roads/pathways with connected routes, benches, Vietnamese LED lights, shrubs, flowerbeds, trees and approved scenery; avoid unused empty space. Ambient props must not obstruct player placement/exit paths or read as buildable objects.
- Additional NPC-run shops/food stalls around the plot, naturally distributed rather than arranged in a rigid decorative row. Examples for visual review: bánh mì cart, nước mía / trà đá, fruit stall, flower shop, small noodle/food counter. Proposed starting set 4–5 distinct neighboring stalls, not a fixed gameplay requirement. Reuse approved existing elements where appropriate; new distinct neighboring shop assets require visual review before final use.
- Vendors stand or perform short idle service activity at their stalls. Ambient people can approach the other stalls, pause, interact visually, and leave. Background stalls are scene decoration and light animation only; no purchases or income in the player's ledger, no competitors' economies, no new player-controlled businesses/land/branches, no P2P, no staff hiring, no Gold/payment.
- Preserve Vietnamese scene references, camera/light direction, proportions, shadows and material texture from approved concept; no photorealistic or unrelated style.

## 4. NPC roles and visual identities (Game Design — Agent 02; Art — Agent 04; FE — Agent 05)
| Role | Visual cues | Behavior |
|---|---|---|
| Player's shop keeper / shop representative | Stable character identity, apron/serving outfit or compatible work accessory; stays at player counter | Idle, simple serving/hand-over pose; representing owner-run automatic service, NOT a controllable owner avatar or new employee system |
| NPC neighbor shop keeper | Consistent distinct shop-appropriate apron/work clothing/accessory; stable at assigned stall | Usually stays by stall, simple service loop |
| Customer | Everyday attire, may carry bag, cup, or other context-specific prop | Walk, approach, wait briefly, receive, leave or sit when supported |
| Pedestrian | Everyday attire; no purchase-specific indication | Walking / pausing / sitting on public paths, may pass shops without buying |

Roles should be legible primarily from silhouette, accessory and placement/behavior. If needed and approved, use a restrained selection/hover/interaction label, not a permanent label above every NPC. Do not use skin tone, gender, hair, age or disability as signals for selling/buying role, value, or willingness to pay. Preserve original approved NPC as an unchanged individual, not a replacement base that is recolored or altered.

### Art diversity
- Diverse male/female and varied age silhouettes (younger adult, middle-age, older adult; optional family pedestrians for scene variety; no demographic effects on demand).
- Multiple distinct hairstyles and hair colors, clothes/silhouettes, natural skin tones, accessories. Cohesive stylized 3D cartoon form, same isometric camera, readable scale, lighting, palette/materials and grounded foot placement. New variants must be original and match established art direction; do not replace or modify the locked original face, hair, clothing or art.
- Initial proposal for review: 6–8 distinct everyday NPC character designs + 3–5 vendor-character designs, with review sheet showing role, multiple angles, neutral/walk pose, and comparison to original NPC. Counts are suggested art production starting points only. Avoid palette-swapping identical silhouettes as the only variation.
- Produce/approve identity sheets separately from implementation. Source/rights/provenance, rig or frame metadata, alpha/pivot, direction and ground contact validated. Reuse existing animation principles: gentle opposing arm swing, visible knee flexion, stable foot contact. Simple idle/walk/receive/carry/sit, no facial rig or elaborate animation. Stalls and new NPC art are NOT automatically approved by this requirement; approve proposal first, preserve original asset locks.
- Owner-confirmed visible on-screen density acceptance target: Desktop 18–20 NPCs; Mobile 14–16 NPCs (including shop keepers, customers, and background passersby). Profile and optimize to achieve these targets; do not silently lower them or substitute a lower density as final acceptance. If actual device performance prevents the targets, report the evidence and request Owner approval before changing them. Mixed routes, staggered spawn times, idle durations, avoidance of exact duplicates alongside each other, and no synchronized loops. Use object pooling/LOD/cap/offscreen suspension if needed. Density never alters actual economy.

## 5. Game logic and architecture invariants (Agent 05/02/08)
- Ambient NPC visual controller MUST remain separate from authoritative game data. Role, visualVariantId, homeStallId, path/pose and animation timers are renderer-only metadata. No adding currency/inventory/orders on arrival, animation callback, frame tick, or passing time in visual controller.
- Visual customers receiving products at player's stall must represent confirmed sales from the existing domain/gateway; without valid coffee stock/demand/confirmed sale they may walk by or wait/leave, but never show a successful player sale. Multiple NPCs can represent separate confirmed units locally without double counts; deduplicate via existing confirmation/snapshot version and bounded display queue. High offline backlog is summarized by existing report, not replayed as false live sales. Other stalls' simulated gestures are scene decoration independent of player's sales.
- Preserve GameGateway, LocalGateway, confirmed-only session store, pending journal and clock/settlement contracts; do not change v0.20 approved domain values or save schema. Local data remains demo-only; future online adapter can supply verified sales/snapshots without rewriting renderer or UI. No Backend/Auth/Database/Hosting implementation before FE acceptance.
- Isolate viewport/HUD and Scene/WorldRenderer changes in FE modules. No new library/engine migration without necessity and review; no source overrides for current art lock.

## 6. Task order, acceptance and review
1. Agent 03/04: full-screen desktop/mobile composition and extended park review, placement of neighboring shops, role identification and NPC variation review sheet. Use current references/ART_LOCK (same art style).
2. Owner visual review of new assets (by sheet), then Agent 05 integrates approved visual assets. Continue v0.24 dependency/build work alongside; do not pretend TS/React compiled if toolchain missing.
3. Frontend verification: actual supported desktop/mobile viewport (390×844, 430×932, 1280×720, 1440×900 as suggested review sizes), no unnecessary world margins/page horizontal scroll, overlay controls function and do not obscure essential plot, correct projected pointer input. Verify the Owner-confirmed on-screen counts of 18–20 NPCs on desktop and 14–16 NPCs on mobile during normal busy gameplay; characters visibly distinct; vendor/customer difference understandable from screenshot, no blocking routes or walk-sliding.
4. Basic dev integrity checks: compare core rules and economic outputs before/after identical action sequence; no money/stock changes from ambient animation, rejected actions or replay; safe resize/unmount, hidden tab/reduced motion; measure frame time and memory on actual devices before release. Full integrated QA/security still at end per PROC-01.
5. Report completed work, unverified gaps, screenshots or review video when available, update AGENTS.md/SESSION_HANDOFF.md/GAME_PROJECT_CONTEXT.md/docs/DECISIONS.md/docs/PROJECT_STATUS.md/CHANGELOG.md and relevant visual approval records, respecting local changes. Do not mark new visual art final until Owner approval. No deployment or paid infrastructure until separately authorized.

## 7. Instruction for Codex
Read root AGENTS.md and existing latest context/decisions/ART_LOCK first. Add this document under tasks/ and record the Owner requirement in Decision Log without modifying D/E/U/V baseline. Continue active TASK-007F.1 build dependency work, then TASK-007F.2 incrementally; keep current functional UI contracts and approved NPC. Make a small visual review candidate before replacing live art. No need to ask Owner again about full-screen, livelier park, or diverse NPC direction; ask for review of newly designed art/role composition only. Report what was actually implemented versus proposed.

## 8. Implementation result — v0.25
- React/TypeScript/Vite compiled after installing dependencies; package lock included, build-time adapter fixes the UMD browser branch without editing locked original core/motion bytes.
- Full-viewport Canvas, floating HUD and desktop/mobile overlay panels. Four decorative neighboring stalls (bread, juice, fruit, flowers). 13 new NPC identities (8 pedestrians, 5 vendor/keeper), 8 back-quarter views, opposed arms and knee/foot motion candidate, simple merchant/visitor gestures. Original NPC and motion unchanged.
- Normal world has 19 NPCs desktop (1 original + 5 keepers + 13 ambient pedestrians/visitors), 15 mobile (1+5+9). Public routes outside private plot. Source asset candidates remain separate; new art needs Owner visual/pose review.
- Confirmed single-hour sales drive the original customer receive sequence; historical large catch-up not replayed. Neighboring gestures cannot mutate domain. No changes to economy/save schema, Cash, gateway, P0 functional panels or production infrastructure.
- Files: frontend/src/world, frontend/src/legacy/worldRenderer.js, frontend/src/style.css; demo/react_v025/CA_PHE_NHO_FRONTEND_v0.25_PLAYABLE.html; qa/frontend_v025; docs/technical/FRONTEND_WORLD_NPC_v0.25.md.
- Acceptance: implementation and technical test evidence delivered in review; visual acceptance, physical phone speed/foot contact and remaining original SKU sprite calibration/rotation still pending. Not a release.


## Kết quả kiểm chứng thực thi ngày 17/12/2026
- Build TypeScript + Vite: PASS. 23/23 Node tests, 37/37 art hashes exact. Core/motion/gait/art payload và contracts/localGateway/sessionStore byte-identical v0.24. Browser production UMD fix only config.
- Chromium actual engine: 4 file:// responsive viewport tests and 1 HTTP production dist/reduced-motion smoke, no page errors. 4 viewports each: canvas full viewport/no overflow, crowd counts consistent across 2.2s RAF sampling, ambient no storage changes, 5 panels, 10 cà phê + 10 sữa cost 30, +1h sells 10 cups with 126 Cash, correct pointer/touch placement of stool at (6,6) without debit, reload retains state.
- Desktop 1440×900 and 1280×720: 19/19; mobile emulation 390×844 and 430×932: 15/15. Headless RAF callback p95 ~16.7–16.8 ms, not physical device FPS or GPU benchmark. Browser test and screenshots in qa/frontend_v025.
- UI/scene and new variants still require Owner visual acceptance on device; frame-accurate contact, accessibility/full playtest, actual phone performance and art rights not final QA. Existing world SKU placeholders untouched by this task.
