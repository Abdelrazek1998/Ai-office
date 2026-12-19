# PM-01 — Integrated Whole-Product Work Plan C01-01 / Cycle 100

**Date:** 2026-12-19  
**Task:** C01-01-PM-C100-01  
**Department:** Planning & Portfolio Control  
**Employee owner:** PM-01  
**Accountable manager:** GM-01  
**Independent governance reviewer:** PCH-01  
**Status:** PLAN PROPOSAL — DOCUMENTATION / READ-ONLY WORK ONLY

## 1. KM-01 baseline and governance

KM-01 verified Cycle 90 Step 10 closure at branch HEAD \`b0146403e1a6ceaec7631199a7d361035964829f\`. Board accepted planning/documentary packets with limitations; GM-01 kept implementation on HOLD. Cycle 100 therefore remains limited to read-only inspection, evidence refinement, specifications and planning. It does not authorize application source, CSS, HTML, schema, catalogue or deployment changes.

Hard constraints:
- Zero cost only; no paid services, trials, metered APIs, billing or spend.
- No secrets, account settings, permissions, collaborators, Pages or connector changes.
- No main branch mutation, merge, deployment or live replacement.
- No hosted GitHub Actions run while account-level zero-cost allowance remains unverified.
- No normative standards content or applicability promotion without source, edition, licensing, competence and independent review evidence.
- No real customer/site data in synthetic tests.
- No claim of test, security, accessibility, operational or production success without exact-commit evidence.

## 2. Whole-product outcomes and coverage obligations

| Domain | Required product outcome | Current verified baseline | Cycle 100 focus |
|---|---|---|---|
| Product strategy / users | Trace roles, journeys, capabilities and acceptance outcomes | Capability/journey map is planning-level; external user validation absent | Reconcile complete capability-to-route-to-journey coverage and identify missing workflows |
| Food Safety / standards | Verified requirements, PRPs, HACCP, inspection and CAPA logic | No verified normative knowledge base or cross-standard map | Evidence provenance and competence gates; source access assessment; no normative promotion |
| Data architecture | Reliable entities, relationships, versioning, audit snapshots and recovery | Design-only model; LocalStorage prototype non-transactional | Close domain invariants, lifecycle, concurrency and backup/restore design gaps |
| UX / UI / design system | Arabic-first operational control room with complete states and responsive behavior | Static prototype and partial token/component mapping | Exact selector/state inventory, route coverage, error/empty/unsaved/offline states |
| Engineering architecture | Maintainable modules, typed repositories and safe persistence | Static HTML/CSS/JS and LocalStorage; no production DB/auth | Read-only architecture inventory, boundaries, migration options and zero-cost dependency review |
| Security / privacy | Safe rendering, evidence confidentiality and threat-aware workflows | 39 direct innerHTML assignments counted; prototype enum interpolation finding open | Exact source-to-sink traceability and remediation specification; no code changes |
| QA / verification | Reproducible functional, security, accessibility and recovery evidence | 39 sink fixtures specified; no harness or run | Close fixture metadata, harness reproducibility and artifact schema; execution remains blocked |
| Operations | Complete inspection, NC/CAPA, shift handover, offline and recovery workflows | P0 scenario matrix is planning-only | Refine state transitions, handover contract, escalation and recovery acceptance evidence |
| Reporting / analytics | Auditable metrics with lineage and no fake activity | Metric semantics have known review gaps | Define metric source/denominator/time window and trace each metric to underlying records |
| Knowledge / governance | Durable decisions, dissent, provenance and continuity | KM/Board logs updated each cycle | Reconcile task ledger, ownership, open blockers and decision supersession |
| Cost / DevOps / release | Reproducible quality gates within zero-cost boundary | Hosted runner account allowance unknown | Local-only execution alternatives and dependency/license evidence; no hosted runs |
| Accessibility / field validation | WCAG-informed interaction and real workflow usability | No computed contrast, keyboard/AT or customer validation evidence | Define exact validation protocol, synthetic scenarios and participant research constraints |

No domain is considered complete because a document exists. Planned, implemented, tested, verified and approved are separate statuses.

## 3. Planning Department mandate

PM-01 is the Planning Department Manager and owner of the integrated plan. Planning is a distinct department, not a coordination label.

Planning Department responsibilities:
1. Maintain the master scope, product coverage matrix, work breakdown structure and dependency graph.
2. Ensure every product domain and user journey has an explicit status and owner.
3. Receive integrated packets from each department manager; check scope, dependencies, evidence and acceptance criteria.
4. Detect concentration risk, neglected domains, resource conflicts and unowned work.
5. Maintain cross-department critical path, risk, assumption, decision and change registers.
6. Coordinate the sequence and gates; do not perform or self-approve technical department work.
7. Return incomplete/conflicting packets to the responsible department manager.
8. Submit the integrated plan and unresolved dissent to OP-01, inspectors, IVV/IA, Board and GM-01 in the required order.

PM-01 reports to GM-01 for executive accountability and is independently challenged by PCH-01/inspectors. Department managers report their work packages to PM-01 after employee review and departmental integration.

## 4. Cycle 100 work packages

| WP | Department / manager | Scope and employee deliverable | Dependency | Acceptance evidence |
|---|---|---|---|---|
| C100-01 | Planning / PM-01 | Full baseline reconciliation: product coverage, route/journey map, scope, gap register, dependencies, risk and step ledger | Cycle 90 decision and current repository | Exact-file inventory, coverage matrix, unresolved items with owners and evidence |
| C100-02 | Product Design / PDD-01 | Full route/component/selector/state inventory, including six canonical routes and all user states | C100-01 route baseline | Every visible control mapped to action, state, feedback, failure and accessibility requirement |
| C100-03 | Data & Engineering / DSA-01 | Domain invariant and entity lifecycle review; reconcile process, hazard, requirement, inspection, evidence, finding and CAPA relations | C100-01 + DATA-05 | Entity/relationship matrix, lifecycle transitions, deletion and provenance constraints |
| C100-04 | Food Safety / FS-01 | Specialist source/competence readiness and standards evidence register | C100-01 | Source edition, legal access, competence evidence and unresolved applicability; no clause promotion |
| C100-05 | Security / DSA-01 | Exact source-to-sink traceability and prototype enum remediation design | C100-01 + existing 39 fixture map | Each sink has source, context, validator/encoder, route and proposed safe property API; no source edits |
| C100-06 | QA / IVV-01 | Complete 39-case fixture metadata and harness reproducibility design | C100-05 | Exact fixture IDs, route, source line at HEAD, synthetic input, assertion, expected outcome and artifact schema |
| C100-07 | Operations / OP-01 | P0 workflow contracts for audit, evidence, NC/CAPA, shift handover and offline recovery | C100-03 + C100-05 | State-transition, role, exception, escalation and acceptance evidence for each workflow |
| C100-08 | Analytics / Product / PM-01 | KPI lineage and dashboard integrity audit | C100-01 + C100-03 | Each proposed KPI has formula, grain, denominator, period, source entity, empty state and audit trail |
| C100-09 | DevOps / DSA-01 | Zero-cost local quality execution and dependency/license evidence | C100-06 | Reproducible local command plan, no external calls, dependency license inventory; hosted CI remains blocked |
| C100-10 | Assurance / IVV-01 + IA-01 | Whole-cycle independent evidence review and release-gate gap assessment | All department packets | Exact HEAD, evidence index, risk disposition, reviewer independence, no unsupported claims |

## 5. Department execution contract

For each WP:
1. Department manager decomposes scope into atomic employee tasks.
2. Every task has exactly one employee owner, a different department manager and a different independent reviewer.
3. Each employee returns a concrete artifact with source/inputs, output, acceptance criteria, limitations and blockers.
4. Department manager checks completeness, competence evidence, conflicts, tests and integration; failed tasks return to owner.
5. Manager submits a coherent department packet, not a pile of unreviewed files.
6. PM-01 checks packet against the master plan, coverage and dependencies.
7. OP-01 checks cross-department operational integration.
8. Independent inspectors may STOP, REORIENT or require REWORK; IVV/IA report independently.
9. Board hears department managers and employees at Step 10, including dissent.
10. GM-01 issues ACCEPT / REVISE / HOLD / REJECT. KM-01 records the decision and next step.

## 6. Planning deliverables and registers

PM-01 maintains:
- Product objective and capability coverage matrix.
- Scope / out-of-scope and change register.
- Work breakdown structure and cycle step ledger.
- Department RACI and employee assignment matrix.
- Dependency graph and critical path.
- Risk, assumption, issue and decision registers.
- Evidence and acceptance criteria matrix.
- Zero-cost, privacy, copyright and credential constraint register.
- Test strategy and evidence artifact index.
- Release gates and explicit non-authorizations.
- Dissent and inspector disposition register.

## 7. Critical path and no-skip dependencies

1. C100-01 establishes exact current-state and coverage baseline.
2. C100-02 maps UI behavior and route coverage before redesign or CSS work.
3. C100-03 establishes domain invariants before persistence/schema decisions.
4. C100-04 establishes source/competence prerequisites before normative content.
5. C100-05 resolves each security sink context before any code remediation.
6. C100-06 depends on C100-05 and cannot be executed until isolation/cost gate is approved.
7. C100-07 depends on data/security semantics and must preserve P0 workflows.
8. C100-08 depends on verified data grain and entity relationships; no synthetic dashboard metrics.
9. C100-09 proves a local no-cost route; no hosted run while allowance is unknown.
10. C100-10 independently reviews all packets before Board and GM gate.

## 8. Cycle 100 numbered step ledger

| Step | Deliverable / gate | Required reviewer |
|---:|---|---|
| 01 | PM-01 integrated whole-product plan and coverage obligations | GM-01 / PCH-01 |
| 02 | Department decomposition and employee assignment matrix | HR-01 / IA-01 |
| 03 | Employee outputs: design, data, food safety and security | Department managers |
| 04 | Employee outputs: QA, operations, analytics and DevOps | Department managers |
| 05 | Department integration packets and independent balance review | Inspector Council |
| 06 | PM-01 cross-department reconciliation | PM-01 independent challenge |
| 07 | OP-01 operational integration review | INSP-OPS-08 |
| 08 | IVV-01 / IA-01 evidence and governance review | PCH-01 |
| 09 | Consolidated independent inspector review and dissent register | Inspector Council |
| 10 | All-role Board hearing and GM-01 executive disposition | PCH-01 / GM-01 |

## 9. Explicit non-authorizations

Cycle 100 plan alone does not authorize:
- Source, HTML, CSS, schema, database or catalogue changes.
- IndexedDB migration or destructive data operations.
- Normative standards clause content or applicability promotion.
- Hosted GitHub Actions execution while cost is unverified.
- Paid tools, trials, metered APIs, billing or spend.
- Account, security, permissions, collaborators, secrets or Pages changes.
- Main branch changes, merge, deployment or live replacement.

## 10. PM-01 disposition

**PLAN PROPOSED — READY FOR PCH-01 / GM-01 REVIEW.** PM-01 retains Planning Department authority and accountability for integrated scope, sequence, dependency and cross-department acceptance. All Cycle 100 work remains documentary/read-only until a specific package receives recorded GM-01 authorization.
