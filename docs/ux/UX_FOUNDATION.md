# TASK-004A — UX Foundation v0.1
Status: In Review, Owner approval required before visual design. Sources: ../../docs/UX_HANDOFF.md, BUILDING_SYSTEM.md, ECONOMY_SPECIFICATION.md, ITEM_CATALOG.md, MVP_SCOPE.md (under docs). D-001–018/E01–08 unchanged. P0 trusted backend prototype, P1 official account/hub/visit. No Gem, trading, branches, chat, auto-restock or new gameplay.
## IA
Entry → settle/load → Main Gameplay (S01). HUD: wallet, business status, stock warning; toolbar Build, Shop, Inventory, Menu, Report. Build owns placement/stash; Shop owns catalog and purchase initiation; Inventory owns purchase/discard/recovery; Menu owns prices; Report owns financial and offline summary; milestones shown in Shop. Contextual onboarding, errors and help; P1 account and hub/visit. No separate management dashboard required.
## Journey
| Stage | Action | Feedback | Risk / response |
|---|---|---|---|
| First entry | Receive starter once | Plot, cart, 2 stools, 100 C | Retry without duplicate grant |
| Prepare | Buy coffee/milk | Cost, capacity, wallet | Insufficient funds/full stock |
| Observe | NPC visual activity | Confirmed sales only | Hourly settlement may delay first sale; explain pending |
| Reinvest | Select stool or equipment | Price, unlock, footprint | Do not force purchase |
| Build | Preview, rotate, confirm | Validity and server result | Preserve old layout on failure |
| Return | Settle elapsed time | Offline summary, stockout | Retry safely; no cap |
| Grow | Buy machine/storage/modules | Progress toward unlock | No automatic purchase |
Target first-session orientation 5–10 minutes, not a guaranteed sale or upgrade. Test actual timing; no artificial rewards. Desktop 1280×720 and mobile 390×844 proposed; 44 CSS px touch targets, keyboard focus, text plus icon states, reduced motion, no hover-only controls. Vietnamese copy draft; localization not a new feature commitment.
## Review gate
Owner reviews navigation, panels, onboarding, build interaction, reporting, P1 separation. No visual direction, Figma, production implementation or actual usability test yet. See SCREEN_INVENTORY, USER_FLOWS, UI_STATE_MATRIX, WIREFRAMES and REVIEW_CHECKLIST in this folder.
