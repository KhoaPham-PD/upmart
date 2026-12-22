# Restore frontend v0.32.0 / UI Kit V3.2 / 22 December 2026

Apply GAME_STUDIO_CHECKPOINT_v0.32_UIKIT_V3.2_DELTA.zip over a separate restored v0.31.2 copy (see RESTORE_v0.31.2.md and its preceding restore chain). Relative paths are repo-root paths. Do not overwrite the current workspace, earlier snapshots or browser saves. The delta contains only files changed/new since the v0.31.2 source manifest plus the new root manifest. All prior ZIPs/playables remain unchanged.

Verify `python3 qa/verify_checkpoint.py`; from frontend run `npm ci`, `npm test`, `npm run build`. Current standalone: demo/react_v032/CA_PHE_NHO_FRONTEND_v0.32.0_PLAYABLE.html. Prior manifest and edited UI metadata sources are kept under qa/frontend_v032/rollback/. Gold/progression are not added to saves; current save key/schema and original origin rules remain. QA fixtures are dev-only, not a production build input.

This is an unpublished local UI review candidate. GITHUB_PUBLISH_MANIFEST.json records the older source publication, not this candidate. Review scope/dependencies: qa/frontend_v032/INTEGRATION_AUDIT.md. Owner/device acceptance remains pending.
