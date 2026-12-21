# v0.28 candidate — QA
- 37/37 Node module tests (incl. 3 new terrain and timeline tests).
- TypeScript and Vite production build pass, standalone HTML 9,028,161 bytes. Existing large chunk warning.
- Chromium 158 headless emulated 1440×900, 1280×720, 390×844, 430×932: 4/4 complete flows. Indoor scene covers viewport; no horizontal overflow. Purchase cancel preserves cash; purchase deducts exactly 40 and adds one unplaced stool; confirmed visual pay/count → handoff → thanks → idle; free placement; keyboard camera exploration and terrain; queue, product receipt, harvest and reload. No page/console errors.
- 37/37 original art locks verified. All seven current retailer sprites embedded, rejected pose removed. Reviewed final handoff/payment screenshots; instant sprite switch avoids ghosting, mobile speech bubble below cashier.
- Physical mobile touch, real-user visual acceptance, extended FPS and overall QA/security gate not tested/completed. Public pads decorative only, no new ownership/economy change.
