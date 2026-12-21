# TASK-007H / v0.30 — QA and Owner handoff (18/12/2026)

Status: frontend review candidate; Owner visual/physical-device acceptance pending. No TASK-007I.

## Evidence actually executed

- `npm test`: **51/51** Node tests pass (43 existing + 8 customer/sales groups). Tests cover confirmed black/milk deltas and pending prices, no initial/stale/catch-up replay, stockouts/restock/capacity, FIFO and seller states, exclusive multiple stool reservations including added stool, occupied-chair removal, unavailable exit/pathfinding, no economic mutation during visuals, idempotent harvest/reload, and public vendors.
- `npm run build`: **pass**, TypeScript + Vite. Existing ~9.28MB JS chunk warning remains. Standalone rebuilt at `demo/react_v030/CA_PHE_NHO_FRONTEND_v0.30_PLAYABLE.html` (9,308,942 bytes).
- Original **37/37 ART_LOCK** hashes pass; original core/motion/npc_gait/articulated_walk bytes match v0.20 reference. Source art unchanged; only service source-pixel transforms and seated hip-anchored sway added.
- Full browser gameplay assertions completed at **1440×900, 1280×720, 390×844, 430×932**: approved starter 100, CTA stock purchase, default auto sale without +hour, both product bubbles/prices, seller preparing/handoff, two simultaneous seated customers, queue, exact harvest + five flight elements, save reload without replay, camera/Home. Each viewport recorded max 2 seated and max 4 queued. **The full runner exited nonzero at its final console-resource assertion (9 generic 404 messages, URL not captured); do not call this runner wholly passing.** Raw `browser_checks.log` is retained. `workflow_results.json` separates the completed behavior assertions from that failed resource assertion.
- Follow-up after HTML icon/title and visual refinement: **4/4 final Chrome smoke checks pass**, actual nonzero bubble bounds and decoded product icon, no HUD/cash overlap, two seated; **0 page/console errors and 0 HTTP responses >=400**. `final_smoke_results.json` and log are authoritative for this final resource/visual check. The follow-up uses isolated validated stock fixtures and manual +1 hour to shorten setup; the earlier full flows provide the default-auto evidence. A blank explicit favicon was added; the original generic 404 source was not conclusively attributed.
- Actual screenshots: `*empty.png`, `*black_order.png`, `*milk_order.png`, `*seated.png`; final refined UI/gesture images are `*final_order.png` and `*final_drinking.png`.

## H01–H08 results

| Requirement | Result |
|---|---|
| H01 | Empty-stock CTA opens existing inventory; approved starter; default 25s demo auto settlement. Existing owner-adjusted save kept, automatic 500000 override removed from bootstrap. |
| H02 | Confirmed product/qty/transaction-price bubble, camera-following anchor, product icons, hides on handoff and when outside safe HUD area. |
| H03 | Walking/queue/order/wait/receive/seating/drink/depart/unavailable; bounded wait, free-cell paths and exit yielding. Original approved walk preserved. Tight crossing/contact remains a visual gate. |
| H04 | Typed presentation receipts from consecutive confirmed report deltas; no extra stock debit/revenue; existing pending cash and once-only harvest kept. |
| H05 | Milk outage still sells black, coffee outage stops, restock resumes, capacity enforced by unchanged core. |
| H06 | Independent reachable stool reservations; multiple original NPC seated; added stools supported. Missing compatible art falls back to takeaway. Chair move/stash cancels reservation and routes paid customer out. |
| H07 | Existing player seller identity, greet/accept nod/preparing/handoff/thanks/idle, existing arm patches and source pixels. No new face or money/count/clasp pose. |
| H08 | Public vendor prepare/order/handoff synchronized with decorative customer; isolated from player economy. |

Audio reuses tap/cup/parcel/collect engine and existing master mute/visibility handling; no new speech or music.

## Open limitations / Owner review

1. Seated pose/contact is calibrated only for original identity and reachable, unrotated plastic stools. Other identity/rotated/bench choices use takeaway; no new approved poses were invented. Face texture has no distinct new smile frame.
2. Moving/stashing furniture can re-anchor exiting customers to a nearest reachable free tile at layout commit. This is grid navigation with simple yielding, not a general collision solver; dense crossings and foot/hand/seat contact need visual review.
3. Reduced-motion retains existing static-scene policy. Physical mobile touch, speaker/native voice quality and long-session/FPS review are not certified by these tests.
4. Preserve Stage 5 frontend review state. No backend/auth/DB/hosting/payment, public release or next-task approval inferred.

Rollback source and previous manifest are in `rollback/`; previous standalone versions remain. Core/save schema/keys and game gateway are unchanged. Build/dev commands remain in frontend/README.md. Only dependency version metadata changed to 0.30.0; no new runtime library.
