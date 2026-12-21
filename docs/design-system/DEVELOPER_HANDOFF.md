# Developer Handoff — Design System v0.8
## Overview
Product: Business Simulation Tycoon, working name My Business World. Người chơi là chủ xe cà phê; P0 private plot, P1 account/hub/read-only visits. UI/UX nguồn: U01–U08, docs/ux/. Visual master: ../../references/VISUAL_MASTER_REFERENCE.png. Tokens: ../../design/design-tokens.json + CSS export. Không có Figma file, high-fidelity screen spec cuối cùng hay stack đã chọn.

## UI structure & component mapping
| Screen / entry | Components | Hành vi / result |
|---|---|---|
| S00 Entry | CMP-19 | grant/load once, settle rồi S01; retry nếu lỗi |
| S01 Gameplay | CMP-03/04/05/18 | HUD confirmed, 5 tools; không premium |
| S02 Shop | CMP-06/07/10 | catalog price/footprint/owned/lock → S03 preview, không charge |
| S03 Build | CMP-02/12/13/11 | drag/tap rotate/confirm move stash; server xác nhận; success S01 |
| S04 Inventory | CMP-08/09/10/17 | quantity draft, purchase/discard/recovery |
| S05 Confirm purchase | CMP-11 | kiểm tổng giá, post-capacity, post-balance, cancel/submit |
| S06 Menu | CMP-14/01/10 | edit price integer, pending effective time |
| S07 Report | CMP-15/16/19 | đọc report/return summary; nhập hàng nếu hết |
| S08 Recovery | CMP-17/11 | 5 cà phê, exact discard consent; cooldown; refresh khi commit |
| S09 Onboarding | CMP-18 | guide/dismiss, không forced purchase |
| S10 Account (P1) | CMP-21/19 | phương thức auth TBD |
| S11 Hub (P1) | CMP-20/19 | opt-in browse own/public snapshot |
| S12 Visit (P1) | CMP-20 | read-only; back Hub, không edit/buy |

## Interactions & validation
| Trigger | Preconditions | Expected response | Failure / edge |
|---|---|---|---|
| Select shop item | unlock and count from catalog/server | preview geometry, proposed price | locked show condition |
| Confirm placement | valid local footprint + money + owned state | server settle/validate/atomic commit | error old state retained, refresh if stale |
| Rotate/move/stash | owned or draft placement | rotate 90°, draft; confirm separately | no sole cart removal, path check; stash no refund |
| Buy supplies | integer quantities, nonnegative, total within remaining capacity and confirmed Coin | confirm screen; submit; update after success only | full/insufficient/error; retry same request |
| Discard | qty in confirmed inventory, consent | exact quantity and no refund | cancel no change |
| Change price | 3–8 black, 4–10 milk, integer | estimate (not guaranteed), confirmed/pending with next-hour server boundary | validation/reconfirm |
| Claim recovery | no sellable recipe, Coin<2, cooldown + capacity consent | add 5 coffee and discard exact amount atomically | cooldown timestamp; no pay |
| Return/report | server settle | interval, sales, stock, revenue, gross profit = revenue−COGS | stale/error, no fabricated zero |
| Visit | P1 public or own valid access | read-only snapshot | hidden/unavailable back Hub |

Field validations originate from Economy Specification and catalog; precise copy proposed in Interaction States. API method, endpoint and error envelope TBD TASK-006. UI accepts server state wallet, inventory, inventory_capacity, catalog_version, layout_version, owned_items, unlocked_tiers, prices, sales_count, last_settled_hour, fractional_carry, last_recovery_at as logical model reference, not new schema. No client-controlled income. Input preview estimates are non-authoritative. P1 ownership enforced by server. Unknown timeout: query/retry same request ID. 
## Acceptance
- Given 100 Coin, 40/120 stock, 10 coffee and 5 milk draft, total 25 and projected 75 wallet, 55/120 stock; until server commits, confirmed balance and stock remain unchanged.
- Given invalid layout (overlap, bounds, blocked path) confirm disabled + reason; given server rejects, old layout remains.
- Given insufficient Coin or full kho, action unavailable with text; after correction draft becomes valid.
- Given 0 Coin/120 milk/0 coffee, consent to discard 5 milk and claim 5 coffee; cancel unchanged; server cooldown prevents repeated claim in window.
- Given price change, retain current until effective hour; no sale due to visual motion.
- Given loss of connection during commit, UI labels stale/unknown; same request ID not new mutation. Actual idempotency test deferred backend.
- Given S12, no build/financial edit ability; back Hub.
- Given keyboard/touch/reduced motion and 320/390/1280 viewport, primary controls accessible, no accidental commit from close. Verify on actual screens TASK-004D/007.
## Ready with open questions (design review, not ready for production development)
Approved: visual style + U01–U08 + D/E decisions. Pending Owner review: exact tokens/font, component hierarchy and responsive dimensions, motion and art pipeline. Unknown: auth method, actual server update cadence and equivalence (hourly vs onboarding target), report period selector, scene fitting, NPC animation budget, font files/license and asset manifest. Owner review before high-fidelity. After high-fidelity, QA screen variants and technical architecture before coding. No Figma source yet. Design QA tests here are reference/preview-level, not implementation.
