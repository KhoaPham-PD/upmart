# Restore v0.32.1 / 22 December 2026

Overlay GAME_STUDIO_CHECKPOINT_v0.32.1_GREEN_SHADOW_DELTA.zip on a separate restored v0.32.0 source copy (follow RESTORE_v0.32.md and its prior chain). Archive paths are relative to the root. Keep the current workspace/browser saves and all older snapshots intact. Previous root manifest and kit CSS are retained under qa/frontend_v0321/rollback/.

Verify `python3 qa/verify_checkpoint.py`, build from frontend with `npm run build`. New standalone: demo/react_v0321/CA_PHE_NHO_FRONTEND_v0.32.1_PLAYABLE.html. White-fill/shadow CSS-only visual revision plus version metadata; no schema/asset/gameplay change, no publication. Source QA and current build/offline evidence: qa/frontend_v0321/QA_SUMMARY.md.
