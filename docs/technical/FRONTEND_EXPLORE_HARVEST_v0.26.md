# Frontend v0.26 technical handoff
## Architecture
Projection unchanged; renderer owns bounded camera pan/depth sort; DOM anchors track world-to-screen. Pointer capture and 6px threshold separate pan from cell tap. Entering construction resets home, HUD remains fixed. Reduced motion stops pulse/flight, pauses ambient. New art: assets/world_v026/source, sprites, pack_stalls.py, manifest. Original locked art unchanged. Inline WebP for local HTML; production asset loading optimization pending.

## Service presentation
Public visit phases: approach 2.1s, order 1s, wait 2.6s, receive .95s, exit/return. Vendor modest gesture, phase cues and package prop. No public trade ledger. Private animation only after confirmed single-hour sale, bounded representative sale queue; long offline catch-up not replayed. Original route/gait/sprites remain; candidate variants seat/hand alignment and actor overlap need visual review.

## Money contract
GameView.cash = spendable, optional uncollectedCash and totalCash; totalCash = spendable + uncollected. Core internal cash includes both; advance computes delta in report revenue and reserves it; purchases use spendable; collect clears reserve, increments version, retains total and report. Action collect requires requestId + expectedVersion; same request returns snapshot, conflicting id / stale version rejected; zero pending disabled. Confirmed UI triggers flight after successful response. Report separates wallet/pending/total. Recovery eligibility checks core total to prevent free stock while pending earnings exist.
Online adapter later implements same GameGateway; server must own both balances, atomically settle/collect/purchase and persist request id/payload (transaction and ownership, concurrency tests later). Local storage is no secure wallet. No real transactions.
Save cafe-v026-harvest-demo-v1, v2; previous cafe-v024-react-demo-v1 untouched; same-origin migration keeps old proceeds spendable. New file paths may be isolated. Reset only new demo. No remote collecting offscreen, Về quán available.
## UX review
Drag/swipe and Home; store via Mua sắm/map marker, choose furniture ghế nhựa 40, Mua & đặt, valid cell, confirm. Buy coffee+milk, advance hour, pending appears, collect; +amount and 5 cash icons fly toward HUD, marker gone, report unchanged, reload. Physical devices, art contact/overlap, accessibility, real-time flow, performance profiling and Owner approval pending. Full final QA/Security later.
