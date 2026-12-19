# QAA-01 — 39 Sink Fixture to Route and Source Mapping

**Date:** 2026-12-19  
**Cycle:** C01-01 / Cycle 90 Step 03  
**Employee owner:** QAA-01  
**Department manager:** IVV-01  
**Independent reviewer:** INSP-QA-07  
**Status:** TEST TRACEABILITY — NOT RUN

## Route mapping

| Test family | Count | Route | Source file | Entry point |
|---|---:|---|---|---|
| T-SEC-001-CAN-01..21 | 21 | Canonical consulting application | docs/consulting/app.js | docs/consulting/index.html |
| T-SEC-001-GEN-01..10 | 10 | General application | docs/app.js | docs/index.html |
| T-SEC-001-PROT-01..08 | 8 | Consulting prototype | docs/consulting/prototype/studio.js | docs/consulting/prototype/index.html |

## Fixture mapping rules

- Each of the 39 stable subcase IDs maps one-to-one to its FX-SEC fixture ID in C01-01_QAA_39_SINK_FIXTURE_REGISTER.md.
- Each case must resolve the exact source line and the exact user/import/storage field at the execution commit.
- General app and canonical consulting routes run separately; prototype is a separate suite and is never treated as canonical.
- A route not reachable from the exact local build is BLOCKED pending route investigation, not silently omitted.
- Source lines in earlier documents are baseline locators and must be re-resolved after any source change.

## Required assertions

- Context-specific text/attribute/enum/URL assertion from the exact fixture manifest.
- No unexpected DOM nodes, attributes, event handlers or navigation.
- No off-origin network request.
- No script execution or page error caused by the fixture.
- Storage reset and cleanup verified.

## Status

All 39 cases remain NOT RUN. No executable harness or test artifacts exist. No test pass, security clearance or release approval.
