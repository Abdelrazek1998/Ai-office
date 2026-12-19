# C01-01 — Whole-Product Capability & User-Journey Coverage Matrix

**Task:** C01-01 / ISEP Cycle 01  
**Planning owner:** PM-01  
**Date:** 2026-12-19  
**Evidence baseline:** branch `rebuild/consulting-app-from-zero`; canonical source `docs/consulting/`; requirements `PHASE1_STEP03_PRODUCT_REQUIREMENTS.md`; IA `INFORMATION_ARCHITECTURE_USER_FLOWS_01.md`; WBS; data model spec; validation plan; design-system gates; WP-A inventory  
**Status:** BASELINE MATRIX — DEPARTMENT VERIFICATION REQUIRED  
**Authority:** bounded planning/read-only only

## 1. Classification key

- **SOURCE PRESENT:** relevant source or design asset exists; runtime acceptance is not implied.
- **PARTIAL / DEMO:** some implementation exists, but workflow, integrity, persistence, security or acceptance is incomplete.
- **NOT IMPLEMENTED / NOT VERIFIED:** source or execution evidence does not demonstrate the required capability.
- **HOLD:** must not be used for professional normative/audit decisions until approved evidence exists.

## 2. Six canonical route coverage

| Route | Product capability | Current evidence | Status | Critical gaps / required validation |
|---|---|---|---|---|
| home | Operational overview | Canonical route and data-derived UI exist | PARTIAL | Validate every metric's definition, denominator, scope, period and record links; empty states; no demo/fake activity |
| setup | Establishment/audit setup | Form and dependent selectors exist | PARTIAL | Persistence, scope snapshot, applicability, multi-select, invalid parent-child reset and validation across reload |
| audit | Inspection execution | Modules, question bank, search/filter/status/evidence structures exist | PARTIAL / HOLD | Draft checklist; hard-coded clause candidates marked needs-review; no verified clause mapping; verify evidence provenance, audit history and save/reopen |
| nc | NC/CAPA | NC records and lifecycle UI exist | PARTIAL / DEMO | Validate sequential lifecycle, root cause, action, evidence, independent verification, reopen/overdue, no typed-name identity claim |
| library | Document control | Document catalogue/editor/revision/preview/print/export source exists | PARTIAL | Verify controlled lifecycle, approval-state, version history, status, record provenance and planned-vs-existing docs |
| reports | Reports/data/backup | Print, JSON export/import/restore source exists | PARTIAL | Browser round-trip, malformed/corrupt/oversize imports, atomicity, record integrity, truthful metrics and restore recovery |

## 3. Functional requirements traceability

| Requirement | Current source evidence | Baseline status | Department owner | Acceptance proof still required | Planned test ID |
|---|---|---|---|---|
| FR-001 Establishment profile create/edit/reopen | Setup route and local state | PARTIAL | OP-01 / DSA-01 | Create/edit/reopen/reload tests; no loss | T-SET-001 (planned) |
| FR-002 Dependent audit scope | Industry/product/process selectors and catalog | PARTIAL | DSA-01 | Parent change invalidation, applicability and snapshot tests | T-SET-002 (planned) |
| FR-003 Search/filter | Search and filters in app source | SOURCE PRESENT / UNVERIFIED | DSA-01 / QAA-01 | Positive, negative, reset, count, empty and combined-filter tests | T-FLT-001 (planned) |
| FR-004 Inspection run | Audit route, modules and status state | PARTIAL | OP-01 / FS-01 | Full journey with saved state and reopen | T-AUD-001 (planned) |
| FR-005 Objective evidence | Evidence fields/notes in UI | PARTIAL | OP-01 / DSA-01 | Correct requirement/finding linkage, ownership/timestamp, retention and backup restore | T-EVD-001 (planned) |
| FR-006 Requirement-to-source traceability | Reference library and requirement schema | PARTIAL / HOLD | FS-01 / RA-STD-01 | Exact source/version/clause/applicability/provenance verification | T-REF-001 (planned) |
| FR-007 Prevent fabricated standards claims | Mapping disabled in library; needs-review flags in sample content | PARTIAL CONTROL / HIGH RISK | FS-01 / FE-01 | Verify UI cannot display provisional clause as verified; no compliance metrics from unverified data | T-REF-002 (planned) |
| FR-008 Nonconformity record | NC route and fields | PARTIAL | OP-01 / FS-01 | Linked audit/requirement, evidence, rationale, owner, due date | T-NC-001 (planned) |
| FR-009 CAPA lifecycle gates | CAPA interface/source and prior IVV findings | PARTIAL / DEMO | FS-01 / DSA-01 | Gate tests for containment, RCA, action, implementation evidence, effectiveness and independent verification | T-CAPA-001 (planned) |
| FR-010 Audit report | Reports route and print source | PARTIAL | PM-01 / QAA-01 | Scope, samples, coverage, findings, evidence, limitations and no certification claim | T-RPT-001 (planned) |
| FR-011 Local save and recovery | LocalStorage and JSON export/import source | PARTIAL | DSA-01 / QAA-01 | Exact-HEAD round-trip, corruption, validation, atomic restore and failed-import preserves prior data | T-BKP-001 (planned) |
| FR-012 Offline operation | Service worker/PWA assets and cache workflow | PARTIAL | DV-01 / QAA-01 | Fresh install, offline reload, cache update, stale data and no-network tests | T-OFF-001 (planned) |
| FR-013 Controlled documents | Library/editor/revision source | PARTIAL | PM-01 / OP-01 | Draft/approved separation, revision history, approval metadata, print/export | T-DOC-001 (planned) |
| FR-014 Audit history | Local data and status transitions | NOT VERIFIED | DSA-01 / IA-01 | Append-only event model or equivalent trace; tamper/revision tests | T-HIS-001 (planned) |
| FR-015 Role ownership | Static owner/reviewer fields and conceptual roles | PARTIAL / NO AUTH | HR-01 / DSA-01 | Explicitly label local role attribution; no false authenticated segregation | T-ROL-001 (planned) |
| FR-016 Production context visualization | Inline SVG process illustration | PARTIAL / ILLUSTRATIVE | PDD-01 / UX-01 | Meaningful selection, non-3D equivalent, real user task, never imply actual plant | T-VIS-001 (planned) |
| FR-017 Role avatars/contextual visuals | Design assets and design direction | NOT VERIFIED | PDD-01 | Local licensed assets; no fake team presence | T-AST-001 (planned) |
| FR-018 Advanced analytics | Dashboard metrics from local records | PARTIAL / NOT ACCEPTED | PM-01 / QAA-01 | Metric dictionary, denominator, period, scope, source links and empty state | T-MET-001 (planned) |

## 4. Non-functional requirements coverage

| Requirement | Evidence present | Status | Required proof |
|---|---|---|---|
| NFR-001 Zero cost | Zero-cost policy and local assets | POLICY PRESENT | Review every dependency/action for billing, paid tier and metered usage  | T-COST-001 (planned) |
| NFR-002 Data integrity | Import validation source and schema spec | PARTIAL | Schema validation, backup round-trip, corruption and migration tests  | T-DATA-001 (planned) |
| NFR-003 Privacy by default | Local-first/no remote core assets in docs | PARTIAL | Network inspection, data-flow/threat model, browser storage/export exposure  | T-PRIV-001 (planned) |
| NFR-004 Mobile usability | Responsive CSS and prior route/viewport artifacts | PARTIAL | Current HEAD 320/360/390/768/1024/desktop visual and functional checks  | T-MOB-001 (planned) |
| NFR-005 Accessibility | Test source, axe historical artifact, design gates | PARTIAL | Current HEAD keyboard/dialog/focus/labels/contrast and manual AT limitation report  | T-A11Y-001 (planned) |
| NFR-006 Reliability | CI and smoke test source | NOT VERIFIED CURRENT HEAD | Exact HEAD run; no uncaught errors; failure preserves data  | T-REL-001 (planned) |
| NFR-007 Performance | Design requirements only | NOT VERIFIED | Reproducible baseline and low-device tests  | T-PERF-001 (planned) |
| NFR-008 Progressive enhancement | SVG/list fallback concept | PARTIAL | no-WebGL/reduced-motion/offline fallback tests  | T-FALL-001 (planned) |
| NFR-009 Maintainability | Proposed modular architecture/spec | NOT IMPLEMENTED | approved boundaries, migration and test structure  | T-MAINT-001 (planned) |
| NFR-010 Responsive visual quality | Design system and responsive source | PARTIAL | Canonical screenshot and usability review across viewports  | T-VISUAL-001 (planned) |

## 5. End-to-end user journeys

| Journey ID | Journey | Current state | Missing acceptance evidence |
|---|---|---|---|
| J-01 | First launch → understand product → create workspace/site | PARTIAL | Empty state, first-run guidance, persistence and privacy notice |
| J-02 | Setup → select industry/products/processes/references/modules → create audit | PARTIAL | applicability, invalid selection reset, scope snapshot and reload |
| J-03 | Open audit → filter → assess → evidence → save → resume | PARTIAL / HOLD | verified reference display, evidence linkage, interruption recovery |
| J-04 | Finding → containment/correction → root cause → action → implementation evidence → effectiveness → independent review → close | PARTIAL / DEMO | lifecycle gate, reviewer independence and event history |
| J-05 | Document search → edit → revise → approve state → print/export | PARTIAL | controlled status, revision trace and approval semantics |
| J-06 | Report → export backup → import preview → confirm/cancel → restore | PARTIAL | exact-HEAD round-trip/corruption/atomicity and integrity checks |
| J-07 | Offline operation → interruption → shift handover → resume | NOT VERIFIED | offline cache and handoff/re-entry scenarios |
| J-08 | Admin/role ownership → reviewer conflict → escalation | NOT IMPLEMENTED AS AUTHENTICATED | static role labels are not identity, permissions or secure segregation |
| J-09 | Source edition update → review → supersession → impact assessment | NOT IMPLEMENTED / SCOPE GAP | source update ownership, change notification, superseded editions and affected audit snapshots are not evidenced |
| J-10 | Workspace export → data retention decision → clear/delete local data → verify result | NOT VERIFIED / SCOPE GAP | user control, retention policy, safe deletion, backup implications and recovery need product decision |
| J-11 | First-run help/support → error report → recovery guidance | NOT VERIFIED / SCOPE GAP | no complete support/error-recovery journey is mapped |

## 6. Critical cross-domain issues discovered

1. **Normative mapping exposure risk:** the canonical `app.js` contains PRP question objects with `referenceStandard: "ISO 22002-100:2025"`, specific clause strings and `referenceVerification: "needs-review"`. The reference library globally disables exact-clause mapping. This must be reconciled at render/selection/report boundaries so a clause candidate is never visually or semantically mistaken for a verified mapping. Do not assume the needs-review flag alone is sufficient without browser evidence.
2. **Data architecture gap:** the canonical application persists in LocalStorage. IndexedDB exists only in the approved design specification, not in code.
3. **CAPA integrity gap:** prior IVV review identified stage progression and reviewer/dialog weaknesses in the prototype. Recheck canonical and prototype separately; do not transfer conclusions between them.
4. **Backup/restore gap:** canonical source includes import/export paths, but end-to-end atomic restore and corruption behavior are not proven.
5. **Role/auth gap:** static owner/verifier labels do not create real authenticated multi-user segregation.
6. **Metrics risk:** no metric may be represented as compliance or certification status; all need denominator, scope, time period and record provenance.
7. **Site context gap:** no real customer/site scope, product/process baseline or objective site evidence is established.

## 7. Department task decomposition — C01-01A

Each department head must issue employee-level cards before reporting completion.

| Task ID | Department head | Employee owner(s) | Deliverable | Reviewer |
|---|---|---|---|---|
| C01-01A-PM | PM-01 | RA-01, ES-01 | Requirement/route/journey master index and missing capability list | PCH-01 / INSP-PROD-04 |
| C01-01A-DES | PDD-01 | UX Researcher, UX Architect, Senior Product Designer, UI Designer, Interaction Designer, Design System Engineer, Accessibility Specialist, QA Designer, UX-01 | Screen/state/design-to-code mapping | INSP-UX-05 |
| C01-01A-ENG | DSA-01 | FE-01, DV-01 | Canonical source/route/data-flow mapping | INSP-DATA-03 |
| C01-01A-FS | FS-01 | FS-ISO-01, FS-FSSC-01, FS-PRP-01, FS-CODEX-01, FS-BRC-01, FS-MAP-01, RA-STD-01 | Requirement-domain coverage and normative HOLD exposure list | INSP-FS-01 / INSP-STD-02 |
| C01-01A-OPS | OP-01 | FS-01 and operational workflow support | Realistic end-to-end scenario/state/handoff mapping (hypothetical only) | INSP-OPS-08 |
| C01-01A-QA | IVV-01 | QAA-01 | Requirement-to-test coverage and exact-HEAD evidence gaps | INSP-QA-07 |
| C01-01A-SEC | DSA-01 | AS-01, DV-01 | Privacy/security impact matrix for each journey | INSP-SEC-06 |
| C01-01A-HR | HR-01 | ES-01 | Role/task ownership and reviewer-independence matrix | IA-01 / PCH-01 |

Department heads must verify each employee's deliverable and interface before the integrated packet returns to PM-01. This matrix itself is a baseline; it does not claim those employee tasks are complete.

## 8. Exit criteria for C01-01

- Every FR/NFR and product objective maps to at least one user journey, route/module, data entity, accountable owner and test/verification evidence.
- Missing journeys/capabilities are explicit; no assumed coverage.
- Every domain is marked implemented/partial/demo/not implemented/blocked with evidence.
- All department heads submit employee-level packets and integration review.
- PM-01 integrates; OP-01 checks operational coherence; inspectors challenge independently; IVV/IA review; Board and GM-01 decide.


## 9. PM-01 matrix revision after department/inspector review

- Added candidate journeys for source edition lifecycle, user-controlled local data retention/clear, and first-run support/error recovery. Their product scope remains pending Board decision; no functionality is assumed.
- Expanded NFR mapping individually to journeys, owners and evidence gaps.
- PM-01 reviewed RA-01 and ES-01 employee outputs in `C01-01_PM_PLANNING_DEPARTMENT_PACKET.md`; both accepted for planning integration with stated limits.
- Independent challenge `INDEPENDENT_INSPECTOR_C01-01_EMPLOYEE_CHALLENGE.md` remains controlling; this revision does not close its findings.


## 10. Test ID governance

The test IDs added above are planned identifiers, not executed tests or PASS results. QAA-01 must create test cases with preconditions, steps, expected/actual results, exact commit, environment and evidence. IVV-01 independently verifies results. Any blocked/unexecuted test remains BLOCKED/NOT RUN, never PASS. IDs must be stable across later cycles.


## 11. Explicit product scope decision proposal — J-08 to J-11

The following is the Planning Department Manager's recommendation submitted for Board decision; it is not yet final product-scope approval.

| Journey | Scope recommendation | Priority | Current release boundary | Proposed test |
|---|---|---|---|---|
| J-08 Admin/role ownership/reviewer conflict | Keep role attribution and reviewer-conflict visibility; authenticated multi-user identity/permissions remain out of current release scope | P1 | No authentication or enforced segregation; static labels only | T-ROL-001 |
| J-09 Source edition update/review/supersession/impact | Include controlled manual source/version register and impact workflow | P1 | No automated scraping, unlicensed text ingestion or unverified clause promotion | T-SRC-001 |
| J-10 Workspace export/retention/clear/verify | Include user-controlled data lifecycle and verified clear | P0 | No silent deletion; preview scope, backup implications, confirmation and readback required | T-RET-001 |
| J-11 First-run help/support/error/recovery | Include local help and actionable error/recovery guidance | P1 | No paid support/telemetry service; diagnostics must exclude private evidence and secrets | T-HELP-001 |

PM-01 recommends J-09 P1, J-10 P0 and J-11 P1. J-08 authenticated multi-user is deferred from current release; local role attribution remains. Final scope awaits Board/GM decision.

## 12. Proposed functional requirements FR-019 to FR-021

| Requirement | Priority | Proposed acceptance | Journey | Route | Owner | Planned test |
|---|---|---|---|---|---|---|
| FR-019 Controlled source edition lifecycle | P1 | Register publisher, edition/version, issue date, access/license status, reviewer, supersession and affected requirements/audits; never auto-promote unverified clauses | J-09 | Library / source governance (route gap) | FS-01 / RA-STD-01 / DSA-01 | T-SRC-001 |
| FR-020 User-controlled data retention/export/clear | P0 | Preview scope, export/backup where selected, require explicit confirmation, clear only selected local scope and read back/verify result with recovery guidance | J-10 | Reports / data controls | DSA-01 / AS-01 / QAA-01 | T-RET-001 |
| FR-021 First-run guidance and recovery support | P1 | Provide local first-run guidance, actionable save/import/offline error recovery and privacy-safe diagnostics without sending data externally | J-11 | Home / shared shell / reports | PDD-01 / OP-01 / QAA-01 | T-HELP-001 |

These are proposed additions; they are not implemented or accepted requirements until Board decision.

## 13. Detailed NFR traceability addendum

| NFR | Journey and route | Accountable department | Planned test | Evidence required |
|---|---|---|---|---|
| NFR-001 Zero cost | All journeys; build/dependencies | DV-01 / AS-01 / IA-01 | T-COST-001 | Dependency/workflow review; no billing, trial, metered API or overage path |
| NFR-002 Data integrity | J-02/J-03/J-04/J-06/J-10; setup/audit/nc/reports | DSA-01 / QAA-01 | T-DATA-001 | Schema/reference validation, backup round-trip, import atomicity, restore and deletion tests |
| NFR-003 Privacy by default | All journeys; shared shell/reports | AS-01 / IA-01 | T-PRIV-001 | Network/storage data-flow review, shared-device/export warning, no external transfer or secrets |
| NFR-004 Mobile usability | J-01..J-11; all routes | PDD-01 / UX-01 | T-MOB-001 | 320/360/390 px route/task evidence, no overflow, controls usable |
| NFR-005 Accessibility | All journeys/routes/dialogs | A11Y-01 / PDD-01 | T-A11Y-001 | Keyboard, focus, labels, dialog, contrast, AT and reduced-motion evidence |
| NFR-006 Reliability | J-02..J-07/J-10/J-11; setup/audit/nc/library/reports | DSA-01 / QAA-01 / OP-01 | T-REL-001 | Exact-HEAD tests, failure preservation and recovery, no uncaught core-flow errors |
| NFR-007 Performance | J-01/J-02/J-03/J-04; home/setup/audit/nc | FE-01 / UX-01 | T-PERF-001 | Reproducible load/interaction baseline and low-device fallback |
| NFR-008 Progressive enhancement | J-02/J-03/J-07; home/setup/audit | FE-01 / PDD-01 | T-FALL-001 | No-WebGL/reduced-motion/offline functional fallback |
| NFR-009 Maintainability | All routes and data/reference/report boundaries | DSA-01 / FE-01 / QAA-01 | T-MAINT-001 | Approved module boundaries, migrations, reproducible tests and dependency record |
| NFR-010 Responsive visual quality | J-01..J-11; all routes | PDD-01 / QA-DES-01 | T-VISUAL-001 | Exact-commit screenshot set and review at agreed viewports |

All listed tests are planned identifiers only. No test execution or PASS is implied.


## 14. PM-01 response to Cycle 50 inspector traceability findings

| Requirement | Proposed data entities | Exact proposed route placement | Owner | Dependency | Test |
|---|---|---|---|---|---|
| FR-019 / J-09 | StandardSource, StandardEdition, SourceAccessEvidence, SourceReviewEvent, SupersessionLink, ImpactAssessment, immutable AuditScope reference snapshot | Existing Library route → proposed Sources sub-workspace | FS-01 / RA-STD-01 / DSA-01; PDD-01 for UI | Authorized source/access/license evidence, competence gate, edition identity and impact model | T-SRC-001 |
| FR-020 / J-10 | WorkspaceDataScope, RetentionPolicyMetadata, DataManagementAction, BackupPackage, AuditEvent | Existing Reports route → proposed Data Management sub-workspace | DSA-01 / AS-01 / QAA-01; OP-01 for operational acceptance | Record relationship graph, backup/restore validation, deletion scope preview and readback | T-RET-001 |
| FR-021 / J-11 | StaticHelpTopic, RecoveryGuide, SanitizedErrorCode | Home route/shared shell → proposed Help & Recovery panel | PDD-01 / OP-01 / QAA-01 | Actual error-state taxonomy and privacy-safe diagnostics | T-HELP-001 |

### Lifecycle and relationship constraints

- StandardEdition belongs to StandardSource. SupersessionLink relates old and new editions without asserting clause equivalence. ImpactAssessment references affected requirements and issued audit snapshots. Issued audits retain the exact edition snapshot used at the time.
- DataManagementAction records requested scope, preview counts, confirmation, result and verification. A clear operation must preserve linked-record integrity or explicitly report blocked dependencies; no silent cascade deletion.
- StaticHelpTopic and RecoveryGuide are local content. SanitizedErrorCode must not include evidence text, customer/site identifiers, credentials, full payload or imported JSON.
- J-08 current scope remains local role attribution and conflict visibility only. No authenticated user, access control or secure multi-user segregation is implemented.

### Dependency order

1. PM-01 scope/traceability and PDD route proposal.
2. DSA-01 domain entity and lifecycle constraints; independent data/security review.
3. HR/FS/RA-STD source access and competence gates for J-09.
4. QAA-01 test design and OP-01 operational scenarios.
5. Board/GM authorization before any schema or source implementation.

This is a planning traceability correction only. It does not approve routes, schemas, code or implementation.
