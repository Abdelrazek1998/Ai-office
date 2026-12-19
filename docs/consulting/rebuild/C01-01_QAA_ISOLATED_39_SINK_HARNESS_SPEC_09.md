# QAA-01 — Isolated 39-Sink Regression Harness Specification

**Date:** 2026-12-19  
**Cycle:** C01-01 / Cycle 80 Step 03  
**Employee owner:** QAA-01  
**Department manager:** IVV-01  
**Independent reviewer:** INSP-QA-07 / AS-01  
**Status:** TEST HARNESS DESIGN — NOT IMPLEMENTED OR RUN

## 1. Purpose and boundary

Define a deterministic, offline-capable, isolated browser harness for the 39 planned sink subcases. The harness must test repository-local source only, using synthetic data and a disposable browser profile. It must not contact or mutate the deployed application, real customer/site data, connected accounts or external services.

## 2. Required test topology

- Start a local static server bound to loopback only.
- Serve the exact checkout commit under test.
- Run separate route suites for general app, canonical consulting app and prototype.
- Create a fresh browser context/profile per fixture or reset storage to a verified empty baseline.
- Disable external network requests; fail the test if a request leaves loopback.
- Use deterministic viewport, locale, timezone, reduced-motion and color-scheme settings.
- Record browser engine/version and OS/runtime version.
- Do not reuse persistent browser profiles or credentials.

## 3. Fixture execution protocol

For each fixture ID:
1. Resolve exact source file and line at the execution commit.
2. Resolve the exact form/control/storage field that reaches the sink.
3. Seed only the synthetic fixture value through the same input boundary used by the app.
4. Trigger the exact route and rendering state.
5. Assert expected text/attribute/URL behavior in the DOM.
6. Assert no unexpected elements, attributes, event handlers or navigation.
7. Capture console errors and page errors.
8. Capture outbound request log and verify loopback-only behavior.
9. Record actual result and artifact references.
10. Clear synthetic state and verify the context is clean before next fixture.

## 4. Required assertions by context

| Context | Required assertions |
|---|---|
| RECORD-TEXT / DOM-TEXT | Markup-looking input remains text; no element creation or script execution; exact text content is retained |
| ATTRIBUTE | Quote-breaking input cannot add attributes or break out of the intended attribute |
| ENUM | Only fixed allowlisted values map to class names; unknown/malformed values map to neutral state |
| URL | Dangerous schemes rejected; safe scheme allowlist enforced; no automatic navigation |
| SELECT / OPTION | Labels and values are set through safe properties; no HTML parsing of imported labels |
| MIXED | Every dynamic segment is encoded for its actual context; no unsafe concatenation across contexts |

## 5. Required negative and boundary cases

- null, missing, empty, boolean, number, object and array values;
- Arabic, Latin, mixed-direction text, emoji and combining marks;
- HTML-looking text, quote-breaking strings and event-handler-like text;
- dangerous URL schemes and malformed URL values;
- maximum accepted length and over-limit values;
- unknown status enums and corrupted LocalStorage payload;
- repeated render, reload and back/forward navigation;
- storage quota/security failure where the route uses persistence.

## 6. Test isolation and reset

- Use a new browser context per fixture by default.
- If a shared context is unavoidable, clear only the synthetic test origin and verify no keys remain.
- Never clear a user's real browser storage.
- Use deterministic test-only data namespace and marker.
- On cleanup failure, mark the run BLOCKED and discard the context; do not continue with contaminated state.
- Capture before/after storage key names only; do not log sensitive values.

## 7. Evidence schema

Each result must include:
- test ID, fixture ID and fixture manifest version;
- exact repository commit SHA;
- exact route and source file/line;
- browser engine/version, OS, viewport and locale;
- precondition and synthetic input identifier;
- expected and actual DOM assertions;
- console/page error summary;
- network request count and off-origin count;
- artifact references and SHA-256 checksums;
- tester, independent verifier, timestamp and status PASS/FAIL/BLOCKED/NOT RUN.

## 8. Acceptance gates

- All 39 subcases execute independently.
- No fixture causes unexpected DOM structure, attribute creation, script execution or navigation.
- No external network requests occur.
- Every fixture resets cleanly.
- Any failed cleanup or uncertain state blocks subsequent cases.
- All failures are reproducible from the recorded commit and fixture.
- IVV-01 independently reads evidence and reruns a sample before accepting the suite.

## 9. Current status

No harness has been implemented or run. The test cases and fixture manifest remain NOT RUN. This specification does not authorize adding test code, changing application source or running tests against deployed routes.
