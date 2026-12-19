# DSA-01 / FE-01 — Cycle 170 Step 04: Requirement Lifecycle Data Model

**Date:** 2026-12-19  
**Status:** DESIGN BASELINE COMPLETE; IMPLEMENTATION NOT YET STARTED.

## 1. Objective

Define a revisioned, source-linked and site-aware lifecycle without claiming tamper-proof immutability or formal standards approval. Preserve the current Requirement Record v2 shape as the current draft projection.

## 2. New entities

| Entity | Purpose | Required invariants |
|---|---|---|
| RequirementRevision | Historical snapshot of a requirement record | Unique revision ID; sequential revision number; previous revision link; exact source edition/locator and interpretation snapshot; change reason |
| RequirementChangeEvent | Explains a create/edit/review/supersession/link action | Event type, actor role, timestamp, reason and linked revision; local-only integrity label |
| ApplicabilityDecision | Site/product/process-specific applicability decision | Facility reference required; product/process/line optional; rationale and evidence refs; never inferred from standard title |
| AuditRequirementLink | Connects an audit to a particular requirement revision | Link type fixed to DRAFT_REFERENCE_ONLY; excludedFromScoring=true; maySetPassFail=false |
| SourceEdition | Controlled publisher/document/edition metadata | Publisher, document ID, edition, source type, official URL, rights status and verification status |
| SourceSupersessionLink | Records source edition replacement and impact | From/to source IDs, reason, impact status, affected revisions and evidence refs |

## 3. Schema artifact

`docs/consulting/audit-library/requirement-lifecycle.schema.v1.json` defines the bundle and entities. It references Requirement Record v2 for revision snapshots.

The schema enforces:
- `historyMode=local-append-only-not-tamper-proof`;
- revision trust boundary `browser-local-only`;
- change-event integrity class `local-browser-only-not-tamper-proof`;
- audit link `draft-reference-only`;
- `excludedFromScoring=true`;
- `maySetPassFail=false`;
- visible warning `DRAFT REFERENCE ONLY — NOT AN APPROVED AUDIT CRITERION`.

The dependency-free schema smoke test checks these critical invariants. No full JSON Schema validation library is added.

## 4. Data bundle and migration strategy

Additive root fields:
- `requirementLifecycleVersion`;
- `requirementRevisions[]`;
- `requirementChangeEvents[]`;
- `applicabilityDecisions[]`;
- `auditRequirementLinks[]`;
- `sourceEditions[]`;
- `sourceSupersessionLinks[]`.

Migration rules:
1. Existing `requirements[]` remain the current draft projection for backward compatibility.
2. If `requirementLifecycleVersion` is absent, create one initial revision snapshot per valid legacy requirement record.
3. Record a `legacy-import-migrated` local change event with reason and migration version.
4. Use a migration marker so repeated loads do not duplicate revisions/events.
5. Legacy backups without lifecycle arrays remain importable; migration is deterministic and idempotent.
6. Unknown fields and untrusted review/rights/verification claims are normalized using the existing trust-boundary rules.
7. Failed migration must not overwrite the previous saved data; backup before applying and retain a rollback copy in the import flow.

## 5. Revision invariants

- Editing creates a new revision; it does not overwrite the prior snapshot.
- Revision N points to revision N-1 of the same requirement.
- A revision snapshot stores source edition, clause locator, interpretation, rights/review status and applicability context as they existed at that time.
- A source edition change does not silently rewrite an old revision.
- A supersession event creates an impact-review task; it does not automatically transfer a clause mapping.
- A facility applicability decision is never inherited by another facility or process.
- Local events are append-only by application convention only. Browser storage can be edited or deleted; never call this immutable or tamper-proof.

## 6. Audit linkage invariants

- Link targets an exact RequirementRevision, not a mutable current record.
- Link type is always DRAFT_REFERENCE_ONLY in Cycle 170.
- Audit screens display a clear non-authoritative warning.
- Draft links cannot set pass/fail, NC classification, compliance percentage or management KPI.
- Evidence remains attached to the audit/inspection record and references the requirement revision; the source text is never copied.
- No link is allowed to a superseded revision without an explicit review state.

## 7. Security / privacy

- Keep all current storage local-only.
- Do not add facility confidential evidence to public repository or demo fixtures.
- Do not introduce cloud sync, authentication or production database.
- Treat imported lifecycle bundles as untrusted; cap sizes, arrays and text lengths; reject duplicate IDs and broken references.
- Preserve source rights, competence and human-review blockers.

## 8. DSA disposition

**PASS** for the data model and invariants as a design baseline.

**NOT IMPLEMENTED** for migration, revisions, event lineage, applicability decisions or audit links. These are Cycle 170 Steps 06–08 build work.
