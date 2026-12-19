# HR-01 — Cycle 100 Department Decomposition and Employee Assignment Matrix

**Date:** 2026-12-19  
**Cycle:** C01-01 / Cycle 100 Step 02  
**Employee owner:** HR-01  
**Department manager:** PCH-01  
**Independent reviewer:** IA-01  
**Status:** ASSIGNED FOR DOCUMENTARY / READ-ONLY WORK ONLY

## Assignment matrix

| Task ID | Department | Employee owner | Department manager | Independent reviewer | Required output |
|---|---|---|---|---|---|
| C100-01A | Planning | RA-01 | PM-01 | PCH-01 | Whole-product baseline inventory, route/journey coverage and gap register |
| C100-01B | Planning | PM-01 | GM-01 | PCH-01 | Integrated dependency reconciliation, WBS and cross-department decision packet |
| C100-02 | Product Design | UX-AR-01 | PDD-01 | INSP-UX-05 | Canonical route/component/selector/state inventory |
| C100-03 | Data & Engineering | FE-01 | DSA-01 | INSP-DATA-03 | Domain invariant, entity lifecycle and relationship matrix |
| C100-04 | Food Safety / Standards | FS-MAP-01 | FS-01 | INSP-STD-02 | Source/edition/competence evidence register and applicability blockers |
| C100-05 | Security | AS-01 | DSA-01 | INSP-SEC-06 | Exact source-to-sink traceability and safe remediation specification |
| C100-06 | QA | QAA-01 | IVV-01 | INSP-QA-07 | 39-fixture complete metadata and isolated harness reproducibility specification |
| C100-07 | Operations | OP-01 | GM-01 | INSP-OPS-08 | P0 workflow contracts: audit, evidence, NC/CAPA, handover and offline recovery |
| C100-08 | Analytics / Reporting | ES-01 | PM-01 | INSP-PROD-04 | KPI lineage and dashboard integrity register |
| C100-09 | DevOps / Cost | DV-01 | DSA-01 | IA-01 | Local-only zero-cost quality execution and dependency/license assessment |
| C100-10 | Assurance | IVV-01 | GM-01 | PCH-01 | Integrated evidence index and release-gate gap assessment |

## Separation checks

- 11 assignment rows reviewed.
- Employee owner, department manager and independent reviewer are distinct in every row.
- PM-01's own integrated reconciliation is managed by GM-01 and independently challenged by PCH-01.
- Planning Department has its own work package and staff owner RA-01; PM-01 retains department management and integrated plan authority.
- Product, Data, Food Safety, Security, QA, Operations, Analytics, DevOps and Assurance have separate accountable managers.
- HR-01 does not assess their own assignment work; PCH-01 manages HR and IA-01 independently reviews it.
- No employee is represented as a human hire or credentialed professional. Competence must be evidenced for each task.

## Capacity / competence caveat

RA-01 and PM-01 hold multiple planning obligations. HR-01 must monitor workload before any task is declared ready. No credentials or domain expertise are inferred from role IDs. Where source access or specialist competence is absent, the task must return BLOCKED rather than invent a result.

## HR-01 disposition

**ASSIGNMENTS ACCEPTED FOR DEPARTMENT MANAGER DECOMPOSITION.** No task is complete by assignment. Each manager must create task-level acceptance evidence and review employee outputs before submitting a department packet to PM-01.
