# Work Breakdown Structure (WBS)

**Project:** FSA-REBUILD-2026-01  
**Control rule:** one accountable owner per task; no phase skipping.

## Phase 1 — Discovery and baseline (steps 1–10)

| Step | Deliverable | Accountable owner | Required evidence / exit condition |
|---:|---|---|---|
| 1 | Repository and branch inventory | PM-01 | Branch/PR/file inventory, current commit, app entry points, scripts and tests |
| 2 | Reuse/discard/rebuild register | DSA-01 | File/module register with coupling, risk, license and decision rationale |
| 3 | Functional and non-functional requirements | PM-01 | Unique requirement IDs, priority, acceptance criteria |
| 4 | User roles and permission model | DSA-01 | Role/action matrix and abuse cases |
| 5 | End-to-end workflow map | OP-01 | Swimlane for setup → audit → evidence → NC/CAPA → report |
| 6 | Standards and source register | FS-01 | Exact editions, source provenance, access/licensing and verification status |
| 7 | Data model and relationships | DSA-01 | Entity relationship model, IDs, lifecycle and migration constraints |
| 8 | Filter logic and state model | DSA-01 | Parent-child dependency table, invalidation rules and test cases |
| 9 | Offline, persistence and recovery model | DSA-01 | Storage limits, export/import, recovery and conflict assumptions |
| 10 | Architecture baseline and traceability matrix | PM-01 | Approved architecture proposal, requirements-to-test mapping and Gate 1 pack |

### Meeting 1 — after step 10
OP-01 chairs; ES-01 records minutes; each accountable owner presents evidence; IVV-01 challenges testability; IA-01 checks independence and governance; GM-01 decides whether Phase 2 may start.

## Phase 2 — Design and build (steps 11–20)

| Step | Deliverable | Accountable owner | Required evidence / exit condition |
|---:|---|---|---|
| 11 | Design system, 3D and asset policy | DSA-01 | Tokens, typography, motion, 3D use cases, performance/fallback and asset licenses |
| 12 | Navigation and application shell | DSA-01 | Tested responsive shell and accessible navigation |
| 13 | Mobile/desktop UX flows | PM-01 | Annotated flows and usability review |
| 14 | Dependent filter engine | DSA-01 | Unit tests for cascading filters, search, reset and counts |
| 15 | Data layer and domain entities | DSA-01 | Schema, validation, migration and persistence tests |
| 16 | Establishment and audit setup | OP-01 | Complete setup workflow with valid scope constraints |
| 17 | Requirement and reference engine | FS-01 | Verified source/version/clause provenance and applicability states |
| 18 | Inspection and evidence capture | OP-01 | End-to-end inspection with evidence traceability |
| 19 | NC/CAPA lifecycle | FS-01 | Gate-enforced containment, root cause, action, evidence and effectiveness |
| 20 | Document library and reports | PM-01 | Revision workflow, export and report accuracy checks |

### Meeting 2 — after step 20
Review UX, working features, 3D performance, standards integrity, data safety, unresolved defects and test evidence. GM-01 authorizes Phase 3 or returns work for correction.

## Phase 3 — Verification and release readiness (steps 21–30)

| Step | Deliverable | Accountable owner | Required evidence / exit condition |
|---:|---|---|---|
| 21 | Filter regression suite | IVV-01 | Automated matrix for dependencies and edge cases |
| 22 | Standards traceability audit | IA-01 | Independent sample verification and unresolved-reference register |
| 23 | End-to-end audit tests | IVV-01 | Browser test evidence and repeatable fixtures |
| 24 | NC/CAPA gate tests | IVV-01 | Proof closure is blocked until required evidence/verification |
| 25 | Document/report validation | IA-01 | Revision, approval-state, print/export and accuracy tests |
| 26 | Backup/restore and offline validation | IVV-01 | Round-trip tests, corruption/size tests and recovery notes |
| 27 | Security/privacy review | IA-01 | Secret scan, XSS/import review, permissions and network inspection |
| 28 | Responsive/accessibility/performance review | IVV-01 | Target viewport screenshots, keyboard/touch, contrast and performance |
| 29 | Independent final inspection | IA-01 | Finding log, severity, evidence, corrective actions and retest |
| 30 | Release decision pack | GM-01 | Acceptance report, risk register, open issues and Principal approval request |

### Meeting 3 — after step 30
Formal release-readiness meeting. No deployment or publication until the Principal explicitly approves.
