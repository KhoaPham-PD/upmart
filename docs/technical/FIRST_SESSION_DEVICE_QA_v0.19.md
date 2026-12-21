> Xem DEVICE_READINESS_v0.20.md và bản DEVICE_QA v0.20 để thực hiện checklist trên thiết bị thật. Không ghi đạt trước quan sát.

# TASK-006C — First session / browser / device review checklist
17/12/2026 · Prepared, not executed on physical hardware.

## Environment log (fill per run)
Browser/version, OS, device, viewport, input type, build hash, scenario, expected/observed, screenshot or recording, PASS/FAIL/BLOCKED. Do not enter personal data. Use disposable local demo save and DB. Standalone HTML is offline demo (not connected to real local server); local Node server only on 127.0.0.1. To test mobile device server-mode, arrange a separately authorized test environment later; no open public port now.

| ID | Steps | Expected |
|---|---|---|
| C01 | Open fresh offline HTML on desktop and phone | Original park/NPC/vehicle, 100 cash, stock 0/120, 8×8 plot, five tools, clear instruction. |
| C02 | Open Kho, input 30 coffee + 10 milk, preview/cancel | 70 cost, no debit on cancel, input retained; confirm once => cash 30, stock 40. |
| C03 | Lab +1 hour then report | 7 black + 4 milk, cash 93, stock total 25, revenue 63 and COGS 26. If reproducing exact fixture use controlled reference clock. |
| C04 | Watch NPC 30–60 s, all 4 headings plus carry/receive/sit/stand/exit | Approved character/identity, arm/knee cadence, gradual start/stop; no severe seam, sliding or floating foot, contact and occlusion review. |
| C05 | Change menu 6/8, cancel then confirm; +1 hour | Pending price until next hour; report uses confirmed prices/ledger. |
| C06 | Shop → choose stool → invalid spot → cancel → valid spot | No cash debit before valid confirmed placement; clear blocked state; route valid. |
| C07 | Reload same file URL or same origin, inspect report | Save preserved if storage supported; state correct; storage failures visible. Do not assume file URL storage transfers to different path. |
| C08 | At 390×844, 360×740 portrait; tablet/desktop resize | HUD, tools, panel, dialog and canvas usable; no horizontal clipping; actual scroll and touch, check right panel/bottom layout. |
| C09 | Tab order, Escape, modal keyboard, focus visibility; reduced motion | User can manage via semantic inputs/controls, no trapped focus; motion preference respected. Screen reader check physically. |
| C10 | Real local server, simulate disconnect around confirm and reload same tab | Pending retry same request ID; no duplicate debit. Backend ledger matches UI. Session storage limitation applies. |
| C11 | Long-run 5 minutes on target low/mid mobile and desktop | Record frame time, memory, thermal/battery observations and UI lag. No predeclared FPS pass without measured data. |
| C12 | First-time human playtest PT01–07 | Observe without instruction whether starter loop understood, time to first sale, errors and retention interest. Review pacing/fairness without changing approved rules. |

## Gate
No browser executable available in the current execution environment; script generated, not executed (0 viewports). 15/15 local reliability cases use real HTTP + SQLite but mock DOM. Device and visual contact review remain pending. Check available browser/device in a later session; if user reports issues, reproduce before changing art/UI.
