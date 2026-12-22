# v0.32.1 — Green button foreground contrast / 22 December 2026

Owner requested clearer white labels/icons on green buttons. Added one scoped on-green token #17360f, applied to enabled primary buttons, selected tools and restock CTA, and to the wallet plus glyph. Removed white text shadows/stroke and the plus's secondary shadow glyph. Background paint, approved raster icons and click logic are unchanged. Disabled states remain gray; spinner uses currentColor and follows the new foreground.

- TypeScript/Vite production build pass (build.log); existing large-art bundle warning remains. No new dependencies or gameplay tests added for this styling-only patch.
- Chrome headless 2/2 viewports: 1440×900 and 390×844. Computed foreground checked for restock, inventory primary, hover, selected tool, shop buy and confirmation; wallet plus CSS glyph checked. No text shadow/stroke, disabled palette retained, 44px wallet target and popup/cancel actions work; save unchanged. contrast_results.json and screenshots.
- Contrast calculation samples foreground against every CSS RGB gradient stop: primary/restock/shop/confirm minimum 5.27:1; wallet plus minimum 4.80:1. The old white at the brightest stops was about 1.23–1.26:1. These are computed stop ratios, not a whole-screen accessibility certificate; hover filter compositing, antialiasing and PNG pixel colours are not included.
- Final offline production HTML checked on the same two viewports for dark primary/plus and working wallet dialog (offline_results.json).
- Preservation: 74 frontend files unchanged relative to v0.32.0; App differs only in displayed version label. All 37 ART_LOCK hashes pass. preservation.json. PNG icons, source kit references, economy/core/save/API, NPC/motion, sizing, focus/targets and background palette preserved.

Browser/viewports are emulated Chrome on this Mac, not physical-device acceptance. Owner visual review remains pending. No push/deploy or new gameplay scope. v0.32.0 remains rollback.
