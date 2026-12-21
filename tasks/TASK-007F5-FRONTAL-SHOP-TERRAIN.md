# TASK-007F.5 — Frontal shop motion & terrain (v0.28)
Status: Implemented, Owner review pending. Stage 5 Frontend-first.

## Owner requests
- View from front of shop counter, animate cashier buying and paying instead of static background.
- Remove the fourth pose, row one (palms pressed together); acknowledge selection without praying or bowing.
- Remove dining table, seating and utensil holder from customer area; shop is a general-goods retailer, not a restaurant.
- Replace blurred extended map ground with sharp grass, visible paving and landscaped areas.

## Implementation
- Independent transparent cashier sprite overlay: wave, idle, blink, pay, count, handoff, thanks. Selection uses subtle CSS nod based on idle pose, no praying asset. Retail background redesigned with clear tile floor; stacked furniture remains merchandise. Prices, item list, buy quantities and exit unchanged.
- Successful session buyItem receipt alone triggers pay → count → handoff → thanks → idle; cancel does not animate payment. No additional wallet/inventory mutation. No API contract changes; same gateway for later backend.
- Seeded grass detail, paved paths/roads, six decorative public pads; quiet landscaping on outer terrain; no blurred stretched background. Only original private 8×8 plot buildable. Extra land purchase/placement is NOT part of this candidate.
- Original 37 ART_LOCK hashes retained; original outdoor NPC and approved walk remain intact. New retailer assets only.

## Acceptance
Source tests, production build, visual review and browser regression evidence in qa/frontend_v028. Owner to review front angle, gesture naturalness, retail layout, turf and public pads. Real device and playtest still pending. No BE/DB/Auth/hosting/payment/Gold/P1.
