# Checkpoint Validation · 16/12/2026
- Active runtime, assets, references, design and simulation files byte-identical to workspace v0.18.1; attached active HTML identical. All 349 paths from full v0.18 ZIP retained (not claiming doc status unchanged).
- 8 role files present, D-001–018/E01–08/U01–08 present, README internal links verified.
- Reran active QA from checkpoint copy: 15/15 DOM mock, 27/27 domain/SQLite/local HTTP, 92/92 Python vs JS parity fixtures. No real browser/device, art production, rights, user playtest or release QA.
- qa/verify_checkpoint.py verifies every archived file hash, art lock hashes, active source atlas matches v0.17, current park/HUD and core/server/controller match v0.18. Hash manifest does not authenticate external origin. Snapshot baseline must be immutable; edit only in a working copy.
- Exclude temporary `__pycache__`, SQLite user runtime saves, secrets, and unnecessary nested ZIP copies. Preserve historical docs, design/source artifacts and test scripts included in project.

## v0.21
Verified source v0.20: 484 files/37 art locks. Report JSON parse, ordered 12 statuses, target dimensions/overflow and RAF arithmetic matched; consistency check only (not signed nor independently observed). 20 planned online design cases all NOT_RUN. Runtime assets and design unchanged by v0.21, no fresh browser/automation rerun claimed.

## v0.22
Source v0.21 exact manifest verified. Full v0.20 regressions rerun: 178/178; QA/final_v022 contains 13/13 new actual HTTP/SQLite cases, regression log and changed rerun results stored separately from historical QA. Browser wrapper has missing engine; no independent E2E claimed. User mobile pass reported.
