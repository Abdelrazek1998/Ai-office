# DSA-01 — Data Entity Constraints and Persistence Failure Matrix C01-01 / DATA-03

**Date:** 2026-12-19  
**Status:** DESIGN DETAIL — NO SCHEMA OR CODE CHANGE  
**Manager:** DSA-01  
**Independent reviewer:** INSP-DATA-03 / INSP-SEC-06

## 1. Source and edition entities

| Entity | Key | Required constraints |
|---|---|---|
| StandardSource | sourceId UUID | publisher + official title + source family; unique sourceId; no claim of official status without evidence |
| StandardEdition | editionId UUID | sourceId FK; editionCode/version; publication/effective/withdrawal dates where known; status; unique (sourceId, editionCode) |
| SourceAccessEvidence | accessEvidenceId UUID | editionId FK; access method, date checked, evidence reference, license/allowed-use status and reviewer |
| SourceReviewEvent | reviewEventId UUID | editionId FK; decision, reviewer label, timestamp, rationale, prior/new status |
| SupersessionLink | supersessionId UUID | oldEditionId and newEditionId FKs; relation type, rationale, date, reviewer; old != new; no implicit equivalence |
| ImpactAssessment | impactId UUID | supersessionId FK; affected requirement IDs and audit snapshot IDs; disposition and reviewer |

### Source lifecycle states
UNVERIFIED → ACCESS_REVIEW → METADATA_RECORDED → DOMAIN_REVIEW → APPROVED_FOR_INTERNAL_REFERENCE / BLOCKED / WITHDRAWN / SUPERSEDED.

"Approved for internal reference" means the metadata and permitted use were reviewed; it does not automatically approve any clause mapping or checklist content. Requirement-level verification is a separate decision with its own source/edition/clause evidence.

## 2. Historical audit snapshot rules

- An issued audit scope stores immutable editionId and source version references used at creation.
- A new edition creates a new StandardEdition record; it never rewrites a previous audit snapshot.
- Supersession creates an explicit relationship and impact assessment, not a silent replacement.
- Affected open audits may be reviewed for applicability; closed/issued audits retain historical references.
- Requirement mappings across editions are not presumed equivalent.
- A source withdrawal does not erase the historical record; it changes current availability/status.

## 3. Data management entities and constraints

| Entity | Key | Required constraints |
|---|---|---|
| WorkspaceDataScope | dataScopeId UUID | workspaceId FK; optional facilityId; explicit included entity families; scope description |
| RetentionPolicyMetadata | retentionId UUID | workspaceId FK; user-entered retention choice, review date and notes; informational until legally validated |
| DataManagementAction | actionId UUID | scopeId FK; action type; requestedAt; preview counts; confirmedAt; result; verification counts; backup reference; failure code |
| BackupPackage | backupId UUID | schema version, createdAt, workspaceId, included scopes, record counts, checksum/integrity metadata |
| DataManagementEvent | eventId UUID | actionId FK; phase/status/time; no evidence payload or secrets |

### Clear/delete safeguards

1. Preview exact workspace/facility/record scope and all linked records.
2. Show dependent records and whether deletion is blocked or cascades.
3. Offer export/backup and state whether it succeeded; never claim a backup exists without evidence.
4. Require explicit confirmation for the exact displayed scope.
5. Cancel must cause no mutation.
6. Execute only the confirmed scope; no silent broad clear.
7. Read back remaining counts and relationship integrity.
8. If any step fails or the result is partial, mark FAILED/PARTIAL/PERSISTENCE_UNCERTAIN and block further destructive action until reconciliation.
9. RetentionPolicyMetadata is not legal advice or proof of regulatory retention compliance.

## 4. Help/recovery model

- StaticHelpTopic: local help content keyed by stable topic ID and locale.
- RecoveryGuide: maps error code/state to safe user action and escalation path.
- SanitizedErrorCode: allowlisted code + route + app version + timestamp only where needed.
- No diagnostic event may include evidence text, site/customer identifiers, credentials, complete record payloads or full imported JSON.
- No telemetry or external support API is introduced.

## 5. LocalStorage import failure matrix

| Failure point | Required active-state behavior | Persisted-state behavior | UI state |
|---|---|---|---|
| Parse/schema validation failure | Keep old db | Old blob unchanged | IMPORT_REJECTED |
| Candidate normalization failure | Keep old db | Old blob unchanged | IMPORT_REJECTED |
| localStorage.setItem throws | Keep old db reference | Previous value expected to remain; verify by read | SAVE_FAILED / reconcile |
| Write returns but readback is missing/malformed/mismatched | Do not swap active db | Attempt restore previous serialized blob and readback; if not verified, state uncertain | PERSISTENCE_UNCERTAIN; block edits/export |
| Restore of previous blob fails | Keep in-memory old db but do not claim durable state | Unknown/uncertain | RECOVERY_REQUIRED; block edits/export |
| Browser reload after uncertain state | Load only validated persisted blob; if impossible, read-only recovery path | Do not auto-merge candidate | RECOVERY_REQUIRED |
| Clear/delete partial failure | Do not claim complete deletion | Verify exact remaining counts/links; preserve audit trail if scope requires | PARTIAL / PERSISTENCE_UNCERTAIN |

LocalStorage setItem of one string is a single synchronous API operation, but it does not supply a multi-record transaction, secure storage or guaranteed recovery from all browser/process failures. The proposed state machine improves application-level ordering; it is not a substitute for a transactional database.

## 6. Integrity constraints

- Every entity has stable UUID and schemaVersion.
- All foreign keys must resolve before commit; no orphan links are silently dropped.
- Uniqueness constraints: sourceId + editionCode; aliasId; occurrenceId; actionId; backupId.
- Imported verification, reviewer, owner, timestamps and license claims are untrusted.
- Every mutation records source and version metadata where the target schema supports it.
- Unknown schema versions are rejected; legacy conversion is explicit and previewed.

## 7. DSA-01 disposition

**PARTIAL — DETAIL PROPOSAL READY FOR INDEPENDENT REVIEW.** No code, schema migration, IndexedDB store, alias registry, source text or catalogue changes. Return to INSP-DATA-03, INSP-SEC-06, IA-01 and PM-01.
