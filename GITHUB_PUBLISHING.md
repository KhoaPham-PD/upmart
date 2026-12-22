# GitHub source sync — 22/12/2026 / frontend v0.32.1

Repository: https://github.com/KhoaPham-PD/upmart, branch main. Owner explicitly requested pushing the current candidate. Implementation commit cc02335 contains v0.31.1/v0.31.2 fixes, UI Kit V3.2 and final white button labels/icons with shadows. Merge commit 810dbfe preserves the Owner remote history at 734ae74, including exact UI-kit uploads and existing .github/workflows/static.yml. No force push or merge of archive-bearing historical local branches.

The inherited workflow already installs/builds frontend and publishes frontend/dist on main push. This sync does not edit that workflow or predeclare successful deployment. Frontend candidate and physical-device review gate remain unchanged. Source validation: qa/github_v0321/QA_SUMMARY.md. Install/build/dev from frontend as documented in README; base /upmart/ retained.

Current CHECKPOINT_MANIFEST.json verifies the source snapshot including inherited workflow/publication metadata. GITHUB_PUBLISH_MANIFEST.json lists publication inventory including that manifest, excluding itself. Previous inventories are retained in qa/github_v0321/rollback/. Large checkpoint ZIPs, generated dist, dependencies and local browser saves remain excluded. Source can be cloned and built without archived ZIPs; archive-based restore instructions are for the separately retained local snapshots.

---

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
