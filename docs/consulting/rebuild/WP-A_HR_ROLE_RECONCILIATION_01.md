# HR-01 — WP-A Role Reconciliation & Department Ownership Matrix

**Task ID:** WP-A-HR-001  
**Parent:** ISEP-001 Stage 0 / WP-A-INV-001  
**Owner:** HR-01  
**Executive reviewer:** GM-01  
**Oversight:** PCH-01  
**Planning interface:** PM-01  
**Date:** 2026-12-19  
**Status:** CONSOLIDATED ROSTER IMPLEMENTED — competence evidence and GM-01 acceptance pending  
**Evidence baseline:** branch `rebuild/consulting-app-from-zero`; roster and role charters read from repository.

## 1. HR finding

The current `employees/ROSTER.md` contains 13 named core role IDs (the `employees/` directory contains 14 files including the roster itself). Additional specialist, design, engineering and inspector roles are described in separate project records but are not yet consolidated into one authoritative roster.

This is a roster/document-control gap, not evidence that those roles are absent from the operating model. Their definitions exist in separate charters. None of the virtual role names establishes human employment, professional credentials, certification or autonomous background execution.

## 2. Department structure and accountable heads

| Department | Accountable head | Core contributors | Independent challenge / assurance |
|---|---|---|---|
| Executive governance | PCH-01 (oversight); GM-01 (delivery executive) | ES-01, KM-01 | Board and all inspectors |
| Integrated planning & delivery | PM-01 | ES-01, KM-01, all department heads | PCH-01, INSP-PROD-04 |
| Operations & workflow | OP-01 | FS-01, FE-01, UXA-01, QAA-01 | INSP-OPS-08, INSP-FS-01 |
| Product design & UX | PDD-01 (single design authority) | SPD-01, UXR-01, UXA-01, UI-01, IXD-01, DSE-01, A11Y-01, QAD-01 | INSP-UX-05, INSP-PROD-04, IVV-01 |
| Food safety & standards | FS-01 (domain lead) | FS-ISO-01, FS-FSSC-01, FS-PRP-01, FS-CODEX-01, FS-BRC-01, FS-MAP-01, RA-STD-01 | INSP-FS-01, INSP-STD-02, INSP-OPS-08 |
| Digital architecture & engineering | DSA-01 | FE-01, DV-01, AS-01, ATR-01 | INSP-DATA-03, INSP-SEC-06, IVV-01 |
| Test & independent assurance | IVV-01 (verification); IA-01 (governance audit) | QAA-01, QAD-01 (design QA) | INSP-QA-07; independent human review where virtual-role independence is insufficient |
| HR, knowledge & records | HR-01 | KM-01, ES-01 | PCH-01, INSP-PROD-04 |

Inspectors remain functionally independent from the work they inspect and can escalate directly to PCH-01 / Board. Department heads cannot suppress inspector findings.

## 3. Consolidated role roster

### 3.1 Core office roles already listed in employees/ROSTER.md

PCH-01, GM-01, HR-01, FS-01, PM-01, OP-01, RA-01, ES-01, KM-01, DSA-01, CLA-01, IVV-01, IA-01.

CLA-01 is an office-wide career advisory role and is not assigned product implementation tasks unless a separate relevant work package is approved.

### 3.2 Food-safety specialist roles authorized by EBM-FS-001

| ID | Discipline | Competence evidence required before substantive assignment |
|---|---|---|
| FS-ISO-01 | ISO 22000:2018 | Authorized source access, amendment/edition awareness, clause-level worked example, independent review |
| FS-FSSC-01 | FSSC 22000 V7 | Official scheme/source register, version/BoS decision check, bounded additional-requirement example, review |
| FS-PRP-01 | ISO 22002-100:2025 + sector parts | Part/sector applicability matrix, authorized source evidence, worked example, review |
| FS-CODEX-01 | Codex HACCP | Current Codex source, hazard-analysis/CCP reasoning example, limitations and review |
| FS-BRC-01 | BRCGS Food Safety | Current applicable issue/source, protocol/edition distinction, worked example, review |
| FS-MAP-01 | Cross-standard mapping | Relationship taxonomy, directed mapping sample, rationale/conflict detection and independent review |
| RA-STD-01 | Source, edition and licensing | Publisher/source validation, version/effective-date/access/license register, source audit sample |

**HR status:** role definitions AUTHORIZED; competence NOT ESTABLISHED until each evidence pack passes. Where the necessary licensed text or evidence is unavailable under zero-cost constraints, the relevant task remains BLOCKED.

### 3.3 Independent inspector roles

INSP-FS-01, INSP-STD-02, INSP-DATA-03, INSP-PROD-04, INSP-UX-05, INSP-SEC-06, INSP-QA-07, INSP-OPS-08.

Each inspector must have a defined challenge scope, evidence-based finding format, independence/conflict declaration and escalation route. Inspector PASS is limited to the reviewed artifact/commit. Inspectors do not replace IVV-01 or IA-01.

### 3.4 Product design roles

DD-01, SPD-01, UXR-01, UXA-01, UI-01, IXD-01, DSE-01, A11Y-01, QAD-01 are defined in `DESIGN_TEAM_ACTIVATION_01.md`.

**Role-overlap correction proposed by HR:** PDD-01 is already the product's single accountable design authority in the current mandate. DD-01's Design Director responsibilities substantially overlap. Merge DD-01 into PDD-01 as the accountable role; retain DD-01 only as a legacy alias in historical records, not a second approval authority. SPD/UXR/UXA/UI/IXD/DSE/A11Y/QAD remain specialist contributor roles.

### 3.5 Engineering and quality roles

DV-01, FE-01, UX-01, QAA-01, AS-01, ATR-01 are defined in `DEVELOPMENT_TOOLCHAIN_ASSESSMENT_01.md`.

**Role-overlap correction proposed by HR:** UX-01 is a broad UI/UX implementation role while UI-01 and UX specialist roles are already defined. Use UX-01 as an execution-capability alias under PDD-01 for the current toolchain work; do not create a second design approval authority. QAD-01 handles design/visual QA; QAA-01 handles automated functional/browser QA; IVV-01 independently verifies the evidence.

## 4. Department task-decomposition rule

For every approved work package:
1. PM-01 creates the integrated parent task and cross-department interfaces.
2. Each department head creates child task IDs for every named employee contributor.
3. Each child task specifies owner, inputs, outputs, dependencies, acceptance criteria, evidence, reviewer and handoff.
4. Each employee returns the artifact/evidence to the department head.
5. The head verifies each child task and integrates the department packet; failed work returns to its employee.
6. The packet returns to PM-01, then OP-01, then inspectors/IVV/IA, then Board and GM-01.
7. KM-01 records all decisions, exact commits and rework loops.

No one is assigned an approval role over their own implementation.

## 5. HR performance and competence scorecard

HR-01 will track per role/task:
- assigned versus accepted deliverables;
- first-pass acceptance and rework count;
- evidence/source completeness;
- timeliness against the task sequence;
- defect recurrence and unresolved blockers;
- cross-team handoff quality;
- independence/conflict compliance;
- training/remediation or reassignment need.

No numeric performance score is fabricated before completed task evidence exists. A title, prior model-generated analysis or self-description is not competence evidence. Technical competence is established only by a reproducible work sample and independent review; external credentials are never inferred.

## 6. Completed HR actions

- HR-WP-A-01: consolidated master roster committed to `employees/ROSTER.md` at `804e04a49aaf29368439415aba7cb57e8e78fdd0`; includes core office, specialist, inspector, design and engineering roles, reporting lines, aliases and competence caveats.
- HR-WP-A-03: proposed alias consolidation recorded in the roster: DD-01 merged into PDD-01; UX-01 retained as execution-capability alias, not separate approval authority.

## 7. Open HR actions

| Task ID | Owner | Deliverable | Acceptance |
|---|---|---|---|
| HR-WP-A-01 | HR-01 | Consolidated master roster with IDs, department, reporting line, role status and alias/overlap notes | All active role IDs from roster, specialist charters, inspector protocol, design activation and toolchain records reconciled |
| HR-WP-A-02 | HR-01 | Competence evidence pack template and role-by-role evidence status | No unsupported credentials; each specialist has explicit source/skill evidence requirements |
| HR-WP-A-03 | HR-01 + PDD-01 | Resolve DD-01/PDD-01 and UX-01/UI-01 role overlap | One design authority; no duplicate approvals |
| HR-WP-A-04 | HR-01 + PM-01 | Department assignment/RACI for Stage 1 planning | Every Stage 1 task has one accountable owner and independent reviewer |
| HR-WP-A-05 | HR-01 | Performance and workload register | Actual evidence only; workload checked across all product domains |

## 8. HR recommendation to GM-01

1. Accept the role map as a working structure, not a competence certification.
2. Approve PDD-01 as the single design authority and merge DD-01 as a legacy alias.
3. Keep the eight inspectors independent and outside delivery-manager approval chains.
4. Do not add new permanent role IDs unless HR demonstrates a capability gap.
5. Require HR-WP-A-01 through HR-WP-A-05 before Stage 1 work packages are assigned to individual employees.

**Decision requested:** GM-01 / Board ACCEPT, REVISE or HOLD.  
**Current HR disposition:** SUBMITTED FOR REVIEW — not yet approved.
