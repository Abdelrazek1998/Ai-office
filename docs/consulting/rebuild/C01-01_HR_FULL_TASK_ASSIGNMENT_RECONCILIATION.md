# HR-01 — Full Task Assignment Reconciliation C01-01 / HR-04

**Date:** 2026-12-19  
**Status:** READBACK COMPLETE — GOVERNANCE BASELINE ONLY  
**Manager:** PCH-01  
**Independent assurance:** IA-01

## 1. Structural readback

HR-01 fetched the current task-card file from the active branch and parsed every row.

- Task rows: **29**.
- Every row has the same number of cells as its active table header: **29/29**.
- Every row has a non-empty department manager and employee owner: **29/29**.
- Department manager differs from employee owner: **29/29**.
- The Planning Department is explicitly managed by **PM-01**.
- C01-01-PM-03 is assigned to RA-01 for the draft matrix; PM-01 integrates as Planning Department Manager; OP-01 is the independent operational reviewer.
- C01-01-ENG-03 is assigned to FE-01 for the data/persistence report draft; DSA-01 integrates as Engineering/Data Department Manager; INSP-DATA-03 independently reviews.
- C01-01-IA-01 is reviewed by the Board, not self-approved by IA-01.

## 2. Reviewer separation

All 29 task rows specify an independent reviewer or an explicit Board review route. Where the acceptance text mentions the department manager's integration role, that is not the independent reviewer. The reviewer is the separate inspector/assurance role identified in the same acceptance field.

| Task group | Manager | Employee owner(s) | Independent reviewer |
|---|---|---|---|
| Planning | PM-01 | RA-01, ES-01 | PCH-01, KM-01, OP-01 |
| Design/UX | PDD-01 | UX-RS-01, UX-AR-01, PD-SR-01, UI-DS-01, IX-DS-01, DS-ENG-01, A11Y-01, QA-DES-01/UX-01 | INSP-UX-05, INSP-PROD-04, DSA-01, IVV-01 |
| Engineering/Data | DSA-01 | FE-01, DV-01 | INSP-DATA-03, AS-01 |
| Food Safety | FS-01 | FS-ISO-01, FS-FSSC-01, FS-PRP-01, FS-CODEX-01, FS-BRC-01, FS-MAP-01, RA-STD-01 | INSP-STD-02, INSP-FS-01, INSP-DATA-03, IA-01 |
| Operations | OP-01 / GM-01 for manager's own role task | FS-01, OP-01 | INSP-OPS-08 |
| QA/Security | IVV-01, PCH-01, DSA-01 | QAA-01, IVV-01, AS-01 | INSP-QA-07, INSP-SEC-06 |
| Governance | PCH-01 | IA-01, HR-01, KM-01 | Board, IA-01, ES-01 |

## 3. Corrections superseding earlier records

- The earlier PM-03 row had PM-01 as employee owner under GM-01. It is superseded: PM-01 is Planning Department Manager; RA-01 owns the draft; OP-01 independently reviews.
- The earlier ENG-03 row had DSA-01 as employee owner under PCH-01. It is superseded: DSA-01 is Engineering/Data Department Manager; FE-01 owns the draft; INSP-DATA-03 independently reviews.
- The earlier table header issue in the Operations section is corrected. All 29 task rows now align with their headers.
- Seven earlier manager/owner collisions remain corrected.

## 4. HR decision

**ACCEPT STRUCTURAL ASSIGNMENT BASELINE.** This proves only the current task-card structure. It does not prove task completion, professional competence, human staffing, application RBAC or runtime enforcement. HR-01 must repeat this check whenever task cards change.
