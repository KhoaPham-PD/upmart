# v0.31 — approved TASK-007K art on the current frontend

14 item mappings and 5 product images now share the approved source. Known catalog objects use real sprites; floor is ground-layer art. Original cart r0/stool world renderer and NPC baked poses are preserved. The shop, build thumbnails, confirmed order and typed handoff/carry use the imported images. Controls/economy/save keys are unchanged; no v0.29 replacement.

59 Node groups / TypeScript+Vite build pass. Four viewport asset (56 indices each), drag/shop and service/harvest regressions pass; offline candidate passes two viewport smoke checks. Read qa/frontend_v031/QA_SUMMARY.md for actual evidence and limitations. Run commands as below. Current offline file: demo/react_v031/CA_PHE_NHO_FRONTEND_v0.31_PLAYABLE.html. Stop for Owner integration review.

---

# v0.30.1 review revision

Use **Xây dựng** to click/touch and drag placed objects on the map. Release previews a snapped location; confirm to persist, or cancel. Invalid previews cannot save. Outside Build mode, dragging pans the camera. Shop images are contained; public orders use product pictures. Run dev/test/build as documented below. Evidence: qa/frontend_v0301/QA_SUMMARY.md.

---

# v0.30 — TASK-007H review candidate

Run `npm ci`, then `npm run dev` from frontend/. Buy stock via **Nhập nguyên liệu** or **Kho**; default auto demo settles once per 25 seconds while visible with coffee in stock. Confirmed order bubbles display the product, quantity and transaction price. Collect pending cash with the map marker. Existing saves and mute preference persist. Starter stays 100; the previous owner-only 500000 adjustment is no longer automatically applied to new saves.

Validation: `npm test`, `npm run build`. Browser runner: `PLAYWRIGHT_MODULE=/path/to/playwright CHROMIUM_EXECUTABLE=/path/to/chrome node qa/frontend_v030/browser-check.cjs` from project root; optional CAFE_URL / CAFE_VIEWPORTS env. Playwright is test tooling installed separately, not a game dependency. Final Node tests: 51/51; build pass; four viewport gameplay assertions completed; final smoke 4/4 without console/page/resource errors. Initial full runner resource failure is retained and described in QA_SUMMARY.md. See qa/frontend_v030 for actual evidence and limitations, and tasks/TASK-007H-CUSTOMER-ORDER-SALES.md for scope.

Offline review: demo/react_v030/CA_PHE_NHO_FRONTEND_v0.30_PLAYABLE.html. Source rollback: qa/frontend_v030/rollback. Previous version documentation follows as history.

---

# Cà Phê Nhỏ — Frontend v0.25 review
React 19 + TS + Vite, Canvas 2D, local demo, no backend/account/cloud or payment. Owner can double-click demo/react_v025/CA_PHE_NHO_FRONTEND_v0.25_PLAYABLE.html (offline production React bundle, no CDN).
 
## Local development
Node 22+ and npm:
```sh
npm ci
npm test
npm run build
npm run dev
```
`npm run preview` serves production dist; `node scripts/standalone.mjs path/to/demo.html` packages single file. package-lock included; Vite build and module tests executed. Static dist base "./" suitable for later authorized static hosting.
## v0.25
Canvas full viewport; 4 new neighboring decorative stalls; 13 original candidate identities plus locked original, 19 desktop and 15 mobile, ambient render only. src/world modules separate; user plot 8×8 and all domain/gateway/save unchanged. New art not yet approved; full physical mobile QA and calibrated in-world extra SKU / cart rotations still pending. See ../docs/technical/FRONTEND_WORLD_NPC_v0.25.md and ../qa/frontend_v025. No hosting deployment. v0.24 below is historical.
 
---

# Cà Phê Nhỏ — Frontend v0.24 foundation
TASK-007F.1 (17/12/2026). **Source candidate, not a built or deployed demo.** 
Owner approved Stage 4 visual design and authorized Stage 5 Frontend-first. This folder is an independent frontend project: React 19, TS, Vite, existing Canvas 2D. No online service dependency, backend, DB, authentication, cloud credentials or paid hosting.
## Run after dependencies are available
Use Node.js 22+ and npm. Network access to npm registry is required the first time.
```sh
npm install
npm run test
npm run build
npm run dev
```
For review, open the development URL printed by Vite, or `npm run preview` after build. Commit the generated `package-lock.json` for reproducibility before using npm ci. It has not been generated in this environment. No successful compilation or browser run in this checkpoint: npm run build returned tsc not found. Version constraints are initial candidate, not an audited production dependency lock.
GitHub Pages / Vercel: static `dist/` only after build succeeds, visual review, Owner authorization and provider eligibility. Vite base './' for subpath deployments. No authentic account data, no full checkpoint/public original asset sources, no real payments. No workflow/upload/deployment has been initiated. GitHub repository will be requested only when needed for deployment.
## Structure
- src/App.tsx: React state and five P0 panels.
- src/components/: semantic React HUD/panels, modal, World mount.
- src/legacy/: core + motion/gait exact copies, approved ART content, world renderer extracted into per-canvas lifecycle; no financial mutation within renderer.
- src/game/contracts.ts: typed action/envelope/view + GameGateway, separately injected DemoControls.
- src/game/localGateway.js: deterministic reference core, simulated date, isolated v0.24 demo storage and receipts.
- src/game/sessionStore.js: gateway injected, confirmed-only state, pending retry, version guard, optional durable PendingJournal required when online.
- src/game/presentation.js: read-only hints. Never grants authority.
- src/art/catalog.json: 14 approved visual reference thumbnails. Full in-world sprite calibration/rotations, ground contact and occlusion pending; existing placeholder art for those SKUs retained until implemented.
- tests/: 16 Node unit/module checks (domain parity, state contract, pending journal, simulated Canvas lifecycle). This is not the final QA/security phase.
## Online migration boundary (future, not implemented)
1. Inject a real online GameGateway; remove DemoControls in online mode. HTTP/auth transport and status normalization in gateway, not JSX.
2. Match existing state/command DTOs; map backend authoritative response; no user-supplied settlement clock, balance, player ID, or invented sale. Backend verifies account/plot, versions, idempotent request and transaction. Server real-time lazy settlement; client NPC movement is decorative.
3. Inject durable PendingJournal scoped to authenticated account+plot, persist validated exact envelope before sending, restore on reload after identity resolution, clear only on confirmed result. Define logout/identity switch behavior; never replay old account's request. Scope-specific online adapter and actual backend are not implemented.
4. Demo state and receipts are untrusted, not transferable as online balances. Separate save key from v0.20; old demo remains untouched; future online starter server-issued once. No sign-in required in demo. No guarantee that every future API detail can remain unchanged; transport, auth, sync, error and security integration remain development work.
## Existing limitations
- React/TS/Vite dependencies unavailable locally: source written, JS syntax/module checks pass, actual TSX compile/browser review NOT RUN.
- World renderer retains v0.20 placeholders for all assets other than cart A/stool. Newly approved sprites are visible only as catalog thumbnails; next step calibrated in-world export, anchors, correct rotation/source identity, depth, canopy/floor/seat/hand contact. Original NPC artwork and v0.18.3 motion retained byte-identically.
- LocalStorage is a disposable demo, not secure or multi-tab coordination; storage failure visibly changes to memory-only. No cloud/server, P1, Gold, payment. Existing v0.20 standalone is the browser-playable rollback, not this React build.
