# Phase 2 Progress Report 01

**Date:** 2026-12-19  
**Current branch:** `rebuild/consulting-app-from-zero`  
**Current source review:** `PROTOTYPE_SOURCE_REVIEW_01.md`  
**Executive owner:** GM-01  
**Oversight:** PCH-01  
**Overall status:** IN PROGRESS — no production acceptance or release.

## 1. Work completed and verified as repository changes

| Work item | Result | Evidence |
|---|---|---|
| Board authority delegation | Recorded | Board Resolution BR-001, DEC-014 and Operating Board |
| Phase 2 execution controls | Recorded | PHASE2_EXECUTION_DIRECTIVE_01.md |
| Design prototype source | Created | prototype/index.html, studio.css, studio.js |
| Responsive dark RTL shell | Implemented in source | prototype source |
| Overview/process concept | Implemented in source | Interactive isometric SVG scene |
| Cascading scope selectors | Implemented in source | Industry → facility → product → process |
| Inspection list/search/filters | Implemented in source | Search, status and domain filters |
| Inspection evidence/result state | Implemented in source | Detail panel and local state |
| CAPA staged form | Implemented in source | Containment, cause, action, evidence, effectiveness, reviewer |
| Local save and JSON export | Implemented in source | LocalStorage and backup export |
| Alternative process list | Implemented in source | Keyboard/touch-capable list controls |
| Source-level quality review | Completed | JavaScript parse pass; 42 unique HTML IDs; CSS brace balance |
| Browser/device verification | Not performed | Open blocker |
| Genuine Three.js scene | Not implemented | Open work package |
| Verified standards references | Not implemented | Open work package |
| Production persistence/security | Not implemented | Open work package |

## 2. Phase 2 work-package status

| Step / package | Status | Board assessment |
|---|---|---|
| 11 — Design system and visual experience | PARTIAL | Design direction plus first prototype source; real browser critique and genuine 3D remain |
| 12 — Navigation and application shell | PARTIAL | Responsive shell and nav source exist; browser/device behavior not verified |
| 13 — Mobile/desktop UX flows | PARTIAL | Representative flows coded; usability test evidence missing |
| 14 — Dependent filter engine | SOURCE IMPLEMENTED / UNVERIFIED | Cascading selectors and inspection filters exist; systematic test execution pending |
| 15 — Data layer and domain entities | NOT STARTED FOR PRODUCTION | Prototype state is temporary local demo state |
| 16 — Establishment and audit setup | PROTOTYPE ONLY | Demo scope setup exists; validation and persistence not accepted |
| 17 — Requirement/reference engine | NOT STARTED | Sample references deliberately unverified |
| 18 — Inspection and evidence capture | PROTOTYPE ONLY | Basic client-side interaction; no durable evidence attachments or audit trail |
| 19 — NC/CAPA lifecycle | PROTOTYPE ONLY | Client-side gate demonstration; identity and independent approval are not enforced |
| 20 — Document library and reports | NOT STARTED | Placeholder only |

## 3. What must happen next

### Priority A — independent browser verification
IVV-01 must run the existing prototype in an actual browser and produce screenshots and reproducible results. Do not infer browser success from static parsing.

### Priority B — fix all interaction defects
DSA-01 corrects issues found by IVV-01. Each correction must be committed and retested independently.

### Priority C — genuine 3D proof-of-value
Build a local, bundled Three.js proof with meaningful process-zone selection, lazy loading, mobile fallback and an equivalent 2D interface. Do not load it from a CDN or label the current SVG as 3D.

### Priority D — architecture and data model
Complete a reproducible local React/TypeScript/Vite build, dependency/license inventory, strict typed domain model, IndexedDB evaluation, migration and backup/restore tests. No paid services.

### Priority E — source integrity
FS-01/RA-01 independently verify a small representative sample of standards references before any catalog is promoted.

## 4. Current decision

**GM-01 recommendation: CONTINUE WITH CORRECTIONS.**  
**IVV-01 status: PARTIAL PASS on static source checks; browser acceptance BLOCKED.**  
**IA-01 status: no paid service or external account integration introduced in this prototype.**  
**PCH-01 oversight: maintain isolated branch and do not claim production readiness.**

The Board does not mark Phase 2 step 11 or the prototype as complete. The next progress update must contain browser evidence or explicitly state why the browser test remains blocked.


## 5. Progress Report 02 — design leadership, data architecture and browser gate

**New governance and architecture records**
- PDD-01 Product Design Director mandate created. Design direction now has one accountable owner and a mandatory critique/revision/independent-review cycle.
- Data architecture direction created. IndexedDB/local-first is the proposed first persistence layer; hosted database/auth/object storage is deferred under the strict zero-cost policy.
- The data model identifies workspace, organization/facility, product, process/line, audit/scope, standard edition, requirement, applicability, inspection, evidence, finding, CAPA, effectiveness check, document/revision, approval, role and audit-event entities.
- The dashboard contract requires metrics to come from defined domain queries with denominator, scope, time window, source and empty state.

**Browser test infrastructure added**
- `tests/consulting-prototype-smoke.js` covers cascading scope selectors, search/group/status filters, evidence requirement for nonconformity, CAPA completion gate, LocalStorage persistence, JSON backup, keyboard focus, reduced motion, 2D/list fallback and narrow viewport overflow.
- `.github/workflows/consulting-prototype-quality.yml` is scoped to the isolated rebuild branch and prototype paths. It uses a standard runner, installs Playwright ephemerally, and does not upload artifacts.
- JavaScript syntax and browser assertions have NOT yet been executed by this session. GitHub returned no workflow runs for the new workflow/test commits at the time checked. Do not mark browser tests PASS.

**New blockers / factual findings**
- Root `package.json` is absent at the inspected branch reference; React/TypeScript/Vite application and dependency lockfile have not been created.
- Current prototype remains plain HTML/CSS/JS and LocalStorage; IndexedDB is not implemented.
- No genuine Three.js scene exists; current process graphic is SVG.
- CAPA reviewer is currently a typed text field; this is not identity authentication or proof of reviewer independence.
- The existing older quality workflow targets the currently existing app paths, not the new prototype. The new workflow has been added for the rebuild branch, but execution result is pending.
- No production database, server API, auth, cloud synchronization, secure evidence upload or multi-user permission layer exists.

**Current status:** CONTINUE WITH CORRECTIONS. PDD-01 design acceptance, browser verification, React/Vite migration, IndexedDB implementation, Three.js proof, verified standards catalogue, production workflows, security review and release approval remain OPEN. No deployment is claimed.


## 6. PDD-01 critique and Board review update

- PDD-01 completed source-level design critique `PDD_DESIGN_CRITIQUE_01.md`: **REVISE** current visual direction; it is a useful interaction sketch but not yet iconic or complete.
- New product direction: **FOOD SAFETY ATLAS — The Operational Control Room**, composed of Context Spine, Process Atlas and Action Rail. This is approved for exploration only, not screen acceptance.
- Specific directives issued for dashboard, button/control system, scope builder, inspection cockpit, CAPA workspace, local icon system and 2D/3D process map.
- Board review recorded in `BOARD_REVIEW_PDD_DATA_01.md`: design direction accepted for exploration; local-first IndexedDB direction accepted; current prototype not accepted; browser acceptance blocked; release not authorized.
- New browser tests and isolated-branch workflow are committed, but no actual workflow run has been observed. Browser PASS remains unclaimed.

## 7. Current project state after Board review

| Area | Status | Evidence / blocker |
|---|---|---|
| Product design leadership | ESTABLISHED | PDD-01 mandate and Board review |
| Iconic design direction | APPROVED FOR EXPLORATION | PDD-CR-001; rendered critique round 2 pending |
| Design implementation | NOT STARTED | Existing prototype remains unchanged; redesign work orders open |
| Data architecture | DIRECTION APPROVED | Local-first IndexedDB ADR; implementation pending |
| Production database | NOT IMPLEMENTED | Current prototype uses LocalStorage |
| React / TypeScript / Vite | NOT STARTED | No root package.json or lockfile at inspected branch reference |
| Browser test suite | CREATED / NOT EXECUTED | Playwright script and workflow committed; no run observed |
| Three.js | NOT IMPLEMENTED | Current process visual remains SVG |
| Standards verification | OPEN | Current sample references are not verified |
| Release | NOT AUTHORIZED | All production and independent acceptance gates remain open |

The next engineering increment must implement the new direction rather than merely add more features to the existing visual sketch. Do not publish until all Board release gates pass.


## 8. Browser verification — actual first run

- GitHub Actions workflow `Consulting Rebuild Prototype Quality`, run #1 (`50403580968`), executed on a GitHub-hosted runner.
- JavaScript syntax validation: PASS.
- Playwright and Chromium installation: PASS.
- Browser test: FAIL at the first mobile sidebar click because the test did not open the off-canvas mobile menu.
- Board decision BRD-06 classifies this as a test-harness defect based on the observed trace; the product assertion was not weakened.
- Corrective test commit: `d588ef051bffd42ee0f6a310df081969573c54d5`; rerun #2 (`50404226193`) was queued when this report was updated.
- Browser acceptance remains BLOCKED until rerun #2 (and any subsequent failures) are inspected and the complete suite passes.


## 9. Runtime and Atlas integration findings

- Actual browser run `50404796749` executed on Chromium after the query helper correction.
- Runtime initialization defect identified and fixed: several collection loops incorrectly used the single-element query helper. This had prevented all remaining listeners from binding.
- The browser suite then progressed through mobile navigation, cascading scope, filters, nonconformity evidence gate, CAPA gate, local persistence and JSON backup. It failed at the accessible process-list fallback because the new Atlas CSS hid the button with its containing legend.
- Board decision BRD-07: keep the fallback control and correct the Atlas footer CSS. Browser acceptance remains blocked until the full suite passes.


## 10. Atlas dashboard — first implementation pass

PDD-01's direction is now implemented in prototype source (not yet visually accepted):
- Rebranded the prototype header as FOOD SAFETY ATLAS with an original compass-like SVG mark.
- Replaced the generic hero/KPI-first composition with a visible workspace context spine, Process Atlas panel, and Action Rail.
- Preserved existing metric IDs and domain workflow entry points so tests and existing interactions remain connected.
- Added locally authored SVG navigation icons and accessible mobile navigation state.
- Rebalanced desktop/tablet/mobile layout and kept the alternative process list reachable.

**Important limitation:** the process illustration is still an SVG schematic, not a genuine Three.js scene or verified site layout. Dashboard context is demo fixture data. No visual review on real devices has been completed. PDD-01 round 2 visual acceptance remains OPEN.

## 11. Browser quality status update

- Run #13 (`50404796749`) confirmed the earlier JavaScript collection-selector defect was fixed and progressed through mobile navigation, cascading scope, filters, evidence gate, CAPA gate, persistence and backup. It then failed because the new Atlas CSS hid the accessible process-list button.
- BRD-08 directed the CSS correction; commit `53e4e1ce7472b40891166ea7a83e22436b7d7f54` preserves the control.
- Run #14 (`50404991610`) was queued/in progress when this report was updated. Browser acceptance remains BLOCKED until a complete successful run.


## 12. Mobile drawer close defect

Run #14 (`50404991610`) progressed through the process-list fallback and failed when closing the mobile drawer: the dimming overlay and right-side drawer intercepted clicks on the toggle. Board decision BRD-09 classifies this as a genuine responsive interaction defect. The toggle is being repositioned to the left side of the mobile header and layered above the overlay; test assertions remain unchanged. Browser acceptance remains blocked pending rerun.


## 13. Integrated Design Team workstream — 2026-12-19

### Work completed on isolated rebuild branch
- Added `CTRL_UX_METHOD_ADAPTATION_01.md`: a transparent adaptation of publicly documented CTRL UX principles. It explicitly states that the public site does not publish a formal named step-by-step proprietary "CTRL-UX" method.
- Added `UX_RESEARCH_PERSONAS_JOURNEYS_01.md`: six target-role hypotheses and three critical journeys. No human interviews, analytics or customer findings are fabricated; these remain hypotheses.
- Added `INFORMATION_ARCHITECTURE_USER_FLOWS_01.md`: six-page navigation model and scope, inspection, CAPA, reference and document flows.
- Added `WIREFRAMES_ALL_SCREENS_01.md`: desktop/mobile structural wireframes for all six current routes and shared states.
- Added `DESIGN_SYSTEM_ATLAS_01.md`: identity, color/spacing/motion/type tokens, components, states, iconography and accessibility requirements.
- Added `DESIGN_TEAM_ACTIVATION_01.md`: the nine virtual design roles, ownership, sequential review gates and decisions.
- Updated CSS with semantic spacing/focus/motion tokens and mobile drawer toggle placement above the backdrop.
- Improved backup export by retaining the Blob URL long enough for the browser to start the download; strengthened Playwright to parse and validate the downloaded JSON payload.

### Sequential reviewer decisions
- UXR-01: ACCEPT WITH LIMITATIONS — evidence boundary and research gaps are explicit.
- UXA-01: ACCEPT WITH REVISION — IA/flows complete as a proposed baseline; real-user validation still required.
- SPD-01: ACCEPT STRUCTURAL WIREFRAMES — all six current screens are represented.
- DD-01: ACCEPT DESIGN DIRECTION / NO FINAL VISUAL SIGN-OFF — Atlas direction is approved for implementation iterations.
- OP-01: ACCEPT WITH CONDITIONS — preserve current workflows and accurately label local-only / under-construction capabilities.
- IXD-01: REVISE — mobile drawer and download interactions required fixes; browser retest pending.
- DSE-01: PARTIAL PASS — design tokens added; component adoption is incomplete.
- A11Y-01: HOLD — no complete manual keyboard, screen-reader or contrast verification.
- QAD-01: HOLD — browser suite not yet passing.

### Latest actual browser result
- Run #16, ID `50405513469`: JavaScript syntax check passed; Playwright browser suite failed at backup export because the expected download event did not occur within 30 seconds.
- Diagnosis: backup exporter revoked the Blob object URL immediately after clicking the temporary anchor. Corrected by attaching the anchor, triggering download, removing the anchor, and deferring URL revocation. The browser test now parses the downloaded JSON and checks schema/data shape.
- Follow-up CI run for the backup correction has not yet been observed in the GitHub Actions results available at report time. Do not mark this test fixed or passed until a new run completes successfully.

### Current status
- Design discovery / IA / wireframe documentation: SUBMITTED FOR BOARD REVIEW.
- Visual system: DIRECTION APPROVED; implementation PARTIAL.
- Playwright: FAIL (latest observed run); retest pending.
- Accessibility: BLOCKED / not yet independently passed.
- Production database, multi-user access, secure evidence storage, document control and cloud sync: NOT IMPLEMENTED.
- Release / publication: NOT AUTHORIZED.


## 14. Full application audit and canonical v2 sync

- Recursive tree audit: 203 tracked entries; not truncated.
- Canonical app identified as six routes: home, setup, audit, nc, library, reports. It includes the full audit setup, requirement assessment, FSSC clause navigator, CAPA, document editor/revision/preview, reports, JSON backup/restore and offline service worker.
- Prototype is a separate experimental surface with different route IDs and missing canonical features; it must not replace the canonical app.
- Canonical local data contract: fsco_offline_v1, fsco_saved_at_v1, fsco_backup_at_v1, fsco_global_filters_v1; data arrays include audits, ncs and docs. Existing normalizer, backup/restore, filters and offline shell must be preserved.
- Canonical app JS, HTML, service worker, main smoke test and main quality workflow on the rebuild branch were already byte-identical to main. The CSS and design tokens were stale.
- Synchronized the exact main-branch Operations Studio v2 light stylesheet and semantic tokens onto the isolated rebuild branch:
  - app.css source blob: 2fb0e1971da9975e254ff0da1eb3be2e24c9a909
  - tokens.css source blob: a5f071330e06b6e813509a944db40e5c6d330162
- Main branch canonical quality run #293 (ID 50260734969) passed Playwright, screenshots, source integrity and offline-shell checks.
- Rebuild branch canonical quality run #297 (ID 50406273399) was running after sync; inspect before acceptance.
- Prototype browser run #20 (ID 50406336165) is separately retesting the backup anchor-lifetime correction. Its result does not replace canonical app acceptance.

### UX artifacts corrected
- IA v02 now maps canonical home/setup/audit/nc/library/reports routes and workflows.
- Wireframes v02 now cover all six canonical screens, global filters, responsive shell and restore preview.
- UX journeys v02 now use canonical tasks.
- Design system v02 reconciles Atlas identity with the canonical light Operations Studio v2 visual language.
- CTRL-UX-aligned method now explicitly integrates the repository's installed design skills and clarifies that CTRL UX's public site does not publish a formal named proprietary step-by-step method.

### Current gate
- Full repository source audit: COMPLETE for current app and relevant project design assets.
- IA / user journeys / wireframes: SUBMITTED for board review; human research validation remains outstanding.
- Design system: direction approved; component implementation and visual review iterations remain.
- Canonical browser test on rebuild branch: PENDING run #297.
- Prototype browser test: PENDING run #20.
- Accessibility: no complete independent manual screen-reader/contrast review yet.
- No merge, deployment or release authorization.


## 15. Iteration 02 — browser evidence and responsive coverage

- Fixed prototype mobile navigation overlap: the menu toggle previously covered the header backup button. The button was moved to a clear hit area; Playwright verified the actual SVG hit target resolves to the backup button.
- Prototype browser run #23, ID 50407400057: PASS. Scope cascade, filters, evidence gate, CAPA gate, local persistence, backup download, keyboard focus, reduced motion, list fallback and responsive checks passed.
- Canonical app test coverage expanded to directly exercise:
  - Desktop filter collapse/expand.
  - Global filter sharing without including site records.
  - Select-all modules and restoration of prior selection.
  - NC edit cancellation.
  - Document print, TXT export and editor close.
  - Report print and header backup button.
  - All six canonical routes at 320, 360, 390, 768 and 1024 CSS-pixel widths; mobile screenshots at 390px.
- Canonical run #308 (ID 50407429962) was still running at the time of this update. Do not claim the expanded test suite passes until its final result is inspected.
- Home hierarchy iteration 02 moved the specialist-role disclosures below metrics, insight panels and recent audit queue; no content was removed.


## 16. Accessibility review and latest iteration

- Initial axe-core scan #9 found 11 violation groups across six routes/two viewport sizes. Investigation established that the scanner evaluated route-reveal animations before they settled, producing transient blended foreground colors.
- Scanner now emulates reduced motion and waits for route transitions to settle.
- Toolchain verification run #11 (ID 50408201065) passed: axe-core reported zero violations across all 12 route/viewport states (home, setup, audit, NC, library, reports at 390px and 1440px).
- Implemented accessibility improvements: explicit labels for dynamic audit status and evidence fields; document type filter accessible name; document card heading hierarchy corrected; FSSC reference link target increased to 28px.
- Recent audit cards were changed from clickable divs to semantic buttons with visible focus styling, improving keyboard operation. The main Playwright suite now opens a recent audit using Enter and verifies the audit context is restored.
- Toolchain run #12 is required to revalidate the semantic-button change on the latest source; manual screen-reader and physical Android testing remain outstanding.
- The expanded canonical Playwright run #310 passed all existing and added interaction tests; the latest run #317 is verifying the semantic recent-audit button and updated responsive route coverage.


## 17. Latest accessibility result and responsive defect

- Toolchain verification run #12 (ID 50408545841) passed. axe-core reported zero violations across 12 states: six canonical routes at 390px and 1440px. It includes the latest semantic recent-audit button and keyboard Enter activation check.
- Main browser run #317 failed on an actual responsive defect: Reports route overflowed at 320px (body/html width 352px).
- Corrective CSS added fixed-layout report tables, constrained report preview width and forced long evidence/clause text to wrap. Latest canonical browser run #318 is queued to verify this repair.
- Manual accessibility review and physical Android testing remain outstanding.


## 18. Responsive gate closure — run #318

- Canonical browser run #318 (ID 50408630740) completed **PASS**.
- Playwright tested all six routes (Home, Setup, Audit, NC/CAPA, Library, Reports) at 320, 360, 390, 768 and 1024 CSS-pixel widths.
- Six 390px mobile screenshots were captured after opening an actual recent audit with Enter; audit/report screenshots therefore include active audit context.
- Direct controls tested: desktop filter collapse/expand, mobile filter state, filter share without site records, module select-all/restore, NC edit cancel, document print/TXT export/close, report print, header JSON backup, import preview cancel/confirm, and recent-audit keyboard activation.
- Report table overflow at 320px was fixed; all routes passed the no-horizontal-overflow assertion.
- Source integrity: 145 HTML IDs, 126 static JS selectors, 408 CSS blocks, 12 WCAG contrast pairs, offline cache fsco-shell-v59.
- Iteration 03 screenshot review found the collapsed filter summary still too tall on mobile; compact one-row summary CSS was committed and awaits run #319.


## 19. Final design-team implementation checkpoint

### Implemented on isolated rebuild branch
- Canonical app remains the six-route feature-rich application: Home, Setup, Audit, NC/CAPA, Library, Reports.
- Operations Studio v2 light visual system synchronized; FOOD SAFETY ATLAS compass identity added.
- Global filter workspace compacted, responsive and collapsible on desktop/mobile.
- Home hierarchy changed to prioritize data-derived signals and recent audit records; specialist helper-role disclosures moved to secondary context.
- Recent audit records are semantic keyboard-operable buttons; Enter opens the selected audit.
- Audit status, clause, related-reference and evidence controls have explicit accessible names; document filter has an accessible name; document card heading hierarchy corrected; FSSC source link hit target increased.
- Report tables wrap long clause/evidence content and no longer overflow at 320px.
- Empty toast container no longer renders a blank dark pill.
- Mobile menu/backup hit-target overlap in the experimental prototype corrected.
- Offline cache refreshed to fsco-shell-v60.
- No package manifest or runtime dependency was added; no paid API, CDN, remote font, backend, database or auth service introduced.
- No localStorage keys, data schema, backup/restore format, document editor, CAPA workflow or service-worker path was intentionally changed.

### Final automated evidence
- Canonical quality run #328, ID 50410430216: **PASS**.
  - Playwright functional suite passed.
  - All six canonical routes tested at 320, 360, 390, 768 and 1024 CSS-pixel widths.
  - All major filters, forms and direct actions exercised, including backup/restore, CAPA closure/edit cancel, document print/export/close, report print and keyboard recent-audit activation.
  - Source integrity: 145 HTML IDs, 126 JS selector IDs, 418 CSS blocks, 12 contrast token pairs.
  - Offline cache: fsco-shell-v60.
- Toolchain/accessibility run #21, ID 50410418206: **PASS**.
  - axe-core: zero violations across 12 states (six routes at 390px and 1440px).
- Prototype quality run #23, ID 50407400057: **PASS** (prototype remains exploratory, not canonical).
- Final screenshot artifact from run #328 includes desktop and mobile route captures.

### Known limits / honest gaps
- User personas and journeys are source-based hypotheses; no external customer interviews, card sorting or tree testing were performed.
- Playwright viewport tests are not physical Android/iOS device testing.
- axe-core is automated; no full manual screen-reader certification or formal WCAG conformance audit is claimed.
- App remains local-first/offline. No cloud database, secure evidence object storage, server-side auth, multi-user access control or cloud sync exists.
- Standard clause applicability/provenance remains subject to the source-verification register; provisional references must not be represented as verified.
- Publishing to the current GitHub Pages URL has not occurred. Main branch and published app remain untouched.

### Current phase decision
- Design team: ACCEPT the visual/interaction implementation for release-candidate review.
- Operations: ACCEPT feature-preservation and local-data contract.
- QA: ACCEPT automated browser/responsive suite.
- Accessibility: ACCEPT automated axe and keyboard baseline with manual review limitations explicitly disclosed.
- General Manager: ACCEPT implementation as a release candidate on the isolated branch. Deployment/merge decision remains subject to checking the existing Pages deployment path and preserving all account/repository settings.


## 20. Release published

- Release branch: `release/food-safety-atlas-rc-01`.
- Pull request: [#17 — Release FOOD SAFETY ATLAS UI and responsive QA](https://github.com/Abdelrazek1998/Ai-office/pull/17).
- PR merged using squash after both PR checks passed.
- Merge commit on main: `fd591c8eb9646ba4e6c445331f931466e11964f6`.
- GitHub Pages deployment run #50411622185: **SUCCESS** (build and deploy completed).
- Published app URL: https://abdelrazek1998.github.io/Ai-office/consulting/
- No Pages settings, repository permissions, secrets or collaborators were changed.
- Main branch post-merge quality run #50411623733 was still in progress at this note; equivalent app and accessibility checks passed on the PR head, and the Pages deployment completed successfully.

The release is published. Human research, manual screen-reader certification and physical Android testing remain explicitly outside the verified scope.


### Published artifact content verified
The GitHub Pages artifact `github-pages` (ID 17277367140) was downloaded from deployment run #50411622185 and inspected. It contains the released `consulting/index.html`, `app.js`, `app.css`, `manifest.webmanifest`, and `sw.js`; the HTML title is FOOD SAFETY ATLAS and the offline cache is fsco-shell-v60. The Arabic document-filter accessible name is present in the built artifact.
