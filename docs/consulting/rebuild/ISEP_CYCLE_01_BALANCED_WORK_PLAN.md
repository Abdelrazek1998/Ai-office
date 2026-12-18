# ISEP-001 — Balanced Integrated Work Plan / Cycle 01

**Plan ID:** ISEP-C01-WP-A  
**Planning owner:** PM-01  
**Date:** 2026-12-19  
**Basis:** WP-A inventory, IIC-WPA-CH-001, HR-WPA-002, current ISEP-001 and EBM-FS-001  
**Status:** REVISED AFTER OP-01 AND IIC STEP-05 REVIEW — CONDITIONAL PLANNING APPROVAL PENDING BOARD/GM-01  
**Execution authorization:** planning/read-only validation only until GM-01 disposition

## 1. Objective

Close Stage 0 with a defensible whole-product baseline and prepare a balanced, dependency-aware Stage 1 plan. This cycle deliberately includes product, design, software, data, standards, food safety, operations, HR, security, accessibility, QA and governance. No single workstream may monopolize the cycle.

## 2. Ten sequential work packages

| Seq | Task ID | Department / accountable owner | Assigned roles | Deliverable | Acceptance evidence / return path |
|---:|---|---|---|---|---|
| 1 | C01-01 | Planning / PM-01 | PDD-01, DSA-01, OP-01, FS-01, QAA-01, KM-01 | Whole-product capability and user-journey coverage matrix | Every objective mapped to capabilities and end-to-end user journeys beneath each app area, with role, route, workflow, state, data, owner, test, defect and dependency; include unrepresented journeys and empty/error/loading/offline/unsaved states. Department heads verify their rows → PM-01. |
| 2 | C01-02 | Product Design / PDD-01 | Senior Product Designer, UX Researcher, UX Architect, UI Designer, Interaction Designer, Design System Engineer, Accessibility Specialist, QA Designer, UX-01 | Canonical screen/design-state inventory and design-to-code gap register | Screens, responsive states, keyboard/dialog focus, empty/error/loading/offline/unsaved/interrupted/shift-handover states, tokens and interaction contracts mapped to current source. PDD integrates → PM-01. |
| 3 | C01-03 | Engineering & Data / DSA-01 | FE-01, DV-01, KM-01 | Canonical source/data-flow and persistence inventory | Every key entity, LocalStorage key, import/export path, source dependency, ownership and data flow mapped; explicitly record shared-device exposure, browser-profile scope and evidence leakage; no implementation change. DSA verifies employee outputs → PM-01. |
| 4 | C01-04 | HR / HR-01 | ES-01, all department heads, specialist/inspector role holders | Consolidated roster, department ownership, competence and independence register | All active role IDs reconciled without duplicates; missing competence explicitly NOT EVIDENCED; inspector separation preserved. HR review → PM-01. |
| 5 | C01-05 | Standards & Food Safety / FS-01 | FS-ISO-01, FS-FSSC-01, FS-PRP-01, FS-CODEX-01, FS-BRC-01, FS-MAP-01, RA-STD-01 | Source/access/licensing and bounded pilot readiness pack | Publisher, exact edition, amendments, official locator, access/license status, permissible use and sample eligibility. No clause promotion; unavailable sources BLOCKED. Specialist leads integrate → PM-01. |
| 6 | C01-06 | Data Quality / DSA-01 | INSP-DATA-03 as challenger, RA-STD-01, FS-MAP-01 | Data integrity, duplicates, conflicts and relationship gap report | Structural checks and record-level sampling; IDs, source refs, applicability, relationship type, versions, duplicates, conflicts and orphan links reported. ID equality is structural only, not content validation. No deletion/normalization. DSA returns report → PM-01. |
| 7 | C01-07 | Operations / OP-01 | FS-01, FS-CODEX-01, FS-PRP-01, INSP-OPS-08 | End-to-end operational scenario and handoff map | Hypothetical facility setup → process/hazard context → audit → evidence → finding → containment/correction → root cause → CAPA → implementation verification → effectiveness → reporting, including shift handover and interrupted/offline re-entry; assumptions labelled and no real-site evidence implied. OP integrates → PM-01. |
| 8 | C01-08 | Security & Privacy / AS-01 (coordination under DSA-01) | INSP-SEC-06, IA-01, DV-01 | Local-first threat, privacy, backup and dependency assessment | Data classification, shared-device/browser-profile risks, export leakage/tampering, backup corruption/restore, dependency/license concerns, zero-cost boundary and mitigations. LocalStorage is not described as a secure evidence repository. No production credentials/services. → PM-01. |
| 9 | C01-09 | Quality & Accessibility / IVV-01 | QAA-01, INSP-QA-07, INSP-UX-05, UX-01 | Exact-HEAD verification plan and baseline test results | Existing safe CI/test workflows inspected; exact HEAD run where permitted; capability/user-journey coverage, route/viewport, keyboard/dialog, shift handover, interrupted/offline and backup round-trip/corruption test gaps and manual AT limits stated. Historical runs are not current HEAD proof. No unsupported PASS. → PM-01. |
| 10 | C01-10 | Integrated Planning / PM-01 | All department heads, OP-01, KM-01 | Consolidated Stage 0 closeout and Stage 1 recommendation | All nine work packages integrated; employee-level evidence and manager verification; dependency/conflict log; all inspector objections dispositioned or open; Board pack prepared. PM-01 → OP-01 → Board → GM-01 → KM-01. |

## 3. Cross-domain impact check

| Domain | Cycle coverage | Constraint |
|---|---|---|
| Product scope & user journeys | C01-01, C01-07, C01-10 | No feature declared complete from a document alone |
| UX/design/accessibility | C01-02, C01-09 | No redesign implementation in this cycle |
| Frontend/software architecture | C01-03, C01-09 | Read-only inventory and safe tests only |
| Data model/persistence/recovery | C01-03, C01-06, C01-08 | No IndexedDB implementation until architecture gate |
| Food safety/standards | C01-05, C01-07 | Normative content HOLD remains |
| Requirement relationships | C01-05, C01-06 | No unverified equivalence/crosswalk claims |
| Inspection/CAPA/evidence | C01-01, C01-07, C01-09 | Demonstration workflows stay labelled |
| Document control/reporting | C01-01, C01-07 | No fake metrics or planned-as-existing records |
| Security/privacy/zero cost | C01-08 | No credentials, billing, paid APIs or external service |
| HR/governance/independence | C01-04, C01-10 | No self-review; dissent retained |
| Release/DevOps | C01-09, C01-10 | No merge, deploy, Pages settings or live replacement |

## 4. Department task breakdown and completion packets

Each department head must create individual task cards before execution. Task cards must include unique employee task ID, named role owner, input refs, output path, dependency, acceptance criteria, test/evidence, reviewer, status and rework path. A department head may recommend completion only after checking every assigned employee task and interface.

The department completion packet must be returned to PM-01. PM-01 checks plan/dependency compliance, then OP-01 checks operational coherence. Inspectors, IVV-01 and IA-01 review independently. Board hears all active employees and department heads. GM-01 issues final disposition. KM-01 records the exact commit and evidence.

## 5. Mandatory inspection gates

- After C01-05: independent focus-balance review before proceeding to C01-06.
- Before C01-10 closeout: all inspectors review cross-domain coverage and unresolved defects.
- Any critical finding: STOP/HOLD and GM-01 disposition required.
- Formal Board meeting occurs after ten evidence-backed completed tasks, not merely ten chat turns. Every active role must be heard or provide an attributed written statement.

## 6. Stage 1 entry criteria

Stage 1 implementation cannot begin until:
1. WP-A whole-product capability matrix is accepted.
2. Role roster and competence/independence register are accepted for the assigned scope.
3. Data architecture and requirement relationship model are reviewed.
4. Standards pilot has authorized source access and independent verification, or is explicitly scoped to non-normative scaffolding.
5. Operational workflows, CAPA/evidence controls and design contracts are approved.
6. Security/privacy and zero-cost risks are dispositioned.
7. Exact-commit verification evidence and remaining limitations are documented.
8. OP-01, inspectors, IVV-01 and IA-01 provide their reviews.
9. Board records a decision and GM-01 authorizes the next bounded implementation package.

## 7. Current authority boundary

This plan is not itself permission to implement. Until the Board/GM-01 gate:
- continue read-only inventory, role reconciliation and planning;
- preserve existing files and data;
- keep normative catalogue HOLD;
- do not alter main, deployment, Pages settings, account permissions, secrets, billing or external services;
- do not claim product release readiness.


## 8. Mandatory conditions added after five-step inspector review

- The capability matrix must go below navigation areas to user journeys, roles, states, data, tests and dependencies.
- Design must include keyboard/dialog focus and interrupted/offline/shift-handover states.
- Data integrity reporting must distinguish structural ID equality from content correctness and must include duplicates, conflicts and orphan relationships.
- Standards source status remains HOLD until authorized source, edition, clause and licensing checks are independently complete.
- Operations scenario is hypothetical only; include shift handover and interrupted-work recovery.
- Security assessment must explicitly state that browser LocalStorage is not a secure evidence repository.
- QA evidence must be exact-current-HEAD; historical toolchain runs cannot substitute.
- HR roster baseline is 13 role rows in the currently read roster, not 14; reconcile the existing FS-01 entry with FS-FSSC-01 before creating a new row.
- OP-01 review: `OPERATIONAL_INTEGRATION_REVIEW_ISEP_C01_01.md`.
- Independent challenge: `INDEPENDENT_INSPECTOR_BALANCE_REVIEW_ISEP_C01_STEP05.md`.
