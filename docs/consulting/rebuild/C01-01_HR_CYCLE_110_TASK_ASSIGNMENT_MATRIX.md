# HR-01 — Cycle 110 Department Decomposition and Employee Assignment Matrix

**Date:** 2026-12-19  
**Cycle:** C01-01 / Cycle 110 Step 02  
**Employee owner:** HR-01  
**Department manager:** PCH-01  
**Independent reviewer:** IA-01  
**Status:** ASSIGNED FOR DOCUMENTARY / READ-ONLY WORK ONLY

## Assignment matrix

| Task ID | Department | Employee owner | Department manager | Independent reviewer | Deliverable |
|---|---|---|---|---|---|
| C110-01A | Planning | RA-01 | PM-01 | PCH-01 | Updated scope, route/journey coverage and C100-D01..D10 status register |
| C110-01B | Planning | PM-01 | GM-01 | PCH-01 | Cross-department dependency and acceptance reconciliation |
| C110-02 | Analytics / Reporting | ES-01 | PM-01 | INSP-PROD-04 | KPI cohort/denominator contract and deterministic examples |
| C110-03 | Security | AS-01 | DSA-01 | INSP-SEC-06 | 39-token source-to-input mapping and prototype enum remediation design |
| C110-04 | Data / Engineering | FE-01 | DSA-01 | INSP-DATA-03 | Entity relationship, snapshot, evidence provenance and lifecycle invariants |
| C110-05 | Product Design | UX-AR-01 | PDD-01 | INSP-UX-05 | Full six-route control-to-handler/state inventory |
| C110-06 | Operations | OP-01 | GM-01 | INSP-OPS-08 | P0 handover/recovery exception and escalation scenarios |
| C110-07 | Food Safety / Standards | FS-MAP-01 | FS-01 | INSP-STD-02 | Source/edition/license/competence readiness evidence |
| C110-08 | QA | QAA-01 | IVV-01 | INSP-QA-07 | 39-fixture exact token/input/route/assertion manifest |
| C110-09 | DevOps / Cost | DV-01 | DSA-01 | IA-01 | Existing local runtime/cache and dependency license evidence |
| C110-10 | Assurance | IVV-01 | GM-01 | PCH-01 | Independent evidence index and cycle gate review |
| C110-11 | HR / Governance | HR-01 | PCH-01 | IA-01 | Competence, capacity, workload and assignment conflict review |

## Conflict checks

- 12 assignment rows.
- Employee owner, department manager and independent reviewer are pairwise distinct in every row.
- PM-01's integrated reconciliation is managed by GM-01 and independently reviewed by PCH-01.
- HR-01's own review is managed by PCH-01 and independently reviewed by IA-01.
- IVV-01's assurance package is managed by GM-01 and independently reviewed by PCH-01.
- No task owner is its own manager or reviewer; no manager is the independent reviewer.

## HR conditions

- Role names are not competence credentials.
- HR-01 must record evidence and workload for RA-01 / PM-01 overlapping planning duties and any employee holding multiple tasks.
- If competence or capacity cannot be evidenced, status is BLOCKED and task is reassigned only through a documented conflict audit.
- Managers must define atomic subtasks, acceptance criteria and return/rework path before claiming delivery.

## HR-01 disposition

**ASSIGNMENTS ACCEPTED FOR DEPARTMENT DECOMPOSITION.** No task is complete by assignment. No implementation or test execution is authorized.
