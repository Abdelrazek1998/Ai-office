# DSA-01 — DATA-04 Refinement: Cardinality, Supersession and Delete Semantics

**Date:** 2026-12-19  
**Status:** DESIGN DETAIL — NO IMPLEMENTATION  
**Department Manager:** DSA-01  
**Independent reviewers:** INSP-DATA-03 / IA-01

## 1. Refined relationship rules

| Relationship | Cardinality | Enforcement rule |
|---|---|---|
| Workspace → Organization | 1 to 0..N | organization.workspaceId required |
| Organization → Facility | 1 to 0..N | facility.organizationId required |
| Facility → Product / Process / Audit | 1 to 0..N each | child facilityId required; parent cannot be deleted while children remain unless explicit purge scope |
| Process → child Process | 1 to 0..N; each child has 0..1 parent | reject self-parent and cycles; cycle detection must walk ancestors before commit |
| StandardSource → StandardEdition | 1 to 1..N | edition.sourceId required; unique (sourceId, editionCode) |
| StandardEdition → AccessEvidence / ReviewEvent | 1 to 0..N each | immutable append-only events; evidence tied to exact edition |
| StandardEdition → SupersessionLink | 1 to 0..N as old or new | no self-link; pair unique; multiple successors allowed only with explicit official-source rationale and independent review |
| SupersessionLink → ImpactAssessment | 1 to 0..N | assessment references one supersession link |
| ImpactAssessment → ImpactTarget | 1 to 1..N | each target is exactly one requirement or audit snapshot |
| ProcessAlias → AliasOccurrence | 1 to 1..N | every occurrence references exactly one alias; exact original label retained |
| CanonicalProcess → approved ProcessAlias | 1 to 0..N | an APPROVED alias references exactly one canonical process; all other statuses have null active mapping |
| WorkspaceDataScope → DataManagementAction | 1 to 0..N | action stores exact scope and preview digest |
| Workspace → BackupPackage | 1 to 0..N | backup has schema version and manifest |
| BackupPackage → BackupManifestEntry | 1 to 1..N | one entry per included entity family; count and checksum metadata required |

## 2. Source supersession conflict rules

- Each StandardEdition has a unique edition identity; the label "current" is derived from source authority and reviewed lifecycle status, not a free text field.
- Multiple successor editions are permitted only when official publisher evidence demonstrates split/branch/amendment structure.
- If two successor records conflict, mark source lineage CONFLICTED and block automatic selection.
- A SupersessionLink requires oldEditionId, newEditionId, sourceEvidenceId, relationType, rationale, reviewer and review timestamp.
- Supersession does not imply clause-by-clause equivalence or automatic applicability.
- ImpactAssessment must identify each affected requirement and audit snapshot separately.

## 3. Delete/cascade policy refinement

| Entity family | Default delete behavior | Linked-record behavior |
|---|---|---|
| Organization / Facility / Product / Process | Archive | Block hard delete if audit or evidence links exist; explicit purge preview required |
| StandardSource / StandardEdition | Withdraw/archive/supersede | Block hard delete while any requirement or audit snapshot references it |
| ProcessAlias / AliasOccurrence | Reject/retire | Preserve original label and source locator until explicit source-data purge |
| Audit / AuditScope / Assessment | Archive/cancel | Findings, CAPA, evidence and reports are enumerated; no silent cascade |
| Evidence / Finding / CAPA / EffectivenessCheck | Archive where permitted | Deletion requires explicit dependent-record preview; block if relationship integrity cannot be preserved |
| Document / Revision / Approval | Supersede/withdraw | Preserve revision and approval links by default |
| AuditEvent | Preserve while target is retained | Include only in explicitly confirmed purge scope; no hidden permanent retention |
| BackupPackage | Retain independently | User explicitly chooses whether backup packages are included in clear action |

## 4. DataManagementAction confirmation binding

- Preview digest is computed from exact dataScopeId, selected entity families, selected record IDs, dependency graph version and count summary.
- Confirmation is valid only for the exact preview digest shown.
- Any data change after preview invalidates the digest and requires a new preview.
- Imported confirmation fields or reviewer names are never accepted as authorization.
- The app is single-user/local; confirmation is user intent, not authenticated identity.
- If digest calculation or dependency traversal is incomplete, destructive action is blocked.

## 5. LocalStorage destructive-action gate

The current one-blob LocalStorage model cannot guarantee multi-record transactional behavior or rollback. Therefore:
- No destructive clear/delete implementation is approved on current code.
- Before implementation, DSA-01 must define a staging/commit/readback/rollback design and demonstrate it in an isolated test harness.
- If rollback/readback cannot be proven, the UI must block clear/delete and direct the user to export/recovery.
- Any future migration to IndexedDB must use the separately approved schema/migration gates and zero-cost/privacy review.

## 6. DSA-01 disposition

**PARTIAL — REFINED DESIGN FOR INDEPENDENT REVIEW.** Schema implementation, migration, destructive action, alias registry and source-data mutation remain NOT AUTHORIZED.
