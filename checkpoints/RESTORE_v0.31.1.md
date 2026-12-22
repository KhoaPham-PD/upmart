# Restore v0.31.1 / 22 December 2026

Candidate: TASK-007K.1 Owner review fixes. No release/physical-device approval or deployment.

- Baseline published source: Git commit 1f38dd36b90c509c83bcd38f0e087565f5019a80. Existing local commit a8140aa sets the Vite Pages base to /upmart/; the delta includes this config for portability.
- Overlay local archive GAME_STUDIO_CHECKPOINT_v0.31.1_OWNER_REVIEW_DELTA.zip onto a separate copy of the baseline, preserving the current workspace and browser save. Archive paths are relative to the repo root. No original checkpoint ZIP is overwritten. Source Git history and demo/react_v031 remain rollback.
- Verify `python3 qa/verify_checkpoint.py`; install/test/build from frontend (`npm ci`, `npm test`, `npm run build`). New standalone: demo/react_v0311/CA_PHE_NHO_FRONTEND_v0.31.1_PLAYABLE.html.
- New saves remain starter 100; existing saves remain compatible under their original origin. No source-save migration or economy adjustment. Physical phone pan/scroll/browser bars and seated contact still require Owner review.
- CHECKPOINT_MANIFEST.json covers the current source snapshot including this candidate QA/demo; the previous root manifest is retained at qa/frontend_v0311/rollback/CHECKPOINT_MANIFEST_v031.json. GITHUB_PUBLISH_MANIFEST.json documents the earlier publication, not this unpublished local candidate.
