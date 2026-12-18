# Current Product Audit — Full Repository Baseline 02

Date: 2026-12-19
Status: SOURCE AUDIT COMPLETE FOR CURRENT WEB APP / BROWSER REVIEW CONTINUES
Owner: Project Manager + UX Architect + Operations Manager
Target baseline: `main` at `fe674b4c1bb7f9eab30046f5ca58e63ed8cbee89`
Working branch: `rebuild/consulting-app-from-zero`
No changes were made to `main` or the published app.

## 1. Repository inventory

A recursive Git tree inspection of the working branch returned 203 tracked entries (not truncated). Relevant product assets include:
- Main offline app: `docs/consulting/index.html`, `app.css`, `app.js`, `reference-library.js`, `sw.js`, `manifest.webmanifest`.
- Domain library: `docs/consulting/audit-library/` (industry catalog, process checklists, requirement schema, source register, traceability guidance).
- Existing design system: `docs/consulting/design-system/`.
- Installed design/review skill references: `docs/consulting/design-skills/`.
- Main application browser suite: `tests/consulting-smoke.js`.
- Main application CI: `.github/workflows/consulting-quality.yml`.
- Separate experimental prototype: `docs/consulting/prototype/`, with its own test and workflow.
- Redesign governance: `docs/consulting/design-rebuild/` and `docs/consulting/rebuild/`.

## 2. Canonical application versus experimental prototype

The canonical feature baseline is the six-route application in `docs/consulting/index.html`, not the smaller prototype. Its routes are:
1. `home` — home / operational overview.
2. `setup` — create a new audit/review and define organization, location, sector, products, processes, standard, PRP profile, audit type/date and modules.
3. `audit` — perform the audit; section navigation, question status, evidence, clause references, FSSC V7 navigator and filters.
4. `nc` — nonconformity/CAPA register and workflow.
5. `library` — document library, document editor, revisions, preview, print/export.
6. `reports` — report preview/print and data export/import with restore preview and explicit confirmation.

The experimental prototype has different routes (`overview`, `scope`, `inspection`, `capa`, `references`, `documents`) and does not implement all canonical functionality. It is a design exploration only. It must not replace the canonical application or be treated as a complete feature set.

## 3. Main application source baseline (verified by readback)

| Asset | Main branch blob SHA | Size |
|---|---|---:|
| index.html | `ace9590f3e7842f1beefee79238ef902125cb8c1` | 34,068 bytes |
| app.css | `2fb0e1971da9975e254ff0da1eb3be2e24c9a909` | 31,914 bytes |
| app.js | `7b7d2adf79c974042580e6deaa86e61d2a38a17b` | 104,216 bytes |
| sw.js | `c616ca575fb2ddc4e283a5f9303b63e5b67d1666` | 678 bytes |
| tests/consulting-smoke.js | `03a0a9c091575bcc66a438a3fae979a8ff4787ef` | 30,561 bytes |
| design-system/tokens.css | `a5f071330e06b6e813509a944db40e5c6d330162` | 1,011 bytes |

HTML contains 6 page sections and 145 IDs, including shared/global filters, setup fields, audit/reference controls, CAPA fields, document editor, reports and backup/restore controls.

## 4. Data and persistence

Observed in `app.js`:
- Primary localStorage key: `fsco_offline_v1`.
- Save timestamp key: `fsco_saved_at_v1`.
- Backup timestamp key: `fsco_backup_at_v1`.
- Global filter preferences key: `fsco_global_filters_v1`.
- Main data object is normalized through `normalizeDB()`; primary arrays include `audits`, `ncs`, and `docs`.
- Audit records contain organization/site context, products/processes, selected references, sections and questions; questions include statuses, clause/reference fields and evidence.
- NC records retain links to audit/question, grade, description, correction, root cause, action, owner, due date, implementation/effectiveness evidence, verifier and history.
- Document records support editable content, revision metadata and status fields.
- JSON backup exports the local database. Restore validates shape/size, presents a preview, and only replaces current data after explicit confirmation.
- Service worker shell cache supports offline operation after the app has been loaded online.

Preservation requirement: do not rename or change the localStorage keys, object schema, normalization, import/export format, IDs or service-worker paths without a backward-compatible migration and tests. Do not reset or overwrite any user's local data.

## 5. Existing features and integrations

Verified in source and current tests:
- Arabic RTL static web app; no runtime backend or authentication.
- Searchable grouped product/process pickers and FSSC V7 PRP profile mapping.
- Audit sections and questions, assessment statuses, evidence and manual clause mapping.
- FSSC V7 clause navigator and source/reference metadata; provisional reference states remain unverified.
- Global filters for search, industry, section, product, process, status and date range; filters can be saved/reset/shared as filter criteria without sharing site records.
- CAPA guidance suggestions and form fields for correction, root cause, action, owner, due date, implementation evidence, effectiveness and verifier; test suite validates closure gates.
- Document editor with revision behavior, preview, print and TXT export; starter library templates remain drafts, not complete approved SOPs.
- Reports, print, JSON backup and restore review.
- Offline service worker shell.

Not implemented: hosted database, server API, secure file evidence storage, cloud sync, real authentication, multi-user/tenant authorization, identity-backed independent approval, or a verified secure audit log.

## 6. Existing design system and skills

The repository already includes development-time design guidance, not runtime dependencies:
- Frontend Design, UI/UX Pro Max, Design Taste, Typography, Dashboard, Motion, Anti-slop and Impeccable.
- Existing design-system master, semantic tokens and quality gates.
- Existing design-rebuild critique, v2 decision, team operating model, memory ledger and visual QA report.

These are to be used and reconciled, not duplicated. The latest canonical main app styling is Operations Studio v2: light work surfaces, deep blue primary actions, orange focus/attention, semantic status colors, Arabic RTL and restrained task-first UI. The older dark prototype theme is not the canonical style baseline.

## 7. Browser evidence

Main branch commit: `fe674b4c1bb7f9eab30046f5ca58e63ed8cbee89`.
GitHub Actions workflow run #293 (`50260734969`) completed successfully. Its job summary reports:
- Playwright/Chromium browser smoke suite passed.
- Screenshot upload passed.
- Source integrity/offline shell checks passed.
- JavaScript syntax check passed.

The main smoke suite exercises setup validation, searchable pickers, FSSC category-to-PRP mapping, audit filters, reference mapping states, CAPA guidance and closure gates, document editor/revision, backup/restore, legacy backup normalization, local persistence, service-worker/offline reload and responsive overflow at 320, 360, 390, 768 and 1024 px.

This is stronger evidence than the separate prototype's current failed run. It is still not a physical-device test, full screen-reader audit, complete WCAG conformance audit, or proof that the public Pages URL serves the same tested commit.

## 8. Key design risks

1. Two concurrent UI surfaces have different page IDs and feature sets. The canonical app must remain the feature baseline.
2. The experimental prototype currently has failing browser tests and must remain isolated.
3. The main app has complex, high-risk standards and CAPA workflows; visual changes must not alter domain logic.
4. Clause mappings are not uniformly verified; reference provenance and status must remain explicit.
5. LocalStorage is browser/device-specific and not a secure shared evidence repository.
6. The current v2 visual system and Atlas concept must be reconciled without introducing a second conflicting palette.
7. Existing design docs contain older conflicting directions; the Board must identify one current design source of truth.

## 9. Board recommendation

Use the main application's six-route feature set and local data contract as the canonical preservation baseline. Apply the approved light Operations Studio v2 visual system as the base, with FOOD SAFETY ATLAS as an optional product identity/interaction layer only where it improves navigation and task comprehension. Do not port the incomplete prototype over the main app. First synchronize canonical CSS/tokens/test coverage onto the isolated rebuild branch, then implement one bounded screen at a time and rerun the main application suite.
