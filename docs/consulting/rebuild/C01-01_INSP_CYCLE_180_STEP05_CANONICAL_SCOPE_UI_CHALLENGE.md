# C01-01 Cycle 180 / Step 05 — Independent Inspector Challenge: Canonical Scope UI

**Date:** 2026-12-19  
**Review role:** INSP-DATA-03 / INSP-OPS-08 (session-based independent challenge)  
**Reviewed head:** `8e9db56652f31450020f738288d79672e8c691ec`  
**Verified integration head:** `681b2cd294f538be1d432a1e0e28c36cbecc0a81`  
**Status:** ACCEPT WITH THREE OPEN FINDINGS; TWO FINDINGS CLOSED BY EXACT-HEAD EVIDENCE; NOT AN ACCEPTANCE OF RELEASE

## 1. Scope of review

Source-level review of the facility registry engine, applicability lifecycle integration, HTML selectors and event handlers. This is not a real-world independent human inspection, a full browser journey, a penetration test, or validation against a particular site's records.

## 2. Positive controls observed

- Legacy audit text is not auto-promoted to verified master data.
- Registry entities are normalized to supported fields; imported approval/verification claims are not trusted.
- Facility, scope, product, process and line relationships are checked.
- Audit contexts bind to an existing audit and facility and capture a point-in-time name snapshot.
- Cross-facility product/process/line references are rejected.
- Applicability decisions retain exact audit-context and entity references and remain `not-reviewed`.
- Draft audit links remain explicitly excluded from scoring and pass/fail.
- The UI labels local records as unreviewed and the registry integrity mode explicitly states local/editable/not tamper-proof.

## 3. Finding INSP-180-01 — Audit selector/context refresh ordering

**Severity:** Moderate functional defect  
**Evidence:** In `renderRequirementLifecycle()`, the audit selector was reconstructed and context filtering occurred before restoring the previously selected audit.  
**Risk:** The context selector could show contexts for a different audit than the selected audit.  
**Disposition:** Corrected in `bd37086031dafd0948ad9803589e77b950c14906`; regression assertion and browser audit-context flow passed at exact integration head `681b2cd294f538be1d432a1e0e28c36cbecc0a81`, CI run `50443116856`.  
**Closure:** CLOSED for the selector-order defect and tested single-audit flow only. Multi-context capability remains a separate open finding.

## 4. Finding INSP-180-02 — Registry administration is create-only

**Severity:** Major product completeness gap  
**Evidence:** The visible registry panel exposes entity creation and context selection, but no edit, review, inactivation/archive, registry search/list or entity detail workflow.  
**Risk:** A wrong facility/product/process/line record cannot be corrected through a governed UI; users may create duplicates or retain stale active entities.  
**Required action:** Add safe edit/review/inactivation workflows with relationship revalidation, clear audit history and non-destructive handling of historical snapshots. Until then, do not describe this as a complete master-data administration module.

## 5. Finding INSP-180-03 — Scope is optional at context creation

**Severity:** Conditional control gap  
**Evidence:** `createAuditContext()` permits a blank `scopeId`; the applicability engine then requires the selected scope to equal the context scope.  
**Risk:** A context can exist without a declared facility scope, and users may not understand why a later requirement decision cannot bind to a specific scope.  
**Required action:** Either require a registered scope for scope-dependent applicability or explicitly label the context as facility-only and block scope-dependent decisions with a clear message. Do not infer a scope.

## 6. Finding INSP-180-04 — One context per audit

**Severity:** Operational limitation  
**Evidence:** Registry engine rejects a second audit context for the same audit.  
**Risk:** Multi-site, multi-facility or split-scope audits cannot be represented as multiple explicit contexts.  
**Required action:** Decide and test whether the product supports one facility per audit by design or requires multiple contexts. The current constraint must be visible and must not silently merge facilities.

## 7. Finding INSP-180-05 — Browser journey evidence incomplete

**Severity:** Verification gap  
**Evidence:** The exact-head Playwright run `50443116856` passed the browser journey covering registry creation, audit-context snapshot, requirement revision, canonical applicability, draft-only audit link, source supersession/impact review and backup/restore round-trip.  
**Disposition:** CLOSED for the implemented single-context journey covered by this run. This does not establish representative user acceptance, manual assistive-technology validation, or multi-site behavior.

## 8. Inspector disposition

**ACCEPT WITH OPEN FINDINGS** for controlled development only. Step 04 is partial. Do not close Cycle 180, remove the release hold, claim production readiness, or promote applicability decisions to approved audit criteria based on this review.
