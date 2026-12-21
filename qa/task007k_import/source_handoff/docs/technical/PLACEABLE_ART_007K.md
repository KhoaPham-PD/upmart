# Placeable Asset Adapter — v0.29 + TASK-007K
## Runtime
Import {placeableSources, placeableFrame, drawPlaceable, drawCarryProduct} from '../world/placeableArt007K.js'. Add placeableSources to the existing Image-loader map. Images decode once; no network. Keys prefixed 007k- to avoid atlas collision. Keep old visualFrame(cart r0, stool) to preserve approved rendering. Draw ground floor before build grid, then depth-sort objects; for non-legacy object/ghost call drawPlaceable(ctx, images, o, x, y, alpha) where x/y=project(...cellCentroid). Ground floor exactly 256×128 world px for 2×2, transformed from source floor top. Draw placed and ghost using same pivot. Draw shadow separately; floor no object shadow. Alpha/mirror transforms are scoped (save/restore).

## Rotation
Existing core cells() flips w/h by parity. Sprite frame() returns exact footprint/anchor/lightweight alternate mirror; front/rear not interchangeable art approval. For square props same shape at all angles. Do not change existing rotation game logic. Source cart B/C/D are straight-on candidate, not used as true isometric views. Do not replace cart r0 or stool source. Source art untouched.

## Product
Call drawCarryProduct(ctx,images,product,x,y,height=25) only with confirmed product key black or milk (or coffee_black/coffee_milk); returns false if missing/unknown. Call at hand/receive contact from TASK-007H; use actual type for order bubble/product handoff. Baked original NPC cup poses not altered; use no overlay if duplicate. No economy or customer state inside module.

## QA
Run node tests plus production build. Browser script in qa/browser-check.cjs expects local Vite port 5187 and standalone review gallery in parent of handoff; use env CHROMIUM_PATH, PLAYWRIGHT_MODULE and REVIEW_ROOT. Fixture state injected only into QA canvas; never persist or alter user's starting state. Original lock files rehashed 37/37 before packaging. Manifest source checksums retained. Browser screenshots show candidate calibrations; physical review and true 4-side art still pending.
