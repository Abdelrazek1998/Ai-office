# AS-01 — Whole-Repository Dynamic HTML Sink Inventory C01-01 / SEC-03

**Date:** 2026-12-19  
**Status:** REPOSITORY-WIDE LEXICAL BASELINE — NOT SECURITY CLEARANCE  
**Branch:** rebuild/consulting-app-from-zero  
**Inspected tree commit:** 14688fdf0c3417498b076168b4001acb1aebb2c3

## 1. Scope and method

Inspected the complete Git tree at the exact commit above. The tree was not truncated and contained 15 files with HTML, JavaScript, TypeScript/JSX or CSS extensions. Each of the 15 blobs was fetched and scanned for direct .innerHTML =, .outerHTML =, insertAdjacentHTML(, document.write(, eval(, new Function(, srcdoc = and setAttribute("on...") patterns. This is a lexical scan, not AST/data-flow analysis.

## 2. Findings

| File | Direct .innerHTML assignments | Other scanned sink patterns |
|---|---:|---|
| docs/app.js | 10 | 0 detected |
| docs/consulting/app.js | 21 | 0 detected |
| docs/consulting/prototype/studio.js | 8 | 0 detected |
| All other scanned HTML/CSS/JS/test files | 0 | 0 detected |
| **Total** | **39** | **0 detected** |

The 39 assignments are distributed across three JavaScript files. The canonical consulting app accounts for 21 assignments; the older general app has 10; the consulting prototype has 8. These are different source areas and must not be conflated.

## 3. Context and ownership

- Canonical docs/consulting/app.js: existing 21-sink inventory remains the detailed baseline. It records 18 source lines, escaping helper use and source-context assumptions. It is not dynamically tested.
- docs/app.js: 10 assignments across 5 source lines. Initial review shows some static empty-state templates and several dynamic record renderers using esc(); a complete sink-to-source review is still required.
- docs/consulting/prototype/studio.js: 8 assignments across 6 source lines. This is a separate prototype and must not be treated as the canonical app. The options helper clears a select with empty HTML and then appends DOM options; other sinks render scope summaries, requirements, detail, CAPA list and a modal. Full interpolation review remains required.
- CSS and HTML files in the scanned tree had no direct sink patterns. This does not assess inline event handlers or every possible browser execution path.

## 4. Limits and risks

1. Lexical patterns can miss computed property access, aliases, wrappers, framework sinks and dynamically constructed code.
2. Zero detected eval or new Function patterns is not proof of absence of dynamic execution in every runtime path.
3. HTML escaping does not validate URL schemes, CSS contexts, authorization or data provenance.
4. The 21 canonical sink entries have not been revalidated against the latest source commit in a browser.
5. No XSS payload execution, fuzzing, SAST, DAST, dependency audit, CSP/Trusted Types review or penetration test was performed.
6. No claim of application security clearance is justified.

## 5. Required next work

- AS-01: review all 39 assignments and all interpolated values, starting with non-canonical/legacy source areas; distinguish active routes from archived or unused assets with evidence.
- FE-01: identify actual call sites and source provenance for dynamic values.
- QAA-01: prepare isolated synthetic fixtures for text/attribute/URL contexts and dangerous URL schemes.
- IVV-01: independently verify test coverage and exact-commit evidence.
- INSP-SEC-06: challenge trust boundaries, missing files and lexical blind spots.
- PM-01: add all three source areas to the source/security inventory and decide whether legacy/prototype code remains reachable.
- No code changes are authorized by this inventory.

## 6. AS-01 disposition

**PARTIAL — WHOLE-REPOSITORY LEXICAL INVENTORY COMPLETE FOR THE 15 MATCHING TREE FILES.** 39 direct .innerHTML assignments identified; no other searched patterns detected. Security remains NOT CLEARED.
