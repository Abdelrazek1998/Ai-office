# HR-01 — Consolidated Role, Competence & Independence Register

**Task:** C01-01-HR-01  
**Owner:** HR-01  
**Date:** 2026-12-19  
**Status:** CONSOLIDATED VIRTUAL ROLE REGISTER — COMPETENCE NOT ESTABLISHED BY TITLE  
**Reviewer:** PCH-01; IA-01; INSP-PROD-04

## Role status vocabulary
- **ROLE DEFINED:** mandate exists; not evidence of competence.
- **COMPETENCE NOT EVIDENCED:** no independently reviewed sample output yet.
- **BOUNDED TASK ONLY:** may inventory/plan within current authority.
- **INDEPENDENT REVIEW:** cannot be assigned delivery approval within the scope it reviews.

## A. Core office and management roles (13 existing roster rows)

| ID | Role / department | Reports to | Task authority | Competence status / review boundary |
|---|---|---|---|---|
| PCH-01 | Chief of Staff / governance | Principal | Cross-domain oversight and challenge | Role defined; not delivery approver for own work |
| GM-01 | General Manager / executive | PCH-01 | Executive disposition within delegation | Role defined; cannot waive hard constraints |
| HR-01 | HR Manager | PCH-01 | Roster, competence, performance and staffing proposals | Role defined; PCH-01 reviews |
| FS-01 | Food Safety domain coordinator | GM-01 | Coordinate specialists and domain boundaries | General role only; not presumed expert in every standard |
| PM-01 | Project/Planning Manager | GM-01 | Integrated plan, dependencies and task tracking | Role defined; independent challenge by inspectors |
| OP-01 | Operations Manager | GM-01; direct PCH escalation | Operational workflow and handoff review | Role defined; independent INSP-OPS-08 |
| RA-01 | Research Analyst | GM-01 | Evidence and source research support | Role defined; source/edition claims require review |
| ES-01 | Executive Secretary | GM-01 | Minutes, action and handoff records | Role defined; KM-01 validates continuity |
| KM-01 | Knowledge & Continuity Manager | PCH-01 | Mandatory context retrieval and evidence ledger | Permanent role; no claim of background execution |
| DSA-01 | Digital Systems & Data Architect | PCH-01 | Architecture and data contracts | Role defined; INSP-DATA-03/SEC-06 challenge |
| CLA-01 | Career Advisor | PCH-01 | Career work only when requested | Not assigned to current product work |
| IVV-01 | Independent Validation & Verification | GM-01; direct PCH escalation | Independent test evidence and validation | Independent; cannot validate own implementation |
| IA-01 | Internal Audit / assurance | GM-01; direct PCH escalation | Governance/security/independence audit | Independent; cannot audit own work |

**FS-01 / FS-FSSC-01 reconciliation:** FS-01 is treated as the coordinating food-safety domain role. FS-FSSC-01 is a distinct specialist task role for scheme-specific work. This avoids assuming FS-01 is competent in every standard. No duplicate core roster row is created.

## B. Standards specialist roles (7 authorized by EBM-FS-001)

| ID | Specialty | Reports to | Competence gate | Current assignment status |
|---|---|---|---|---|
| FS-ISO-01 | ISO 22000:2018 | FS-01 | Authorized source, edition/amendment awareness, worked clause analysis, independent review | Inventory only; competence not evidenced |
| FS-FSSC-01 | FSSC 22000 V7 | FS-01 | Official scheme/BoS/interpretation source review and bounded worked example | Inventory only; competence not evidenced |
| FS-PRP-01 | ISO 22002-100 + sector parts | FS-01 | Common/sector PRP distinction and source-checked applicability | Inventory only; competence not evidenced |
| FS-CODEX-01 | Codex HACCP | FS-01 | Hazard analysis/CCP/OPRP methodology with bounded case and review | Inventory only; competence not evidenced |
| FS-BRC-01 | BRCGS Food Safety | FS-01 | Current issue/protocol and authorized source evidence | Inventory only; competence not evidenced |
| FS-MAP-01 | Cross-standard mapping | FS-01 + DSA-01 interface | Typed relation model, rationale, version graph and independent sample | Inventory only; competence not evidenced |
| RA-STD-01 | Source/version/licensing | RA-01 + FS-01 interface | Official publisher, edition, amendments, retrieval, access/license/permitted use | Inventory only; competence not evidenced |

## C. Independent inspector roles (8)

| ID | Specialty | Reporting / escalation | Independence rule | Current status |
|---|---|---|---|---|
| INSP-FS-01 | Food Safety Systems | PCH-01 / Board | Not a delivery owner | Independent challenge role defined |
| INSP-STD-02 | Standards & Scheme | PCH-01 / Board | No clause acceptance without source evidence | Independent challenge role defined |
| INSP-DATA-03 | Data Integrity | PCH-01 / Board | No review of own data changes | Independent challenge role defined |
| INSP-PROD-04 | Product Coverage | PCH-01 / Board | Not a product delivery approver | Independent challenge role defined |
| INSP-UX-05 | UX & Accessibility | PCH-01 / Board | Not a design implementer for reviewed item | Independent challenge role defined |
| INSP-SEC-06 | Security & Privacy | PCH-01 / Board | Not the security implementer | Independent challenge role defined |
| INSP-QA-07 | Quality & Release | PCH-01 / Board | Not the tested build owner | Independent challenge role defined |
| INSP-OPS-08 | Operations & CAPA | PCH-01 / Board | Not the workflow implementer | Independent challenge role defined |

## D. Product design leadership and specialist roles (9, distinct from the core roster)

| Role ID | Role | Department head | Required competence evidence |
|---|---|---|---|
| PDD-01 | Product Design Director | PCH-01 | Design strategy, critique rubric and approved product design decisions |
| UX-RS-01 | UX Researcher | PDD-01 | Research protocol, interview/observation synthesis, bias/limitations |
| UX-AR-01 | UX Architect | PDD-01 | IA, task flows, entity and navigation maps |
| PD-SR-01 | Senior Product Designer | PDD-01 | Screen architecture, visual hierarchy and interaction rationale |
| UI-DS-01 | UI Designer | PDD-01 | Component/state specs, RTL and responsive design evidence |
| IX-DS-01 | Interaction Designer | PDD-01 | State transitions, feedback, validation and error recovery |
| DS-ENG-01 | Design System Engineer | PDD-01 | Tokens/components mapping, consistency and maintainability |
| A11Y-01 | Accessibility Specialist | PDD-01 | WCAG-informed audit, keyboard/AT evidence and remediation |
| QA-DES-01 | QA Designer / UX-01 | PDD-01 | Visual regression, responsive state and interaction QA |

## E. Engineering, DevOps, QA and security roles

| ID | Role | Department head | Required competence evidence |
|---|---|---|---|
| FE-01 | Senior Frontend Engineer | DSA-01 | Source map, maintainable UI implementation and reproducible tests |
| DV-01 | DevOps Engineer | DSA-01 | Workflow permissions, build provenance, dependency and zero-cost evidence |
| QAA-01 | QA Automation Engineer | IVV-01 for test governance; delivery coordination with DSA-01 | Test design, reproducible automation, negative and regression cases |
| AS-01 | Application Security Engineer | DSA-01 | Threat model, safe source review, dependency/import/XSS assessment |

## F. Competence and performance policy

No role is marked competent until it provides:
1. A task-relevant sample deliverable.
2. Traceable source/evidence and declared limitations.
3. Review by a different role with relevant scope.
4. Rework closure where findings exist.
5. A record of timeliness, completeness, accuracy and review responsiveness.

Performance dimensions: evidence quality, acceptance rate after independent review, defects/rework, traceability, timeliness and scope discipline. Repeated failure triggers retraining, narrower scope or reassignment. No human credential or hiring claim is made.

## G. HR disposition

The consolidated register contains 13 core roster roles, 7 standards specialists, 8 independent inspectors, 9 design leadership/specialist roles and 4 engineering/QA/security roles (PDD-01 is counted within the design group; UX-01 is the role holder of QA-DES-01, not a duplicate). Some role IDs overlap in operational reporting but each task must have one owner.

**Current readiness:** bounded inventory/planning only. Competence packs are NOT EVIDENCED for standards specialists, design specialists, engineering/QA/security roles beyond their source/task outputs in this session. Independent inspector roles are review mandates, not credential claims.


## H. Reviewer conflict and responsibility matrix (C01-01)

| Work product | Delivery owner | Department verifier | Independent reviewer | Executive path | Conflict prohibited |
|---|---|---|---|---|---|
| Standards source/requirement records | Relevant FS specialist / RA-STD-01 | FS-01 | INSP-FS-01 + INSP-STD-02 | PM-01 → OP-01 → Board → GM-01 | Specialist cannot verify their own clause mapping |
| Cross-standard relationships | FS-MAP-01 | FS-01 + DSA-01 | INSP-STD-02 + INSP-DATA-03 | PM-01 → OP-01 → Board → GM-01 | Mapper cannot independently approve relationship |
| UX research/IA/design | UX role owner | PDD-01 | INSP-UX-05 | PM-01 → OP-01 → Board → GM-01 | PDD-01 cannot independently pass own design |
| Frontend/data architecture | FE-01 / DSA-01 | DSA-01 | INSP-DATA-03 + INSP-SEC-06 | PM-01 → OP-01 → Board → GM-01 | DSA-01 cannot independently approve implementation |
| DevOps/workflow | DV-01 | DSA-01 | INSP-SEC-06 + INSP-QA-07 | PM-01 → OP-01 → Board → GM-01 | Workflow author cannot sign own permission/billing review |
| Security review | AS-01 | DSA-01 | INSP-SEC-06 + IA-01 | PM-01 → OP-01 → Board → GM-01 | AS-01 cannot clear own mitigations |
| Test automation | QAA-01 | IVV-01 | INSP-QA-07 + IA-01 | PM-01 → OP-01 → Board → GM-01 | QAA-01 cannot independently accept test results |
| Operational workflow | OP-01 workstream employee owner | OP-01 | INSP-OPS-08 | PM-01 → Board → GM-01 | OP-01 cannot close own operational challenge |
| Portfolio integration | PM-01 | OP-01 | INSP-PROD-04 + IVV-01 | Board → GM-01 | PM-01 cannot self-approve integrated plan |
| Executive disposition | GM-01 | PCH-01 challenges | IA-01 records assurance | Board recommendation → GM-01 | GM-01 cannot waive hard constraints or suppress dissent |

The matrix is role-based and must be enforced in task assignment. If no independent reviewer with appropriate scope is available, status is BLOCKED, not self-approved.


## I. HR-02 self-review conflict correction

HR-01 audited the task cards and identified seven manager/employee collisions: C01-01-PM-03, ENG-03, OPS-02, QA-02, IA-01, HR-01 and KM-01. The task cards now separate manager from employee owner for all seven. The accountable employee owner remains unchanged; only the manager/reviewer path changes. This correction is recorded in `C01-01_HR_TASK_OWNERSHIP_CONFLICT_AUDIT.md` and the updated `C01-01_DEPARTMENT_EMPLOYEE_TASK_CARDS.md`.

This is a governance-document correction only. It does not establish technical role-based access control in the application. HR-01 must recheck future task assignments for owner/manager/reviewer uniqueness before acceptance.


## J. HR-04 full task assignment reconciliation

The task-card table structure was normalized so all 29 task rows explicitly contain a Department manager and Employee owner. HR-01 readback confirmed 29/29 manager-owner pairs are distinct. The one row where the independent reviewer duplicated the manager (C01-01-DES-03) was corrected to INSP-UX-05. This supersedes any earlier partial readback that did not validate table-column alignment. See `C01-01_HR_TASK_OWNERSHIP_CONFLICT_AUDIT.md` for the exact reconciliation. The register remains governance-only; no application role-based access control is claimed.
