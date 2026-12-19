# QAA-01 — Cycle 110 Exact Fixture-to-Token Locator Matrix

**Date:** 2026-12-19  
**Cycle:** C01-01 / Cycle 110 Step 04  
**Employee owner:** QAA-01  
**Department manager:** IVV-01  
**Independent reviewer:** INSP-QA-07  
**Status:** STATIC LOCATOR MATRIX — TESTS NOT RUN

## Source blob SHAs
- Canonical consulting: \`f667ed3b42ae35ab030f37857e13cdc7c653fd15\`
- General app: \`e8f73b9b4952ff1631b800f70752bb82e295efb3\`
- Prototype: \`76be00e8ccb98c14238893dddc8af02f119e1211\`

## Canonical consulting fixtures

| Fixture | Token | Line | Input/source family |
|---|---:|---:|---|
| FX-SEC-CAN-01 | 1 | 151 | Local select option values/labels |
| FX-SEC-CAN-02 | 2 | 212 | LocalStorage audit record fields |
| FX-SEC-CAN-03 | 3 | 224 | Audit question status counts |
| FX-SEC-CAN-04 | 4 | 230 | NC lifecycle status counts |
| FX-SEC-CAN-05 | 5 | 236 | Static module constants |
| FX-SEC-CAN-06 | 6 | 243 | Product/process select options |
| FX-SEC-CAN-07 | 7 | 246 | Selected product/process option values |
| FX-SEC-CAN-08 | 8 | 324 | Local FSSC index record fields |
| FX-SEC-CAN-09 | 9 | 339 | Derived score counters |
| FX-SEC-CAN-10 | 10 | 339 | Audit section IDs/names/counts |
| FX-SEC-CAN-11 | 11 | 339 | Audit question and reference fields |
| FX-SEC-CAN-12 | 12 | 339 | Reference library names and verification state |
| FX-SEC-CAN-13 | 13 | 382 | Audit IDs/org/standard |
| FX-SEC-CAN-14 | 14 | 386 | LocalStorage NC fields and history |
| FX-SEC-CAN-15 | 15 | 472 | CAPA advisor result and apply-field key |
| FX-SEC-CAN-16 | 16 | 478 | Audit question IDs/labels |
| FX-SEC-CAN-17 | 17 | 525 | Document record passed to docPreviewHTML |
| FX-SEC-CAN-18 | 18 | 533 | Document record fields |
| FX-SEC-CAN-19 | 19 | 545 | Saved document passed to docPreviewHTML |
| FX-SEC-CAN-20 | 20 | 547 | User-entered document editor draft |
| FX-SEC-CAN-21 | 21 | 553 | Report data from audit/NC records |

## General app fixtures

| Fixture | Token | Line | Input/source family |
|---|---:|---:|---|
| FX-SEC-GEN-01 | 1 | 20 | Fixed empty task placeholder |
| FX-SEC-GEN-02 | 2 | 20 | LocalStorage task title/owner/done |
| FX-SEC-GEN-03 | 3 | 22 | Fixed empty project placeholder |
| FX-SEC-GEN-04 | 4 | 22 | LocalStorage project name/description/status |
| FX-SEC-GEN-05 | 5 | 24 | Fixed empty CAPA placeholder |
| FX-SEC-GEN-06 | 6 | 24 | LocalStorage CAPA title/cause/action/owner/status |
| FX-SEC-GEN-07 | 7 | 26 | Empty string reset of audit list |
| FX-SEC-GEN-08 | 8 | 26 | Static audit question label |
| FX-SEC-GEN-09 | 9 | 28 | Fixed empty document placeholder |
| FX-SEC-GEN-10 | 10 | 28 | LocalStorage document title/code/reviewer/version |

## Prototype fixtures

| Fixture | Token | Line | Input/source family |
|---|---:|---:|---|
| FX-SEC-PROT-01 | 1 | 30 | Empty select reset; options built with DOM/textContent |
| FX-SEC-PROT-02 | 2 | 33 | Local scope state fields |
| FX-SEC-PROT-03 | 3 | 35 | Requirement state; raw status class interpolation |
| FX-SEC-PROT-04 | 4 | 36 | Fixed empty detail placeholder |
| FX-SEC-PROT-05 | 5 | 36 | Requirement detail fields |
| FX-SEC-PROT-06 | 6 | 38 | Fixed empty CAPA placeholder |
| FX-SEC-PROT-07 | 7 | 38 | CAPA records and stage enum |
| FX-SEC-PROT-08 | 8 | 39 | CAPA modal fields and evidence text |

## Acceptance / limits

- 39/39 fixture IDs now have exact source token and line locators at the listed SHAs.
- Input/source families are identified; some require further boundary tracing (notably nested helpers and import/storage paths).
- No synthetic payloads have been executed.
- No expected/actual DOM assertions or artifact checksums exist.
- This is static traceability, not a test result or security clearance.

**QAA-01 disposition:** ACCEPT STATIC LOCATOR MATRIX. QA remains NOT RUN.
