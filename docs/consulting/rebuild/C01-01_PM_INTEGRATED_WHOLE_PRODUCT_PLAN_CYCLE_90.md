# PM-01 — Integrated Whole-Product Work Plan C01-01 / Cycle 90

**Date:** 2026-12-19  
**Task:** C01-01-PM-C90-01  
**Department:** Planning & Portfolio Control  
**Employee owner:** PM-01  
**Accountable manager:** GM-01  
**Independent governance reviewer:** PCH-01  
**Status:** PLAN PROPOSAL — REQUIRES DEPARTMENT DECOMPOSITION AND REVIEW

## 1. Baseline and decision constraints

Cycle 80 GM disposition accepts documentary design only and holds implementation. This Cycle 90 plan is therefore limited to specification, evidence planning and department integration. It does not authorize source, CSS, HTML, schema, catalogue or deployment changes.

Hard constraints remain: zero cost; no paid trials/metered services/billing; no secrets or permission changes; no main branch mutation; no merge/deployment/live replacement; no unverified standards content; no customer/site data in synthetic tests.

## 2. Whole-product outcome map

| Product domain | Required outcome | Current evidence | Cycle 90 work |
|---|---|---|---|
| Product strategy and journeys | All user roles, journeys and acceptance outcomes traced | Whole-product capability matrix exists; user research hypotheses only | Validate journey-to-capability dependencies and identify orphan scope |
| Food-safety domain | Correct standards, PRPs, HACCP, inspection and CAPA logic | No verified normative knowledge base; no verified cross-standard map | Maintain normative HOLD; define source/competence evidence requirements |
| Data architecture | Typed entities, lifecycle, relationships, versioning and audit snapshots | Design-only entity constraints; no approved schema | Complete concurrency, recovery, relationship and migration design |
| UX/UI/design system | Arabic-first operational UI, coherent states and responsive behavior | Static prototype and first-pass color map | Complete component/state map and testable accessibility protocol |
| Engineering | Maintainable modules and safe persistence | Static HTML/CSS/JS, LocalStorage; no production DB/auth | Define architecture boundaries and migration gates; no code |
| Security/privacy | Safe rendering, private local data, protected evidence | Static sink review; one prototype interpolation finding | Exact source-to-sink proof, threat model and safe harness plan |
| QA/verification | Repeatable functional, security, accessibility and performance evidence | 39 sink fixtures planned; no harness or run | Complete test infrastructure and evidence definitions |
| Operations | Reliable inspection, shift handover, CAPA, recovery and audit trail | Design-only workflows; runtime unvalidated | Define operational acceptance and failure/handover scenarios |
| Knowledge/content governance | Verified source/version/license/provenance and traceable mappings | Source/version register incomplete; content not verified | Maintain source-access gate; no clause promotion |
| Release/DevOps | Reproducible build, zero-cost operation and controlled release | Toolchain accepted; no production security/performance proof | Define release evidence gate; no deployment |

## 3. Cycle 90 work packages and accountable assignments

| WP | Department | Employee owner | Department manager | Independent reviewer | Deliverable / exit evidence |
|---|---|---|---|---|---|
| C90-01 | Planning | PM-01 | GM-01 | PCH-01 | Integrated coverage, dependencies, step ledger and scope decisions |
| C90-02 | Data/Engineering | FE-01 | DSA-01 | INSP-DATA-03 | Revision/digest/graph/recovery design closure and explicit schema HOLD |
| C90-03 | QA | QAA-01 | IVV-01 | INSP-QA-07 | Fixture-to-route/source mapping, harness manifest and infrastructure blockers |
| C90-04 | Security | AS-01 | DSA-01 | INSP-SEC-06 | Exact sink reachability/context proof and prototype enum acceptance criteria |
| C90-05 | Product Design | UI-DS-01 | PDD-01 | INSP-UX-05 | Component/state map, computed-style/contrast protocol and responsive evidence plan |
| C90-06 | Operations | OP-01 | GM-01 | INSP-OPS-08 | P0 inspection/evidence/CAPA/shift-handover/recovery acceptance scenarios |
| C90-07 | Food Safety / Standards | FS-MAP-01 | FS-01 | INSP-STD-02 | Source/competence/applicability gate and cross-standard relationship evidence plan; no normative promotion |
| C90-08 | HR / Governance | HR-01 | PCH-01 | IA-01 | Competence and assignment review; owner/manager/reviewer separation and capacity |
| C90-09 | DevOps / Cost | DV-01 | DSA-01 | IA-01 | Zero-cost dependency/runtime evidence checklist; no billing or settings changes |
| C90-10 | Product-wide assurance | IVV-01 | GM-01 | PCH-01 + independent inspectors | Consolidated evidence, open-risk register and release-gate gap analysis |

## 4. Department manager instructions

Each manager must:
1. Decompose the assigned WP into employee-level task cards with unique IDs.
2. Assign one employee owner per task and a different department manager.
3. Assign an independent reviewer distinct from the owner and manager.
4. State inputs, outputs, dependencies, acceptance criteria and evidence format.
5. Review each employee output, record ACCEPT / REWORK / BLOCKED and integrate the department packet.
6. Keep unresolved risks and dissent visible; do not report completion without evidence.
7. Submit the integrated packet to PM-01.

## 5. PM-01 integration and operating sequence

Employee delivery → Department Manager review/integration → PM-01 plan/dependency/coverage review → OP-01 operational review → independent inspectors / IVV / IA → Board hearing → GM-01 executive disposition → KM-01 continuity update.

PM-01 may return incomplete packets to department managers. OP-01 may return operational gaps. Inspectors may STOP, REORIENT or require REWORK. No manager may override inspector dissent alone.

## 6. Critical path and dependencies

1. Whole-product traceability and assignment baseline.
2. Data/security design closure (C90-02/C90-04) before any persistence or source remediation proposal.
3. QA harness/fixture mapping (C90-03) depends on exact sink contexts and source reachability (C90-04).
4. Design component/state map (C90-05) depends on current CSS cascade and route evidence; accessibility claims depend on computed styles.
5. Operations acceptance (C90-06) depends on data recovery, evidence/CAPA and security assumptions.
6. Standards source/competence gate (C90-07) remains independent from implementation and cannot promote normative data.
7. IVV/IA assurance (C90-10) consumes all department packets and independent reviews.

## 7. Acceptance gates

- No orphan capability, NFR, journey, entity, route, owner, dependency or planned test without an explicit disposition.
- Every work package has owner, manager, reviewer and evidence.
- Proposed design is clearly distinguished from implemented capability.
- No standards clause or applicability claim without authoritative source, edition and competence evidence.
- No security, accessibility, QA, performance or production claim without exact-commit test evidence.
- No destructive data workflow until transaction and restore behavior are proven.
- No implementation until Board and GM-01 authorize the specific bounded package.
- No merge/deployment until all release gates and user-delegated boundaries are satisfied.

## 8. Cycle 90 step ledger

| Step | Work item | Gate |
|---:|---|---|
| 01 | PM-01 integrated whole-product plan | GM/PCH review |
| 02 | Department manager task decomposition and employee assignment | HR review |
| 03 | Employee outputs: DSA, QA, security and standards | Department managers |
| 04 | Employee outputs: design, operations and zero-cost evidence | Department managers |
| 05 | Department integration packets and independent balance review | Inspectors STOP/REORIENT/REWORK |
| 06 | PM-01 integrated dependency and coverage reconciliation | PM review |
| 07 | OP-01 operational acceptance review | Operations gate |
| 08 | IVV-01 / IA-01 evidence and governance review | Independent assurance |
| 09 | Independent inspector consolidated review and dissent register | Inspector gate |
| 10 | All-role Board hearing and GM-01 decision | Board + executive gate |

## 9. PM-01 disposition

**PLAN PROPOSED FOR REVIEW.** PM-01 remains Planning Department Manager. This plan does not authorize implementation, schema changes, normative promotion, paid services, account changes, merge, deployment or live replacement.
