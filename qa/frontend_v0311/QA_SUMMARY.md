# v0.31.1 — TASK-007K.1 QA / 22 December 2026

Candidate awaiting Owner review; automation is not physical-device acceptance.

- `npm test`: **60/60 pass**. Includes enlarged seated hip-to-seat contact at multiple world positions, pointer cancel, off-canvas release, and lost-capture duplicate suppression; existing economy/gateway/save/sales/art coverage retained. Log: module_checks.log.
- `npm run build`: TypeScript and Vite production pass. Existing ~9.5 MB embedded art JS bundle warning remains; no dependency/stack changes. Log: build.log.
- Chrome headless **6/6** viewports: 1440×900, 1280×720 mouse; 390×844, 430×932, 320×568 and 844×390 native CDP touch. Valid drop saves free without modal, invalid overlap doesn't save, numeric placement needs one button, reload preserves layout. HUD rectangles stay fixed during map drag and after release; no tested controls exceed viewport, document has no horizontal overflow. All 13 shop thumbnails decoded and contained. Zero page/console/HTTP errors. review-check.cjs / browser_results.json / screenshots.
- Customer/seller regression **4/4**: confirmed black/milk images and cup draws, preparing/handoff, two reserved original seated customers, harvest once, reload without order replay. No extra stock/revenue mutation by rendering. Seat display factor 1.30 confirmed; original hip/seat marks alignment unit-tested. service-check.cjs / service_results.json / screenshots.
- Production single-file HTML in true offline Chrome context **2/2** (1440×900, 390×844): zero placeholders, 13 decoded shop images, no console/page errors. offline-check.cjs / offline_results.json.
- Preservation: **37/37 ART_LOCK** hashes and 17 baseline modules/art/config checks unchanged, including original art, core/motion/gait, economy/save gateway/session, sales traffic, approved TASK-007K embedded images. preservation.json. The existing /upmart/ base is preserved; standalone bundler now handles this path.

## Evidence limits and review
Chrome headless with emulated viewports/input on this Mac, not real iOS/Android hardware. No FPS/performance benchmark or audio acceptance is claimed. Terrain/overlay cache changes reduce repeated work; perceived smoothness, browser toolbar resizing, seated scale and hip/seat visual contact require Owner review on the phone. Initial service run was interrupted by a Vite hot reload while source was still being finalized; the recorded final run completed on stable source.

Owner items 1/4 remain approved as stated; no broader release approval inferred. Items 2/3/5 are this revision. No runtime art source, Economy, save schema/API, Backend/Auth/DB/payment or next gameplay task changes. No GitHub push or deployment in this task. v0.31 remains rollback.
