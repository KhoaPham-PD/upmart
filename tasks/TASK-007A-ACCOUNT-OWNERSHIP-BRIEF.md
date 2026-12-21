# TASK-007A — Account & Ownership foundation
Status: **READY FOR IMPLEMENTATION WHEN P0 gate/Owner authorization**. Brief prepared proactively, no code yet. First milestone isolated synthetic lab only. Inputs: ONLINE_ARCHITECTURE_PREP_v0.21; STACK_AND_COST_v0.22; P0_FINAL_VALIDATION_v0.22; existing core and 191 automation groups; online test matrix (A01–A20 all future online, P0 tests do not mark them PASS).
## Scope and file ownership for implementation
- Auth adapter/interface (server resolved account identity, mock synthetic identities in isolated test environment; no production signup, password handling or external keys). Candidate managed auth review separately. Request auth checks on every route.
- DB adapter migration plan: account, unique plot owner, scoped command receipts, event ledger, transaction; use prior logical data model, synthetic fixture P0 state; choose PostgreSQL in isolated lab when installed, not change v0.20.
- HTTP v1 owner routes: GET me/plot; idempotent initialize; command. Never derive owner via untrusted body. Return owned snapshot/no cross-account data. Bind local; no public URL.
- Frontend adapter planned only once backend matrix passes; retain v0.20 gameplay, no new art. No real user registration/payment/hub/visit until corresponding tasks. No local demo save imports into online economy.
- Developer proposed folder prototype/online_lab/ + qa/online_lab/; leave all locked historical sources untouched; tests A01–A10 and A13/A14 as relevant. User review of sign-in UI (existing design rules) only after auth contract.
## Acceptance
Two distinct synthetic accounts A/B. No access/replay/ledger leak. Exactly one starter per verified subject despite concurrent initialization. Scoped idempotency and stale version/atomic rollback. Auth expiry/deny all routes. All 191 local tests rerun and new adapter parity; at least two plot fixtures (not claim true browser until available). Document auth trust boundary, migration/rollback, provider review and unresolved privacy. Do not expose lab or real accounts. Owner approval before private staging.
## Next sequence proposed
007B data persistence/migrations; 007C offline settlement online; 007D Private Plot real account; 007E Shared Hub; 007F read-only visit. Do not duplicate P0 logic or implement before gate; sequence subject to dependency review, not expanded scope.
