# GitHub publication — 21/12/2026
Frontend v0.31 source is published on main at https://github.com/KhoaPham-PD/upmart (source import commit 13aede233a8bc09faf00108d812fdc8c5c026dea). This workspace main tracks origin/main; previous local history is retained at local/pre-github-main-v031 and master. Original checkpoint ZIPs remain local and ignored by Git. No runtime, art/economy/save or review-gate changes. Install/build/dev from frontend/ as documented in README. CHECKPOINT_MANIFEST.json now verifies the Git-tracked source snapshot; original full checkpoint manifests remain in the retained ZIPs and earlier Git history. GITHUB_PUBLISH_MANIFEST.json lists the published inventory and exclusions. Stop for Owner frontend review; no next task/deployment.

---

# Current — v0.31 / TASK-007K

| Hạng mục | Trạng thái | Evidence / gate |
|---|---|---|
| TASK-007K hình ảnh | Owner approved 18/12/2026 | 14 vật dụng + 5 sản phẩm, assets/task007k/OWNER_APPROVAL_2026-12-18.json |
| TASK-007K tích hợp current frontend | Implemented / Owner review pending | qa/frontend_v031, 59 tests/build pass, 4 viewport asset/interaction/service checks, offline 2/2 |
| TASK-007H + v0.30.1 UI revision | Preserved | 22 baseline files identical, current browser regression pass |
| Device/contact/true missing rear-angle review | Pending | Supplied front/mirror approximations; original NPC seating policy unchanged |
| Next tasks / backend / hosting | Not opened by this task | Stop for Owner integration review |

---

# Current revision — v0.30.1

TASK-007H.1: product illustrations, drag placement and item containment implemented / Owner review pending. 54/54 module tests, build and 4/4 emulated viewport checks pass. Previous v0.30 checkpoint retained. TASK-007I not started.

---

# Task board — 18/12/2026

| Task | State | Evidence / next gate |
|---|---|---|
| TASK-007F.6 / v0.29 audio | Implemented, Owner/device review pending | qa/frontend_v029 |
| v0.29.2 no runtime world shadows | Retained | qa/frontend_no_shadow_v0292 |
| v0.29.3 local owner wallet | Existing adjusted saves retained; automatic override removed from bootstrap in H01 | qa/frontend_dev_cash_v0293 |
| TASK-007H / v0.30 customer, seller, sales | Candidate In Review; 51/51 module + build pass; 4 viewport behavior assertions; final smoke 4/4 pass; full-run resource failure retained in QA notes | tasks/TASK-007H-CUSTOMER-ORDER-SALES.md, qa/frontend_v030 |
| TASK-007I | Not started | Stop for Owner review |

No backend, DB, auth, hosting, Gold, payment or release authorization inferred.
