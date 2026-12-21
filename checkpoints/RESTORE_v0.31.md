# Restore v0.31 TASK-007K delta checkpoint

1. Extract the retained GAME_STUDIO_CHECKPOINT_v0.30_REVIEW.zip into a new folder.
2. Overlay GAME_STUDIO_CHECKPOINT_v0.30.1_DELTA.zip into that extracted project root (not the parent folder).
3. Overlay GAME_STUDIO_CHECKPOINT_v0.31_TASK007K_DELTA.zip into the same project root. It contains changed/new paths and the current CHECKPOINT_MANIFEST.json.
4. Inside frontend/, run npm ci, then npm run dev or npm run build. Browser test tooling is separate and excluded. For a standalone preview use demo/react_v031/CA_PHE_NHO_FRONTEND_v0.31_PLAYABLE.html directly.

The old full ZIP and deltas remain unchanged. Unused old dist assets left by an overlay are harmless; npm run build refreshes dist. Runtime save remains in the browser origin, not in checkpoint fixtures; no user wallet/stock is packaged. qa/task007k_import/source_handoff is original reference material only: do not apply renderer-v029.patch over the current source. Image approval is recorded separately from integration/physical-device acceptance.
