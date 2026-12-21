# Frontend v0.28 — Shop motion & landscaped map
## Files
- frontend/src/components/Shopkeeper.tsx: gesture and receipt animation, independent aligned art layer; cleanup timers and reduce-motion CSS.
- frontend/src/components/ShopScene.tsx + App.tsx: selection acknowledge and confirmed purchase receipt. Pay/count/handoff/thanks only on gateway success, including retry.
- frontend/src/game/shopAnimation.js: 0, 650, 1300, 2150 and 3250 ms timeline.
- frontend/src/art/storeInteriorV028.json + assets/store_v028/: standalone embedded WebP assets; no hands-together pose or original rejected sheet in runtime assets. Background is a stocked general store, no customer dining furniture. Furniture remains inventory for sale.
- frontend/src/world/scene.js: terrain classification, cached deterministic grass pattern, padding/roads/curbs, dynamic inverse projection bounds, six landscaped decorative public pads. Original plot clip and actor/scenery rendering remain.
- frontend/tests/terrain-shop.test.mjs: original plot boundary, six pads, 36 camera combinations, stage boundaries.
- qa/frontend_v028: validation and screenshots.

## Constraints
No D/E/U/V approval overwritten. No item/catalog, pricing, revenue, demand, save key, game commands, purchasing authority or ownership expansion changes. Decorative pads cannot be placed on or bought. New art is review candidate; don't alter locked NPC. Pose-based motion with instant pose changes and CSS movement (no double-image blending), not skeletal 3D. No real-money payments. Mobile portrait product list remains below the shop. Later backend connects through existing GameGateway.
## Review
Inspect shop payment and handoff, verify pose identity and no dining table/praying; drag to outside park and inspect turf/pads. Physical device performance and motion remain Owner review. Bundle size warning remains due embedded art.
