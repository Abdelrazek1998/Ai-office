# DSA-01 — Stable Process Alias Identity and Expanded Product Data Design

**Date:** 2026-12-19  
**Status:** DESIGN PROPOSAL ONLY — NO SCHEMA/CODE/DATA CHANGE  
**Department Manager:** DSA-01  
**Independent reviewer:** INSP-DATA-03  
**Dependencies:** 47-row process occurrence inventory, FS-01 lexical review, OP-01 recheck, PM scope decision.

## 1. Problem boundary

The current canonical app uses a process catalogue and checklist labels that do not exactly align. The evidence baseline is 47 source occurrences across 21 labels. Five labels/12 occurrences are lexical candidates only; 16 labels remain unresolved. No semantic equivalence, sector applicability or source record rewrite is authorized.

Array positions are source locators, not durable business identifiers. Do not use display label or array index as the identity of a process or alias.

## 2. Proposed alias entities

| Entity | Key fields | Purpose |
|---|---|---|
| ProcessAlias | aliasId (stable UUID), originalLabelExact, normalizedSearchKey, status, matchType, canonicalProcessId nullable, rationale, createdAt, updatedAt, reviewedByLabel, sourceVersion | A controlled proposal/decision for one exact alias label |
| AliasOccurrence | occurrenceId (stable UUID), aliasId nullable, originalLabelExact, sourceArtifactPath, sourceArtifactCommit, sourceCollection, sourceGroup, sourceArrayPosition, recordFingerprint, occurrenceStatus | Tracks every exact occurrence and its source context |
| AliasReviewEvent | eventId, aliasId, decision, reviewerLabel, timestamp, rationale, priorStatus, newStatus | Local trace of proposed/approved/rejected/retired changes |
| CanonicalProcess | processId, parentProcessId, displayLabel, stageContext, sectorApplicabilityStatus | Canonical process catalogue entity; no new process is created without domain approval |

### Status model
- PROPOSED: lexical candidate only.
- NEEDS_DOMAIN_REVIEW: ambiguity or missing context.
- APPROVED: approved by domain specialist with evidence and independent review.
- REJECTED: not equivalent; retain source label and rationale.
- RETIRED: no longer used for new records; historical references remain.

### Required rules
1. Original labels are immutable source evidence; normalization is for search only.
2. No approved alias can be created from string similarity alone.
3. A mapping requires process/stage context, sector relevance, rationale, domain reviewer and independent review.
4. Packaging and storage labels must retain stage context; never collapse to one canonical process.
5. Every occurrence remains traceable after a label is approved, rejected or retired.
6. Unknown labels remain visible in filters as UNRESOLVED; never silently drop them.
7. No alias mapping changes a previously issued audit snapshot.

## 3. Proposed import transaction state machine

1. SELECT_FILE — no state mutation.
2. PARSE — enforce byte limit and JSON syntax; no mutation.
3. VALIDATE_ENVELOPE — schema version, allowed top-level keys, collection types/counts.
4. NORMALIZE_CANDIDATE — construct a new allowlisted object; do not broad-spread untrusted objects into live state.
5. VALIDATE_RECORDS — per-entity types/lengths/enums/IDs/duplicate IDs.
6. VALIDATE_RELATIONSHIPS — audit, question, NC, CAPA, document and evidence parent references.
7. PREVIEW — show counts, version, conflicts and data-loss warnings; explicit cancel/confirm.
8. SERIALIZE_CANDIDATE — deterministic schema-versioned payload; checksum if approved by architecture.
9. WRITE_CANDIDATE — preserve prior persisted blob and active db reference.
10. READ_BACK — parse and validate the written payload.
11. COMMIT_ACTIVE — swap in-memory db only after successful write and read-back.
12. FAILURE — keep previous active db; if persistence state cannot be reconciled, mark PERSISTENCE_UNCERTAIN, block edits/export and require reload/recovery.

The current app's import handler swaps active db before save; the proposed state machine reverses this order. LocalStorage remains a constrained persistence layer, not a transactional secure database. No guarantee of atomic multi-record transactions is claimed.

## 4. New product scope entity proposal

| Capability | Proposed data model | Key relationship / constraint |
|---|---|---|
| FR-019 / J-09 source edition lifecycle | StandardSource, StandardEdition, SourceAccessEvidence, SourceReviewEvent, SupersessionLink, ImpactAssessment | Edition belongs to source; supersession links old/new editions; impact assessment references affected requirements and audit snapshots. Preserve exact edition used by issued audit. |
| FR-020 / J-10 data retention and clear | WorkspaceDataScope, RetentionPolicyMetadata, DataManagementAction, BackupPackage | Clear action must identify exact scope and timestamp; export/backup precedes destructive clear when selected; verify counts and references after action. |
| FR-021 / J-11 help and recovery | StaticHelpTopic, RecoveryGuide, SanitizedErrorCode | Keep help content local; error codes only, no evidence text, customer data or full payload in diagnostic records. |

These are proposed domain entities only. Existing IndexedDB design specification must be reconciled before any schema or store implementation.

## 5. Route and lifecycle alignment proposal

- Library → Sources sub-workspace for source/edition register, review, supersession and impact assessment.
- Reports → Data management for export, retention, clear and verification.
- Home/shared shell → Help and recovery entry points for first-run, save/import/offline errors.
- No new route is required unless UX validation demonstrates that the sub-workspaces cannot be discovered or used effectively.

## 6. Data integrity and security constraints

- No imported owner/reviewer string is authenticated identity.
- Do not trust imported verification flags or source access/licence claims.
- Do not store copyrighted clause text unless authorized by license.
- Never silently drop unknown or orphan records; reject or quarantine for explicit repair.
- Keep original source labels and historical audit scope snapshots immutable.
- Diagnostic events must not include evidence text, credentials, personal identifiers or full imported JSON.
- Clear/delete must be explicit, scoped, confirmed and read-back verified.

## 7. DSA-01 disposition

**PARTIAL — DESIGN PROPOSAL FOR INDEPENDENT REVIEW.** No schema code, IndexedDB migration, alias registry, source label rewrite or application behavior change. Return to INSP-DATA-03, INSP-SEC-06, FS-01, OP-01 and PM-01.
