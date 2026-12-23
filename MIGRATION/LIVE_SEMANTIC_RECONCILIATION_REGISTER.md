# Live Source–Target Semantic Reconciliation Register

**Record:** MIG-SEM-001  
**Generated:** 2026-12-23 — refreshed after full preliminary desk comparison and delegated decision-center changes  
**Canonical target:** `Abdelrazek1998/Ai-office` branch `office/km-training-continuity`  
**Reference source:** `Abdelrazek1998/Office-ai` branch `main`  
**Method:** GitHub recursive Git tree API; compare tracked blob paths and blob SHA values. This detects byte-level equality/difference, not semantic correctness.  
**Target tree commit at snapshot:** `8d548f9c6a58dcce2031442135c3c9d898ef459c`  
**Source tree commit:** `a6f43c20ec4005e3c44598540a683d287fd3690a`  
**Status:** INVENTORY VERIFIED; 36/36 changed common paths have preliminary desk dispositions documented. No independent review was performed; 0/36 independently accepted.

## 1. Current snapshot

| Measure | Live result |
|---|---:|
| Target tracked files | 180 |
| Source tracked files | 65 |
| Shared paths | 60 |
| Shared paths with identical blob SHA | 24 |
| Shared paths with differing blob SHA | 36 |
| Source-only paths | 5 |
| Target-only paths | 120 |

**Snapshot note:** The tree commit above is the exact target snapshot before this register refresh. The register's own update creates a new commit after the snapshot. Refresh after any subsequent change. This refresh supersedes the earlier 178-file / 118 target-only snapshot and the 180-file / 120 target-only snapshot with 34 changed common paths. All 34 dispositions are preliminary desk assessments, not independent verification or technical conformity. SHA differences identify files for content comparison, not defects or migration instructions.

## 2. Changed common paths

| # | Path | Target blob SHA (12) | Source blob SHA (12) | Disposition |
|---:|---|---|---|---|
| 1 | `AGENTS.md` | 5754f4c07b5f | cca355421582 | PRELIMINARY DESK COMPARISON COMPLETE — see governance notes; final cross-file disposition remains pending. |
| 2 | `INTEGRATION/UPSTREAM_SKILLS_REGISTER.md` | 85dce1c0efa1 | 5fc51c3dd116 | PRELIMINARY COMPARE: target expands source with official API snapshot, license/source-control cautions and selection criteria. Keep target; recheck volatile metadata before adoption; no upstream code copied. |
| 3 | `OFFICE_CHARTER.md` | 58196905536c | f35c26c674b1 | PRELIMINARY DESK COMPARISON COMPLETE — see governance notes; final cross-file disposition remains pending. |
| 4 | `README.md` | d6b5847b0106 | 29e91c433891 | PRELIMINARY DESK COMPARISON COMPLETE — see governance notes; final cross-file disposition remains pending. |
| 5 | `docs/README.md` | c79e1b620c51 | fbc767353f49 | PRELIMINARY DESK COMPARISON COMPLETE — see governance notes; final cross-file disposition remains pending. |
| 6 | `docs/app.js` | 131c42ef2d60 | f06e9b4b8ed6 | PRELIMINARY COMPARE: target expands minimal local task script into a multi-module local dashboard and adds isolated office_ai_decisions_v1. Keep additive design; complete JS syntax/runtime/regression tests before acceptance. |
| 7 | `docs/index.html` | e7a200f74d3d | 640a137da504 | PRELIMINARY COMPARE: target preserves Arabic RTL dashboard and adds workflow sections plus delegated decision center. Keep additions; keyboard, responsive, semantic and visual tests remain pending. |
| 8 | `docs/styles.css` | 6cfb55ed31f1 | 04752cd64ca9 | PRELIMINARY COMPARE: target extends existing tokens/layout with dashboard and decision-center styles. Check responsive behavior, reduced motion, contrast and browser rendering. |
| 9 | `employees/CAREER_ADVISOR.md` | e5060b46a371 | a1fff248fe10 | KEEP TARGET PRIVACY-SAFE VERSION. Source embeds user-reported career/qualification context; target deliberately removes personal details from public repository. Do not copy personal data. |
| 10 | `employees/EXECUTIVE_SECRETARY.md` | 8a5dc3499e49 | d942c7bf2466 | PRELIMINARY DESK COMPARISON COMPLETE — see governance notes; final cross-file disposition remains pending. |
| 11 | `employees/GENERAL_MANAGER.md` | fc1ac4e036be | cb46bf105c73 | PRELIMINARY DESK COMPARISON COMPLETE — see governance notes; final cross-file disposition remains pending. |
| 12 | `employees/HR_MANAGER.md` | ab24635bcca9 | 9f51d28dc250 | PRELIMINARY DESK COMPARISON COMPLETE — see governance notes; final cross-file disposition remains pending. |
| 13 | `employees/KNOWLEDGE_MANAGER.md` | 2442764f5401 | b5b3694c2822 | PRELIMINARY DESK COMPARISON COMPLETE — see governance notes; final cross-file disposition remains pending. |
| 14 | `employees/PERSONAL_CHIEF_OF_STAFF.md` | ef7e3406723c | ea9e527a5d65 | PRELIMINARY COMPARE: target clarifies PCH-01 as portfolio adviser/coordinator while ES-01 holds delegated final internal decisions under PD-2026-12-23-01. Keep target; ensure Principal-reserved matters remain unchanged. |
| 15 | `employees/ROSTER.md` | 311ad119a364 | e8b7b93a2213 | PRELIMINARY DESK COMPARISON COMPLETE — see governance notes; final cross-file disposition remains pending. |
| 16 | `knowledge/KNOWLEDGE_POLICY.md` | 5a9e8d23d14a | 3aee0661249c | PRELIMINARY DESK COMPARISON COMPLETE — see governance notes; final cross-file disposition remains pending. |
| 17 | `knowledge/PRINCIPAL_WORKING_PROFILE.md` | 929f92041695 | 54e9c472cbbf | KEEP TARGET PRIVACY-SAFE OPERATING PROFILE. Source includes more personal preferences/context; target intentionally retains generic operating rules only. |
| 18 | `office/DECISION_AND_ESCALATION_POLICY.md` | d0c939696733 | ba918c8e2ddf | PRELIMINARY COMPARE: target updates D1/D2 internal decision classes and assigns ES-01 final delegated authority; D3/D4 external/real-world decisions remain reserved. Keep target; align with current Principal directive. |
| 19 | `office/OPERATING_BOARD.md` | 95e4ccb1ff62 | db5a951f9199 | PRELIMINARY COMPARE: target expands governance/history and current delegation. Stale snapshot/status lines identified and normalized in this update; retain governance additions. |
| 20 | `projects/FSSC22000_V7/DOCUMENT_REGISTER.csv` | a323bd818652 | dd84404545d7 | KEEP TARGET EXPANSION WITH CONTROL. Target adds record-existence/path columns and expands planned inventory. Metadata is not evidence that records exist or are approved; validate CSV structure, IDs and paths. |
| 21 | `projects/FSSC22000_V7/FSSC_ADDITIONAL_REQUIREMENTS_REGISTER.csv` | ab3cbd650ba4 | e974ea495056 | KEEP TARGET CLAUSE-LEVEL CROSSWALK AS WORKING DRAFT. Confirm clause wording, category/subclause applicability and references against controlled V7/BoS documents and actual site scope. Not a conformity assessment. |
| 22 | `projects/FSSC22000_V7/IA-01_INTERNAL_AUDIT_CHECKLIST.md` | ef79e22b461d | 16af731a16a5 | KEEP TARGET EXPANDED CHECKLIST TEMPLATE. It retains TEMPLATE / NOT AN EXECUTED AUDIT limits. Confirm normative references before use; no audit result implied. |
| 23 | `projects/FSSC22000_V7/PRP_APPLICABILITY_FRAMEWORK.md` | e3b5ee800ad2 | e9e0eaf6cf6a | KEEP TARGET EXPANDED PRP FRAMEWORK. Common ISO 22002-100:2025 and sector-specific PRP logic is described; applicability remains conditional on verified site activities and controlled standards. |
| 24 | `projects/FSSC22000_V7/README.md` | f5d2767b2de7 | 2f87994c8e4f | KEEP TARGET EXPANSION. Laboratory inventory and HOLD/not-approved boundaries are added. Lab matrix/forms remain planning candidates, not approved site sampling controls. |
| 25 | `projects/FSSC22000_V7/TASK-FSMS-001.md` | 1977a97e14ef | 6ec485c38b6f | KEEP TARGET STRONGER BLOCKED STATUS. Framework existence must not be mistaken for completed site-specific FSMS; site baseline/scope/evidence remain prerequisites. |
| 26 | `projects/FSSC22000_V7/TASK-FSMS-002.md` | 71396bf0862b | 55ec74a72abb | KEEP TARGET BLOCKED STATUS AND SOURCE-CONTROL STEPS. Do not finalize category from user employment context or assumptions; site evidence and remaining portfolio reconciliation still matter. |
| 27 | `projects/FSSC22000_V7/TASK-FSMS-003_SCOPE_AND_SITE_BASELINE.md` | cc9bd16672c2 | 681ef3ba027f | KEEP TARGET BLOCKED STATUS. Both versions require authorized site information; target makes no-inference/privacy controls explicit. |
| 28 | `projects/FSSC22000_V7/TASK-FSMS-004_REQUIREMENTS_AND_PRP_MAPPING.md` | 9b5b1f2a413c | 195f35c737c5 | KEEP TARGET BLOCKED STATUS. Registers are templates/crosswalks; site mapping has not started and needs verified scope/category plus controlled normative sources. |
| 29 | `projects/FSSC22000_V7/TASK-FSMS-005_HACCP_STUDIES.md` | 02d8a475239e | 69a40b38e1a1 | KEEP TARGET BLOCKED STATUS. Preconditions and acceptance criteria remain aligned; site-specific hazard studies cannot be created from generic assumptions. |
| 30 | `projects/FSSC22000_V7/TASK-FSMS-006_FSSC_ADDITIONAL_REQUIREMENTS.md` | 1c246912cad4 | 67c5e70a263a | KEEP TARGET BLOCKED STATUS. Detailed register is a desk crosswalk, not a completed site assessment; applicability/evidence require actual scope/site data. |
| 31 | `projects/FSSC22000_V7/TASK-FSMS-007_INTERNAL_ASSURANCE.md` | 99af89633f72 | 2703702ed513 | KEEP TARGET BLOCKED STATUS. Templates do not constitute an implemented verification/audit programme. Preserve IA/IVV independence boundaries. |
| 32 | `projects/FSSC22000_V7/V7_SOURCE_CONTROL_REGISTER.md` | 408b12717ed4 | a9425021bb9e | KEEP TARGET EXPANSION. Source hierarchy/version-control/timing notes added; validate current Scheme/BoS versions before decisions. Not a substitute for licensed normative texts. |
| 33 | `tasks/DSA-001_FREE_MOBILE_OFFICE_ASSESSMENT.md` | 7be3546e09ae | fa7d20d0f854 | TARGET STATUS STALE: external-review dependency waived for current phase. Resume bounded zero-cost architecture assessment; no paid services, new accounts, permission changes, deploy or merge. |
| 34 | `templates/TASK_CARD.md` | 544e8abaa6fc | d3eaaa289c89 | PRELIMINARY DESK COMPARISON COMPLETE — see governance notes; final cross-file disposition remains pending. |
| 35 | `workflows/SESSION_OPERATING_LOOP.md` | 1e5e4753ac40 | 9664d3cfc251 | PRELIMINARY DESK COMPARISON COMPLETE — see governance notes; final cross-file disposition remains pending. |
| 36 | `workflows/TASK_WORKFLOW.md` | 598d25c80b3c | 9ca015c9f430 | PRELIMINARY DESK COMPARISON COMPLETE — see governance notes; final cross-file disposition remains pending. |

## 3. Required semantic review per path

For each row, record:
1. Actual content comparison and meaningful differences (not merely SHA).
2. Intended canonical behaviour and latest Principal instruction.
3. Whether target changes are valid governance/security/continuity improvements.
4. Whether source contains unique valid content missing from target.
5. Privacy/security risks, especially personal/employer/site-specific material in this public repository.
6. Decision: KEEP TARGET / PORT SAFE SOURCE CONTENT / MERGE MANUALLY / RETAIN BOTH WITH RATIONALE / EXCLUDE.
7. Reviewer, evidence, exact lines/sections, and read-back/test result.

No automated or blind copy operation is authorized by this register.

## 4. Source-only paths

| Path | Preliminary handling |
|---|---|
| `TEST_WRITE_ACCESS.md` | EXCLUDE — temporary write-test artifact; do not migrate. |
| `projects/FSSC22000_V7/FOOD_CHAIN_CATEGORY_ASSESSMENT.md` | HOLD — previously identified personal/site references; inspect and sanitize only if reusable generic content is needed. |
| `projects/FSSC22000_V7/OPS-001_OPERATIONAL_REVIEW.md` | HOLD — previously identified employer/incident details; do not copy to public target. |
| `projects/FSSC22000_V7/PROJECT_BRIEF.md` | HOLD — previously identified personal professional-history/location details; do not copy verbatim. |
| `projects/FSSC22000_V7/PROVISIONAL_PRODUCTION_LINE_LAYOUT_MODEL.md` | HOLD — previously identified employer/site/incident details; do not copy verbatim. |

## 5. Target-only paths

There are **113** target-only tracked paths. These are not automatically migration defects. They include project work, governance additions, skills, assessment records and controls added after the source baseline. They require a separate inventory/quality review, not forced parity with the source.

## 6. Governance gates

- IA-003 remains OPEN. The Principal has waived external human review for the current phase under PD-2026-12-23-01.
- This register is a tree-level inventory plus preliminary desk notes, not independent review or final acceptance. Same-session review must be labelled INTERNAL SELF-REVIEW — NOT INDEPENDENT.
- IA-01-authored review conclusions require independent competent human review.
- No feature expansion, production application changes, merge, deployment, repository visibility change, or permissions change is authorized by this record.
- Zero-cost and public-repository privacy constraints remain mandatory.
