# QAA-01 — Sink-Specific Security Regression Subcases for 39 innerHTML Assignments

**Date:** 2026-12-19  
**Status:** TEST DESIGN ONLY — 39 SUBCASES NOT RUN  
**Parent test:** T-SEC-001  
**Department manager:** IVV-01  
**Security reviewer:** AS-01

## Execution contract

Each subcase requires a synthetic fixture and an exact assertion for its own sink. A shared generic payload does not satisfy this matrix. Include HTML text, quote-breaking attribute, script-like and event-handler-like strings as appropriate to the actual context. URL fields require separate scheme validation. Record exact commit, browser/OS, route, input field, DOM result, console/network evidence and independent verifier.

| Stable subcase ID | Source surface | File / line | Sink | Fixture / assertion |
|---|---|---|---|---|
| T-SEC-001-CAN-01 | Canonical consulting app | docs/consulting/app.js:151 | Sink SINK-01 | Synthetic payload for the dynamic field/attribute rendered at this sink; assert inert output and correct context |
| T-SEC-001-CAN-02 | Canonical consulting app | docs/consulting/app.js:212 | Sink SINK-02 | Synthetic payload for the dynamic field/attribute rendered at this sink; assert inert output and correct context |
| T-SEC-001-CAN-03 | Canonical consulting app | docs/consulting/app.js:224 | Sink SINK-03 | Synthetic payload for the dynamic field/attribute rendered at this sink; assert inert output and correct context |
| T-SEC-001-CAN-04 | Canonical consulting app | docs/consulting/app.js:230 | Sink SINK-04 | Synthetic payload for the dynamic field/attribute rendered at this sink; assert inert output and correct context |
| T-SEC-001-CAN-05 | Canonical consulting app | docs/consulting/app.js:236 | Sink SINK-05 | Synthetic payload for the dynamic field/attribute rendered at this sink; assert inert output and correct context |
| T-SEC-001-CAN-06 | Canonical consulting app | docs/consulting/app.js:243 | Sink SINK-06 | Synthetic payload for the dynamic field/attribute rendered at this sink; assert inert output and correct context |
| T-SEC-001-CAN-07 | Canonical consulting app | docs/consulting/app.js:246 | Sink SINK-07 | Synthetic payload for the dynamic field/attribute rendered at this sink; assert inert output and correct context |
| T-SEC-001-CAN-08 | Canonical consulting app | docs/consulting/app.js:324 | Sink SINK-08 | Synthetic payload for the dynamic field/attribute rendered at this sink; assert inert output and correct context |
| T-SEC-001-CAN-09 | Canonical consulting app | docs/consulting/app.js:339 | Sink SINK-09 | Synthetic payload for the dynamic field/attribute rendered at this sink; assert inert output and correct context |
| T-SEC-001-CAN-10 | Canonical consulting app | docs/consulting/app.js:339 | Sink SINK-10 | Synthetic payload for the dynamic field/attribute rendered at this sink; assert inert output and correct context |
| T-SEC-001-CAN-11 | Canonical consulting app | docs/consulting/app.js:339 | Sink SINK-11 | Synthetic payload for the dynamic field/attribute rendered at this sink; assert inert output and correct context |
| T-SEC-001-CAN-12 | Canonical consulting app | docs/consulting/app.js:339 | Sink SINK-12 | Synthetic payload for the dynamic field/attribute rendered at this sink; assert inert output and correct context |
| T-SEC-001-CAN-13 | Canonical consulting app | docs/consulting/app.js:382 | Sink SINK-13 | Synthetic payload for the dynamic field/attribute rendered at this sink; assert inert output and correct context |
| T-SEC-001-CAN-14 | Canonical consulting app | docs/consulting/app.js:386 | Sink SINK-14 | Synthetic payload for the dynamic field/attribute rendered at this sink; assert inert output and correct context |
| T-SEC-001-CAN-15 | Canonical consulting app | docs/consulting/app.js:472 | Sink SINK-15 | Synthetic payload for the dynamic field/attribute rendered at this sink; assert inert output and correct context |
| T-SEC-001-CAN-16 | Canonical consulting app | docs/consulting/app.js:478 | Sink SINK-16 | Synthetic payload for the dynamic field/attribute rendered at this sink; assert inert output and correct context |
| T-SEC-001-CAN-17 | Canonical consulting app | docs/consulting/app.js:525 | Sink SINK-17 | Synthetic payload for the dynamic field/attribute rendered at this sink; assert inert output and correct context |
| T-SEC-001-CAN-18 | Canonical consulting app | docs/consulting/app.js:533 | Sink SINK-18 | Synthetic payload for the dynamic field/attribute rendered at this sink; assert inert output and correct context |
| T-SEC-001-CAN-19 | Canonical consulting app | docs/consulting/app.js:545 | Sink SINK-19 | Synthetic payload for the dynamic field/attribute rendered at this sink; assert inert output and correct context |
| T-SEC-001-CAN-20 | Canonical consulting app | docs/consulting/app.js:547 | Sink SINK-20 | Synthetic payload for the dynamic field/attribute rendered at this sink; assert inert output and correct context |
| T-SEC-001-CAN-21 | Canonical consulting app | docs/consulting/app.js:553 | Sink SINK-21 | Synthetic payload for the dynamic field/attribute rendered at this sink; assert inert output and correct context |
| T-SEC-001-GEN-01 | General app | docs/app.js:20 | Assignment 1 on source line | Task/project/CAPA/audit/document field payload; assert text/attribute integrity and no execution |
| T-SEC-001-GEN-02 | General app | docs/app.js:20 | Assignment 2 on source line | Task/project/CAPA/audit/document field payload; assert text/attribute integrity and no execution |
| T-SEC-001-GEN-03 | General app | docs/app.js:22 | Assignment 3 on source line | Task/project/CAPA/audit/document field payload; assert text/attribute integrity and no execution |
| T-SEC-001-GEN-04 | General app | docs/app.js:22 | Assignment 4 on source line | Task/project/CAPA/audit/document field payload; assert text/attribute integrity and no execution |
| T-SEC-001-GEN-05 | General app | docs/app.js:24 | Assignment 5 on source line | Task/project/CAPA/audit/document field payload; assert text/attribute integrity and no execution |
| T-SEC-001-GEN-06 | General app | docs/app.js:24 | Assignment 6 on source line | Task/project/CAPA/audit/document field payload; assert text/attribute integrity and no execution |
| T-SEC-001-GEN-07 | General app | docs/app.js:26 | Assignment 7 on source line | Task/project/CAPA/audit/document field payload; assert text/attribute integrity and no execution |
| T-SEC-001-GEN-08 | General app | docs/app.js:26 | Assignment 8 on source line | Task/project/CAPA/audit/document field payload; assert text/attribute integrity and no execution |
| T-SEC-001-GEN-09 | General app | docs/app.js:28 | Assignment 9 on source line | Task/project/CAPA/audit/document field payload; assert text/attribute integrity and no execution |
| T-SEC-001-GEN-10 | General app | docs/app.js:28 | Assignment 10 on source line | Task/project/CAPA/audit/document field payload; assert text/attribute integrity and no execution |
| T-SEC-001-PROT-01 | Consulting prototype | docs/consulting/prototype/studio.js:30 | Assignment 1 on source line | Scope/requirement/status/evidence/CAPA payload; assert inert output; status attribute uses enum allowlist |
| T-SEC-001-PROT-02 | Consulting prototype | docs/consulting/prototype/studio.js:33 | Assignment 2 on source line | Scope/requirement/status/evidence/CAPA payload; assert inert output; status attribute uses enum allowlist |
| T-SEC-001-PROT-03 | Consulting prototype | docs/consulting/prototype/studio.js:35 | Assignment 3 on source line | Scope/requirement/status/evidence/CAPA payload; assert inert output; status attribute uses enum allowlist |
| T-SEC-001-PROT-04 | Consulting prototype | docs/consulting/prototype/studio.js:35 | Assignment 4 on source line | Scope/requirement/status/evidence/CAPA payload; assert inert output; status attribute uses enum allowlist |
| T-SEC-001-PROT-05 | Consulting prototype | docs/consulting/prototype/studio.js:35 | Assignment 5 on source line | Scope/requirement/status/evidence/CAPA payload; assert inert output; status attribute uses enum allowlist |
| T-SEC-001-PROT-06 | Consulting prototype | docs/consulting/prototype/studio.js:36 | Assignment 6 on source line | Scope/requirement/status/evidence/CAPA payload; assert inert output; status attribute uses enum allowlist |
| T-SEC-001-PROT-07 | Consulting prototype | docs/consulting/prototype/studio.js:38 | Assignment 7 on source line | Scope/requirement/status/evidence/CAPA payload; assert inert output; status attribute uses enum allowlist |
| T-SEC-001-PROT-08 | Consulting prototype | docs/consulting/prototype/studio.js:39 | Assignment 8 on source line | Scope/requirement/status/evidence/CAPA payload; assert inert output; status attribute uses enum allowlist |

## Additional focused cases

- T-SEC-002 remains a dedicated regression for prototype x.status raw class interpolation at line 35.
- T-SEC-003 covers dangerous URL schemes across relevant source/reference/document fields.
- T-SEC-004 covers event-handler-like imported strings.
- T-SEC-005 verifies route reachability and no unreviewed sink introduction.

## Important limits

- All 39 subcases remain NOT RUN.
- The line references are from source tree baseline 14688fdf0c3417498b076168b4001acb1aebb2c3; re-resolve line numbers at the exact execution commit.
- Canonical, general app and prototype must be run separately.
- No code changes or test hooks are authorized by this plan.
