# DSA-01 / OP-01 / IVV-01 — Cycle 170 Step 08: Draft-Only Audit Linkage

**Date:** 2026-12-19  
**Status:** IMPLEMENTED WITH NON-AUTHORITATIVE GUARDRAILS.

## 1. Link behavior

A selected audit can be linked to one exact RequirementRevision. The engine validates that the audit exists and the revision exists, then creates a link with fixed properties:
- `linkType=draft-reference-only`;
- `excludedFromScoring=true`;
- `maySetPassFail=false`;
- warning: `DRAFT REFERENCE ONLY — NOT AN APPROVED AUDIT CRITERION`.

The audit screen displays the source/document, edition, clause locator, interpretation snapshot and the visible warning. The link is revision-specific, not a pointer to a mutable current requirement.

## 2. Score and outcome separation

The audit scoring function continues to calculate from the audit's own inspection-section items and statuses. Draft requirement links are not inserted into those items and are not inputs to the scoring calculation.

They cannot set Pass/Fail/N/A, determine an NC grade, alter the compliance percentage or create a certification/conformity decision.

## 3. Verification

Lifecycle engine smoke tests pass for valid link creation, duplicate-link rejection, referential integrity and the fixed excluded-from-scoring / may-not-set-pass-fail properties. The full browser smoke suite passes on the app code baseline. The link workflow itself has engine-level tests; a complete interactive user journey test from creating a requirement through linking it in a live audit remains a follow-up.

## 4. Limits

- The link is local and unauthenticated.
- It does not attach or authenticate objective evidence.
- It does not establish applicability or source/rights verification.
- NC/CAPA linkage to the exact requirement revision is not implemented.
- No draft link can be represented as an approved checklist criterion.

## 5. Step 08 disposition

**PASS** for the constrained local draft-reference model.

**OPEN** for authenticated, evidence-backed and professionally approved inspection criteria.
