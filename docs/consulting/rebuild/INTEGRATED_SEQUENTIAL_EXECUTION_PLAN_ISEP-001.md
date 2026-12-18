# Integrated Sequential Execution Plan — Whole-Team Coverage

**Plan ID:** ISEP-001  
**Date:** 2026-12-19  
**Authority:** IIC-001, IIC-RVW-001, EBM-FS-001  
**Status:** BOARD-APPROVED EXECUTION CONTROL  
**Scope:** Food Safety Atlas Phase 2 and recovery; isolated rebuild branch only.

## 1. Principal's direction converted into a binding execution rule

Execution must involve the relevant employees across the whole project, in a controlled sequence. The team must not allow one specialist or one workstream to consume the schedule while other essential product domains are ignored.

"Sequential" means one governed stage at a time, with explicit handoffs and gates. It does not mean each employee works in isolation or that all other domains disappear while one specialist is active. Each stage has:
- one accountable owner;
- named contributing roles;
- an independent inspector challenge;
- a documented output and acceptance criteria;
- a handoff to the next stage;
- a check that no other product domain has been neglected.

No role is to be described as working in the background. Roles are engaged in sequence during active project sessions.

## 2. Permanent management and oversight loop

For every stage, without exception:

1. **KM-01** retrieves current decisions, work state, evidence and open blockers; briefs PCH-01.
2. **PCH-01** confirms alignment with the Principal's objectives and prior Board decisions.
3. **HR-01** checks role coverage, workload, capability evidence and performance; assigns only relevant roles.
4. **PM-01** prepares a stage card: objective, scope, owner, contributors, dependencies, tests, risks and exit criteria.
5. **GM-01** authorizes the stage within delegated boundaries.
6. **OP-01** coordinates execution and operational fit.
7. The **accountable owner** leads; all named contributors review from their disciplines before handoff.
8. The relevant **independent inspectors** challenge coverage, omissions, drift and evidence.
9. **IVV-01** verifies implementation/tests; **IA-01** checks governance, privacy, security, licensing and zero-cost constraints as applicable.
10. **GM-01** records ACCEPT / REVISE / HOLD / REJECT; **PCH-01** challenges material risks.
11. **KM-01** records exact files, commits, evidence, decisions, owners, unresolved items and next stage.

No owner reviews or approves their own work.

## 3. Whole-product coverage domains

These domains remain on a live coverage register throughout every stage:

| Domain | Accountable lead | Required contributors / reviewers |
|---|---|---|
| Product objectives, scope and user journeys | PDD-01 | PCH-01, OP-01, PM-01, INSP-PROD-04 |
| Food safety operational model | FS-01 | FS-ISO-01, FS-FSSC-01, FS-PRP-01, FS-CODEX-01, FS-BRC-01, INSP-FS-01, INSP-OPS-08 |
| Standards source, editions and licensing | RA-STD-01 | specialist roles, FS-MAP-01, INSP-STD-02, IA-01 |
| Cross-standard mapping and applicability | FS-MAP-01 | all relevant FS specialists, RA-STD-01, INSP-STD-02 |
| Domain data model and persistence | DSA-01 | INSP-DATA-03, DV-01, FE-01, AS-01 |
| Frontend, interactions and design system | FE-01 | PDD-01, UX-01, Design System Engineer, Interaction Designer |
| UX research, accessibility and responsive use | UX-01 | UX Researcher, Accessibility Specialist, QA Designer, INSP-UX-05 |
| Inspection, findings and CAPA operations | OP-01 | FS-01, FS-CODEX-01, PM-01, INSP-OPS-08 |
| Evidence, documents, backup and audit trail | DSA-01 | AS-01, QAA-01, INSP-DATA-03, INSP-SEC-06 |
| Test automation, performance and quality | QAA-01 | FE-01, UX-01, IVV-01, INSP-QA-07 |
| Security, privacy, licensing and cost | AS-01 | IA-01, DV-01, RA-STD-01, INSP-SEC-06 |
| Research, HR and knowledge continuity | HR-01 / KM-01 | RA-01, RA-STD-01, ES-01, PCH-01 |
| Program delivery and release governance | PM-01 / GM-01 | OP-01, PCH-01, IVV-01, IA-01, all inspectors |

A domain not directly changed in a stage is still checked for impact and recorded as NOT AFFECTED with rationale, not silently omitted.

## 4. Sequential stages and employee handoffs

### Stage 0 — Re-entry and baseline
**Owner:** KM-01  
**Contributors:** PM-01, ES-01, DSA-01, OP-01  
**Inspectors:** INSP-DATA-03, INSP-PROD-04, INSP-QA-07  
**Outputs:** current branch/commit readback, document and feature inventory, existing defects, data classifications, previous decisions, live-app separation check.  
**Exit:** inventory scope and evidence are explicit; no claim that data is empty without a complete inventory.

### Stage 1 — Whole-product requirements and gap map
**Owner:** PM-01  
**Contributors:** PDD-01, OP-01, FS-01, DSA-01, UX-01, QAA-01, AS-01, HR-01  
**Inspectors:** all eight inspector roles, each within competence  
**Outputs:** product capability map, user journeys, requirement-to-feature matrix, dependency graph, prioritization and neglected-domain register.  
**Exit:** every product objective is represented; gaps and unknowns have owners.

### Stage 2 — HR competency and resource readiness
**Owner:** HR-01  
**Contributors:** FS specialists, RA-STD-01, FE-01, UX-01, QAA-01, DV-01, AS-01, DSA-01  
**Reviewers:** PCH-01, GM-01, INSP-PROD-04  
**Outputs:** role charters, competence evidence packs, performance criteria, assignment matrix, training/replacement actions where needed.  
**Exit:** no unsupported certification or expertise claims; each assignment is evidence-bounded.

### Stage 3 — Standards and source pilot
**Owner:** RA-STD-01  
**Contributors:** FS-ISO-01, FS-FSSC-01, FS-PRP-01, FS-CODEX-01, FS-BRC-01, FS-MAP-01  
**Inspectors:** INSP-STD-02, INSP-FS-01, IA-01  
**Outputs:** official source/edition/access/licensing register and a small pilot of traceable requirements and relationships.  
**Exit:** every pilot item has exact source, edition, clause, allowed-use boundary, applicability reasoning and independent review; inaccessible items remain blocked.

### Stage 4 — Operational workflow and domain model
**Owner:** DSA-01 (data model); OP-01 (workflow co-owner)  
**Contributors:** FS specialists, PM-01, PDD-01, FE-01, AS-01  
**Inspectors:** INSP-DATA-03, INSP-OPS-08, INSP-PROD-04  
**Outputs:** approved entities/relations and lifecycle for organization, facility, scope, process, product, hazards, PRPs, requirement applicability, inspections, evidence, findings, CAPA, effectiveness, documents and audit events.  
**Exit:** end-to-end traceability and data ownership are defined; no UI metric or checklist is backed by unverified content.

### Stage 5 — Board and inspector balance review
**Owner:** PCH-01  
**Contributors:** all workstream leads and HR-01  
**Inspectors:** all inspector roles  
**Outputs:** cross-domain coverage heatmap, scope drift report, open critical findings, revised priority order.  
**Exit:** GM-01 signs off the next stage or issues REORIENT/STOP. A narrow-focus failure pauses implementation.

### Stage 6 — Foundation implementation
**Owner:** DSA-01  
**Contributors:** FE-01, DV-01, AS-01, QAA-01, UX-01  
**Reviewers:** INSP-DATA-03, INSP-SEC-06, IVV-01, IA-01  
**Outputs:** only the approved, reversible technical foundation; typed repositories, local-first persistence and migrations only after schema approval; threat model and tests.  
**Exit:** data integrity, migration, backup/restore and offline behavior are tested; no billing/paid dependency exposure.

### Stage 7 — Operational modules
**Owner:** OP-01  
**Contributors:** FS specialists, FE-01, UX-01, DSA-01, QAA-01  
**Inspectors:** INSP-FS-01, INSP-OPS-08, INSP-PROD-04, INSP-UX-05  
**Outputs:** scoped inspection, evidence, NC/CAPA, document and reporting workflows connected to approved data.  
**Exit:** sequential lifecycle gates, reviewer independence, evidence traceability and truthful empty/unverified states pass.

### Stage 8 — UX, accessibility and integrated QA
**Owner:** UX-01 (experience); QAA-01 (automation)  
**Contributors:** PDD-01, FE-01, Interaction Designer, Accessibility Specialist, QA Designer, OP-01  
**Inspectors:** INSP-UX-05, INSP-QA-07, INSP-PROD-04  
**Outputs:** responsive and keyboard tests, accessible state handling, usability walkthroughs, visual regression and performance baseline where feasible.  
**Exit:** exact commit passes tests; manual limitations are disclosed; no false claim of complete WCAG conformance.

### Stage 9 — Security, operations and release assurance
**Owner:** AS-01 (security); IVV-01 (independent verification)  
**Contributors:** DV-01, DSA-01, QAA-01, IA-01, OP-01, RA-STD-01  
**Inspectors:** INSP-SEC-06, INSP-DATA-03, INSP-OPS-08, INSP-QA-07  
**Outputs:** security/privacy review, zero-cost/license check, recovery evidence, operational acceptance and unresolved risk register.  
**Exit:** no critical open defects; every acceptance claim has exact evidence and independent review.

### Stage 10 — Executive review and next-cycle authorization
**Owner:** GM-01  
**Contributors:** all leads, HR-01, PM-01, KM-01  
**Challenge:** PCH-01 and all inspectors  
**Outputs:** formal meeting, decisions, performance/resource review, next-cycle plan and continuity update.  
**Exit:** GM-01 ACCEPT / REVISE / HOLD / REJECT; no self-approval; no release outside release gates.

## 5. Workload and attention controls

- PM-01 maintains a single integrated backlog, not separate competing task lists.
- Every task is tagged to one or more product domains and one accountable owner.
- HR-01 tracks assignment, workload, evidence quality, timeliness, rework and reviewer independence.
- No role is kept busy with low-value tasks to create an appearance of activity.
- No workstream may consume more than two consecutive execution stages without a cross-domain inspector review and documented reason.
- Each stage includes an impact scan across all domains.
- At step 5 and step 10, the Board reviews the whole coverage matrix; critical omissions trigger reorientation.
- Every ten execution steps require a meeting and report. Steps are counted only when deliverables and evidence exist, not when tasks are merely discussed.
- If work is interrupted, KM-01 records the exact stopping point and next deterministic action.

## 6. Decision rights and hard constraints

GM-01/Board can make routine product, design, technical and sequencing decisions within delegated scope. The following remain prohibited without explicit authorization: spending or billing activation, paid trials, secrets exposure, account/permission/security-setting changes, destructive main/history/unrelated-branch operations, production replacement before gates, or unsupported normative claims.

The isolated rebuild branch remains the work boundary. Current production remains untouched.

## 7. Current first action

Begin at **Stage 0**, not Stage 3 or implementation:
1. KM-01 retrieves and reconciles the current records.
2. PM-01 inventories the current app, prototype, standards-related data, modules and known defects.
3. HR-01 maps every existing employee/role to the integrated stages and checks gaps.
4. Inspectors INSP-DATA-03 and INSP-PROD-04 challenge inventory completeness and whole-product coverage.
5. GM-01 approves the baseline and Stage 1 backlog only after readback.

This plan governs sequencing until superseded by a later recorded Board decision.


## ISEP-001 Addendum — Mandatory all-staff Board hearing every 10 steps
**Purpose:** The ten-step Board meeting is a governance hearing to ensure every employee and every department head is heard, not merely a progress dashboard or a meeting of project leads.

### Attendance and right to be heard
At every ten completed evidence-backed execution steps, the Board convenes a formal hearing. Every active role/employee and every department lead must submit a report and receive an explicit opportunity to be heard, including roles whose work was not the focus of the preceding cycle. HR-01 maintains the complete role roster and attendance/statement register; ES-01 records minutes. If a role has no new work, its representative must still state current status, risks, dependencies, capacity and whether it sees omissions. No one is marked as having attended or spoken unless the record supports it; absent roles are recorded as NOT HEARD with reason and a follow-up action.

### Required submissions from each role
Each employee reports: assigned work and exact evidence; accepted/rejected/reworked deliverables; blockers and dependencies; risks, defects or concerns; quality and timeliness; workload/capacity; help or decisions needed; and any project domain they believe is being neglected.
Each department head additionally reports: department-wide progress and coverage; resource and competence gaps; cross-team dependencies/conflicts; performance concerns; unresolved dissent; and recommendations for the next cycle.

### Hearing sequence
1. KM-01 reads the previous decisions, action register, open dissent and continuity state.
2. ES-01 confirms the role roster and records who is present, who submitted a statement, and who was not heard.
3. Each department head presents its consolidated report.
4. Each employee is heard individually or through a clearly attributed written statement, with a route to raise confidential personnel matters through HR-01.
5. HR-01 presents staffing, competence, workload and performance review without unsupported credentials.
6. PM-01 and OP-01 present integrated delivery, dependencies and cross-domain coverage.
7. All independent inspectors present findings separately from delivery management; dissent and STOP/REORIENT recommendations are read into the record.
8. IVV-01 and IA-01 report evidence quality, verification gaps, governance, security, privacy, licensing and zero-cost compliance.
9. PCH-01 challenges omissions, concentration of authority, neglected domains and unresolved objections.
10. GM-01 responds to each material recommendation and records an explicit disposition: ACCEPT, REJECT WITH REASON, DEFER WITH OWNER/DATE, REWORK, HOLD or ESCALATE.
11. The Board approves the next ten-step cycle, owners, resources, cross-domain checks and exit criteria.
12. KM-01 records minutes, decisions, dissent, actions, owners, deadlines and the next deterministic step.

### Non-negotiable safeguards
- No department head may filter, suppress or rewrite an employee's concern.
- No employee is penalized merely for raising a good-faith quality, safety, security or governance concern.
- Minority opinions and unresolved dissent remain in the minutes; consensus must not be fabricated.
- A material objection cannot be closed by the person whose work is being challenged.
- The Board must answer every material objection with a reasoned disposition and owner.
- The next cycle cannot be approved while a critical safety, data-integrity, security, privacy, licensing or zero-cost objection remains unaddressed.
- If the complete role roster has not been heard, the meeting is INCOMPLETE; the hearing must be reconvened or written statements obtained before the cycle is authorized.
- The ten-step count is based on completed, evidence-backed steps, not chat turns or task announcements.

This addendum governs every ten-step meeting and supersedes any interpretation of the meeting as management-only status reporting.


## ISEP-001 Addendum 2 — Department task decomposition, integration and approval chain
**Principal's clarified operating model:** Product execution must cover design, programming, source information, data integrity and the relationships between information domains. Work is planned centrally, decomposed by each department head into individually assigned employee tasks, integrated and checked by that department head, then routed back through planning, operations, the Board and the Executive Manager.

### Mandatory task lifecycle
1. **Integrated Planning Team / PM-01 (Planning Manager):** converts the approved product roadmap into a cross-department work package with scope, dependencies, interface contracts, data/source assumptions, design constraints, acceptance criteria, test evidence and a named accountable department.
2. **Department Head:** receives the approved package and decomposes it into individually assigned tasks. Every task has a unique ID, one employee owner, inputs, outputs, dependencies, acceptance criteria, evidence required and due sequence. The department head checks that the task set covers the department's complete assigned scope and does not conflict with other departments.
3. **Individual Employees:** each employee executes only their assigned component, records implementation decisions and evidence, runs their own required checks, and returns the result to their department head. They do not declare the department work package complete.
4. **Department Head Integration Review:** verifies every employee task against its acceptance criteria; checks completeness, interfaces, shared data contracts, design consistency, source/version accuracy, security/privacy constraints and cross-task conflicts; resolves integration defects; sends failed tasks back to their owners; and documents the integrated departmental deliverable. The manager must not mark a task complete without evidence.
5. **Planning Manager / PM-01 Review:** receives the department's integrated package and verifies it against the original plan, cross-department dependencies, architecture/design/data/source contracts and overall product coverage. PM-01 may return it to the department head for rework and must record reasons and affected tasks. PM-01 does not replace technical/domain reviewers.
6. **Operations Manager / OP-01 Review:** checks operational coherence and end-to-end workflow fit across departments, including practical execution, handoffs, ownership and operational risks. OP-01 may return the package to PM-01 with explicit gaps.
7. **Board Review:** receives the integrated planning and operations recommendation plus independent inspector, IVV and IA findings. The Board checks whole-product balance, food-safety/source validity, design/engineering integration, risks, dissent and delegated boundaries. It records ACCEPT / REVISE / HOLD / REJECT with reasons.
8. **Executive Manager / GM-01 Decision:** after the Board's recorded review, GM-01 issues the formal executive disposition and authorizes the next dependency or milestone only within delegated authority. A Board approval does not waive hard constraints or independent release gates.
9. **KM-01 Record:** records the task hierarchy, named owners, evidence links, review comments, rework loops, Board resolution, GM-01 disposition, exact commit and next action.

### Required department completion packet
- Parent work-package ID and original planning baseline.
- Department task breakdown and named employee owners.
- Each task's status and evidence; failed/reworked tasks remain visible.
- Department head's employee-by-employee verification and integration checklist.
- Cross-department interface and dependency test results.
- Design review, code review, domain/source review and data relationship review as applicable.
- Open defects, dissent, risks and unresolved assumptions.
- Department head's signed (role-attributed) completion recommendation; this is a recommendation, not final acceptance.

### Cross-disciplinary controls
- Design and engineering must review the same approved interaction/specification contracts; no isolated visual implementation or unreviewed UI redesign.
- Food-safety content and data relationships must be validated by the relevant specialist roles and source researcher; programmers may implement approved structures but cannot invent normative content.
- Data model, source provenance, versioning and applicability relationships must be reviewed together by DSA-01, FS specialists, RA-STD-01 and INSP-DATA-03/INSP-STD-02 as applicable.
- Department heads must request and document interface reviews from dependent departments before declaring integration complete.
- PM-01 owns the integrated plan and dependency map; OP-01 owns operational coherence; GM-01 owns executive disposition. These responsibilities are distinct and cannot be collapsed into one approval.
- Independent inspectors can STOP, REORIENT or require REWORK at any stage. The employee, department head or PM cannot overrule an inspector finding alone; the Board records disposition.

### Return paths and no-shortcut rule
Employee → Department Head (task verification / integration) → PM-01 (plan compliance) → OP-01 (operational integration) → Board (governance and independent challenge) → GM-01 (executive disposition) → KM-01 (record).
Any reviewer may return the work to the immediately accountable prior owner with a written defect list. Rework returns through the same chain; it does not skip planning or operations review. No department may report COMPLETE directly to the Board without its employee-level evidence and manager integration packet.

This chain applies to design, frontend/backend engineering, data architecture, food-safety standards and relationships, QA, security, accessibility, operations, documentation and release work.
