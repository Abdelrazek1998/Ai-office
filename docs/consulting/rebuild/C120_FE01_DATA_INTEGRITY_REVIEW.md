# FE-01 — Data Integrity and Evidence Provenance Review (Cycle 120)

**Status:** DESIGN REVIEW ONLY — NO SCHEMA OR PERSISTENCE CHANGE  
**Owner:** FE-01 | **Manager:** DSA-01 | **Reviewer:** INSP-DATA-03

## Required domain invariants

1. Every audit is scoped to one organization/site and a controlled audit scope/version.
2. Audit snapshots preserve the exact requirement edition, source locator, applicability decision and criteria version used at audit time.
3. A standard edition and its amendment/position-statement history are immutable source identities; updates create new controlled versions.
4. A finding references the audit item, source criterion, process, evidence and relevant product/lot context where applicable.
5. NC, containment, correction, corrective action, verification and effectiveness review are distinct lifecycle events.
6. Evidence has provenance: creator, source, timestamp, file identity/hash where available, parent record, revision and access classification.
7. Replacing or deleting evidence must not silently erase audit history; correction is an append-only event with reason and authorization.
8. CAPA closure requires implementation verification and effectiveness review, not merely an action marked complete.
9. Referential integrity must prevent orphaned findings, evidence, CAPAs, process steps and source references.
10. Offline edits must retain operation identity and revision metadata to detect duplicate replay and conflicts.
11. Backup/restore must preserve IDs, relationships, evidence hashes, revisions and audit history.
12. KPI values must be derived from an explicit filtered population and reproducible query definition.

## Failure cases to challenge

- Two tabs update the same audit/finding.
- User changes site or audit scope while editing.
- A standard edition is superseded during an active audit.
- Evidence upload fails after the parent finding is saved.
- Duplicate offline operation is replayed.
- Restore includes a finding but omits its evidence or CAPA.
- CAPA marked implemented but effectiveness fails.
- User lacks permission to view evidence linked from a finding.
- Dashboard filters change numerator but not denominator.
- Source record is withdrawn or position statement becomes effective.

## Design recommendation

Use typed repositories and explicit domain services when implementation is separately authorized. Keep source content, audit snapshots, operational records and event history separate. Treat backup as a verified recovery process, not a JSON download button.

## Blockers

No approved schema, database, transaction implementation, isolated restore environment or executable tests exist in this work package. This review does not clear C100-D04 or C100-D10.

**Disposition:** Conceptual invariants accepted for future design review only.