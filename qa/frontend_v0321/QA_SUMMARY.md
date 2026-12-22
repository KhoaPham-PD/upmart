# v0.32.1 — White labels/icons with shadow / 22 December 2026

Owner clarified: keep white label/icon fill on the existing green background, add shadows to make them stand out. The earlier dark-fill draft is superseded; its QA evidence is retained only under superseded_dark_foreground/ and is not this candidate.

## Delivered
White #fff fill retained. Enabled primary, selected dock and restock labels use a .45px dark green #17360f stroke, four-sided 1px text edge plus 2px/3px depth shadow. Wallet plus uses white fill with dark drop-shadow edges and a 1.5px offset backing glyph. Original raster button icons receive a small drop shadow only; no recolour/replacement. Busy spinner retains its current colour and gains shadow. Green paint, geometry, disabled gray, 44px targets and click logic remain unchanged.

## Actual QA
- TypeScript/Vite production build pass (build.log), with the existing large embedded-art bundle warning. No new package or unit test for this visual-only patch.
- 2/2 Chrome headless viewports: 1440×900 and 390×844. White fill, dark stroke/layered shadow checked on restock, selected tool, inventory primary/hover, shop buy and modal confirm. Wallet plus remains white with dark drop-shadow. Disabled palette retained, 44px target, popup/cancel and save unchanged. contrast_results.json and current screenshots.
- 2/2 final offline production HTML viewports: white primary/plus retained and wallet dialog opens/closes (offline_results.json).
- Preservation: 74 frontend files match the v0.32.0 source snapshot; App only changes its displayed version label. All 37 ART_LOCK hashes pass (preservation.json). Foreground/shadow CSS and version metadata are the only frontend changes.

This is visual/computed-style verification, not a numerical contrast/accessibility certificate from shadows. Emulated Chrome on this Mac, not physical-device acceptance. Owner visual/device review pending. No gameplay/economy/save/API/animation changes, no push/deploy. v0.32.0 remains rollback.
