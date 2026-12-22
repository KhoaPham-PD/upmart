# Restore v0.31.2 / 22 December 2026

Apply GAME_STUDIO_CHECKPOINT_v0.31.2_CUSTOMER_DIRECTION_DELTA.zip over a separate restored v0.31.1 source copy (see RESTORE_v0.31.1.md). Relative paths in the archive are repo-root paths. Preserve existing workspace and browser saves. The delta contains only files changed/new since the v0.31.1 source manifest plus the new root manifest. Previous playables and ZIPs remain unchanged.

Verify `python3 qa/verify_checkpoint.py`; from frontend install `npm ci`, test `npm test`, build `npm run build`. Offline playable: demo/react_v0312/CA_PHE_NHO_FRONTEND_v0.31.2_PLAYABLE.html. Current source is a local motion-review candidate, not released or deployed. Prior manifest and touched runtime files are retained under qa/frontend_v0312/rollback/. Core/Economy/save/ART_LOCK and original gait source unchanged; see preservation.json.
