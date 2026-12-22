# TASK-007M.1 — UI Kit V3.2 integration / frontend v0.32.0
Date: 22/12/2026. Owner: Human Owner. Execution: one Frontend agent, sequential UI/art/regression roles. Status: implemented review candidate; Owner acceptance pending.

## Goal / authorization
Owner requested reading new UI-kit files under docs/design on GitHub and implementing them, then requested resuming interrupted work. Source brief: docs/design-system/UPMART_TASK007M1_UI_KIT_V3.2_CODEX.md. Visual reference: design/UPMART_UI_KIT_V3.2_REVIEW.html, html.sun. Imported exact bytes from remote commit 734ae74f18f699aac85f673ba882497006751f96; no branch reset or replacement of newer local frontend.

## Delivered
See qa/frontend_v032/INTEGRATION_AUDIT.md for before/after mapping. Scoped kit tokens/style for live buttons, dock, cards, tabs, panels, modals, toast and collection. Real Cash + inactive Gold HUD follows all kit container bands; plus faces 22/19/18px inside 44px targets and vertical spacing corrected to avoid overlap. Counters fit full vi-VN values without modifying them. Cash plus explains actual pending collection; Gold plus explains unavailable acquisition/top-up. Neither sends a game command or writes Gold into saves.

Keep current cafe identity/status and inventory shortcut; no invented Player Level/EXP, Store Level or avatar/account data. No 007L upgrade flow exists, so none was fabricated. Native dialogs now explicitly contain Tab/Shift+Tab focus, focus on opening, Esc and return focus. Collection animates from the successful existing action only, targeting Cash; reduced motion retains immediate result without flight.

## File ownership / changes
frontend/src/components/CurrencyWallets.tsx, frontend/src/ui/ui-kit-v32.css and walletInfo.js, frontend/src/App.tsx/main.tsx, version/index metadata. Isolated frontend/qa wallet fixture and wallet text test. Imported reference docs/design files, current task/audit/QA/project docs and new demo/checkpoint. Existing world renderer, World component, NPC/gait, drag implementation, business panels/shop logic, core/contracts/gateway and save are untouched relative to v0.31.2.

## Validation / risks / gate
Commands, exact groups and limits: qa/frontend_v032/QA_SUMMARY.md. Existing large embedded-art bundle warning remains. No physical iOS/Android or FPS/audio acceptance. Moving-cup/seated limitations from v0.31.2 remain for Owner review; this task does not change motion. Stop for Owner UI/device review; no automatic release/next task/push/deploy. 007L/progression, actual Gold/007M.2 and environment/007M.3 remain dependencies outside scope.

## Handoff / rollback
Playable demo/react_v032/CA_PHE_NHO_FRONTEND_v0.32.0_PLAYABLE.html. v0.31.2 retained unchanged. Restore instructions checkpoints/RESTORE_v0.32.md; root manifest describes this new local source checkpoint. Earlier source-import/publish manifests remain historical evidence. No save migration or economy value changes.
