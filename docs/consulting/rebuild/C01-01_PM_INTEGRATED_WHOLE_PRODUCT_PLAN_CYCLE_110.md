# PM-01 — Integrated Whole-Product Work Plan C01-01 / Cycle 110

**Date:** 2026-12-19  
**Task:** C01-01-PM-C110-01  
**Department:** Planning & Portfolio Control  
**Employee owner:** PM-01  
**Accountable manager:** GM-01  
**Independent governance reviewer:** PCH-01  
**Status:** PLAN PROPOSAL — READ-ONLY / DOCUMENTARY WORK ONLY

## 1. Continuity and authority

Cycle 100 closed with Board acceptance of documentary packets and GM-01 implementation HOLD. The verified Cycle 100 repository state is branch \`rebuild/consulting-app-from-zero\`, HEAD \`d7d2ad267fd70b3524e51fe894895964befd9bfd\`. The Board retained C100-D01 through C100-D10 and all inspector dissent.

PM-01 remains Planning Department Manager and owner of the integrated plan. Department managers decompose and integrate their own packages. PM-01 integrates cross-department packets. OP-01 reviews operational integration. Independent inspectors retain STOP / REORIENT / REWORK authority. Board hearing occurs at Step 10; GM-01 issues the executive disposition.

## 2. Product-wide scope guard

Cycle 110 must not become a single-defect sprint. It must preserve balanced coverage across:
- Food-safety standards and source governance.
- Facility/process/product/hazard/control data model.
- Audit scope, inspection, evidence and nonconformity workflows.
- CAPA, independent effectiveness verification and shift handover.
- UI routes, controls, interaction states and accessibility.
- Security, import/export, local persistence and privacy.
- Reporting, KPI definitions and traceability.
- QA harness, recovery, backup/restore and test evidence.
- Local development, dependency licensing and zero-cost execution.
- Governance, HR competence/capacity, knowledge continuity and release gates.

Core P0 inspection, evidence, NC/CAPA, handover and recovery remain higher priority than secondary journeys.

## 3. Cycle 110 work packages

| WP | Department / manager | Work scope | Required output | Exit evidence |
|---|---|---|---|---|
| C110-01 | Planning / PM-01 | Reconcile C100-D01..D10, current routes, scope and cross-domain dependencies | Updated master defect, coverage, WBS and dependency register | No orphan defect, owner, route, dependency or acceptance criterion |
| C110-02 | Analytics / PM-01 | Correct KPI cohort definition and denominator contract | Metric specification and deterministic acceptance examples | Same filtered cohort in numerator/denominator; NA/pending semantics explicit |
| C110-03 | Security / DSA-01 | Map all 39 fixture tokens to exact source input boundaries and routes | Token-level source-to-sink matrix and prototype enum safe-remediation design | 39 unique token records, exact SHAs, source fields and context-specific safe API |
| C110-04 | Data / DSA-01 | Close entity relationship, audit snapshot, evidence provenance and lifecycle invariants | Domain invariant and relationship specification | Cardinality, deletion, history, source edition and referential rules explicitly tested on paper |
| C110-05 | Product Design / PDD-01 | Complete six-route control-to-handler/state map | UI control inventory and interaction-state coverage | Every control mapped to action, feedback, validation, error, empty, offline and keyboard path |
| C110-06 | Operations / OP-01 | Finalize P0 handover and recovery exception paths | Handover escalation, unavailable-owner and uncertain-save scenarios | Role, trigger, containment, acknowledgement and evidence for every exception |
| C110-07 | Food Safety / FS-01 | Assess lawful source access and specialist competence readiness | Source/edition/license/competence gap report | Each source status VERIFIED / NOT AVAILABLE / NOT VERIFIED with evidence; no guessed clauses |
| C110-08 | QA / IVV-01 | Reconcile 39 fixtures and local harness prerequisites | Complete test manifest and reproducibility checklist | Every fixture exact token/input/route/assertion; no execution without cost/isolation gate |
| C110-09 | DevOps / DSA-01 | Verify existing local runtime and dependency licenses without downloads | Local environment and dependency evidence report | Existing binaries/cache and license evidence only; any missing dependency BLOCKED |
| C110-10 | Assurance / GM-01 | Integrate all outputs and review risk/acceptance gates | Independent evidence index and Board package | Exact HEAD, reviewer independence, unresolved dissent and explicit gate decisions |

## 4. Planning Department control

PM-01 maintains the master coverage matrix, scope register, WBS, cross-department RACI, dependencies, critical path, risk/assumption/issue register, evidence index and release gate matrix. PM-01 does not self-review technical outputs. For PM-owned integrated artifacts, GM-01 is accountable manager and PCH-01 is independent governance reviewer.

Each department manager must:
1. Decompose their WP into atomic tasks.
2. Assign one employee owner per task, distinct from manager and reviewer.
3. Confirm task-specific competence/capacity evidence.
4. Review every employee output and return failures for rework.
5. Integrate a coherent department packet and preserve dissent.
6. Submit to PM-01 for plan/coverage/dependency reconciliation.

## 5. Critical path

1. Exact current-state baseline and defect register.
2. Token-level source/input mapping before QA manifest acceptance.
3. Domain invariants before any future schema or persistence proposal.
4. KPI contract before any future dashboard repair.
5. Control/state inventory before any future redesign.
6. Handover exception model integrated with NC/CAPA/evidence lifecycle.
7. Standards source/competence evidence remains independent and blocks normative promotion.
8. Local runtime/license evidence before any test execution.
9. Independent verification and inspector challenge.
10. Board hearing and GM executive disposition.

## 6. Step ledger

| Step | Work item | Required gate |
|---:|---|---|
| 01 | PM-01 integrated Cycle 110 plan | GM-01 / PCH-01 |
| 02 | HR decomposition and employee assignments | PCH-01 / IA-01 |
| 03 | Employee outputs: analytics, security and data | Department managers |
| 04 | Employee outputs: design, operations, standards, QA and DevOps | Department managers |
| 05 | Department integration and independent balance review | Inspector Council |
| 06 | PM-01 integrated reconciliation | PM-01 |
| 07 | OP-01 operational integration review | INSP-OPS-08 |
| 08 | IVV / IA evidence and governance review | PCH-01 |
| 09 | Independent inspector consolidated review | Inspector Council |
| 10 | All-role Board hearing and GM-01 decision | Board / GM-01 |

## 7. Explicit boundaries

This plan authorizes documentation and read-only analysis only. It does not authorize application source/CSS/HTML/schema/catalogue changes, database migration, destructive data operations, test execution, hosted CI, paid tools, account/security/permission/secret/Pages changes, merge, deployment or live replacement.

## 8. PM-01 disposition

**PLAN PROPOSED FOR PCH-01 / GM-01 REVIEW.** The plan resolves no defect by documentation alone. Each defect remains open until an evidence-backed deliverable is independently reviewed and receives a recorded executive disposition.
