# KM-01 / IA-01 — Cycle 160 Step 01 Repository and Source Inventory

**Date:** 2026-12-19  
**Branch:** `rebuild/consulting-app-from-zero`  
**Exact HEAD:** `b9b96090c012f3019bc76ba180ad4aaedfa93cc0`  
**Recursive tree:** 557 entries; API response reported `truncated=false`.

## 1. Repository state

The branch ref was fetched immediately before this report. HEAD is `b9b96090c012f3019bc76ba180ad4aaedfa93cc0`. The repository contains the canonical consulting app, a separate prototype, the general office dashboard, source/reference catalogues, prior design and architecture work, tests and extensive cycle records.

The current consulting entry point is `docs/consulting/index.html`; canonical app logic is `docs/consulting/app.js`; styles are `docs/consulting/app.css`; standard metadata is in `docs/consulting/reference-library.js`; industry/process data is in `docs/consulting/audit-library/`.

## 2. D19 findings confirmed

The existing Cycle 150 IA report records two confirmed historical records containing the superseded Codex workspace PDF URL:
- `docs/consulting/rebuild/C130_FS_CODEX_01_CXC1_2023_SECTION_LOCATOR_MAP.md`
- `docs/consulting/rebuild/C130_RA_STD_01_SOURCE_PROVENANCE_AND_PERMITTED_USE.md`

The URL in question is:
`https://workspace.fao.org/sites/codex/Standards/CXC%201-1969/CXC_001e.pdf`

The canonical replacement is the FAO Open Knowledge Rome 2023 publication:
`https://openknowledge.fao.org/3/cc6125en/cc6125en.pdf`
DOI: `10.4060/cc6125en`.

The Cycle 150 bounded source scan reports no matching CXC 1-1969 locator or superseded URL in the inspected current consulting app entry assets and selected source-register/project files. That scan is not a complete content scan of all 557 tree entries and does not establish deployed-runtime coverage.

## 3. Current source-readback hashes

| File | Blob SHA |
|---|---|
| `docs/consulting/index.html` | `363a707f57b185de1b7ddbcc737699c0eb36864a` |
| `docs/consulting/app.js` | `f667ed3b42ae35ab030f37857e13cdc7c653fd15` |
| `docs/consulting/app.css` | `506cc44a606808da09c823a7cc326700aa40e482` |
| `docs/consulting/reference-library.js` | `cdb671fd75517ea846f192e1a0825c7e644e61f5` |
| `docs/consulting/audit-library/requirement-record.schema.json` | `7aea3a3ec34209f45f4a17eaa064c50a536f0b48` |
| `docs/consulting/audit-library/source-register.md` | `b687e61b06947cf69d8acb6094fd863049eeaf39` |
| `docs/consulting/audit-library/process-checklists.json` | `a117a88e1fe7f4d501fe7391477ec93de8ae72cb` |
| `docs/consulting/audit-library/industry-catalog.json` | `33a84861bcd8004f3fc4cd2d09660c71116ccc36` |

## 4. Product and data findings

- The app is static HTML/CSS/JS with local browser storage; LocalStorage is not a production database or secure evidence store.
- The current requirement schema lacks a complete independent-interpretation lifecycle: source-rights gate, interpretation version, author/reviewer competence evidence, review status and publication state need explicit representation.
- The current reference library explicitly disables exact clause mapping pending verification.
- The process checklist is marked draft and says questions are not a complete or approved audit checklist.
- Current user journeys span Home, Setup, Audit, NC/CAPA, Library and Reports; the new requirement navigator must connect to these journeys rather than become a detached standards catalogue.

## 5. Security and quality baseline

- Canonical consulting app has 21 direct `.innerHTML` assignments in the existing lexical inventory; this is not proof each is exploitable, but every dynamic value and context requires revalidation.
- Whole-repository lexical baseline previously counted 39 direct assignments across three JS files. The earlier baseline was at a different commit and must be rechecked at the implementation HEAD.
- C100-D02/D03 remain open; security is not cleared.
- QA has not been run against this exact HEAD in Cycle 150. Prior limited test passes do not establish current release readiness.
- Accessibility, data integrity, persistence/restore and runtime remain unverified for this exact HEAD.

## 6. D19 disposition

**PARTIAL — TREE INVENTORY COMPLETE; CONTENT/DEPLOYED RUNTIME AUDIT OPEN.**

The full tree listing is available and not truncated, but not every text blob or deployed runtime path has been scanned. The next bounded task is to fetch and search every relevant text asset in the repository for the old URL, filename, DOI, CXC locator and downstream references, then record the precise coverage and any excluded/binary paths. Preserve historical records; correct only active downstream use.
