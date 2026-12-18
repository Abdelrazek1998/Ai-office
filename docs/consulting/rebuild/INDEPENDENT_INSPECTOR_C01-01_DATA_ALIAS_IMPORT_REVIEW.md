# INSP-DATA-03 — Independent Challenge of Alias and Import Remediation Proposal

**Review ID:** IIC-C01-01-DATA-04  
**Date:** 2026-12-19  
**Reviewed:** DSA alias/import proposal and FS-01/OP-01 domain review  
**Decision:** CONDITIONAL PASS FOR PROPOSAL DESIGN ONLY; FINDING REMAINS OPEN

## 1. Alias review

- The five separator variants are reasonable lexical candidates: 12 occurrences across five labels.
- The remaining 16 distinct labels must remain unresolved pending process-scope clarification.
- "تعبئة" and "تخزين" are explicitly one-to-many and must not be auto-mapped.
- The alias contract includes source label preservation, scope, status, provenance and supersession fields.
- The proposal correctly prohibits destructive source rewriting and requires unresolved values to remain visible.

**Independent condition:** Before implementation, the alias register must include the exact source checklist group IDs and question IDs for every occurrence, not only aggregate counts. A reviewer must be able to trace every alias to the original record.

## 2. Import remediation review

The staged-candidate sequence is directionally correct: normalize candidate separately, persist, read back, then swap active in-memory state. However:
- LocalStorage does not guarantee a database transaction or crash-proof durability.
- Read-back success proves the browser returned parseable data, not that storage is immune to later eviction/corruption.
- A rollback write can itself fail; the design must not claim rollback guaranteed.
- The prior persisted blob should not be copied into logs or diagnostic messages.
- Schema versioning, duplicate ID behavior, cross-record reference validation and backward compatibility remain to be specified.

**Required refinement:** explicitly define fail-safe behavior when candidate write succeeds but read-back fails and when restoration of the previous blob also fails. The UI must report uncertain persistence and prevent further edits/export until the state is reconciled, rather than continuing as if safe.

## 3. Inspector findings

| ID | Severity | Finding | Owner | Required evidence |
|---|---|---|---|---|
| DATA-04-01 | High | Alias proposal lacks per-occurrence source record IDs | DSA-01 | 47-row occurrence inventory with checklist group/question IDs |
| DATA-04-02 | High | LocalStorage import design overstates practical atomicity unless uncertain-write behavior is defined | DSA-01 / FE-01 | Explicit state machine for write/read-back/restore failures |
| DATA-04-03 | Medium | Schema version and migration policy not yet specified | DSA-01 | Version contract and legacy import matrix |
| DATA-04-04 | Medium | No explicit duplicate ID and orphan reference policy in candidate validation | DSA-01 / QAA-01 | Deterministic reject/repair rules and tests |

## 4. Decision

**CONDITIONAL PASS** for the design proposal only. The data mismatch and import defect remain OPEN. No implementation, data mutation or security clearance is granted. Return to DSA-01 for the four refinements, then PM-01 and OP-01, followed by IVV/IA and Board.
