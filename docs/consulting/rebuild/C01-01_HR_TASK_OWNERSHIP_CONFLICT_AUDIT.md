# HR-01 — Task Ownership and Self-Review Conflict Audit C01-01

**Task:** C01-01-HR-02  
**Date:** 2026-12-19  
**Status:** HIGH GOVERNANCE FINDING — CORRECTIVE ASSIGNMENT PROPOSAL

## 1. Audit basis

Reviewed `C01-01_DEPARTMENT_EMPLOYEE_TASK_CARDS.md` against the rule that one accountable employee may execute a task but cannot be the manager who reviews and accepts their own output. A department head may own a specialist task only if another manager is explicitly assigned to verify it.

## 2. Conflicts found

| Task | Current manager | Current employee owner | Conflict |
|---|---|---|---|
| C01-01-PM-03 | PM-01 | PM-01 | Self-manager / self-integration |
| C01-01-ENG-03 | DSA-01 | DSA-01 | Self-manager / self-integration |
| C01-01-OPS-02 | OP-01 | OP-01 | Self-manager / self-integration |
| C01-01-QA-02 | IVV-01 | IVV-01 | Independent verifier owns and manages own strategy |
| C01-01-IA-01 | IA-01 | IA-01 | Internal auditor self-manages audit output |
| C01-01-HR-01 | HR-01 | HR-01 | HR self-manages own roster/competence output |
| C01-01-KM-01 | KM-01 | KM-01 | Continuity manager self-manages own record |

**Finding:** Seven assignments violate the explicit manager/employee separation rule. This is a real governance design defect. Their outputs may be used as drafts/evidence, but manager acceptance must be independent.

## 3. Corrected manager assignments proposed

| Task | Employee owner (unchanged) | New accountable manager | Independent reviewer |
|---|---|---|---|
| C01-01-PM-03 | PM-01 | GM-01 | OP-01 |
| C01-01-ENG-03 | DSA-01 | PCH-01 | INSP-DATA-03 |
| C01-01-OPS-02 | OP-01 | GM-01 | INSP-OPS-08 |
| C01-01-QA-02 | IVV-01 | PCH-01 | INSP-QA-07 |
| C01-01-IA-01 | IA-01 | PCH-01 | Board / PCH challenge |
| C01-01-HR-01 | HR-01 | PCH-01 | IA-01 |
| C01-01-KM-01 | KM-01 | PCH-01 | ES-01 / IA-01 |

PCH-01 is used as the accountable oversight manager only where the department head is the task owner; the technical independent reviewer remains separate. For IA-01, the Board reviews the governance output rather than IA-01 self-certifying it.

## 4. HR disposition

**REWORK REQUIRED.** Update the task cards and responsibility register to reflect these manager changes. No employee owner is removed; only the review/manager line changes. Any further manager-owner collision found during execution must be corrected before task acceptance.


## 5. Structural correction and full assignment readback

The first attempted edit added manager values to rows whose table header still had only an employee-owner column. That produced malformed column alignment; the initial row readback was therefore insufficient to prove the manager field. HR-01 corrected the table headers and all 29 task rows to expose a distinct **Department manager** and **Employee owner** column. A fresh parse/readback then confirmed:

- 29 task rows inspected.
- 29/29 have a manager and an employee owner.
- 29/29 manager IDs differ from employee owner IDs.
- The reviewer for C01-01-DES-03 was changed from PDD-01 (same as manager) to INSP-UX-05.
- Other reviewer paths remain distinct from the employee owner and manager, with the IA-01 governance task reviewed by the Board.

This corrects the earlier malformed-table issue. The previous readback claim should be superseded by this structural readback. The corrected task card remains a governance document and does not enforce application RBAC.
