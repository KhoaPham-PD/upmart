# TASK-007F.3 — Explore, Service, Harvest & Shop
**v0.26 · 17/12/2026 · Stage 5 Frontend · Candidate / Owner review pending**
Roles: Agent 05 Frontend (implementation), 03 UX/UI (interaction), 04 Art (review assets), 02 Game Design + 08 Economy (cash conservation), 01 Director (scope/checkpoint).

## Owner request and implementation
- Full-screen map, mouse/touch drag to wider district; same private 8×8 plot. Bounds, arrows/Home, Về quán. Ten public stalls: bánh mì, nước mía, trái cây, hoa, phở, chè, bắp nướng, bánh cuốn, dừa tươi and Tiệm Vật Dụng. 41 desktop / 35 mobile map actors; visible subset varies. Existing 13 identities reused plus original, not every actor a unique outfit.
- NPC approach → order → wait → receive → carry/leave. Public visual cycles only. Player cart uses approved route and bounded representative confirmed-sale animations; two visual waiting patrons, alternate identities, modest gesture and package prop; not 1:1 ledger-to-NPC. New candidates do not have fully articulated seating/face actions; original choreography retained.
- Contact shadow at feet + light offset soft cast; visual review pending.
- Cash: sale proceeds held uncollected; tap blinking marker over player business to move to spendable wallet. No extra reward, expiry, fee, limit or real money. Only one private plot reserve; NPC stalls do not generate player Cash. Example 100 → buy 10 coffee+10 milk for 30 → wallet 70; +1 demo hour revenue 58 → pending 58, total 128; click → wallet 128. D/E price/demand/recovery retained; timing of spendability trial, Owner must review progression effects.
- Separate supplies building, marker or Mua sắm opens categorized catalog cards, details, price/lock states, existing placement confirmation/debit; no new SKU or other vendor purchases. Original Cash UI style, not reproducing external game design.
- Local demo manual +1/+24h, optional 25s/1h while visible (off default). Real 24/24 server not implemented. Local save, not secure ledger. Legacy file migration available only same origin.
- New generated stall/store art candidate, 37 original ART_LOCK hashes untouched. Original NPC and art/walk v0.18.3 unchanged. Other SKU rotation/world art calibration pending.

## Entry points
- demo/react_v026/CA_PHE_NHO_FRONTEND_v0.26_PLAYABLE.html; frontend/ React+TS+Vite.
- docs/technical/FRONTEND_EXPLORE_HARVEST_v0.26.md; qa/frontend_v026/.
- Gate: Owner desktop/mobile review density, shadows, service, collect, shop art/flow, spendability. FE active, no BE/DB/Auth/hosting/payment/P1. Final QA/security later.

## Evidence
FE regression v0.26: 30/30 module tests; 4/4 Chromium viewport full-screen, drag/swipe, home, stock, sale/pending, five cash flight elements, collect, store category and purchase, save reload; 37/37 locked file hashes. Emulated viewport only, not physical devices. Production build passes; bundle size warning (~8.2 MB single-file HTML).
