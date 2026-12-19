# PM-01 Integrated Whole-Product Plan — C01-01 Cycle 130

**Date:** 2026-12-19  
**Cycle:** 130 — Step 01  
**Planning owner:** PM-01  
**Accountable executive:** GM-01  
**Governance oversight:** PCH-01  
**Baseline:** branch `rebuild/consulting-app-from-zero`  
**Scope:** official public-source research, documentary analysis, role/competence evidence design, read-only repository inspection and planning only.

## 1. Purpose

Cycle 120 ended with **ACCEPT WITH LIMITATIONS — DOCUMENTARY PACKETS ONLY. REORIENT NEXT CYCLE. IMPLEMENTATION HOLD.** Cycle 130 responds to the inspector reorientation: improve source provenance and competence evidence without narrowing Food Safety Atlas to a standards catalogue. Every step must check the whole product and explicitly identify affected and unaffected workstreams.

## 2. Controlling inputs

- `office/OPERATING_BOARD.md`
- `docs/consulting/rebuild/KM01_CONTINUITY_BRIEF_DEV_ENV_001.md`
- `docs/consulting/rebuild/GM_EXECUTIVE_DISPOSITION_C01-01_CYCLE_120_STEP10.md`
- `docs/consulting/rebuild/C01-01_PM_INTEGRATED_RECONCILIATION_CYCLE_120_STEP06.md`
- `docs/consulting/rebuild/INDEPENDENT_INSPECTOR_CYCLE_120_STEP09_REVIEW.md`
- `docs/consulting/rebuild/C01-01_HR_CYCLE_120_TASK_ASSIGNMENT_MATRIX.md`

## 3. Cycle 130 outcomes

A. **Source dossier and lawful-use control**
- One dossier per freely accessible official source, recording exact publisher, title, edition/version, publication/update/effective date, URL, retrieval timestamp, public access type, permitted-use status, stable locator, limitations and recheck trigger.
- Distinguish publisher-hosted full document, metadata/preview, sample, explanatory guidance and dynamic update register.
- No copyrighted full-text reproduction, source download/archive, or derivative substitute for paid standards.

B. **FSSC 22000 V7**
- Review the official V7 Scheme page and the December 2026 BoS Decision List as separate controlled documents.
- Record each currently visible BoS decision number, affected locator, nature, decision/effective dates and transition period.
- Decision List is dynamic; a later refresh is required before any audit use.
- Category/sector applicability remains unconfirmed without a controlled Scheme copy and actual site scope evidence. Do not infer a category from the user's employment or product examples.

C. **Codex CXC 1-1969 (2023)**
- Build a section/annex learning map using the official FAO/WHO text's contents and visible locators.
- Distinguish GHP foundation, HACCP principles, application sequence, examples and guidance.
- Record the official CC BY-NC-SA 3.0 IGO terms and non-commercial/share-alike attribution requirements; any commercial reuse or third-party material needs separate rights review.
- No generic checklist is promoted to a site audit criterion; no site hazard analysis or CCP/OPRP decision.

D. **BRCGS Food Safety Issue 9**
- Refresh official position-statement register and inspect current F926 version/effective date.
- Treat Issue 9 standard, F926 and interpretation guidance as distinct records.
- Full Issue 9 text remains blocked pending a user-supplied lawful licensed copy. Do not speculate about Issue 10.

E. **ISO**
- Public catalogue metadata and previews only. Clause-level work requiring full text remains BLOCKED until user supplies lawful licensed copies.
- Do not reconstruct clauses from snippets, training material or third-party explanations.

F. **Competence and impartiality**
- Replace role-title assertions with an evidence matrix: required competence, evidence expected, evidence actually available, verification method, assessor, conflict check, decision and limitations.
- No personal credential, certification, professional experience or independent human reviewer is presumed from virtual role IDs.
- If evidence is unavailable, status is NOT ESTABLISHED / BLOCKED, not assumed competent.

G. **Whole-product workstreams**
- Operations: inspection-to-CAPA-to-verification-to-handover scenarios and site-owned authority unknowns.
- Data: source-to-record lineage, audit snapshot, staged import failure, referential integrity and backup/restore design.
- Security/privacy: sink/input boundary inventory and evidence-protection threat model; no source remediation.
- UX/accessibility: journey/control-state coverage, RTL/mobile/keyboard/screen-reader evidence plan.
- Analytics: KPI population/cohort/denominator lineage; C100-D01 remains open.
- QA/runtime/DevOps: exact-HEAD test manifest, reproducibility and zero-cost evidence; no tests or hosted CI.
- Product/design: end-to-end inspection, PRP, CCP/OPRP, NC/CAPA, documents, reports and handover journey continuity.

## 4. Work packages and gates

| WP | Accountable department | Required output | Gate |
|---|---|---|---|
| A | KM-01 / PM-01 | Verified continuity, branch state, defect and decision reconciliation | Step 01 |
| B | HR-01 | Role competence evidence and assignment independence matrix | Step 02 |
| C | RA-STD-01 / FS-FSSC-01 | FSSC V7 + current BoS source dossier | Step 03 |
| D | FS-CODEX-01 | Codex section/annex learning map and licence boundary | Step 03 |
| E | FS-BRC-01 / FS-ISO-01 | BRCGS F926 refresh and ISO full-text blockers | Step 03 |
| F | FS-MAP-01 / PM-01 | Source relationship method and evidence threshold | Step 04 |
| G | OP-01 | Operational scenario and authority/exception map | Step 04 |
| H | FE-01 / DSA-01 | Data integrity, persistence and recovery evidence plan | Step 04 |
| I | AS-01 / UX-AR-01 / UI-DS-01 | Security, privacy, UX and accessibility evidence plans | Step 04 |
| J | ES-01 / QAA-01 / DV-01 | KPI lineage, QA manifest, runtime and cost gate | Step 04 |
| K | PM-01 / OP-01 / IVV-01 / IA-01 | Integrated review, inspector challenge, Board hearing and disposition | Steps 05–10 |

## 5. Step ledger

1. Integrated plan, PCH governance review, GM documentary authorization.
2. HR assignments, competence evidence matrix and IA independence audit.
3. Source dossier employee packets: FSSC/BoS, Codex, BRCGS/F926, ISO, permitted-use.
4. Whole-product employee packets: operations, data, security, UX/accessibility, KPI, QA/runtime/cost.
5. Department manager integration and independent inspector balance challenge. STOP/REORIENT/REWORK authority retained.
6. PM integrated reconciliation and defect carry-forward.
7. OP operational coherence review.
8. IVV evidence/validation review and IA governance/impartiality review.
9. Consolidated independent inspector decision.
10. All-role Board hearing (every employee and department head), GM executive disposition, KM continuity close.

## 6. Acceptance rules

- Each task has a unique ID, one owner, one department manager and a distinct independent reviewer.
- The owner cannot approve their own work; manager completion is recommendation only.
- Department heads verify each employee output and resolve internal inconsistencies before PM integration.
- PM checks plan/dependency compliance; OP checks operational coherence; inspectors/IVV/IA independently challenge; Board hears all roles; GM issues ACCEPT / REVISE / HOLD / ESCALATE; KM records.
- Every claim must link to evidence and exact source locator where relevant.
- Every untouched product domain must be explicitly marked NOT AFFECTED with rationale.
- No department may dominate more than two consecutive steps without cross-domain challenge.
- Inspector checkpoint after Step 05; Board hearing after Step 10. Do not bypass either gate.

## 7. Hard constraints

No app source/CSS/HTML/schema/database/catalogue changes; no normative promotion; no downloads/installations/source archives; no test execution or hosted CI; no paid services/trials/metered APIs/billing/spend; no account/security/permission/secret/Pages/connector changes; no main/unrelated branch changes; no merge, deployment or live replacement. Preserve user data and all open defects.

## 8. Carry-forward defect register

All remain OPEN unless independently closed with direct evidence:
- C100-D01 KPI cohort denominator mismatch.
- C100-D02 sink/input boundary incomplete.
- C100-D03 prototype raw `x.status` interpolation risk.
- C100-D04 domain relationships/snapshots/evidence invariants.
- C100-D05 UI ID/control-handler/accessibility mapping.
- C100-D06 handover authority/thresholds/drills.
- C100-D07 runtime/cache/dependency licence evidence.
- C100-D08 normative source/edition/licensing/competence.
- C100-D09 computed contrast/keyboard/assistive technology.
- C100-D10 isolated backup/restore and referential reconciliation.
- C120-D11 no controlled source archive/hash/retrieval evidence.
- C120-D12 specialist competence not established.
- C120-D13 dynamic BoS/F926 monitoring.
- C120-D14 FSSC Table 1/category review not performed against controlled copy.
- C120-D15 per-document permitted-use review incomplete.

## 9. PM-01 recommendation

Approve Cycle 130 for bounded documentary work only. The December 2026 FSSC BoS list and BRCGS F926 refresh can materially improve source currency, while Codex can be mapped to its visible official section locators and licence terms. Full ISO/BRCGS clause work remains blocked. No implementation, test, normative promotion or release is requested.
