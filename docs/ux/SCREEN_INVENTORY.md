# Screen inventory
IDs represent views or overlays, not necessarily routes.

| ID | Phase | View | Required content | Next |
|---|---|---|---|---|
| S00 | P0 | Entry/load | starter grant or resume; settle before display | S01 |
| S01 | P0 | Gameplay | wallet, stock, NPC, status, toolbar | S02–S09 |
| S02 | P0 | Shop | catalog, price, footprint, unlock, owned count | S03 |
| S03 | P0 | Build | ghost, rotate, move, stash, confirm/cancel | S01 |
| S04 | P0 | Inventory | coffee/milk, used/capacity, buy/discard | S05/S08 |
| S05 | P0 | Supply confirmation | quantity, cost, remaining wallet and capacity | S04 |
| S06 | P0 | Menu | recipes, price bounds, estimated demand, pending hour | S01 |
| S07 | P0 | Report | revenue, COGS, gross profit, purchases, investment, wallet, sales, stockout, offline interval | S01/S04 |
| S08 | P0 | Recovery | eligibility, cooldown, exact discard and confirmation | S04 |
| S09 | P0 | Onboarding/help | contextual guidance, dismiss/resume; no forced purchase | S01 |
| S10 | P1 | Account | official auth, session errors | S01 |
| S11 | P1 | Hub | opt-in public snapshots, hide own shop | S12 |
| S12 | P1 | Visit | read-only snapshot, back to hub | S11 |

Desktop panels right; mobile sheets or full-height overlay when necessary. S03 uses scene with compact controls. S07 long report scrolls. S10–12 P1 only. No premium store.
