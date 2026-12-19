# DSA-01 — Cycle 160 Step 04: Requirement Record v2 and Local Explorer Build Slice

**Date:** 2026-12-19  
**Branch:** `rebuild/consulting-app-from-zero`  
**Status:** SOURCE IMPLEMENTED; EXACT-HEAD QA IN PROGRESS; NOT RELEASE-ACCEPTED.

## 1. Scope

Implement the first bounded product slice: source-linked requirement records and an in-app explorer that preserves the distinction between a source locator, original interpretation, applicability, evidence examples, rights status and competent human review.

No standards content or real clause has been seeded. The demonstration fixture is explicitly non-normative and rejected by the draft-creation guard.

## 2. Files added or changed

| File | Change |
|---|---|
| `docs/consulting/audit-library/requirement-record.schema.v2.json` | Versioned JSON Schema Draft 2020-12 record contract. |
| `docs/consulting/requirement-engine.js` | Dependency-free local normalizer, draft validation, publication blockers and filtering. |
| `docs/consulting/index.html` | Requirement explorer, filters and independent-interpretation draft form embedded in Library. |
| `docs/consulting/app.css` | Responsive explorer, cards, states and form presentation. |
| `docs/consulting/app.js` | Requirement persistence in local data, rendering, filtering, draft creation and import validation/count. |
| `docs/consulting/sw.js` | Cache version incremented and requirement engine added to offline shell. |
| `tests/fixtures/requirement-record-v2.demo.json` | Explicit demonstration-only fixture; not a normative record. |
| `tests/requirement-record-v2-smoke.js` | Dependency-free schema/fixture structural guardrail test. |
| `tests/requirement-engine-smoke.js` | Sanitization, draft validation, publication blockers and filtering tests. |
| `.github/workflows/consulting-quality.yml` | Added syntax/test execution and required HTML/offline-cache hooks for the new feature. |

## 3. Data integrity and content controls

- Existing LocalStorage root data is preserved; `requirements` is an additive array. Legacy backups without this array remain accepted.
- Imported requirement records are normalized through the requirement engine; unknown properties are discarded.
- Requirement records do not store a verbatim source-text field.
- New records are saved as draft / rights-blocked / not human-reviewed.
- The UI does not allow a user to self-attest that a locator is verified. New records remain unverified or metadata-only until a controlled review step.
- Publication blockers include source/locator verification, product-use rights, human review, competence evidence, reviewer independence and applicability rationale.
- Cross-standard relationship normalization forces `equivalenceClaim=false`; relationships require a rationale and verification status.
- Audit questions and evidence examples are optional original user-authored notes. Evidence examples default to non-mandatory unless source review establishes otherwise.
- No source clause text, copyrighted table, or protected standard file is embedded.

## 4. Known limitations

- The schema is a contract artifact; no full JSON Schema validator library is bundled into the runtime.
- The in-browser guard is a conservative structural normalizer, not a substitute for standards-source verification or professional review.
- Requirement drafts are local to one browser profile. No shared users, identity authentication, server-side authorization or tamper-proof history is provided.
- The first slice supports draft creation and filtering; a controlled edit/approval/revision lifecycle and per-facility applicability decision workflow remain future work.
- The explorer intentionally contains no approved normative requirements until verified records exist.
- The canonical app remains static HTML/CSS/JS and LocalStorage; this slice does not migrate the application to React/Vite/IndexedDB.

## 5. Verification evidence

- Schema and fixture JSON were fetched from the branch and parsed.
- Static guardrail checks passed for required fields, demonstration-only status, unverified source/locator, unassessed rights, not-reviewed state, disabled equivalence claim, engine script order, UI hooks, backup/import wiring, service-worker caching and responsive CSS presence.
- GitHub Actions run **356** completed **SUCCESS** at exact code/test/cache commit `cb235a8f779b0e71ba2591bd9d6cd85dd0c269eb`.
  - JavaScript syntax validation: PASS.
  - Requirement engine smoke tests: PASS, including hostile imported claims for locator verification, licence clearance, reviewer identity/competence and product approval being downgraded.
  - Requirement Record v2 schema/fixture structural smoke test: PASS.
  - Browser regression: PASS, including draft creation, rights-blocked state, search/filter behavior, persistence, backup/restore preview, and existing audit/NC/CAPA/document workflows.
  - Responsive checks: PASS at 320, 360, 390, 768 and 1024 px with no horizontal overflow in the tested routes.
  - Offline shell/cache, hostile backup sanitization, legacy backup normalization, keyboard focus and reduced-motion checks: PASS within the test scope.
  - Static HTML hook/CSS structure/offline asset check: PASS (167 IDs, 147 JS selectors, 444 CSS blocks, 12 contrast pairs; cache `fsco-shell-v63`).
- Earlier run 345 exposed a 320px horizontal overflow after the global count label was lengthened. The count label was restored to its original compact form and run 356 passed the five-width browser regression.
- Earlier run 350 exposed an outdated test assertion string after strengthening the rights blocker. The assertion was corrected; run 356 passed.
- Run 31 (Toolchain Verification) completed SUCCESS at commit `33be76d606ac2ad868b53d4c05686b22865c56cb`. Its WCAG 2.2 AA axe-core report found zero automated violations on all six routes at 390px and 1440px (12 route/viewport checks). The subsequent change to `sw.js` only increments the cache version to v63; the UI assets were unchanged.
- These are source/browser test results, not a full penetration test, independent human usability study, production data-integrity/restore assurance, or release approval.

## 6. Disposition

**SOURCE IMPLEMENTATION: COMPLETE FOR THIS BOUNDED SLICE.**  
**QA: BOUNDED AUTOMATED PASS AT RUN 356; AXE-CORE PASS AT RUN 31; INDEPENDENT REVIEW AND MANUAL ACCESSIBILITY VALIDATION PENDING.**  
**SECURITY: NOT CLEARED.**  
**DATA INTEGRITY / RESTORE: NOT FULLY VERIFIED.**  
**ACCESSIBILITY: PARTIAL PRIOR RUN ONLY; CURRENT SLICE PENDING.**  
**RELEASE: HOLD.**

## 7. Next action

QAA-01 and IVV-01 inspect the exact-head workflow results, reproduce any failure, and independently review persistence, hostile imported records, filter behavior, empty/error states, keyboard access and backup/restore compatibility. Do not close any legacy defect solely because this new slice passed.
