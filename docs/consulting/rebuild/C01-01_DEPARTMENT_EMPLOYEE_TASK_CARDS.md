# C01-01 — Department Task Cards and Employee Assignments

**Parent package:** C01-01 Whole-Product Capability & User-Journey Coverage Matrix  
**Planning authority:** PM-01  
**Status:** ASSIGNED FOR BOUNDED ANALYSIS / READ-ONLY WORK — NO EMPLOYEE TASK CLAIMED COMPLETE  
**Date:** 2026-12-19

## Common task contract

Every task below has one accountable virtual role owner, explicit inputs/outputs, dependency, acceptance criteria and independent reviewer. Each employee returns evidence to their department head. Department heads must review each task and integrate the department packet before PM-01 receives it. No self-review.

## Planning & product coverage — Manager: PM-01

| Task ID | Department manager | Employee owner | Inputs | Output | Dependency | Acceptance / reviewer |
|---|---|---|---|---|---|
| C01-01-PM-01 | PM-01 | RA-01 | Product requirements, IA, WBS, app routes | Requirement/route/journey index | WP-A inventory | All FR/NFR mapped or explicitly missing; source links. Reviewer PCH-01 |
| C01-01-PM-02 | PM-01 | ES-01 | Current product and workflow docs | Gap/action register with unique IDs | PM-01 index | Every gap has owner, evidence, priority and return path. Reviewer KM-01 |
| C01-01-PM-03 | PM-01 | RA-01 | All department packets | Draft integrated coverage matrix and dependency map | All department packets returned by department heads | PM-01 integrates and verifies plan coverage; OP-01 independently reviews operational dependencies |

## Product design & UX — Manager: PDD-01

| Task ID | Department manager | Employee owner | Inputs | Output | Dependency | Acceptance / reviewer |
|---|---|---|---|---|---|
| C01-01-DES-01 | PDD-01 | UX-RS-01 | Personas/journeys, requirements | Evidence/assumption map for each journey | PM-01 index | Distinguish validated research from hypotheses; INSP-UX-05 |
| C01-01-DES-02 | PDD-01 | UX-AR-01 | IA, routes, domain model | Navigation/task/entity relationship map | DES-01 | All journeys mapped across six routes and missing areas; INSP-PROD-04 |
| C01-01-DES-03 | PDD-01 | PD-SR-01 | Design system, IA, canonical screens | Screen inventory and hierarchy critique | DES-02 | Current vs target clearly separated; no speculative implementation; independent review INSP-UX-05 |
| C01-01-DES-04 | PDD-01 | UI-DS-01 | Design tokens, screen inventory | UI component/state inventory | DES-03 | RTL, typography, semantic states, responsive constraints; INSP-UX-05 |
| C01-01-DES-05 | PDD-01 | IX-DS-01 | User flows, app.js controls | Interaction and state-transition map | DES-02 | Every action, feedback, error, empty, unsaved and interruption state covered; INSP-UX-05 |
| C01-01-DES-06 | PDD-01 | DS-ENG-01 | MASTER.md, tokens.css, app.css | Token/component-to-canonical-code mapping | DES-04 | Conflicts, unused tokens and one-off styles identified; DSA-01 |
| C01-01-DES-07 | PDD-01 | A11Y-01 | HTML/CSS, design gates, tests | Accessibility gap matrix | DES-04/05 | Keyboard, focus, dialog, labels, contrast, reduced motion, target sizes; INSP-UX-05 |
| C01-01-DES-08 | PDD-01 | QA-DES-01 / UX-01 | All design outputs | Design QA coverage and responsive state matrix | DES-01–07 | No unreviewed screen state; evidence required; IVV-01 |

## Engineering & data — Manager: DSA-01

| Task ID | Department manager | Employee owner | Inputs | Output | Dependency | Acceptance / reviewer |
|---|---|---|---|---|---|
| C01-01-ENG-01 | DSA-01 | FE-01 | index.html, app.js, app.css, sw.js | Route/component/source map | PM-01 index | Each route/control mapped to source and known behavior; INSP-DATA-03 |
| C01-01-ENG-02 | DSA-01 | DV-01 | workflows, manifest, service worker, dependency refs | Build/dependency/offline map | ENG-01 | Local/free dependency inventory and no billing assumptions; AS-01 |
| C01-01-ENG-03 | DSA-01 | FE-01 | Data model spec, app source, audit library | Entity/data-flow and persistence gap report draft | ENG-01 | DSA-01 reviews/integrates; current vs proposed model distinguished; source provenance and migration gaps; INSP-DATA-03 |

## Food safety & standards — Coordinator: FS-01

| Task ID | Department manager | Employee owner | Inputs | Output | Dependency | Acceptance / reviewer |
|---|---|---|---|---|---|
| C01-01-FS-01 | FS-01 | FS-ISO-01 | ISO source register, existing requirement families | Coverage-domain inventory only | HR competence gate | No clause claims; blocked source fields explicit; INSP-STD-02 |
| C01-01-FS-02 | FS-01 | FS-FSSC-01 | FSSC V7 registers/reference library | Scheme-part separation and status gap report | HR competence gate | ISO base vs PRP vs additional requirements separated; no content verification claim; INSP-FS-01 |
| C01-01-FS-03 | FS-01 | FS-PRP-01 | PRP register, sector profiles | Sector applicability question/gap map | HR competence gate | No part assigned without evidence; INSP-STD-02 |
| C01-01-FS-04 | FS-01 | FS-CODEX-01 | HACCP method and product flows | HACCP workflow coverage gap map | OP scenario | No CCP/OPRP classification; INSP-FS-01 |
| C01-01-FS-05 | FS-01 | FS-BRC-01 | BRCGS source register | Edition/source/access status map | HR competence gate | No clause content; mark unavailable/blocked; INSP-STD-02 |
| C01-01-FS-06 | FS-01 | FS-MAP-01 | Schema and existing reference library | Relationship-type and crosswalk gap analysis | FS-01/RA-STD-01 | Similarity not equivalence; no mappings promoted; INSP-DATA-03 |
| C01-01-FS-07 | FS-01 | RA-STD-01 | Official source register and licensing constraints | Source/access/license evidence matrix | None | Official publisher/edition/amendment/access/license/allowed use or BLOCKED; IA-01 |

## Operations — Manager: OP-01

| Task ID | Department manager | Employee owner | Inputs | Output | Dependency | Acceptance / reviewer |
|---|---|---|---|---|---|
| C01-01-OPS-01 | OP-01 | FS-01 | Canonical journeys, FSSC methods | Hypothetical end-to-end food manufacturing scenario | PM-01 index | Every assumption labelled; no actual site evidence; INSP-OPS-08 |
| C01-01-OPS-02 | GM-01 | OP-01 | OPS-01, NC/CAPA and document workflows | Shift handover/interruption/recovery/handoff map | OPS-01 | Responsibilities and return paths explicit; INSP-OPS-08 |

## QA, verification, security and assurance

| Task ID | Department manager | Employee owner | Output | Acceptance / reviewer |
|---|---|---|---|---|
| C01-01-QA-01 | IVV-01 | QAA-01 | Requirement-to-test map and exact-HEAD test gap list | Test IDs, preconditions, actual evidence vs missing; INSP-QA-07 |
| C01-01-QA-02 | PCH-01 | IVV-01 | Independent verification strategy | Reviewer independence and scope boundaries; INSP-QA-07 |
| C01-01-SEC-01 | DSA-01 | AS-01 | Threat/privacy/dependency impact map per journey | LocalStorage, exports, XSS/import, offline and zero-cost threats; INSP-SEC-06 |
| C01-01-IA-01 | PCH-01 | IA-01 | Governance/role separation review | No self-approval, no unsupported credential/access claims; Board review |

## HR and continuity

| Task ID | Manager | Employee owner | Output | Acceptance / reviewer |
|---|---|---|---|---|
| C01-01-HR-01 | PCH-01 | HR-01 | Consolidated roster and role/competence/independence register | 13 core roles plus authorized specialists, inspectors and design/engineering subroles; no duplicate IDs; IA-01 |
| C01-01-KM-01 | PCH-01 | KM-01 | Continuity and evidence index | Exact commit, decisions, task states, blockers, dissent and next owner; ES-01 / IA-01 |

## Department return and integration

1. Each employee submits its own evidence-backed deliverable to its department head.
2. Department head checks every task against its criteria, records PASS/REWORK/BLOCKED and integrates interfaces.
3. Department head submits one packet to PM-01 with employee-by-employee status and evidence.
4. PM-01 checks plan coverage/dependencies; returns omissions to the relevant department head.
5. OP-01 checks operational coherence; returns workflow gaps.
6. Independent inspectors challenge each domain; IVV-01 and IA-01 report separately.
7. Board and GM-01 decide; KM-01 records.


## Corrective ownership control — HR-02

The manager column is separate from the employee owner column. The seven conflicts identified in `C01-01_HR_TASK_OWNERSHIP_CONFLICT_AUDIT.md` have been corrected: PM-01, DSA-01, OP-01, IVV-01, IA-01, HR-01 and KM-01 remain accountable employee owners, but another manager now reviews their output. A task is blocked if manager and employee owner resolve to the same role unless an explicit independent substitute manager is documented and approved. Independent reviewer remains distinct from both delivery owner and manager.


## Planning department authority clarification

**PM-01 is the Planning Department Manager.** PM-01 owns the integrated project plan, task decomposition standards, cross-department dependency control, coverage matrix integration and escalation of omissions. PM-01 does not replace department heads or execute every employee task. In C01-01-PM-03, RA-01 prepares the draft integration matrix as the assigned employee; PM-01 reviews, corrects and integrates it as Planning Department Manager; OP-01 independently challenges operational coherence. The GM-01 remains the executive authority, not the Planning Department Manager.
