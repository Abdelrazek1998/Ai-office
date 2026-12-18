# Playwright Interaction Coverage — Canonical App

Date: 2026-12-19
Owner: QA Designer (QAD-01) / independent verifier IVV-01
Test file: tests/consulting-smoke.js
Passing baseline: run #318, ID 50408630740
Current retest after compact filter summary: run #319, ID 50409069803

## 1. Route coverage

| Route | Desktop | Mobile | Forms / state | Evidence |
|---|---|---|---|---|
| Home | Yes | 320/360/390/768/1024 | Data-derived metrics, recent audit open | Screenshot + overflow assertions |
| Setup | Yes | 320/360/390/768/1024 | Required-field validation, searchable product/process pickers, standard/PRP mapping, modules select-all | Assertions + screenshot |
| Audit | Yes | 320/360/390/768/1024 | Section/question status, evidence, clause mapping, reference states, filters | Assertions + screenshot |
| NC/CAPA | Yes | 320/360/390/768/1024 | Advisor suggestions, correction/root cause/action, evidence, due date, closure gate, edit cancel | Assertions + screenshot |
| Library | Yes | 320/360/390/768/1024 | Document editor, revision save, preview, print, TXT export, close | Assertions + screenshot |
| Reports | Yes | 320/360/390/768/1024 | Print, JSON export, header backup, import preview cancel/confirm, record integrity | Assertions + screenshot |

## 2. Direct control coverage

- Navigation: all six routes.
- Global filters: search, industry, section, product, process, status, date, save, reset, share, collapse/expand.
- Setup: invalid submit, required fields, searchable multi-pickers, product/process selection, PRP profile mapping, select-all and restore previous selection.
- Audit: section selection, question search/status, evidence requirement, clause/reference mapping, provisional/verified states and filters.
- NC/CAPA: advisory generation, apply correction/root-cause guidance, submit form, blocked closure without evidence, successful closure after evidence, edit and cancel.
- Library: select/open document, edit fields, save new revision, print surface, TXT download, close editor.
- Reports: print surface, JSON export, top-header backup, restore preview, cancel restore, confirm restore.
- Keyboard: visible focus, Enter opens a recent audit through a semantic button.
- Preferences/system: reduced motion, local persistence, service-worker offline reload, legacy backup normalization and malformed/hostile backup handling.

## 3. Responsive coverage

For each of the six routes, Playwright:
1. Navigates to the route.
2. Waits for the active page state and reveal transition to settle.
3. Measures body and documentElement scroll widths against viewport width.
4. Fails if horizontal overflow exceeds 1 CSS pixel.
5. Captures a full-page 390px screenshot for each route.

Widths: 320, 360, 390, 768 and 1024 CSS px.

## 4. Known limitations

- Playwright viewport emulation is not physical-device testing.
- Browser print actions are tested by stubbing window.print; actual OS printer/PDF rendering is not validated.
- Download filenames and JSON/TXT content are checked; native mobile download UX is not validated on a physical Android device.
- axe-core scan covers six routes at 390px and 1440px; it does not replace manual screen-reader, keyboard-only, 200% zoom and high-contrast mode review.
- External user usability tests, card sorting and tree testing have not yet been performed.

## 5. Latest evidence

- Run #318: PASS; 145 HTML IDs, 126 static JS selectors, 408 CSS blocks, 12 token contrast pairs, cache fsco-shell-v59.
- Run #12 toolchain: PASS; axe-core zero violations across 12 route/viewport states.
- Run #319: queued/in progress after compact collapsed-filter summary CSS. Its final result must be inspected before closing the visual iteration.


## 6. Final verified run

- Canonical run #328, ID 50410430216: **PASS** on the final source snapshot.
- The route synchronization issue discovered in runs #321–#324 was traced to a single-element query helper used as a collection in the navigation function. It was corrected to querySelectorAll; run #326 confirmed the fix and run #328 passed after test-diagnostic cleanup and offline cache v60.
- Final cache version: fsco-shell-v60.
- Accessibility toolchain run #21, ID 50410418206: **PASS**, zero axe violations across 12 route/viewport states.
- The suite is the release-candidate automated baseline; physical-device and screen-reader tests remain outside its scope.
