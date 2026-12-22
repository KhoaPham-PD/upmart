# TASK-007M.1A — White green-button labels/icons with shadow / v0.32.1
Date: 22/12/2026. Frontend, single agent. Status: review candidate.

Owner first reported poor contrast, then clarified to retain white labels/icons on green and use shadows. The dark-fill draft was never delivered as an approved checkpoint and is superseded. Final implementation keeps #fff fill, adds dark green .45px text stroke, crisp edge and depth shadows, and white wallet-plus glyph with dark drop-shadow/backing. Raster button icons keep their pixels/colours and gain a small drop shadow; spinner inherits its original currentColor with shadow. Background, layout, targets/disabled states and actions stay unchanged.

Build and targeted 2-viewport browser/offline checks: qa/frontend_v0321/QA_SUMMARY.md. No CSS-mirroring unit tests added; earlier v0.32.0 module suite remains historical baseline, not claimed rerun. 74 frontend files unchanged, App version label only, 37 ART_LOCK pass. No Economy/save/API/NPC/animation, Gold/progression, backend or publication change.

Playable: demo/react_v0321/CA_PHE_NHO_FRONTEND_v0.32.1_PLAYABLE.html. Keep v0.32.0 rollback; see checkpoints/RESTORE_v0.32.1.md. Owner visual/physical-device review remains pending.
