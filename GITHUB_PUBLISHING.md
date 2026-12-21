# GitHub publication — 21/12/2026

Repository: https://github.com/KhoaPham-PD/upmart

This publication contains the current v0.31 TASK-007K review source, approved image assets, documentation and QA evidence. The existing remote initial README commit is retained as parent. The local source commit is 49a3ef726801114a40804d6c9026dcadf376381e (Upmart project).

Local Git history contains ZIP checkpoints larger than GitHub's individual-file limit. The published commit imports the current source snapshot without those ZIP blobs or generated modernization runtime hooks. Original commits and archive files remain on the Owner's machine. The workspace now tracks origin/main; the former local main is retained as local/pre-github-main-v031. Do not merge that archive-bearing backup branch into the published main.

## Run from a clone

```sh
git clone https://github.com/KhoaPham-PD/upmart.git
cd upmart/frontend
npm ci
npm run dev
```

Validation: npm test and npm run build in frontend/. Production dist is generated locally. The portable review file is demo/react_v031/CA_PHE_NHO_FRONTEND_v0.31_PLAYABLE.html.

CHECKPOINT_MANIFEST.json now verifies the Git-tracked source snapshot, excluding generated/OS/cache files, local ZIPs and the two self-referential inventory files. Run `python3 qa/verify_checkpoint.py` in the project root. The original full checkpoint manifests remain inside the retained ZIPs and earlier history. GITHUB_PUBLISH_MANIFEST.json separately includes the current checkpoint manifest and all published source hashes (excluding itself). Archive ZIPs remain local and are not required to install/build/run the repository source. Restore instructions under checkpoints/ refer to the separately retained local ZIPs.

Runtime behavior, ART_LOCK, economy, save format and frontend review status are unchanged by publishing. Owner review and physical-device limitations remain in qa/frontend_v031/QA_SUMMARY.md. This upload does not deploy hosting or open the next task.
