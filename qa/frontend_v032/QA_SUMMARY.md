# Frontend v0.32.0 — UI Kit V3.2 / TASK-007M.1
Date: 22/12/2026. Candidate for Owner visual/device review; no release acceptance implied.

## Validation actually run

- `npm test`: **64/64 pass** (module_checks.log), including current economy/gateway/idempotency/save, order/seller/seating, drag, directional carrying and read-only wallet explanation tests.
- `npm run build`: **TypeScript/Vite pass** (build.log). Existing embedded-art bundle warning remains: JS about 9.5 MB; no package additions or stack changes.
- **6/6 UI viewports**: 1440×900, 768×1024, 430×932, 390×844, 320×568, 844×390. Cash/Gold explanation via keyboard/mouse, CDP touch drag from wallet does not pan the map, real 44px target edges, modal initial focus/Tab/Esc/return focus, unchanged save, Gold UI=0, no overflow and kit primary green. ui_results.json / ui-check.cjs.
- **60 isolated wallet cases**: four values 0, 100, 12.500, 9.999.999 × 15 container widths on/around 575, 452, 394, 296, 245. Faces 22/19/18px, targets 44px, readable full values at ≥10px and non-overlapping vertical targets. Values exist only in frontend/qa fixture, never in a player save. ui_results.json.
- **24 isolated high-balance HUD cases**: four values × six actual viewports, using the real cafe identity markup. Wallets do not cover the identity or run outside the viewport. hud_stress_results.json / hud-stress-check.cjs.
- **2/2 transaction flows** (1440×900 normal; 390×844 reduced motion): cancel purchase leaves save intact, two rapid confirmation clicks purchase once, earn sales through real demo controls, Cash explanation never collects, rapid collect twice transfers once, stock fills through legitimate purchases then blocks overflow, insufficient funds blocks buying, invalid/valid menu prices, report/reload and mobile rotation 844×390. No money grant or direct save mutation. flow_results.json / screenshots.
- **4/4 service regression viewports** (1440×900, 1280×720, 390×844, 430×932): black/milk source images and actual cup draws, preparing/handoff, two seated originals, directional carry selection including rear-facing travel, read-only pending-cash info, collection once with five flight elements, reload without historical order replay. service_results.json.
- **2/2 drag/shop regressions** (1440×900 mouse, 390×844 native CDP touch): valid drop saves immediately/free, overlap blocks save, numeric placement has one action, reload retains layout, HUD stays fixed on map pan, 13 shop thumbnails contained. browser_results.json.
- **2/2 final selected-tab checks**: desktop/mobile furniture category selected tab matches kit yellow after fixing legacy CSS specificity. tab_results.json / *_shop_selected_tab.png.
- **2/2 production HTML offline** (1440×900, 390×844): no world placeholders, 13 decoded shop thumbnails, no page/console errors. The standalone uses the final production build; offline_results.json.
- **37/37 ART_LOCK** and **23 preserved source/art/config files** match v0.31.2: original core/animation, NPC renderer/traffic/carry adapter, World, business Panels/ShopScene, contracts/gateway/session and approved art/config unchanged. preservation.json. Two imported GitHub references match exact source blobs; source_provenance.json.

## Visual evidence and final change
Before/after captures use fresh starter 100 saves, the same layout/camera scene and six requested viewports; animated NPC timing is not a pixel-identical comparison. kit_sun_reference.png is the supplied review file in html.sun. Inventory, purchase modal, shop, full stock, reports and service captures accompany the results. Final tab highlight is shown separately in *_shop_selected_tab.png.

Full mapping and dependencies: INTEGRATION_AUDIT.md. Current game has no Player Level/EXP, Store Level, 007L upgrade flow or actual Gold ledger/earn/payment. These were not invented; Gold is inactive UI only. No demo theme/scenario/seed/iframe/innerHTML script enters production.

## Limits / issues resolved
Chrome headless on this Mac, emulated viewports and native CDP touch, not physical iOS/Android/FPS/audio acceptance. Owner visual and real-device review remains pending. No push/deploy.

Early QA caught modal Tab escaping and legacy CSS overriding primary/tab paint; scoped styles/focus handling were fixed before final checks. After interruption, two QA-only failures were corrected: reading derived inventory from the raw save instead of stock batches, and checking transient cash flight before React committed the UI. Final transaction/service runs pass; no save schema/economy change was made to address these script issues. The large bundle warning remains an existing limitation.
