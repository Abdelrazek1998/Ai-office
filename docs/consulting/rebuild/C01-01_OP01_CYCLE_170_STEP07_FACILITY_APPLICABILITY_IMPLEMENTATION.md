# OP-01 / FS-01 — Cycle 170 Step 07: Facility and Process Applicability Implementation

**Date:** 2026-12-19  
**Status:** LOCAL WORKFLOW IMPLEMENTED; SITE-SPECIFIC VALIDATION NOT ESTABLISHED.

## 1. Implemented workflow

The Library lifecycle workspace allows a user to select:
- an existing audit record as the facility/scope context;
- a requirement and exact revision;
- an applicability state: not assessed, in scope, out of scope, conditional, or needs site evidence;
- optional product/process descriptors;
- a mandatory rationale;
- optional evidence-reference identifiers.

The engine persists a decision against the selected revision, facility reference, product/process/line fields, decision status, rationale, evidence references, local actor-role label and timestamp.

## 2. Scope boundary

The current UI represents the facility reference as `FACILITY-SNAPSHOT:<audit.id>`. Product and process are free-text descriptors; the current UI does not select canonical product/process/line entity IDs. A line reference is not captured by the current form.

Therefore this is a first local applicability workflow, not a normalized facility master-data model. Decisions are not inferred from a standard title, industry label or similar clause, and are not copied to another audit/facility.

## 3. Human review and evidence

- New decisions are always recorded with `reviewStatus=not-reviewed`.
- Evidence references are pointers/identifiers only; they do not prove the underlying evidence exists or is authentic.
- No named competent reviewer or authenticated decision-maker is established.
- A decision marked in-scope/out-of-scope is a user-entered draft decision, not a verified conformity conclusion.

## 4. Verification

The lifecycle engine smoke test confirms decision creation, revision association, required facility reference and rationale, and persistence through normalized bundle import. The full app browser regression validates the canonical application shell; it does not yet simulate a complete human-led site applicability workshop.

## 5. Operational gaps

1. Replace the audit-ID facility proxy with a canonical facility/site entity in a future approved data-model slice.
2. Link product/process/line fields to the selected facility's actual scope records.
3. Require evidence metadata and review workflow before a site-specific decision can be called verified.
4. Add competent human review and conflict-of-interest evidence.
5. Preserve decision history when a site scope changes.

## 6. Step 07 disposition

**PASS WITH LIMITATIONS** for local draft applicability capture.

**NOT ESTABLISHED** for actual site applicability, facility master data, evidence authenticity or qualified human approval.

No applicability decision is promoted to an authoritative audit criterion.
