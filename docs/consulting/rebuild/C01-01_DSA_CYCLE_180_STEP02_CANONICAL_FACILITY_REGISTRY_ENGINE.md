# C01-01 Cycle 180 / Step 02 — Canonical Facility Registry Engine

**Date:** 2026-12-19  
**Owner:** DSA-01  
**Contributors:** FE-01, OP-01, AS-01, QAA-01  
**Independent reviewer:** INSP-DATA-03  
**Authority:** GM-C01-01-170-10  
**Branch:** `rebuild/consulting-app-from-zero`  
**Implementation commits:** `aec6bb898d88cf12a1fdea80e8dce15205819c56`, `b5da347ded1a1a8ca6911d801f3cfc1aad2a0e90`, `e69108f614fb8c2eb0dc08638565b74e3e6507f1`, `5a9d28646255e52e499b0fac66bf50693cfad393`, `e97f9e0cfcb137215268b1a839456db1df3182e5`, `2a09603e64a288daca6252ed7d4b568751c48b4a`, `86a180992ee47ecef18f8f7e3848643c5185fb49`, `1c1efa2d4e0b6c6b16412819e9e732c0d6deb2cb`, `da00f32a9e3fd1491fc129091f7a995e2f62619f`, `c06a14c4165bc59cab890359f8f814840d3b6893`  
**Status:** IMPLEMENTED; CI RUN 390 QUEUED/PENDING AT DOCUMENT CREATION

## 1. Delivered artifacts

- `docs/consulting/facility-registry.js` — dependency-free browser/Node registry engine.
- `docs/consulting/audit-library/facility-registry.schema.v1.json` — JSON Schema Draft 2020-12 contract.
- `tests/facility-registry-engine-smoke.js` — relationship and trust-boundary smoke tests.
- `tests/facility-registry-schema-smoke.js` — schema structure smoke tests.
- `docs/consulting/app.js` — local DB normalization now includes `facilityRegistry`.
- `docs/consulting/index.html` — loads the registry engine before app.js.
- `docs/consulting/sw.js` — offline shell advanced to `fsco-shell-v66` and includes the registry engine.
- `.github/workflows/consulting-quality.yml` — syntax checks, engine/schema tests, path triggers and offline-load assertions added.

## 2. Model entities

The registry defines:
- organizations;
- facilities linked to one organization;
- dated facility scopes;
- product families and products;
- facility-scoped processes;
- production lines with process relationships;
- audit contexts that retain stable IDs and a point-in-time display snapshot.

IDs are explicit and names are display labels. The model does not infer legal identity, facility scope, product/process applicability or line membership from the legacy audit text.

## 3. Enforced relationship invariants

The pure engine checks:
- every facility references an existing organization;
- every scope, product family, product, process and line references an existing facility;
- product-family relationships remain within the same facility;
- line/process relationships remain within the same facility;
- audit contexts point to an existing audit and facility;
- selected scope, products, processes and lines belong to the same facility;
- inactive or missing entities cannot be selected for a new audit context;
- selected lines with declared process relationships require those processes in the audit context;
- duplicate IDs and orphan relationships are reported.

Imported unknown fields, including unsupported verification/approval claims, are not preserved by the entity normalizer. New contexts default to `not-reviewed` and explicitly carry `local-editable-not-tamper-proof`.

## 4. Legacy and persistence behavior

- Existing audits remain readable with their existing descriptive fields.
- The new `facilityRegistry` property is initialized as an empty registry for legacy local data.
- No legacy audit is automatically converted into an organization, facility, product, process or line.
- The registry is included in the same local DB serialization/backup boundary; this is not a secure backup service.
- The audit-context snapshot captures names at creation so later master-data renaming does not silently rewrite the historical display snapshot.
- Registry is local browser data and remains editable/tamperable; no authentication, server persistence or immutable audit trail is added.

## 5. Test coverage added

The engine test covers valid same-facility relationships, audit-context creation, cross-facility product/process rejection, missing process selection for a selected line, invalid scope selection, orphan organization detection, stripping unsupported imported approval flags and no automatic legacy promotion.

The schema test checks Draft 2020-12 declaration, schema/integrity versions, bounded required collections and core entity definitions.

## 6. Verification status

- The new workflow was observed at run **50440859937** (run 390), initially **PENDING / QUEUED**.
- The preceding run 50440771096 (run 388) was **CANCELLED** during Chromium installation before syntax, smoke, D19 or browser tests ran. It is not a pass.
- No test is claimed as passed until run 390 or a subsequent exact-HEAD run completes successfully.
- The offline asset assertion was added to the workflow after the first run-388 attempt; run 390 is the relevant verification attempt.

## 7. Remaining work

1. Integrate canonical facility/product/process/line IDs into applicability decisions and audit contexts.
2. Add Arabic RTL master-data management UI with accessible validation and truthful unreviewed states.
3. Test the complete lifecycle journey and lifecycle-bearing backup/restore.
4. Conduct independent data/operations/security/UX review.
5. Preserve all existing release and normative-content holds.


## 8. CI failure, correction and rerun

- Run 392 (`50440924478`) reached JavaScript syntax validation and FAILED because the duplicate-ID assertion had been inserted with literal backslash-n sequences in the test source. The engine itself was not yet tested; subsequent steps were skipped.
- Corrected the test file's two malformed line separators in commit `0f3020bfa7f7ec8e32fc537e2bfa5804a1440989`.
- Run 393 (`50441020396`) was observed IN_PROGRESS; Chromium installation was still running at the latest readback. No pass is claimed until all relevant jobs finish.
- This failure is retained as evidence and is not erased by the correction.


### Run 393 progress update
- Run 393 (`50441020396`) advanced beyond the earlier Chromium-installation state.
- **SUCCESS:** JavaScript syntax validation; requirement data-contract smoke tests (including facility registry engine/schema tests); D19 full repository text scan.
- **IN PROGRESS:** browser smoke tests. Screenshot upload, HTML/CSS/offline static validation and desktop/mobile filter-collapse checks remain pending at this readback.
- This is partial CI evidence only. Do not call the whole App Quality gate successful until all remaining steps complete.


## 9. Run 393 final result — PASS

**GitHub Actions run:** [50441020396](https://github.com/Abdelrazek1998/Ai-office/actions/runs/50441020396) — SUCCESS. Tested code/test commit: `0f3020bfa7f7ec8e32fc537e2bfa5804a1440989`. The later commits through the recorded readback changed governance documentation only.

- JavaScript syntax checks: PASS.
- Requirement data-contract smoke tests: PASS, including `Facility registry engine smoke tests passed.` and `Facility registry schema smoke tests passed.`
- D19: 554/554 text-like files scanned, zero read errors, 146 lexical occurrences (obsolete workspace URL 8; obsolete PDF name 9; DOI 26; CXC identifier 80; suspect locator 19.11.3 = 23). Matches are lexical candidates, not automatically defects; deployed runtime/cache/LocalStorage/binary/external scope remains outside this scan.
- Browser regression: PASS — keyboard focus, reduced motion, setup validation, pickers, audit evidence, CAPA gates/edit, document editor, backup/restore review, hostile backup sanitization, five viewport widths, local persistence, offline reload and legacy backup normalization.
- Static HTML/CSS/offline cache checks: PASS, including facility registry script and cached asset.
- Desktop/mobile workspace-filter collapse contract: PASS.

**Step 02 automated verification: ACCEPTED for the tested local engine/persistence integration only.** This does not accept the user-facing registry workflow, applicability linkage, production security, manual accessibility or release readiness.
