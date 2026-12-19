# C01-01 Cycle 180 / Step 08 — Inspector Challenge: Registry Governance and Applicability Guards

**Date:** 2026-12-19  
**Review role:** INSP-DATA-03 / INSP-OPS-08 (session-based independent challenge)  
**Review baseline:** `f361536e8260e00ea80547a1bd2f3a1106cde594`  
**Corrective candidate:** `e01106df67c92dc7ef8303185c21118c55633b62`  
**Status:** CONDITIONAL — CORRECTIVE CODE WRITTEN; EXACT-HEAD CI PENDING

## 1. Scope and evidence boundary

Reviewed the canonical facility-registry engine, JSON Schema, applicability engine, registry administration UI, and existing engine/browser smoke coverage. This is a source-level challenge performed in-session. It is not an external independent audit, penetration test, manual accessibility audit, real-facility validation, or proof of tamper resistance.

## 2. Step 07 controls positively observed

- Stable IDs are retained during descriptive metadata edits.
- Historical audit-context name snapshots are not rewritten by later master-data edits.
- No hard-delete operation is exposed.
- Active/inactive status transitions are reversible; archived status is terminal in the engine and is not offered in the UI.
- Parent-child deactivation guards prevent disabling organizations/facilities/families/processes while active dependents remain.
- One audit can retain multiple explicit facility contexts without merging them.
- Scope basis is derived from the actual scope ID as either `registered-scope` or `facility-wide`.
- Imported review claims are normalized to `not-reviewed`; the JSON Schema now constrains the same invariant.
- Applicability decisions remain unreviewed and bind to exact audit-context/entity references.
- Draft audit links remain excluded from scoring and pass/fail.

## 3. Finding INSP-180-06 — Reactivation could violate parent status

**Severity:** Major data-consistency defect  
**Evidence:** The first Step 07 implementation guarded facility reactivation against an inactive organization, but did not guard all other child types against an inactive facility, inactive product family, or inactive process.  
**Risk:** A child could become active while its owning facility/family/process remained inactive, undermining the registry's lifecycle controls.  
**Correction written:** `setEntityStatus()` now checks the active parent chain for facilities, scopes, families, products, processes and lines; product activation requires an active family, and line activation requires active processes. Tests cover the negative cases.  
**Status:** Await exact-head CI before closure.

## 4. Finding INSP-180-07 — Imported relationship inconsistencies could pass into new operations

**Severity:** Major control gap  
**Evidence:** The original registry validator checked relationship existence and facility ownership but did not detect all active-child/inactive-parent combinations. Context creation and applicability recording did not consistently fail closed on such imported states.  
**Risk:** A crafted or stale local JSON backup could present an apparently active child under an inactive parent and allow downstream operational decisions.  
**Correction written:** `validateRegistry()` now detects active child records under inactive parents, active products under inactive families and active lines referencing inactive processes. New audit-context creation fails closed when the registry has relationship errors. Applicability recording independently checks the selected facility's active organization, the selected product's active family and the selected line's active processes. The UI surfaces structural relationship warnings.  
**Residual limitation:** Backup import still normalizes local JSON rather than providing authenticated, atomic, server-side validation. The UI warning and fail-closed operation guards reduce misuse but do not make imported data trustworthy or tamper-proof.

## 5. Finding INSP-180-08 — Scope-basis schema drift

**Severity:** Moderate schema-contract defect  
**Evidence:** The runtime normalizer always derives `scopeBasis`, but the schema did not require the field.  
**Risk:** A schema-valid external record could omit an important distinction between facility-wide and registered-scope context.  
**Correction written:** `scopeBasis` is now required on audit contexts, and the schema smoke test asserts this.  
**Status:** Await exact-head CI.

## 6. Open limitations

1. LocalStorage and JSON backups remain editable and unauthenticated; no immutable history, server-side audit trail, digital signature or authenticated reviewer exists.
2. Import is not a cryptographically verified or atomic transaction. The application must continue to label restored data as local and unverified.
3. Registry editing does not expose relationship reassignment for organization/facility/product-family/process links; correction of a relationship may require a controlled inactivation and creation of a new entity, preserving historical references.
4. No human reviewer identity, competence evidence, approval queue or verified evidence record exists. All review statuses remain `not-reviewed`.
5. No manual screen-reader/assistive-technology validation or representative facility acceptance has been completed.
6. Browser tests use controlled fixtures; they do not prove real-world multi-site governance.

## 7. Inspector disposition

**CONDITIONAL ACCEPTANCE FOR CONTROLLED DEVELOPMENT ONLY.** Findings 180-06, 180-07 and 180-08 may close only after all relevant engine, schema, browser and offline checks pass on the exact corrective head. Keep Cycle 180 open and maintain the release hold. Do not claim production readiness or human approval.
