# QAA-01 — 30-Case Requirement / Route / Entity / Fixture Traceability Matrix

**Date:** 2026-12-19  
**Status:** TEST DESIGN ONLY — ALL CASES NOT RUN  
**Employee owner:** QAA-01  
**Department manager:** IVV-01  
**Independent reviewer:** INSP-QA-07  
**Fixtures:** synthetic only; no customer/site evidence.

| Test ID | Requirement / NFR | Journey / route | Entity or sink | Synthetic fixture and expected evidence |
|---|---|---|---|---|
| T-DATA-ALIAS-001 | FR-002 / FR-003 | J-02 / setup, audit | Process catalogue / ProcessAlias | All exact canonical labels; every exact match resolves without alias |
| T-DATA-ALIAS-002 | FR-002 / FR-006 | J-02 / setup, audit | ProcessAlias | Five lexical candidate labels / 12 occurrences; remain candidates until approved registry, original label retained |
| T-DATA-ALIAS-003 | FR-002 / FR-003 | J-02 / setup, audit | AliasOccurrence | Sixteen unresolved labels; remain visible and unresolved, no silent drop |
| T-DATA-ALIAS-004 | FR-002 / FR-006 | J-02 / setup | ProcessAlias / stage context | "تعبئة" with multiple stage contexts; no default primary/secondary mapping |
| T-DATA-ALIAS-005 | FR-002 / FR-006 | J-02 / setup | ProcessAlias / stage context | "تخزين" with raw/finished product contexts; no default mapping |
| T-DATA-ALIAS-006 | FR-003 | J-02/J-03 / global filters, audit | Process catalogue / filter state | All 15 checklist groups; result counts and visible records reconcile under combined filters |
| T-DATA-ALIAS-007 | FR-002 / FR-014 | J-02/J-03 / setup, audit | AliasReviewEvent | Superseded/rejected alias; not used for new mapping; original label and historical audit retained |
| T-IMPORT-001 | FR-011 / NFR-002 | J-06 / reports | Workspace, audits, NCs, docs | Valid current-version JSON; candidate validates, persists, reads back, then active state swaps |
| T-IMPORT-002 | FR-011 / NFR-002 | J-06 / reports | BackupPackage | Malformed JSON; rejected, active and persisted state unchanged |
| T-IMPORT-003 | FR-011 / NFR-002 | J-06 / reports | SchemaVersion | Unsupported future schema; rejected with clear error and no mutation |
| T-IMPORT-004 | FR-011 / NFR-002 | J-06 / reports | Legacy migration | Unversioned legacy backup; explicit compatibility path or blocked result, no silent assumption |
| T-IMPORT-005 | FR-011 / NFR-002 | J-06 / reports | Record IDs | Duplicate IDs across entity collections; reject/quarantine explicitly, no silent overwrite |
| T-IMPORT-006 | FR-005 / FR-008 / FR-011 | J-03/J-04/J-06 / audit, nc, reports | Audit/question/NC/CAPA FKs | Orphan links; reject or quarantine for repair, no silent link deletion |
| T-IMPORT-007 | FR-011 / NFR-006 | J-06 / reports | LocalStorage write | Deterministic quota exception; old active state retained, prior blob readback checked |
| T-IMPORT-008 | FR-011 / NFR-006 | J-06 / reports | LocalStorage write | SecurityError; old active state retained, explicit failure state |
| T-IMPORT-009 | FR-011 / NFR-002 | J-06 / reports | Persistence/readback | Write succeeds but readback fails/mismatches; persistence uncertain, edits/export blocked |
| T-IMPORT-010 | FR-011 / NFR-006 | J-06/J-07 / reports, shared shell | Recovery state | Rollback/restore fails; recovery required, no success claim |
| T-IMPORT-011 | FR-011 / NFR-006 | J-06 / reports | Backup payload | Oversized file/nested strings; rejected within limits, no freeze |
| T-IMPORT-012 | FR-007 / NFR-003 | J-03/J-06 / audit, reports | All dynamic HTML sinks | Script-like imported strings; inert text, no script execution |
| T-IMPORT-013 | FR-007 / NFR-003 | J-03/J-06 / audit, reports | URL-bearing fields | Dangerous URL schemes; rejected or plain text, no auto navigation |
| T-IMPORT-014 | FR-015 / NFR-003 | J-04/J-06 / nc, reports | Owner/reviewer metadata | Spoofed timestamps/reviewer labels; not treated as authenticated approval |
| T-IMPORT-015 | FR-011 / NFR-002 | J-06 / reports | BackupPackage and all records | Export/import round-trip preserves schema, IDs, original labels and provenance |
| T-IMPORT-016 | FR-011 / NFR-006 | J-06/J-07 / reports, shared shell | Persisted workspace state | Reload after success/failure matches last confirmed durable state |
| T-SEC-001 | FR-007 / NFR-003 | J-03/J-04/J-05/J-06 / audit, nc, library, reports | All 39 innerHTML sinks | Per-sink text/attribute fixtures; no break-out, executable content or unescaped source |
| T-SEC-002 | NFR-003 / NFR-006 | Prototype inspection route | prototype studio.js line 35 x.status class sink | Malformed status enum and quote-breaking string; reject/allowlist and no attribute injection |
| T-SEC-003 | FR-006 / FR-007 / NFR-003 | J-03/J-05/J-06 / audit, library, reports | URL and reference fields | javascript:/data:/unexpected schemes; no navigation or execution |
| T-SEC-004 | FR-011 / NFR-003 | J-06 / reports | Imported text and HTML sinks | Event-handler-like strings; rendered inertly, no executable handler |
| T-SEC-005 | NFR-003 / NFR-009 | All HTML entry points | docs/app.js, consulting/app.js, prototype/studio.js | Reachability and sink inventory fixture; no unreviewed reachable source or new sink |
| T-SRC-001 | FR-019 / NFR-002 | J-09 / Library → Sources (proposed) | StandardSource, StandardEdition, SupersessionLink, ImpactAssessment | E1 superseded by E2; issued audit keeps E1 snapshot; no automatic clause equivalence |
| T-RET-001 | FR-020 / NFR-002 / NFR-006 | J-10 / Reports → Data Management (proposed) | WorkspaceDataScope, DataManagementAction, BackupPackage | Preview, backup, cancel/confirm clear, partial failure and readback; exact scope only |
| T-HELP-001 | FR-021 / NFR-003 / NFR-006 | J-11 / Home/shared shell/help | StaticHelpTopic, RecoveryGuide, SanitizedErrorCode | Offline help and save/import failure recovery; diagnostic excludes evidence, identifiers and secrets |

## Manager and IVV review gates

- Every test remains NOT RUN.
- A test requires exact branch/commit, browser/OS, viewport, fixture ID, preconditions, steps, expected and actual result, artifact path, tester and independent verifier.
- The 39-sink security case must be decomposed into one fixture/assertion per sink and context; one payload is not sufficient.
- The test suite must run against canonical and prototype routes separately.
- No test should mutate real user data or the deployed app.
