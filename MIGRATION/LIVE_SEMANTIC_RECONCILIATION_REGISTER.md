# Live Source–Target Semantic Reconciliation Register

**Record:** MIG-SEM-001  
**Generated:** 2026-12-23 — refreshed after governance and dashboard updates  
**Canonical target:** `Abdelrazek1998/Ai-office` branch `office/km-training-continuity`  
**Reference source:** `Abdelrazek1998/Office-ai` branch `main`  
**Method:** GitHub recursive Git tree API; compare tracked blob paths and blob SHA values. This detects byte-level equality/difference, not semantic correctness.  
**Target tree commit at snapshot:** `8d548f9c6a58dcce2031442135c3c9d898ef459c`  
**Source tree commit:** `a6f43c20ec4005e3c44598540a683d287fd3690a`  
**Status:** INVENTORY VERIFIED; 13/34 paths have preliminary desk comparison notes; 21/34 remain pending. Principal waived external human review for the current phase; internal review is not independent.

## 1. Current snapshot

| Measure | Live result |
|---|---:|
| Target tracked files | 178 |
| Source tracked files | 65 |
| Shared paths | 60 |
| Shared paths with identical blob SHA | 26 |
| Shared paths with differing blob SHA | 34 |
| Source-only paths | 5 |
| Target-only paths | 118 |

**Snapshot note:** The tree commit above is the exact target snapshot before this register refresh. The register's own update creates a new commit after the snapshot. Refresh after any subsequent change. SHA differences identify files for content comparison, not defects or migration instructions.

## 2. Changed common paths

| # | Path | Target blob SHA (12) | Source blob SHA (12) | Disposition |
|---:|---|---|---|---|
| 1 | `AGENTS.md` | 5754f4c07b5f | cca355421582 | PRELIMINARY DESK COMPARISON COMPLETE — see MIG-SEM-001_GOVERNANCE_NOTES.md; independent/final disposition pending |
| 2 | `INTEGRATION/UPSTREAM_SKILLS_REGISTER.md` | 85dce1c0efa1 | 5fc51c3dd116 | PENDING — inspect meaning, authority, privacy and intended divergence |
| 3 | `OFFICE_CHARTER.md` | 1cf20bdc2720 | f35c26c674b1 | PRELIMINARY COMPARE EXISTS; subsequent Principal-authorized delta added 2026-12-23; internal recheck required; no independent review |
| 4 | `README.md` | d6b5847b0106 | 29e91c433891 | PRELIMINARY DESK COMPARISON COMPLETE — see MIG-SEM-001_GOVERNANCE_NOTES.md; independent/final disposition pending |
| 5 | `docs/README.md` | 862e4dc5b044 | fbc767353f49 | PENDING — inspect meaning, authority, privacy and intended divergence |
| 6 | `docs/app.js` | 68439c9e7183 | f06e9b4b8ed6 | PRELIMINARY COMPARE EXISTS; subsequent Principal-authorized delta added 2026-12-23; internal recheck required; no independent review |
| 7 | `docs/index.html` | 7d2a1bee24d1 | 640a137da504 | PRELIMINARY COMPARE EXISTS; subsequent Principal-authorized delta added 2026-12-23; internal recheck required; no independent review |
| 8 | `docs/styles.css` | 428bedc41aa6 | 04752cd64ca9 | PRELIMINARY COMPARE EXISTS; subsequent Principal-authorized delta added 2026-12-23; internal recheck required; no independent review |
| 9 | `employees/CAREER_ADVISOR.md` | e5060b46a371 | a1fff248fe10 | PENDING — inspect meaning, authority, privacy and intended divergence |
| 10 | `employees/EXECUTIVE_SECRETARY.md` | aec69d01e92d | d942c7bf2466 | PRELIMINARY COMPARE EXISTS; subsequent Principal-authorized delta added 2026-12-23; internal recheck required; no independent review |
| 11 | `employees/GENERAL_MANAGER.md` | a4d836fe811e | cb46bf105c73 | PRELIMINARY DESK COMPARISON COMPLETE — see MIG-SEM-001_GOVERNANCE_NOTES.md; independent/final disposition pending |
| 12 | `employees/HR_MANAGER.md` | ab24635bcca9 | 9f51d28dc250 | PRELIMINARY DESK COMPARISON COMPLETE — see MIG-SEM-001_GOVERNANCE_NOTES.md; independent/final disposition pending |
| 13 | `employees/KNOWLEDGE_MANAGER.md` | 2442764f5401 | b5b3694c2822 | PRELIMINARY DESK COMPARISON COMPLETE — see MIG-SEM-001_GOVERNANCE_NOTES.md; independent/final disposition pending |
| 14 | `employees/ROSTER.md` | 311ad119a364 | e8b7b93a2213 | PRELIMINARY DESK COMPARISON COMPLETE — see MIG-SEM-001_GOVERNANCE_NOTES.md; independent/final disposition pending |
| 15 | `knowledge/KNOWLEDGE_POLICY.md` | 5a9e8d23d14a | 3aee0661249c | PRELIMINARY DESK COMPARISON COMPLETE — see MIG-SEM-001_GOVERNANCE_NOTES.md; independent/final disposition pending |
| 16 | `knowledge/PRINCIPAL_WORKING_PROFILE.md` | 929f92041695 | 54e9c472cbbf | PENDING — inspect meaning, authority, privacy and intended divergence |
| 17 | `office/OPERATING_BOARD.md` | d2e9e4e2e837 | db5a951f9199 | PRELIMINARY COMPARE EXISTS; subsequent Principal-authorized delta added 2026-12-23; internal recheck required; no independent review |
| 18 | `projects/FSSC22000_V7/DOCUMENT_REGISTER.csv` | a323bd818652 | dd84404545d7 | PENDING — inspect meaning, authority, privacy and intended divergence |
| 19 | `projects/FSSC22000_V7/FSSC_ADDITIONAL_REQUIREMENTS_REGISTER.csv` | ab3cbd650ba4 | e974ea495056 | PENDING — inspect meaning, authority, privacy and intended divergence |
| 20 | `projects/FSSC22000_V7/IA-01_INTERNAL_AUDIT_CHECKLIST.md` | ef79e22b461d | 16af731a16a5 | PENDING — inspect meaning, authority, privacy and intended divergence |
| 21 | `projects/FSSC22000_V7/PRP_APPLICABILITY_FRAMEWORK.md` | e3b5ee800ad2 | e9e0eaf6cf6a | PENDING — inspect meaning, authority, privacy and intended divergence |
| 22 | `projects/FSSC22000_V7/README.md` | f5d2767b2de7 | 2f87994c8e4f | PENDING — inspect meaning, authority, privacy and intended divergence |
| 23 | `projects/FSSC22000_V7/TASK-FSMS-001.md` | 1977a97e14ef | 6ec485c38b6f | PENDING — inspect meaning, authority, privacy and intended divergence |
| 24 | `projects/FSSC22000_V7/TASK-FSMS-002.md` | 71396bf0862b | 55ec74a72abb | PENDING — inspect meaning, authority, privacy and intended divergence |
| 25 | `projects/FSSC22000_V7/TASK-FSMS-003_SCOPE_AND_SITE_BASELINE.md` | cc9bd16672c2 | 681ef3ba027f | PENDING — inspect meaning, authority, privacy and intended divergence |
| 26 | `projects/FSSC22000_V7/TASK-FSMS-004_REQUIREMENTS_AND_PRP_MAPPING.md` | 9b5b1f2a413c | 195f35c737c5 | PENDING — inspect meaning, authority, privacy and intended divergence |
| 27 | `projects/FSSC22000_V7/TASK-FSMS-005_HACCP_STUDIES.md` | 02d8a475239e | 69a40b38e1a1 | PENDING — inspect meaning, authority, privacy and intended divergence |
| 28 | `projects/FSSC22000_V7/TASK-FSMS-006_FSSC_ADDITIONAL_REQUIREMENTS.md` | 1c246912cad4 | 67c5e70a263a | PENDING — inspect meaning, authority, privacy and intended divergence |
| 29 | `projects/FSSC22000_V7/TASK-FSMS-007_INTERNAL_ASSURANCE.md` | 99af89633f72 | 2703702ed513 | PENDING — inspect meaning, authority, privacy and intended divergence |
| 30 | `projects/FSSC22000_V7/V7_SOURCE_CONTROL_REGISTER.md` | 408b12717ed4 | a9425021bb9e | PENDING — inspect meaning, authority, privacy and intended divergence |
| 31 | `tasks/DSA-001_FREE_MOBILE_OFFICE_ASSESSMENT.md` | e605d18a344f | fa7d20d0f854 | PENDING — inspect meaning, authority, privacy and intended divergence |
| 32 | `templates/TASK_CARD.md` | 544e8abaa6fc | d3eaaa289c89 | PRELIMINARY DESK COMPARISON COMPLETE — see MIG-SEM-001_GOVERNANCE_NOTES.md; independent/final disposition pending |
| 33 | `workflows/SESSION_OPERATING_LOOP.md` | 1e5e4753ac40 | 9664d3cfc251 | PRELIMINARY DESK COMPARISON COMPLETE — see MIG-SEM-001_GOVERNANCE_NOTES.md; independent/final disposition pending |
| 34 | `workflows/TASK_WORKFLOW.md` | de3238bc8acd | 9ca015c9f430 | PRELIMINARY DESK COMPARISON COMPLETE — see MIG-SEM-001_GOVERNANCE_NOTES.md; independent/final disposition pending |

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
