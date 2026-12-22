# GitHub sync v0.32.1 / 22 December 2026

Owner requests push to KhoaPham-PD/upmart/main. Source implementation cc02335 and merge 810dbfe preserve remote 734ae74, exact UI-kit uploads and the existing Pages workflow without conflicts. Only .github/workflows/static.yml was added by the merge relative to the implementation commit; frontend bytes are unchanged.

Fresh verification on the merged source: npm test **64/64 pass**; TypeScript/Vite production build pass. Logs: module_checks.log, build.log. Existing ~9.5 MB art bundle warning remains. **37/37 ART_LOCK** hashes pass. UI/physical-device review remains as recorded in qa/frontend_v0321/QA_SUMMARY.md; this publication does not approve a release or certify devices.

All ignored ZIPs/build output/dependencies remain local. New/changed source inventory was checked for file size (no file >50 MB) and recognized credential/private-key patterns, with no matches. This is a limited pattern check, not a general security audit. No environment/browser save or large archive is published. Existing Pages main-push workflow is retained exactly; deployment result must be obtained from Actions after push, not inferred from build success.

Current source and publication manifests are regenerated; old inventories are retained in rollback/. Metadata-only archive GITHUB_SYNC_v0.32.1_2026-12-22_DELTA.zip is local/ignored, over the frontend v0.32.1 checkpoint. No runtime/economy/save/animation/task-gate change.
