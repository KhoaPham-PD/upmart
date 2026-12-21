# User flows
## F01 first session
S00 → load/grant once → S01 → contextual S09 → S04 → S05 (quantity, cost, confirm) → server settle + validate + commit → S01 → observe NPC → S07 confirmed report → optional S02/S03. If pending hour, explain timing; no fabricated sale. Skip tutorial allowed (UX proposal).
## F02 return
S00 → settle elapsed completed hours → S07 offline interval summary → S01 or S04 if stockout. Network failure → retry same request; do not show new balance until confirmed. No time cap, no sales beyond stock.
## F03 build
S02 select unlocked SKU or S03 select owned item → ghost on 8×8 → rotate 90° / move → validate bounds, occupancy, path to cart and seat → confirm → server settle/version/price/ownership validation → atomic commit → S01. Invalid: reason + reposition. Cancel free. Stash no refund, owned item re-place free; cart cannot be removed if sole service point. Preview does not interrupt live business. Stale: refresh, revalidate, reconfirm, never silently charge.
## F04 inventory
S04 choose quantities → S05 show total and resulting capacity → confirm → server → success/insufficient Coin/full/stale. Discard separate explicit confirmation, no refund. No auto-restock.
## F05 price
S06 select integer black 3–8, milk 4–10 → show estimate and current vs pending price → confirm → effective next hour boundary per spec. Black available whenever coffee exists; no disabling all menu. No automatic pricing.
## F06 recovery
S04 no sellable recipe → if wallet >=2 and full milk stock, confirm discard enough for coffee then buy; if wallet <2 and cooldown eligible, S08 shows 5 coffee and exact milk discard needed → confirm atomic claim → refresh. Cooldown: server next eligible time, no payment. Cancel leaves stock unchanged. No direct Coin grant.
## F07 P1
S10 authenticate → S01 → S11 opt-in publish/hide own snapshot or browse → S12 read-only → back. Private/unavailable snapshot shows error and return. No purchase or edit on other plot.
## Shared transaction pattern
Preview → pending → authoritative success or recoverable error. Disable duplicate submit while pending; timeout means unknown result, query/retry same request ID. New request only after resolved or explicit new intent.
