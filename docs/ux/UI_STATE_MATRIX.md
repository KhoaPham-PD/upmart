# UI State Matrix
| Screen | State | UI response |
|---|---|---|
| All | Loading / network offline | Skeleton or last confirmed data labelled stale; retry; mutations unavailable |
| All | Pending / timeout | Show processing; no optimistic Coin; retry same request ID |
| All | STALE_VERSION | Refresh; preserve draft where valid; reconfirm changed cost/layout |
| S01 | Selling / no coffee / no milk | Status text; no coffee stops sales; no milk black remains available |
| S01/S07 | Settlement pending | Show last settled hour; no fake revenue |
| S02 | Locked / owned limit / insufficient Coin | Show condition, count, cost; disable purchase |
| S03 | OUT_OF_BOUNDS / OVERLAP / PATH_BLOCKED | Ghost + reason; confirm disabled; move/rotate/cancel |
| S03 | Valid / server rejection | Confirm enabled; on reject preserve old layout and draft |
| S04/S05 | Empty / full / insufficient Coin | Quantity bounds, capacity and cost; offer discard only by consent |
| S06 | Invalid / pending price | Integer bounds; current and next effective hour |
| S07 | No sales / report error | Zero values only when confirmed; retry otherwise |
| S08 | Eligible / cooldown / full milk | Exact discard, next eligible time, confirmation; no payment |
| S10 | Auth failure / expired | Reauthenticate, no lost confirmed state |
| S11/S12 | Empty / hidden / unavailable | Return to hub; no edit or buy |

Every state uses text and icon, not color alone. Focus returns to trigger after modal; screen reader status announcement; keyboard escape cancels preview only, not committed request. Error copy is proposed, API contract unchanged.
