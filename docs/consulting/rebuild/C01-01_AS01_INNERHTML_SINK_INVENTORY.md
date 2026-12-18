# AS-01 — Canonical app.js Dynamic HTML Sink Inventory

**Task:** C01-01-SEC-02  
**Date:** 2026-12-19  
**Status:** STATIC INVENTORY — REVIEWED, NOT DYNAMICALLY TESTED  
**File:** `docs/consulting/app.js`  
**Source length at review:** 104511 characters

## 1. Inventory

A literal scan of the canonical JavaScript file found **21 assignments to `.innerHTML` on 18 source lines**. This inventory covers `.innerHTML` assignments in this file only; it is not a claim about every HTML/JS asset in the repository or runtime-generated third-party content.

| Sink | Line | Data source / context | Static review assessment |
|---|---:|---|---|
| SINK-01 | 151 | placeholder argument; current call sites use fixed literals | No user-controlled value identified at call sites; still escape placeholder defensively |
| SINK-02 | 212 | database records / fixed UI labels | Dynamic record strings appear passed through esc(); verify regression tests |
| SINK-03 | 224 | fixed labels/stages and derived integer counts | Static labels and numeric values; no user-controlled HTML string identified |
| SINK-04 | 230 | fixed labels/stages and derived integer counts | Static labels and numeric values; no user-controlled HTML string identified |
| SINK-05 | 236 | modules constant defined in app.js | Static application constants; no user input at source |
| SINK-06 | 243 | database records / fixed UI labels | Dynamic record strings appear passed through esc(); verify regression tests |
| SINK-07 | 246 | database records / fixed UI labels | Dynamic record strings appear passed through esc(); verify regression tests |
| SINK-08 | 324 | database records / fixed UI labels | Dynamic record strings appear passed through esc(); verify regression tests |
| SINK-09 | 339 | database records / fixed UI labels | Dynamic record strings appear passed through esc(); verify regression tests |
| SINK-10 | 339 | database records / fixed UI labels | Dynamic record strings appear passed through esc(); verify regression tests |
| SINK-11 | 339 | database records / fixed UI labels | Dynamic record strings appear passed through esc(); verify regression tests |
| SINK-12 | 339 | database records / fixed UI labels | Dynamic record strings appear passed through esc(); verify regression tests |
| SINK-13 | 382 | database records / fixed UI labels | Dynamic record strings appear passed through esc(); verify regression tests |
| SINK-14 | 386 | database records / fixed UI labels | Dynamic record strings appear passed through esc(); verify regression tests |
| SINK-15 | 472 | database records / fixed UI labels | Dynamic record strings appear passed through esc(); verify regression tests |
| SINK-16 | 478 | database records / fixed UI labels | Dynamic record strings appear passed through esc(); verify regression tests |
| SINK-17 | 525 | docPreviewHTML(d) helper | Dynamic document fields passed through esc(); static section headings |
| SINK-18 | 533 | database records / fixed UI labels | Dynamic record strings appear passed through esc(); verify regression tests |
| SINK-19 | 545 | docPreviewHTML(d) helper | Dynamic document fields passed through esc(); static section headings |
| SINK-20 | 547 | docPreviewHTML(d) helper | Dynamic document fields passed through esc(); static section headings |
| SINK-21 | 553 | reportHTML() helper | Dynamic report fields passed through esc(); status labels from fixed map |

## 2. Source-level observations

- The shared `esc()` helper encodes ampersand, angle brackets, double quote and apostrophe.
- Audit, NC, document, question and report record values inspected in these sinks are generally passed through `esc()` before HTML interpolation.
- Status labels and dashboard stage labels are fixed application constants; counts and percentages are derived numeric values.
- The module picker uses a fixed `modules` constant defined in the same source file; its fields are not user-editable inputs in the inspected source.
- The global filter option builder receives a placeholder argument; inspected call sites pass fixed literal labels. Defensive escaping should still be applied at the helper boundary.
- Document preview and report preview helpers escape dynamic document/audit/NC content before interpolation.
- This static scan does not establish runtime safety, nor does it test all malformed/imported values or browser parsing contexts.

## 3. Required security regression tests

1. Run script-like strings and quotes through every record field rendered by each sink.
2. Test HTML text and attribute contexts separately.
3. Test imported strings in audit, question, NC, document and report views.
4. Test URL-bearing fields separately; HTML escaping alone does not make a dangerous URL scheme safe.
5. Verify fixed module and stage labels remain immutable application constants.
6. Confirm no new `.innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, `eval` or equivalent sinks are introduced in the canonical bundle without review.
7. Execute negative tests under a disposable browser fixture; capture exact commit, console, DOM and test evidence.

## 4. AS-01 disposition

**STATIC INVENTORY COMPLETE FOR app.js `.innerHTML` ASSIGNMENTS ONLY.** No unescaped user-controlled string was conclusively identified in the inspected snippets, but sink safety is not cleared: runtime/import tests, URL scheme validation, whole-repository sink search and exact-HEAD browser evidence remain required. No source code changed.
