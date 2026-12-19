# UX-AR-01 — Cycle 110 Control-to-Handler and Interaction State Map

**Date:** 2026-12-19  
**Cycle:** C01-01 / Cycle 110 Step 04  
**Employee owner:** UX-AR-01  
**Department manager:** PDD-01  
**Independent reviewer:** INSP-UX-05  
**Status:** STATIC INTERACTION MAP — NO UI/CSS CHANGE

## Source baseline
- HTML: \`docs/consulting/index.html\`, SHA \`363a707f57b185de1b7ddbcc737699c0eb36864a\`.
- JS: \`docs/consulting/app.js\`, SHA \`f667ed3b42ae35ab030f37857e13cdc7c653fd15\`.
- Six canonical page routes: home, setup, audit, nc, library, reports.

## Control-to-handler map

| Route / control | Handler / source locator | Expected interaction | Missing validation evidence |
|---|---|---|---|
| Global navigation \`[data-page]\`, \`[data-goto]\` | app.js L112 → go(page) | Switch page and render route data | Keyboard activation, focus position after navigation |
| Global filter toggle | L194 | Expand/collapse filter panel | aria-expanded synchronization and keyboard announcement |
| Global filters gf-search / industry / section / product / process / status / from / to | L195 → applyGlobalFilterChange | Filter audits/NCs and update counts | Empty, no-result, invalid date and cohort-consistent metrics |
| Global reset | L196 | Clear filters and local filter preference | Confirmation/undo and error state for storage failure |
| Save filters | L197 | Store filter JSON locally | Persistence failure and privacy explanation |
| Share filters | L198 | Copy filter JSON only | Clipboard denied fallback and announcement |
| Recent audit open | L213 | Set active audit and navigate to audit page | Missing/deleted audit and stale selection |
| Product/process picker | L248–256 | Search, select, clear, remove chips | Keyboard multi-select, announcement and no-results state |
| Module select all | L268 | Toggle all audit sections | Partial selection and accessible state announcement |
| FSSC clause search | L326 | Filter local FSSC index | Source/edition provenance and empty state |
| Industry/standard PRP profile | L332–333 | Recalculate PRP profile | Applicability warning and source evidence |
| Setup form | L334 | Validate scope and create audit snapshot | Save failure, duplicate audit, unsaved changes and snapshot immutability |
| Audit filters | L336 | Filter by status/reference/verification | No-result state and filter reset feedback |
| Audit section tabs | L339 | Select active section | Keyboard tab semantics and focus handling |
| Inspection status / evidence / clause fields | L339–342 | Update result and evidence locally | Evidence provenance, save failure, source verification and history |
| FSSC clause/paragraph selectors | L340–341 | Set FSSC clause/paragraph and related references | Normative source edition, applicability and user confirmation |
| NC edit/delete controls | L409–410 | Edit or delete NC | Delete dependency preview, confirmation and audit trail |
| CAPA advisor apply | L474 | Copy suggestion into selected form field | Must remain suggestion only; review before save |
| NC grade/context/advisor | L477 | Update deadline hint / generate advisor suggestion | Severity basis, role and warning states |
| NC audit/question selectors | L478–479 | Link NC to audit/question and fill reference fields | Orphan question, source mismatch and no-selection state |
| NC form | L480 | Create/update NC and lifecycle history | All transition validation and independent closure review |
| NC cancel edit | L504 | Reset edit form | Unsaved-change warning |
| Document open/search/filter | L534–536 | Open and filter document library | Missing revision, no result, focus and stale record |
| Document create form | L537 | Create document draft | Duplicate code, validation and save failure |
| Document editor form | L538, L547 | Save document and live preview | Revision immutability, preview escaping, approval workflow |
| Document close/print/export | L548–550 | Close workspace, print, export text | Unsaved changes, export integrity and print focus |
| Report print | L554 | Render report and print | Filter/source provenance and report integrity |
| Backup/export | L566 | Download JSON backup | Export completion verification and manifest/integrity check |
| Import JSON | L567 | Parse file and show preview | File size, schema version, relationship validation and malformed data |
| Confirm/cancel import | L579, L585 | Replace local DB or cancel | Transactional rollback, backup before replace and restore proof |
| Online/offline status | L589 | Update connectivity label | Save durability and pending mutation status must be distinct |

## Interaction state coverage contract

Every control must eventually have a tested state for: default, focus-visible, disabled, selected, invalid, empty, no-result, loading/processing, success, failure, offline, unsaved, stale and recovery where relevant. Not every state applies to every control; the applicability decision must be explicit.

## Findings

- Source uses LocalStorage and a single JSON object; the UI save label is not a durable-commit guarantee.
- Import preview exists, but the current import path replaces the in-memory database and calls save; no transactional rollback is evidenced.
- CAPA and document previews use innerHTML helpers and depend on full helper-level escaping review.
- The app has a route/interaction structure but no demonstrated route-level keyboard or assistive-technology test.

## UX-AR-01 disposition

**STATIC CONTROL MAP PARTIAL ACCEPTED.** Handler mapping covers major routes and controls. Full 145-ID review, state-by-state keyboard/accessibility evidence, responsive runtime validation and user research remain open. No visual or source changes.
