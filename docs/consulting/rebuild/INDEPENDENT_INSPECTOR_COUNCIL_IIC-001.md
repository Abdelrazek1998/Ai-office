# Independent Inspector Council — Reorientation Protocol

**Protocol ID:** IIC-001  
**Parent incident:** EBM-FS-001  
**Date:** 2026-12-19  
**Status:** APPROVED GOVERNANCE CORRECTION

## 1. Why this council exists

The Principal's challenge is valid. A project cannot rely only on its implementers, project manager or a single general reviewer. Independent inspectors must continuously challenge whether work is balanced, whether a narrow task has displaced the product's real objective, and whether important domains have been neglected.

This protocol corrects the governance gap. Inspectors are virtual review roles used sequentially during active work; they are not human inspectors or background agents. They must not claim professional credentials or site-inspection experience.

## 2. Inspector roles

| ID | Role | Primary challenge |
|---|---|---|
| INSP-FS-01 | Food Safety Systems Inspector | Are requirements, hazards, PRPs, CCP/OPRPs, evidence and operational controls technically coherent? |
| INSP-STD-02 | Standards & Scheme Inspector | Are editions, clause references, applicability and cross-standard mappings verified and correctly distinguished? |
| INSP-DATA-03 | Data Integrity Inspector | Is the data model populated, traceable, versioned, non-duplicative and safe against unsupported defaults? |
| INSP-PROD-04 | Product Coverage Inspector | Has the team over-focused on the current task while neglecting product objectives, user journeys or essential modules? |
| INSP-UX-05 | UX & Accessibility Inspector | Are workflows usable, accessible, responsive and consistent across real states? |
| INSP-SEC-06 | Security & Privacy Inspector | Are data, evidence, permissions, storage, backups and dependencies handled safely within zero-cost constraints? |
| INSP-QA-07 | Quality & Release Inspector | Do tests prove actual acceptance criteria on the exact commit, and are limitations disclosed? |
| INSP-OPS-08 | Operations & CAPA Inspector | Can a real facility operate the workflow end-to-end, including accountability, escalation and effectiveness verification? |

## 3. Mandatory review triggers

Inspectors must review:
- before a new work package is approved;
- after every material scope change or architecture decision;
- whenever the team spends two or more consecutive steps in one narrow area;
- at steps 5 and 10 of every ten-step cycle;
- before any claim that a module, standard, dataset or release is complete;
- whenever an inspector, specialist or Principal raises a concern.

## 4. Required inspector challenge

Each inspector independently answers:
1. What was the agreed product objective and acceptance criteria?
2. What did the team actually do, with exact evidence?
3. Which required domains, risks or user journeys were neglected?
4. Did work drift into polishing, tooling or local optimization at the expense of core product value?
5. What assumptions lack evidence?
6. What should stop, be corrected, be reprioritized or be added?
7. What is the smallest safe reorientation plan, with owners, dependencies and acceptance tests?

Each finding must have severity (Critical/High/Medium/Low), evidence, affected task, accountable owner, corrective action and retest requirement.

## 5. Stop-and-reorient authority

Any inspector may issue:
- **STOP:** unsafe, misleading or invalid work must not continue;
- **REORIENT:** work has drifted or important coverage is missing; PM-01 must pause new implementation and prepare a corrected plan;
- **REWORK:** current deliverable fails acceptance;
- **CONDITIONAL PASS:** limited continuation allowed with explicit exclusions;
- **PASS:** only within the exact reviewed scope and commit.

GM-01 must record the disposition. PCH-01 challenges it. If an inspector's critical finding is overruled, the rationale and evidence must be recorded; the finding cannot be silently removed.

## 6. Separation of duties

- An implementer cannot inspect or approve their own work.
- FS specialists provide domain analysis; inspectors challenge coverage and evidence independently.
- IVV-01 remains independent software verification; IA-01 remains governance/security assurance. The inspector council complements, not replaces, them.
- INSP-STD-02 cannot certify standards content without authorized source evidence.
- No virtual role may represent itself as a credentialed external auditor.

## 7. Immediate application to EBM-FS-001

The inspector council is directed to challenge the current recovery plan, not merely the standards database:
- inspect whether the whole Food Safety Atlas product scope is being neglected;
- verify that the proposed specialists cover the actual standards and sectors in the product scope;
- demand a full inventory of current and legacy data before declaring the data empty;
- check operational workflows, CAPA, evidence, applicability, security, UX, offline persistence and release integrity;
- recommend reprioritization if the ten-step plan over-focuses on normative data while leaving other critical product foundations unattended.

## 8. Mandatory review outputs

Every review creates a dated report with:
- reviewed commit and files;
- objective and scope;
- evidence inspected;
- coverage matrix across product domains;
- findings and severity;
- stop/reorient/rework decision;
- revised work plan with owner and acceptance criteria;
- GM-01 decision and PCH-01 challenge;
- KM-01 continuity update.

No "all clear" based on a checklist alone. Every PASS is scoped and evidence-based.
