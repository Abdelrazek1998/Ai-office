# AS-01 — Sink-to-Source Context Review C01-01 / SEC-04

**Date:** 2026-12-19  
**Status:** PARTIAL — SOURCE CONTEXT REVIEW; SECURITY HOLD  
**Source tree baseline:** 14688fdf0c3417498b076168b4001acb1aebb2c3  
**Independent reviewer:** INSP-SEC-06

## 1. Canonical consulting application — 21 assignments

The existing canonical sink inventory records 21 direct innerHTML assignments across 18 lines in docs/consulting/app.js. Reviewed contexts include filter options, dashboard audit rows, insight bars/stages, module picker, selection lists/chips, clause candidates, audit metadata, audit selector, NC list/advisor, document preview/list and report preview.

The source review reports:
- Dynamic record strings generally pass through esc() before interpolation.
- Fixed status/stage labels and module constants are application-defined.
- The global options helper interpolates a placeholder without esc(); reviewed call sites use fixed literals, but helper-boundary escaping is still required.
- URL-bearing values require scheme validation; HTML escaping alone is insufficient.
- No runtime payload tests or current-HEAD browser proof exists.

**Disposition:** static review only; source-context regression tests remain open.

## 2. General app — docs/app.js (10 assignments)

| Source line | Rendered data | Static observation |
|---|---|---|
| 20 | Task title, owner and boolean completion label | User-controlled text fields use esc(); completion text is fixed from boolean |
| 22 | Project name and description | Text fields use esc(); status is assigned to select.value, not interpolated |
| 24 | CAPA title, cause, action, owner | Text fields use esc(); status assigned through select.value |
| 26 | Audit label and note | Label uses esc(); note is assigned to textarea.value |
| 28 | Document title, code, reviewer and version | Text fields use esc(); status assigned through select.value |

This source uses safe text assignment for the audit note and property assignment for select values. The review is static and does not prove that every record creation path validates field types/lengths or that every persisted record is trustworthy.

## 3. Consulting prototype — docs/consulting/prototype/studio.js (8 assignments)

| Source line | Rendered data | Static observation |
|---|---|---|
| 30 | Select options | Placeholder and option labels are assigned through textContent; no dynamic HTML string |
| 33 | Scope summary | Keys and values use esc() |
| 35 | Requirement cards | Most fields use esc(); x.status is interpolated raw into a class attribute and statusLabels[x.status] is read from a fixed map |
| 36 | Requirement detail | Dynamic fields use esc(); status button keys come from fixed statusLabels object |
| 38 | CAPA cards | Dynamic fields use esc(); status/stage labels derive from booleans and fixed arrays |
| 39 | CAPA modal | Dynamic text/attribute values use esc(); lifecycle validation is prototype logic only |

**Finding AS-PROT-01 — Potential unsafe attribute interpolation:** line 35 inserts x.status directly into a class attribute without escaping or enum allowlisting. State is hydrated from LocalStorage by merging a stored object into the default state. A malformed/tampered stored status could break the attribute context. This is not a confirmed exploit, but it is a concrete unsafe interpolation pattern. It belongs to the separate prototype, not the canonical app.js. The prototype must not be treated as production-safe or reactivated without correction and tests.

## 4. Consolidated status

- Total direct innerHTML assignments: 39 across 3 JavaScript files.
- 1 explicit potential unsafe attribute interpolation identified in prototype line 35.
- No direct outerHTML, insertAdjacentHTML, document.write, eval, new Function, srcdoc assignment or setAttribute inline-handler patterns were detected by the lexical scan.
- This does not cover indirect/computed sinks, inline event attributes in HTML strings, unsafe URL sinks, CSS contexts or all runtime paths.
- Canonical app.js still requires regression tests for every sink and imported field/context.
- General app and prototype require reachability classification; they must not be silently assumed archived or unreachable.

## 5. Required corrective work

1. FE-01: confirm whether docs/app.js and prototype/studio.js are linked from any published route, navigation, workflow or service-worker asset.
2. AS-01: propose enum allowlisting for prototype status before class interpolation and complete attribute-context review.
3. AS-01/FE-01: prove all 39 dynamic values and encoders with source-to-sink evidence.
4. QAA-01: add malicious status attribute fixture, script-like strings, quote-breaking values and dangerous URL tests.
5. IVV-01: independently verify exact-commit results.
6. No source change is made by this report.

## 6. AS-01 disposition

**PARTIAL — CONTEXT REVIEW ADVANCED; SECURITY NOT CLEARED.** The prototype status interpolation finding requires a tracked corrective action if the prototype remains accessible or is reused. No application code was modified.


## 7. Reachability readback

The HTML source references were checked:
- docs/index.html loads docs/app.js.
- docs/consulting/index.html loads docs/consulting/app.js.
- docs/consulting/prototype/index.html loads docs/consulting/prototype/studio.js.

Therefore docs/app.js is not safely classifiable as archived solely from its path, and the prototype has a direct HTML entry point in the repository. Both should be treated as reachable source surfaces unless a separate route/deployment proof shows otherwise. The unsafe x.status class interpolation in prototype line 35 is therefore a real remediation candidate before that route is promoted or reused. No source file was modified.
