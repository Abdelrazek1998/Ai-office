# DSA-01 — Entity Cardinality and Delete/Cascade Policy C01-01 / DATA-04

**Date:** 2026-12-19  
**Status:** DESIGN DETAIL — NO SCHEMA OR CODE CHANGE  
**Department Manager:** DSA-01  
**Independent reviewers:** INSP-DATA-03 / IA-01

## 1. Core cardinalities

| Parent | Child / relationship | Cardinality | Constraint |
|---|---|---|---|
| Workspace | Organization | 1 : 0..N | Organization must belong to exactly one workspace |
| Organization | Facility | 1 : 0..N | Facility must belong to exactly one organization |
| Facility | Product | 1 : 0..N | Product cannot exist without a facility |
| Facility | Process | 1 : 0..N | Process has at most one parent process; cycles forbidden |
| Facility | Audit | 1 : 0..N | Audit references exactly one facility |
| Audit | AuditScope snapshot | 1 : 1 | Snapshot is created at audit issue/start gate and immutable thereafter |
| StandardSource | StandardEdition | 1 : 1..N | Each edition belongs to exactly one source; unique sourceId + editionCode |
| StandardEdition | SourceAccessEvidence | 1 : 0..N | Access evidence cannot be reused across editions without explicit link |
| StandardEdition | SourceReviewEvent | 1 : 0..N | Events append; no update in place |
| StandardEdition | SupersessionLink (old side) | 1 : 0..N | No self-link; pair old/new unique; branching supersession requires rationale |
| StandardEdition | SupersessionLink (new side) | 1 : 0..N | No automatic clause equivalence |
| SupersessionLink | ImpactAssessment | 1 : 0..N | Each assessment belongs to exactly one supersession link |
| ImpactAssessment | ImpactTarget | 1 : 1..N | Each target references exactly one requirement or audit snapshot |
| ProcessAlias | AliasOccurrence | 1 : 1..N | Every occurrence belongs to exactly one alias record; original text retained |
| CanonicalProcess | Approved ProcessAlias | 1 : 0..N | Each approved alias maps to exactly one canonical process; non-approved alias has no active canonical mapping |
| Workspace | RetentionPolicyMetadata | 1 : 0..N | At most one active policy per scope; revisions retained while workspace exists |
| WorkspaceDataScope | DataManagementAction | 1 : 0..N | Each action belongs to exactly one exact scope definition |
| Workspace | BackupPackage | 1 : 0..N | Each backup is scoped to one workspace and carries a manifest |
| BackupPackage | BackupManifestEntry | 1 : 1..N | Counts and included entity families are explicit |
| Workspace | DataManagementEvent | 1 : 0..N | Events reference action; no private payload stored |

## 2. Unique keys and referential integrity

- Stable UUID primary key for every persisted entity.
- StandardEdition unique key: (sourceId, editionCode); editionCode normalization must not collapse distinct official editions.
- SupersessionLink unique key: (oldEditionId, newEditionId); oldEditionId != newEditionId.
- ProcessAlias unique key: exact originalLabel + source context/namespace; normalized search key is not a unique identity.
- AliasOccurrence unique key: occurrenceId; recordFingerprint is integrity aid, not sole identity.
- DataManagementAction unique key: actionId; confirmation applies only to the exact dataScopeId and preview digest.
- BackupPackage unique key: backupId; checksum validates payload integrity but does not authenticate the producer.
- Every FK must resolve before commit. No silent cascade or orphan deletion.

## 3. Delete/archive policy by entity

| Entity | Default behavior | Explicit destructive path |
|---|---|---|
| StandardSource / StandardEdition | Archive/withdraw/supersede; never hard-delete if referenced by requirements or audits | Hard-delete only if no dependent records and user confirms exact scope |
| Requirement | Retire/deactivate; preserve references in issued audits | Hard-delete only if no audit, assessment, mapping or finding references |
| ProcessAlias | Reject/retire; retain original label and review history | Purge only with explicit source-occurrence impact preview |
| AliasOccurrence | Preserve locator and original label while source record exists | Purge only with selected source-data purge |
| Facility/Product/Process | Archive by default | Delete blocked when linked to audits or evidence unless user explicitly purges the dependent scope |
| Audit / AuditScope | Archive/cancel; preserve issued snapshot | Purge requires explicit destructive workspace action and preview of all linked findings/CAPA/evidence |
| Evidence / Finding / CAPA | No silent cascade; archive or block parent deletion | Purge only within a confirmed scope showing all dependent records |
| Document / Revision / Approval | Retain revision/approval history; mark superseded/withdrawn | Purge only with explicit workspace scope; no claim of legal retention compliance |
| AuditEvent | Preserve while its target exists; link to tombstone when target is archived | Included only in explicit purge scope; no hidden permanent retention claim |
| BackupPackage | Never auto-delete after a data clear | User selects backup scope separately; backup may contain data already cleared from workspace |

## 4. Data clear action policy

A DataManagementAction must store:
- actionId, workspaceId, exact dataScopeId and action type.
- preview counts by entity family and dependency/cascade summary.
- previewDigest tied to the exact scope and counts shown to the user.
- backup option selected, backup result/reference if a backup was actually created.
- explicit confirmation timestamp and confirmation of the exact previewDigest.
- execution result: COMPLETE / CANCELLED / FAILED / PARTIAL / PERSISTENCE_UNCERTAIN.
- post-action readback counts and relationship-integrity result.

### Execution gates
1. Preview exact target scope and linked entities.
2. If linked records exist, block deletion by default or present an explicit dependency purge plan.
3. User may cancel; cancellation produces no data mutation.
4. Confirm action only against the previewDigest; any data change invalidates the preview and requires recalculation.
5. Execute in a transaction if the approved persistence layer supports it. Current LocalStorage does not provide multi-record transaction semantics.
6. Read back counts and FK integrity.
7. If execution/readback fails, show PARTIAL or PERSISTENCE_UNCERTAIN; do not claim complete deletion.

## 5. Audit snapshot and source lifecycle rules

- AuditScope snapshot references exact standardEditionId and requirement version.
- SupersessionLink never rewrites the old snapshot.
- ImpactAssessment records affected open/closed audits; it does not automatically modify an audit.
- Source access/license evidence is edition-specific.
- Retention clear can purge historical data only through explicit user-controlled destructive scope; no hidden permanent history.

## 6. DSA-01 disposition

**PARTIAL — CARDINALITY AND DELETE POLICY PROPOSED FOR INDEPENDENT REVIEW.** No schema implementation, code, IndexedDB migration, alias registry or data change. Return to INSP-DATA-03/IA-01 and PM-01.
