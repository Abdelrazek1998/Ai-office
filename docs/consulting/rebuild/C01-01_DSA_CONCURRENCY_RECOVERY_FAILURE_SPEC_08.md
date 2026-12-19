# DSA-01 — DATA-05: Optimistic Concurrency, Recovery States and Failure Outcomes

**Date:** 2026-12-19  
**Cycle:** C01-01 / Cycle 80 Step 01  
**Department:** Data Architecture & Engineering  
**Employee owner:** FE-01  
**Department manager:** DSA-01  
**Independent reviewer:** INSP-DATA-03 / INSP-SEC-06  
**Status:** DESIGN SPECIFICATION — NO IMPLEMENTATION

## 1. Decision boundary

The current prototype uses a single LocalStorage state blob. LocalStorage does not provide a compare-and-swap primitive or a multi-record transaction. A read-then-write version check cannot eliminate a race between tabs. Therefore this specification does not authorize destructive clear/delete on the current persistence layer. Until a transactional persistence design is approved and tested, destructive actions remain blocked.

## 2. Version model for a future approved persistence layer

A future workspace state must carry:
- workspaceRevision: monotonic integer incremented on every committed mutation.
- entityRevision: monotonic revision per entity or entity family.
- scopeRevision: revision of the selected data scope.
- dependencyGraphRevision: revision of the linked-record graph used for preview.
- schemaVersion: exact persisted schema version.
- snapshotId: immutable audit/source snapshot identity where applicable.

A destructive preview must bind:
- action type;
- workspace ID;
- exact selected entity IDs and entity families;
- workspaceRevision and dependencyGraphRevision;
- linked-record counts and dependency graph digest;
- backup selection and verified backup reference, if one exists;
- preview timestamp and expiry;
- preview digest over the exact displayed content.

## 3. Confirmation and stale-preview invalidation

1. Generate preview from a consistent read transaction in the future approved store.
2. Display exact records, linked dependencies, counts, archive/purge semantics and backup state.
3. User confirmation is bound to the exact preview digest; imported confirmation metadata is never accepted.
4. Immediately before commit, compare current workspaceRevision and dependencyGraphRevision to preview revisions inside the same transaction.
5. If either differs, abort and require a fresh preview.
6. Commit only the exact confirmed scope; never broaden scope automatically.
7. Read back committed state and validate all references before reporting success.

A UI-only timer, BroadcastChannel message or storage event is not a security or transaction boundary. It may warn about possible concurrent changes but cannot replace an atomic transactional compare-and-commit.

## 4. Backup state machine

NOT_REQUESTED → REQUESTED → CREATING → CREATED_UNVERIFIED → VERIFIED
Alternative terminal states: FAILED, PARTIAL, RESTORE_TESTED.

- CREATED_UNVERIFIED means bytes were written but readback/checksum/manifest validation has not completed.
- VERIFIED requires readback, manifest counts, schema compatibility and checksum match.
- PARTIAL means some records or entity families are missing; it must never be labelled a successful backup.
- RESTORE_TESTED requires an isolated restore test with relationship validation; a checksum alone is insufficient.
- A backup checksum detects accidental corruption, not producer authenticity or tamper resistance.

## 5. Deterministic failure outcome matrix

| Failure | Required state | Mutation allowed afterward? | User-visible outcome |
|---|---|---|---|
| QuotaExceededError on backup/write | FAILED or PARTIAL; preserve prior confirmed state | Block destructive action | Backup incomplete; no data cleared |
| SecurityError / storage unavailable | PERSISTENCE_UNAVAILABLE | Block writes and clear | Storage unavailable; export/recovery guidance |
| Malformed or unsupported backup | IMPORT_REJECTED | No active-state mutation | File rejected; current workspace unchanged |
| Readback mismatch | PERSISTENCE_UNCERTAIN | Freeze mutations and export until reconciliation | Save outcome uncertain; recovery required |
| Rollback failure | RECOVERY_REQUIRED | Freeze mutations and destructive actions | Recovery required; do not claim restored |
| Preview revision mismatch | PREVIEW_STALE | No commit; regenerate preview | Data changed; review scope again |
| Dependency graph corrupt/cyclic | DEPENDENCY_INTEGRITY_FAILED | Block destructive action | Linked-record integrity cannot be verified |
| Partial backup | BACKUP_PARTIAL | Block destructive action | Backup incomplete; no success claim |
| Concurrent write detected within transaction | CONFLICT_ABORTED | Retry only after fresh read/review | Another change occurred; preview invalidated |
| Restore validation failure | RESTORE_REJECTED | Preserve current state | Backup cannot be safely restored |

## 6. LocalStorage interim restrictions

- Destructive clear/delete remains disabled.
- No destructive operation may be simulated as successful by deleting the in-memory state before durable confirmation.
- A failed write or readback must not replace the last known confirmed state in the UI.
- Cross-tab notifications are advisory only.
- If persistence state cannot be determined, freeze mutations and export until reconciliation.
- Do not claim rollback, atomicity or backup success without actual readback evidence.

## 7. Future IndexedDB gate

A future IndexedDB design may use a read-write transaction for revision comparison and commit, but only after:
- approved entity schema and migrations;
- explicit object-store and index design;
- transaction scope and abort behavior;
- browser quota and private-mode failure tests;
- restore and migration tests;
- privacy/security threat review;
- zero-cost and offline verification;
- Board and GM-01 implementation authorization.

## 8. DSA-01 disposition

**DESIGN SPECIFICATION FOR INDEPENDENT REVIEW.** No source/schema change, IndexedDB migration, backup operation or destructive action implementation. Current LocalStorage clear/delete remains blocked.
