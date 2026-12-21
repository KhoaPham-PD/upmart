# v0.29 — QA
- 42/42 module checks passed, including 5 new audio engine tests and updated receipt sequence.
- TypeScript + Vite production build passed; 9,301,008-byte offline HTML. Existing large bundle warning remains.
- 4/4 Chrome headless viewport flows: 1440×900, 1280×720, 390×844, 430×932; 21% cashier scale, smile/handoff/thanks/idle, exact thank text, cancel unchanged cash and no voice, delivery/stock/collection/placement/reload. Audio decoded and started using actual browser Web Audio API: no autoplay before interaction, park/indoor loops, synthesized fallback voice, toggle mute persists reload, re-enable. Native local voice selection/error fallback tested in mocked engine. No browser console/page errors.
- 37/37 original ART_LOCK hashes match. Final thanks screenshots reviewed desktop/mobile; no waving or money-taking pose during transaction.
- Actual speaker quality, loudness, device-specific installed Vietnamese voices, touch/silent mode and real playback naturalness remain Owner review. No physical mobile, full QA/security or online release certification.
