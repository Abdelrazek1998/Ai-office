# INSP-DATA-03 / INSP-SEC-06 — Review of DSA Cardinality and Delete Policy DATA-04

**Date:** 2026-12-19  
**Decision:** CONDITIONAL PASS FOR DESIGN DETAIL; SCHEMA HOLD

## INSP-DATA-03 findings

1. Parent/child cardinalities are explicit for workspace, organization, facility, products, processes, audits and snapshots.
2. StandardSource → StandardEdition and source review/access relationships are clear at concept level.
3. SupersessionLink supports explicit old/new edition relationships without assuming equivalence.
4. ProcessAlias → AliasOccurrence is one-to-many; original source labels and locator snapshots are retained.
5. DataManagementAction is linked to an exact WorkspaceDataScope and previewDigest; this is a useful confirmation boundary.
6. BackupPackage/manifest and data-management event records are proposed, not implemented.
7. Some entities require a more detailed policy for cycles, uniqueness, concurrent edits and audit event retention.

## Required refinements

- Enforce no cycles in process parent/child hierarchy and no self-supersession.
- Define whether one old edition can have multiple successor editions and how competing branches are resolved.
- Define uniqueness for source + edition and alias exact label + namespace; normalization key is not identity.
- Define delete behavior for all evidence/finding/CAPA/document relationships, including partial purge and orphan prevention.
- A previewDigest must be bound to the exact displayed data scope, counts and dependency graph; any change invalidates confirmation.
- No LocalStorage operation may be described as transactionally atomic; rollback/readback can fail.

## INSP-SEC-06 findings

- User confirmation and backup metadata must not be trusted from imported data.
- A destructive action must not accept an imported confirmation token or role label as authorization.
- Backup checksums provide corruption detection only, not authenticity.
- Sanitized diagnostics must use an allowlist, not a generic redaction of arbitrary payloads.

## Inspector decision

**CONDITIONAL PASS** for conceptual data design. Schema approval and implementation remain HOLD. Return to DSA-01/PM-01/IA-01. No source or data change.
