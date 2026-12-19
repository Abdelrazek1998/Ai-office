# C01-01 Cycle 180 / Step 06 — Lifecycle Browser Journey and Backup/Restore Round-Trip

**Date:** 2026-12-19  
**Owners:** QAA-01 / FE-01 / DSA-01  
**Inspector challenge reference:** `C01-01_INSP_CYCLE_180_STEP05_CANONICAL_SCOPE_UI_CHALLENGE.md`  
**Verified code/test head:** `681b2cd294f538be1d432a1e0e28c36cbecc0a81`  
**CI run:** [50443116856](https://github.com/Abdelrazek1998/Ai-office/actions/runs/50443116856) — SUCCESS  
**Status:** ACCEPTED FOR THE COVERED BROWSER PATH; BROADER RESTORE/SECURITY LIMITS REMAIN

## 1. Browser journey added

The Playwright smoke test now executes the following user-visible flow:
1. Create an organization, facility, scope, product, process and line.
2. Create an audit context with the exact facility/scope/product/process/line references and capture its snapshot.
3. Create a requirement revision.
4. Record a canonical applicability decision against the selected audit context and entity IDs.
5. Link the requirement to the audit as `draft-reference-only`; assert it is excluded from scoring and cannot set pass/fail.
6. Create a second requirement against a distinct source edition.
7. Register a source supersession relationship and verify the source lineage and `review-required` impact state.
8. Assert supersession does not automatically create or rewrite requirement revisions.
9. Export a JSON backup, preview it, cancel once, then confirm a second import.
10. Verify the restored data retains the facility context, applicability decision, draft-only audit link, source supersession link and `not-reviewed` state.

The test also continues to exercise hostile backup sanitization, legacy backup normalization, offline reload, local persistence and responsive viewports.

## 2. Defects found while building the test

The first test iterations exposed incorrect test expectations rather than an application defect:
- the expected revision count omitted the second test requirement;
- the expected requirement count did not account for the second fixture;
- the status filter correctly returned one eligible draft rather than both records.

Each assertion was changed to compare the before/after revision count or the observed filtered set. Failed runs remain visible in GitHub Actions and are not represented as successful evidence.

## 3. Exact-head evidence

Run `50443116856` completed SUCCESS on `681b2cd294f538be1d432a1e0e28c36cbecc0a81`. Passed steps:
- JavaScript syntax;
- requirement/lifecycle and facility-registry engine/schema smoke tests;
- D19 repository text scan;
- Playwright browser regression;
- screenshot artifact upload;
- HTML hooks, CSS structure and offline cache validation;
- desktop/mobile workspace-filter collapse contract.

D19 scanned 558/558 text-like files with zero read errors and 147 lexical occurrences: obsolete workspace URL 8, obsolete PDF name 9, Codex DOI 26, CXC identifier 80, suspect locator 19.11.3 = 24. These lexical matches require interpretation and are not automatically defects.

## 4. Limits

This is a browser smoke journey using controlled test fixtures. It is not:
- a property-based or exhaustive backup corruption/partial-import campaign;
- proof of atomic rollback under browser storage quota or process interruption;
- a tamper-proof or cryptographically authenticated backup;
- proof of cross-device synchronization or server persistence;
- a real-site multi-facility acceptance test;
- a manual screen-reader or assistive-technology audit;
- an independent human competence or normative-content approval.

The backup/restore flow remains a local JSON export/import mechanism. It must not be described as secure immutable backup.

## 5. Disposition

Step 06 is ACCEPTED for the exact tested browser journey and local JSON round-trip. Keep open the registry edit/review/archive workflow, optional-scope clarity, one-context-per-audit product decision, broader corrupt/partial restore testing, manual accessibility and representative-user validation. Cycle 180 remains open; release hold remains in force.
