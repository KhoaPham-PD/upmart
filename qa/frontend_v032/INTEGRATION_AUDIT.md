# TASK-007M.1 integration audit / v0.32.0

Input: Owner requests the UI kit newly uploaded to GitHub. Read/import only the two reference files at commit 734ae74f18f699aac85f673ba882497006751f96. Exact blob and SHA-256 hashes are in source_provenance.json. The remote frontend is v0.31.0; the implementation continues the newer local v0.31.2 with existing uncommitted fixes retained. No pull/reset or older demo source overlay.

## Before → after / source mapping

| Area | Before | Applied in live frontend |
|---|---|---|
| Wallet HUD | Cash + inventory counters, no Gold UI | CurrencyWallets.tsx: Cash then Gold, cream raised cards, current approved Cash image, kit CSS gold bars, green plus faces; inventory shortcut kept next to demo/audio controls |
| Wallet responsive sizes | Screen media rules | Container wallet-area with all six kit bands; plus face 22/19/18px inside a real 44px button; vertical gap 13px produces non-overlapping 44px centres |
| Counter formatting | vi-VN | Retained; reset font to base, fit down to 10px, grow card if still necessary; full value in accessible label; no ellipsis/value mutation |
| Cash/Gold plus | Missing | Read-only information dialog; actual cash/pending proceeds text; inactive Gold=0 only in UI, no save field, grant, conversion or payment command |
| Player profile/EXP, Store Level | No player account/progression fields | Keep real cafe identity/status; do not invent avatar/player name, level or EXP bar. Deferred to actual progression/account/007L integration |
| Buttons / dock | Muted existing palette | Scoped light V3.2 cream, bright green primary, yellow selected tab, red destructive, gray disabled; raised shadows, hover/press/focus and busy indicator |
| Shop/cards | Approved 007K thumbnails and categories already present | Retain current full-screen indoor shop, quantities/limits/reasons/purchase modal; apply kit card/tab/panel surfaces. No catalog/economy/action change |
| Inventory / upgrade | Real stock/capacity/recovery; no 007L upgrade workflow | Style existing inventory rows/progress and validation; no invented upgrade price, progression or new controls |
| Build | Valid immediate drop, single-button numeric placement | Preserve current code and rules; kit panel/button styling only |
| Menu/report | Current units, price checks and accounting | Preserve implementation, style panels/cards; pending cash remains distinct from spendable wallet |
| Modal/toast | Existing confirmations/toast | Add information state, explicit Tab trap, initial focus/Escape/return focus; cream frame, 240ms popup/220ms toast; notifications keep focus |
| Collection/motion | Confirmed single collection, five paper pieces | Target current Cash card; each paper arc 630ms, existing cleanup covers delayed pieces; reduced motion updates balance without visual flight |
| NPC/world/save | v0.31.2 direction fix and v0.31.1 drag/mobile | Renderer, NPC/traffic, world input, locked core/art/motion, contracts/gateway/save unchanged |

## Required dependencies intentionally not fabricated
No 007L implementation, Player Level/EXP, Store Level, Gold balance/earn/top-up commands or account profile exists in the current local or inspected remote source. The referenced master context file is absent. Gold and inventory gameplay extensions are 007M.2; environment is 007M.3. These are separate dependencies, not invented UI seed data. Existing cart/kiosk/shop SKUs retain current rules. No new backend, authentication, DB, hosting, package or payment.

## Isolation and evidence
Only reusable live CSS tokens/components were ported. No review theme switch, scenario selector, seeded stock/currency/progression, sample background, demo innerHTML script or iframe enters the production app. frontend/qa/wallet-fixture.* is a separate dev-only input not imported by main.tsx or emitted by the normal single-index production build. High-balance tests run there, not in the player's save. Before/after six-viewport screenshots and kit_sun_reference.png are retained here. Desktop/mobile selected-tab screenshots reflect the final CSS cascade correction.

Review remains pending: Owner visual comparison and real phone input/performance/audio. Automated viewports are not physical-device acceptance. No push/deploy performed.
