# Phase 1 — Step 01: Repository Inventory

**Project:** FSA-REBUILD-2026-01  
**Branch inspected:** `rebuild/consulting-app-from-zero`  
**Branch head at inspection:** `e4d008fd3298bc63a21ed4ba1ff414ee16d95d58`  
**Inventory method:** GitHub branch metadata + recursive Git tree + selected source-file inspection  
**Status:** Complete as a source inventory; runtime behavior not yet re-executed in this step.

## 1. Repository baseline

- Recursive tree returned **166 entries**; GitHub reported `truncated=false`.
- The rebuild branch exists and points to the commit above.
- Current work remains isolated on the rebuild branch; this step did not modify the published branch.
- Consulting application is a static Arabic-first HTML/CSS/JavaScript application under `docs/consulting/`.
- The application entry page is `docs/consulting/index.html`.
- Main application logic is `docs/consulting/app.js` (138,524 bytes in the tree; fetched text 104,216 characters).
- Main stylesheet is `docs/consulting/app.css` (18,540 bytes).
- Visual tokens are in `docs/consulting/design-system/tokens.css`.
- Domain reference data includes `reference-library.js` and `audit-library/`.
- Offline shell includes `manifest.webmanifest` and `sw.js`.
- Existing browser smoke test: `tests/consulting-smoke.js` (31,565 bytes).
- CI workflow: `.github/workflows/consulting-quality.yml`.

## 2. Existing application capabilities identified from source and project README

The README describes the current MVP as providing:
- Food-chain activity selection and high-level reference selection.
- Selectable audit modules and checklist states (compliant, nonconformity, not applicable, not assessed).
- Separate coverage/progress calculation.
- Nonconformity register with grading, evidence, correction, root cause, corrective action, owner, due date and status.
- FSSC certification-body timeline display separated from internal audit deadlines.
- Starter document catalogue.
- LocalStorage persistence, JSON backup/restore, print report and service-worker shell caching.

The application source also contains a shared filter workspace with search and filters for industry, section, product, process, status and date range, plus reset/save/share-filter actions. These are identified source capabilities, not yet accepted as correctly functioning.

## 3. Existing limitations explicitly documented by the project

The consulting README states:
- No cloud sync, account system, backend, AI-generated judgments or multi-user access control.
- LocalStorage is browser/device-specific; backups must be exported by the user.
- Checklist prompts are generic starter prompts, not the full standard text or a complete certification checklist.
- Professional deployment requires licensed clause references and reviewed content.
- NC grading remains a human decision.
- The score is an internal progress indicator, not a certification pass/fail threshold.

The existing design critique records source-level risks including:
- Document library is not yet a true controlled-document workflow.
- Product/process selection is difficult on touch screens.
- Clause traceability is manual and not sufficiently guarded by verified source data.
- CAPA closure is not adequately gated by evidence and independent effectiveness verification.
- LocalStorage-only persistence creates data-loss and continuity risks.
- Setup and field validation need improvement.
These were previously identified by source inspection; they are not represented here as newly reproduced browser defects.

## 4. Supporting governance, knowledge and quality assets found

- `employees/`: roster and role descriptions for office governance, operations, technical architecture, food safety, validation, audit, research, knowledge and support.
- `office/`: operating board, activity/handoff ledger, escalation policy and mandatory zero-cost policy.
- `workflows/`: task workflow, session operating loop and knowledge/memory handoff protocol.
- `docs/consulting/design-skills/`: design skill references and supporting licenses for some skills.
- `docs/consulting/design-rebuild/`: prior design critique, design brief, operating model, product memory and visual QA records.
- `MIGRATION/REPOSITORY_RECONCILIATION.md`: repository reconciliation record.
- `.github/workflows/consulting-quality.yml`: source checks and Playwright browser smoke-test workflow.

## 5. Initial risk flags for specialist review

| ID | Risk | Why it matters | Assigned review |
|---|---|---|---|
| INV-R01 | Large monolithic app.js | UI and domain logic may be coupled; avoid blind reuse | DSA-01 |
| INV-R02 | LocalStorage is the only documented persistence | Data portability, recovery and multi-device expectations must be explicit | DSA-01 / IVV-01 |
| INV-R03 | Clause mappings have unverified states | Must prevent unsupported standard references in reports | FS-01 / RA-01 |
| INV-R04 | Existing CAPA and document workflows have known gaps | Reuse only after lifecycle and evidence-gate audit | OP-01 / FS-01 |
| INV-R05 | CI installs Playwright and Chromium | Verify repository Actions allowance and ensure no billing exposure before relying on CI | IA-01 |
| INV-R06 | Design skill references have mixed license metadata | Review each skill's source/license before reuse or redistribution | HR-01 / RA-01 |
| INV-R07 | Current application is static and has no backend | Do not imply account security, cloud sync or team collaboration | DSA-01 |

## 6. Files requiring deeper inspection in Step 02

- `docs/consulting/app.js`: split into domain logic, UI rendering, storage, filters, report generation and event handlers.
- `docs/consulting/index.html`: page sections, IDs, form controls and accessibility semantics.
- `docs/consulting/reference-library.js` and `audit-library/*.json`: schema quality, provenance and clause verification status.
- `tests/consulting-smoke.js`: covered workflows, assertions, fixtures and missing cases.
- `docs/consulting/sw.js` and `manifest.webmanifest`: cache invalidation and offline safety.
- Existing skills and licenses: applicability, origin, permissions and maintainability.

## 7. Step 01 acceptance

- [x] Branch and commit identified.
- [x] Full recursive tree retrieved without truncation.
- [x] Main app entry points and quality assets identified.
- [x] Existing capabilities distinguished from documented limitations.
- [x] Initial risks assigned for specialist review.
- [ ] Runtime/browser test execution: deferred to dedicated validation tasks; not claimed as passed.

**Step 01 result:** Accepted as repository/source inventory. Step 02 may begin: classify reusable modules, replaceable interface files, and excluded or restricted assets. No product functionality is declared validated by this inventory.
