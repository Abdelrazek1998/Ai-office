# FE-01 — Employee Technical Contribution: Alias and Import Data Boundaries

**Task:** C01-01-ENG-03  
**Date:** 2026-12-19  
**Status:** DESIGN CONTRIBUTION ONLY — NO CODE OR SCHEMA CHANGE  
**Department Manager:** DSA-01  
**Independent reviewer:** INSP-DATA-03

## 1. Current implementation facts

- Canonical app state is a single LocalStorage JSON blob under fsco_offline_v1.
- Root object contains audits, ncs and docs collections.
- Current process mismatch locators are group/array-position references, not stable IDs.
- Import flow parses and previews candidate data, then assigns normalized candidate to active db before save; a save failure can leave active memory and persisted storage divergent.
- No IndexedDB implementation or alias registry exists in canonical code.

## 2. Alias data contract recommendation

- Keep CanonicalProcess IDs independent from display labels.
- Store ProcessAlias separately with stable UUID, exact original label, search-normalized key, status, canonicalProcessId nullable, matchType, rationale, reviewer attribution, source version and timestamps.
- Store AliasOccurrence separately with stable UUID and immutable source locator snapshot (artifact path, commit, collection/group, array position and record fingerprint).
- A mapping decision must not mutate original checklist text or historical audit scope.
- Use only PROPOSED / NEEDS_DOMAIN_REVIEW / APPROVED / REJECTED / RETIRED states.
- APPROVED requires domain evidence plus independent review; string similarity alone is insufficient.

## 3. Import state transition recommendation

Keep active db unchanged while parsing and validating a candidate. Build a new allowlisted candidate object; validate schema, types, lengths, enums, duplicate IDs and all cross-record references; show preview; serialize candidate; persist candidate; read back and validate; then swap active db. On failure, preserve old active state. If write/read-back cannot be reconciled, set persistence-uncertain mode and block further edits/export.

LocalStorage can store a single JSON string, but it does not provide secure multi-user transactions. The design must not claim IndexedDB-level transaction semantics.

## 4. Additional scope entities

- FR-019: StandardSource, StandardEdition, SourceAccessEvidence, SourceReviewEvent, SupersessionLink, ImpactAssessment.
- FR-020: WorkspaceDataScope, RetentionPolicyMetadata, DataManagementAction, BackupPackage.
- FR-021: StaticHelpTopic, RecoveryGuide, SanitizedErrorCode; no evidence payload or customer identifiers in diagnostics.

## 5. FE-01 disposition

**DELIVERED FOR DSA-01 REVIEW.** No source, schema, data or runtime change. Return to DSA-01 for integration and INSP-DATA-03/INSP-SEC-06 challenge.
