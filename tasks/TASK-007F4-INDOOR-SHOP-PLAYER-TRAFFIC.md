# TASK-007F.4 — Indoor Shop & Player Cafe Traffic
17/12/2026 · v0.27 · Stage 5 Frontend · Owner review pending.
Agent roles: 01 Director (scope), 03 UX/UI (scene + shopping), 04 Art (interior candidate), 05 Frontend (implementation), 02/08 (purchase integrity, service rules), 07 (local regression only). No independent agents commissioned.

## Owner feedback
Remove supplies storefront from outdoor world. Mua sắm opens a full-window actual shop interior with shelves of goods and a female shopkeeper behind checkout. Desktop right product list with prices, quantity, buy; left Exit returns to business. More NPCs visit the player's cafe than individual public NPC stalls.

## Implemented
- New separate full-screen indoor scene (13 existing catalog items; no cart), background original 3D-style interior art with shelves, stools, phin coffee tools, coffee machine, plants and female shopkeeper. Art is static review candidate, not independently walking avatar/animation or interactive shelves. No outdoor storefront, exterior store marker removed; other nine stalls remain intact as ambience.
- Desktop right list; mobile portrait lower sheet with upper art visible. Categories, item selection, unit price, quantity +/− or input, subtotal, confirmed purchase, balance, lock/limit/sold ownership states. Back returns to same outdoor camera (renderer paused while indoors). No external game art.
- New buyItem additive local gateway command: buy integer quantity into existing unplaced layout inventory; catalog same prices/requirements/count limits; atomic all-or-nothing, idempotent and version guarded; uses only spendable Cash, not pending proceeds. Existing Build lets user place purchased item freely later. Existing core machine/storage ownership effects apply upon purchase (same result as historical place then stash); label this trial decision, Owner may review.
- Private cafe traffic coordinator initializes 5 desktop/4 mobile inbound visitors, target 6 desktop/5 mobile when stock or confirmed service tokens; FIFO line with one service at counter, visitors physically travel to and away from plot; public stalls only one customer each. Queue starts along existing validated route, with separate shortest reachable outward route when possible. Original approved walk sprites unchanged; original visitor may sit using original motion, others carry and depart. Visual overlap possible at corners or narrow constrained routes; playtest.
- No invented revenue: confirmed single-hour sales create bounded presentation tokens, only those guests show receive/carry. If sold out and no tokens, visitors leave empty-handed. Visuals not a 1:1 persistent accounting ledger, possible representative misses due to layout reset/background. New demo auto clock defaults enabled with stock, while visible, every 25s per demo hour; can disable/use manual +1h. No real 24/24 server yet. Cash collect rules unchanged.
- Preserve all approved art hashes, D/E/U/V and P0 economy parameters, no BE/DB/Auth/hosting/Gold/payment/P1.

## Review
Desktop/mobile: separate full-screen art, product list placement, item quantities, purchase/exit, placing bought objects without second charge, cafe queue and movement when stocked, absence of fake sale when empty. physical-device and art/animation refinement pending.
Entry: demo/react_v027/CA_PHE_NHO_FRONTEND_v0.27_PLAYABLE.html; frontend/; docs/technical/FRONTEND_INDOOR_SHOP_TRAFFIC_v0.27.md; qa/frontend_v027/.

## Evidence
QA v0.27: 34/34 module tests; 4/4 Chromium emulated viewport full-screen store, quantity selection/cancel/purchase, free placement, queue/order/receive, harvest, save reload; default auto demo browser smoke confirmed revenue 58 after 25s and receiving NPC, 37/37 original ART_LOCK hashes. Production build passes (inline HTML 8.6MB bundle warning). Chưa physical device/Owner release review.
