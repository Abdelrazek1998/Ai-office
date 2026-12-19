# PM-01 Integrated Whole-Product Plan — C01-01 Cycle 120

**Date:** 2026-12-19  
**Planning owner:** PM-01  
**Accountable executive:** GM-01  
**Governance reviewer:** PCH-01  
**Scope:** documentary planning and read-only research only  
**Baseline branch:** `rebuild/consulting-app-from-zero`  
**Baseline HEAD verified before planning:** `f6b02f5bf13d978d18daef7ea4a60149b78cf34a`

## 1. Purpose and decision context

Cycle 120 continues the whole-product recovery of Food Safety Atlas. It must not narrow the project to standards catalogue work. The integrated plan covers food-safety domain validity, source/legal provenance, operational workflows, data integrity, security, UX/accessibility, QA, local runtime/cost, and release governance.

Cycle 110 closed with **ACCEPT WITH LIMITATIONS — DOCUMENTARY PACKETS ONLY; IMPLEMENTATION HOLD**. All C100-D01..D10 remain open. No implementation, source/schema/catalogue changes, tests, downloads/installs, hosted CI, paid services, account changes, merge or deployment are authorized.

## 2. Verified baseline and carry-forward

- Current branch HEAD: `f6b02f5bf13d978d18daef7ea4a60149b78cf34a`.
- Cycle 110 GM disposition and all-role Board hearing exist on the branch.
- Cycle 110 source/competence assessment records standards evidence as NOT VERIFIED in the project packet.
- The latest official-source research now confirms free FSSC V7 scheme documents and BoS decisions are published by FSSC; Codex CXC 1-1969 (2023) is available from FAO/WHO Codex; ISO 22000/22002 catalogue pages and previews are public but full standards are paid; BRCGS Issue 9 interpretation guideline has a free sample while the full guideline/standard is paid.
- Web verification is not the same as importing a source file into the repository or proving specialist competence. Source URLs, retrieval date, edition and permitted use must be recorded.
- All C100-D01..D10 remain open; no documentary specification closes an implementation defect.

## 3. Integrated work packages

| WP | Department / accountable lead | Work | Required evidence |
|---|---|---|---|
| A | KM-01 / PM-01 | Current-state, continuity, defect and decision reconciliation | Current HEAD, authoritative records, discrepancy log |
| B | HR-01 / FS-01 | Specialist-role competence and reviewer independence | Role evidence requirements, bounded assignments, no credential claims |
| C | RA-STD-01 / FS-MAP-01 | Free official-source register and lawful-use screening | Publisher, exact title/edition/date, official URL, access/licensing status, retrieval date |
| D | FS specialist roles | Bounded interpretation pilot using only freely accessible lawful sources | Source-linked explanation, edition, limitation, independent challenge; no paid-standard inference |
| E | FS-MAP-01 / PM-01 | Cross-standard relationship method | Relationship taxonomy and evidence rules; no unverified equivalence |
| F | OP-01 / FS-01 | End-to-end inspection, PRP, CCP/OPRP, NC/CAPA and handover workflow review | Workflow map, role boundaries, site-specific unknowns |
| G | FE-01 / DSA-01 | Data integrity, evidence provenance, audit snapshot, backup/restore and concurrency review | Invariants, failure cases, open design decisions; no schema changes |
| H | AS-01 / UX-AR-01 / A11Y-01 | Security boundary, control-state, accessibility and privacy evidence plan | Exact source/input boundaries, control map, testable acceptance criteria |
| I | ES-01 / QAA-01 / DV-01 | KPI lineage, QA fixture readiness, runtime/license/cost evidence | Metric cohort contract, test manifest, runtime and zero-cost proof; no test execution |
| J | IVV-01 / IA-01 / Inspector Council | Integrated independent review, dissent and release gate | Findings, STOP/REORIENT/REWORK/PASS status, evidence index, Board package |

## 4. Whole-product acceptance principles

1. No normative clause, requirement, audit criterion or applicability claim without authoritative edition/source and lawful access evidence.
2. Official free scheme/guidance documents may be used only within their stated scope and permitted use; paid ISO/BRCGS full text is not reconstructed from snippets or third-party explanations.
3. Clearly separate normative requirement, official guidance, third-party explanation, example evidence and site-specific decision.
4. Do not equate similar clauses or assume sector applicability without evidence.
5. No KPI without defined population, numerator, denominator, period, filter cohort and source records.
6. No security, accessibility, QA, runtime, backup/restore or operational-readiness claim without reproducible evidence.
7. Preserve user data and all dissent; no destructive or account-level actions.
8. Keep the application architecture and workflow balanced; standards knowledge is one workstream, not the whole product.

## 5. Cycle step ledger

| Step | Deliverable | Gate |
|---:|---|---|
| 01 | PM integrated plan, PCH review, GM documentary authorization | PCH-01 / GM-01 |
| 02 | HR assignment matrix and competence gates | PCH-01 / IA-01 |
| 03 | Employee outputs: source register, domain, crosswalk method, operations | Department managers |
| 04 | Employee outputs: data, security, UX/accessibility, KPI/QA/runtime | Department managers |
| 05 | Department integration and independent balance review | Inspector Council |
| 06 | PM integrated reconciliation and defect carry-forward | PM-01 |
| 07 | Operational integration review | OP-01 / INSP-OPS-08 |
| 08 | IVV and IA independent evidence/risk review | IVV-01 / IA-01 |
| 09 | Consolidated inspector review | Inspector Council |
| 10 | All-role Board hearing, GM disposition and KM continuity close | PCH-01 / GM-01 / KM-01 |

## 6. RACI and separation of duties

Every task must have a distinct employee owner, department manager and independent reviewer. The owner cannot approve their own work. PM-01 integrates but does not self-review; GM-01 is accountable for PM-owned planning artifacts, with PCH-01 independent governance review. Inspectors retain STOP / REORIENT / REWORK / CONDITIONAL PASS / PASS authority.

## 7. Hard boundaries

This plan authorizes documentation, web research of public sources, and read-only repository inspection only. It does **not** authorize application source/CSS/HTML/schema/database/catalogue changes, normative promotion, tests or hosted CI, dependency downloads/installs, paid tools/trials/metered APIs, billing/spend, account/security/permission/secret/Pages/connector changes, main-branch changes, merge, deployment or live replacement.

## 8. PM-01 recommendation

Approve Cycle 120 for balanced documentary work only. The free-source register can advance, but normative coverage remains partial and the paid full-text standards remain blocked pending the user's future licensed copies. No claim of specialist competence or product readiness is made by this plan.
