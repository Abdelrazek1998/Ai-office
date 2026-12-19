# C01-01 Cycle 180 / Step 03 — Canonical Applicability and Audit-Context Linkage

**Date:** 2026-12-19  
**Owner:** DSA-01  
**Contributors:** OP-01, FE-01, FS-01, AS-01, QAA-01  
**Independent challenge:** INSP-DATA-03 / INSP-OPS-08 (pending)  
**Branch:** `rebuild/consulting-app-from-zero`  
**Implementation scope:** local draft linkage only  
**Status:** IMPLEMENTED IN ENGINE; RUN 401 PARTIALLY VERIFIED

## 1. Change summary

The lifecycle engine now supports canonical identifiers on applicability decisions:
- facility ID;
- scope ID;
- product ID;
- process ID;
- production line ID;
- audit-context ID and audit ID;
- point-in-time entity display snapshot.

When a registry is supplied, the engine requires a valid audit context and matching audit/facility, requires active entities belonging to that facility, and ensures selected product/process/line IDs are present in the captured audit context. Scope selection must match the scope fixed in the audit context. Decisions remain `not-reviewed`.

The legacy call path remains available for pre-existing tests and legacy records when no registry is supplied. The canonical app now passes its normalized facility registry into lifecycle-bundle normalization; the current old UI does not yet create canonical contexts or submit canonical IDs. The user-facing interaction is Step 04.

## 2. Schema and persistence

- Lifecycle bundle normalization preserves canonical reference fields and the display snapshot.
- Requirement lifecycle JSON Schema v1 now defines optional canonical identifiers and entity snapshot fields so old local records remain compatible.
- Existing facility registry remains a separate local registry property.
- No master-data migration from legacy audit strings is performed.
- No audit result/scoring/pass-fail behavior is changed.

## 3. New test

`tests/requirement-lifecycle-facility-scope-smoke.js` covers:
- valid canonical facility/scope/product/process/line linkage;
- matching audit-context and audit identity;
- point-in-time display snapshot;
- unreviewed status;
- rejection of mismatched facility, audit, scope and cross-facility product;
- validation of tampered cross-facility references;
- persistence of canonical IDs and snapshot through lifecycle normalization.

## 4. Current verification

GitHub Actions run 401: `50441397168`, head `d3108907e2158db99517e84027c44e9f6860034c`.
At the latest readback:
- JavaScript syntax: SUCCESS.
- Requirement/data-contract smoke tests: SUCCESS (including canonical applicability linkage).
- D19 scan: SUCCESS.
- Browser regression: IN PROGRESS.
- Screenshot upload, HTML/CSS/offline static validation and desktop/mobile filter-collapse checks: PENDING.

Do not mark the complete quality gate successful until all remaining steps pass.

## 5. Remaining conditions

- Add the user-facing organization/facility/scope/product/process/line management UI and audit-context creation UI (Step 04).
- Replace old free-text applicability inputs with canonical selectors and submit the selected audit-context IDs.
- Preserve existing legacy decisions without falsely upgrading their verification status.
- Complete independent inspector review and end-to-end lifecycle/backup tests.
- Keep release hold and all normative/security/competence limits.
