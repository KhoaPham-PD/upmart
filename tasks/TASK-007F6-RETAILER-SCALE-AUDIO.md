# TASK-007F.6 — Retailer scale, simplified gesture & audio v0.29
Status: Implemented / Owner review pending. Phase 5 frontend-first.
## Owner change
- Bà chủ quá to; thu nhỏ để cân đối không gian/quầy.
- Bỏ nhận tiền; mua hàng chỉ cười, đưa hàng và nói "Cảm ơn quý khách!".
- Bổ sung âm thanh game.
## Implementation
Retain identical character identity and background. Keeper width is 21% of art stage, previously 28% (25% relative reduction); fixed waist/counter anchor, same desktop/mobile art ratio. Current asset references only idle, blink, wave (entry only), handoff. Purchase timeline only smile (idle image), handoff, thanks (idle image / light nod), idle. No money/count/thank-wave pose during purchase. Confirmed receipt is sole trigger. Text plus Vietnamese speech. No new game commands or ledger changes.
Audio: park breeze and bird chirps, indoor room tone, tap, parcel, cafe sale cup, collect paper and chime; browser local Vietnamese voice when installed else local generated Vietnamese clip. Master mute toggle in both scenes, saved preference independently; starts after user interaction, quiet background, no overlapping environment loops, stop on hidden tab/mute, voice stops on leaving shop. No original art, economy, map, NPC or gameplay changes. No backend changes, external services or hosting.
## Acceptance
Verify 21% keeper, no money/count gesture, receipt-only sequence and voice text; cancel doesn't trigger voice; sound loops start after gesture, mute persists reload, switch indoor/park; stock/sales/harvest/build regression. Listen on actual device to judge tone, balance and pronunciation. Owner review and physical-device audio not closed.
