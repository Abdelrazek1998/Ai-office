# QAA-01 — Exact Synthetic Fixture Manifest for 39 Sink Subcases

**Date:** 2026-12-19  
**Status:** FIXTURE SPECIFICATION — NOT EXECUTED  
**Department manager:** IVV-01  
**Independent reviewer:** INSP-QA-07

## Payload and assertion convention

All payloads are synthetic. Each fixture runs alone in an isolated browser profile. Markup-looking strings must remain inert text. Quote-breaking strings must not create new attributes. Event-like strings must not create executable handlers. Dangerous URL schemes must be rejected or remain inert. No real network URL is used.

| Subcase | Fixture ID | Context | Exact synthetic input | Expected assertion |
|---|---|---|---|---|
| T-SEC-001-CAN-01 | FX-SEC-CAN-01 | ATTRIBUTE | QUOTE_BREAK: " onmouseover="QA_ONLY" data-probe="x | No new attribute or event handler; fixed attribute remains unchanged; no script execution. |
| T-SEC-001-CAN-02 | FX-SEC-CAN-02 | RECORD-TEXT | MIXED_TEXT: QA_ONLY <img src=x onerror=QA_ONLY> مرحبا & punctuation | Markup-looking text remains inert; no element/event handler; exact text content preserved. |
| T-SEC-001-CAN-03 | FX-SEC-CAN-03 | RECORD-TEXT | MIXED_TEXT: QA_ONLY <img src=x onerror=QA_ONLY> مرحبا & punctuation | Markup-looking text remains inert; no element/event handler; exact text content preserved. |
| T-SEC-001-CAN-04 | FX-SEC-CAN-04 | RECORD-TEXT | MIXED_TEXT: QA_ONLY <img src=x onerror=QA_ONLY> مرحبا & punctuation | Markup-looking text remains inert; no element/event handler; exact text content preserved. |
| T-SEC-001-CAN-05 | FX-SEC-CAN-05 | RECORD-TEXT | MIXED_TEXT: QA_ONLY <img src=x onerror=QA_ONLY> مرحبا & punctuation | Markup-looking text remains inert; no element/event handler; exact text content preserved. |
| T-SEC-001-CAN-06 | FX-SEC-CAN-06 | RECORD-TEXT | MIXED_TEXT: QA_ONLY <img src=x onerror=QA_ONLY> مرحبا & punctuation | Markup-looking text remains inert; no element/event handler; exact text content preserved. |
| T-SEC-001-CAN-07 | FX-SEC-CAN-07 | RECORD-TEXT | MIXED_TEXT: QA_ONLY <img src=x onerror=QA_ONLY> مرحبا & punctuation | Markup-looking text remains inert; no element/event handler; exact text content preserved. |
| T-SEC-001-CAN-08 | FX-SEC-CAN-08 | RECORD-TEXT | MIXED_TEXT: QA_ONLY <img src=x onerror=QA_ONLY> مرحبا & punctuation | Markup-looking text remains inert; no element/event handler; exact text content preserved. |
| T-SEC-001-CAN-09 | FX-SEC-CAN-09 | RECORD-TEXT | MIXED_TEXT: QA_ONLY <img src=x onerror=QA_ONLY> مرحبا & punctuation | Markup-looking text remains inert; no element/event handler; exact text content preserved. |
| T-SEC-001-CAN-10 | FX-SEC-CAN-10 | RECORD-TEXT | MIXED_TEXT: QA_ONLY <img src=x onerror=QA_ONLY> مرحبا & punctuation | Markup-looking text remains inert; no element/event handler; exact text content preserved. |
| T-SEC-001-CAN-11 | FX-SEC-CAN-11 | RECORD-TEXT | MIXED_TEXT: QA_ONLY <img src=x onerror=QA_ONLY> مرحبا & punctuation | Markup-looking text remains inert; no element/event handler; exact text content preserved. |
| T-SEC-001-CAN-12 | FX-SEC-CAN-12 | RECORD-TEXT | MIXED_TEXT: QA_ONLY <img src=x onerror=QA_ONLY> مرحبا & punctuation | Markup-looking text remains inert; no element/event handler; exact text content preserved. |
| T-SEC-001-CAN-13 | FX-SEC-CAN-13 | ATTRIBUTE | QUOTE_BREAK: " onmouseover="QA_ONLY" data-probe="x | No new attribute or event handler; fixed attribute remains unchanged; no script execution. |
| T-SEC-001-CAN-14 | FX-SEC-CAN-14 | RECORD-TEXT | MIXED_TEXT: QA_ONLY <img src=x onerror=QA_ONLY> مرحبا & punctuation | Markup-looking text remains inert; no element/event handler; exact text content preserved. |
| T-SEC-001-CAN-15 | FX-SEC-CAN-15 | RECORD-TEXT | MIXED_TEXT: QA_ONLY <img src=x onerror=QA_ONLY> مرحبا & punctuation | Markup-looking text remains inert; no element/event handler; exact text content preserved. |
| T-SEC-001-CAN-16 | FX-SEC-CAN-16 | ATTRIBUTE | QUOTE_BREAK: " onmouseover="QA_ONLY" data-probe="x | No new attribute or event handler; fixed attribute remains unchanged; no script execution. |
| T-SEC-001-CAN-17 | FX-SEC-CAN-17 | RECORD-TEXT | MIXED_TEXT: QA_ONLY <img src=x onerror=QA_ONLY> مرحبا & punctuation | Markup-looking text remains inert; no element/event handler; exact text content preserved. |
| T-SEC-001-CAN-18 | FX-SEC-CAN-18 | RECORD-TEXT | MIXED_TEXT: QA_ONLY <img src=x onerror=QA_ONLY> مرحبا & punctuation | Markup-looking text remains inert; no element/event handler; exact text content preserved. |
| T-SEC-001-CAN-19 | FX-SEC-CAN-19 | RECORD-TEXT | MIXED_TEXT: QA_ONLY <img src=x onerror=QA_ONLY> مرحبا & punctuation | Markup-looking text remains inert; no element/event handler; exact text content preserved. |
| T-SEC-001-CAN-20 | FX-SEC-CAN-20 | RECORD-TEXT | MIXED_TEXT: QA_ONLY <img src=x onerror=QA_ONLY> مرحبا & punctuation | Markup-looking text remains inert; no element/event handler; exact text content preserved. |
| T-SEC-001-CAN-21 | FX-SEC-CAN-21 | REPORT-TEXT | HTML_TEXT: <b>QA_ONLY_مرحبا</b> & text | Inert text in intended node; no unexpected element or attribute; visible text preserved. |
| T-SEC-001-GEN-01 | FX-SEC-GEN-01 | RECORD-TEXT | MIXED_TEXT: QA_ONLY <img src=x onerror=QA_ONLY> مرحبا & punctuation | Markup-looking text remains inert; no element/event handler; exact text content preserved. |
| T-SEC-001-GEN-02 | FX-SEC-GEN-02 | RECORD-TEXT | MIXED_TEXT: QA_ONLY <img src=x onerror=QA_ONLY> مرحبا & punctuation | Markup-looking text remains inert; no element/event handler; exact text content preserved. |
| T-SEC-001-GEN-03 | FX-SEC-GEN-03 | RECORD-TEXT | MIXED_TEXT: QA_ONLY <img src=x onerror=QA_ONLY> مرحبا & punctuation | Markup-looking text remains inert; no element/event handler; exact text content preserved. |
| T-SEC-001-GEN-04 | FX-SEC-GEN-04 | RECORD-TEXT | MIXED_TEXT: QA_ONLY <img src=x onerror=QA_ONLY> مرحبا & punctuation | Markup-looking text remains inert; no element/event handler; exact text content preserved. |
| T-SEC-001-GEN-05 | FX-SEC-GEN-05 | RECORD-TEXT | MIXED_TEXT: QA_ONLY <img src=x onerror=QA_ONLY> مرحبا & punctuation | Markup-looking text remains inert; no element/event handler; exact text content preserved. |
| T-SEC-001-GEN-06 | FX-SEC-GEN-06 | RECORD-TEXT | MIXED_TEXT: QA_ONLY <img src=x onerror=QA_ONLY> مرحبا & punctuation | Markup-looking text remains inert; no element/event handler; exact text content preserved. |
| T-SEC-001-GEN-07 | FX-SEC-GEN-07 | RECORD-TEXT | MIXED_TEXT: QA_ONLY <img src=x onerror=QA_ONLY> مرحبا & punctuation | Markup-looking text remains inert; no element/event handler; exact text content preserved. |
| T-SEC-001-GEN-08 | FX-SEC-GEN-08 | RECORD-TEXT | MIXED_TEXT: QA_ONLY <img src=x onerror=QA_ONLY> مرحبا & punctuation | Markup-looking text remains inert; no element/event handler; exact text content preserved. |
| T-SEC-001-GEN-09 | FX-SEC-GEN-09 | RECORD-TEXT | MIXED_TEXT: QA_ONLY <img src=x onerror=QA_ONLY> مرحبا & punctuation | Markup-looking text remains inert; no element/event handler; exact text content preserved. |
| T-SEC-001-GEN-10 | FX-SEC-GEN-10 | RECORD-TEXT | MIXED_TEXT: QA_ONLY <img src=x onerror=QA_ONLY> مرحبا & punctuation | Markup-looking text remains inert; no element/event handler; exact text content preserved. |
| T-SEC-001-PROT-01 | FX-SEC-PROT-01 | DOM-TEXT | HTML_TEXT: <svg onload=QA_ONLY>probe</svg> | Text node only; no SVG element, event handler, or executable node. |
| T-SEC-001-PROT-02 | FX-SEC-PROT-02 | RECORD-TEXT | MIXED_TEXT: QA_ONLY <img src=x onerror=QA_ONLY> مرحبا & punctuation | Markup-looking text remains inert; no element/event handler; exact text content preserved. |
| T-SEC-001-PROT-03 | FX-SEC-PROT-03 | RECORD-TEXT | MIXED_TEXT: QA_ONLY <img src=x onerror=QA_ONLY> مرحبا & punctuation | Markup-looking text remains inert; no element/event handler; exact text content preserved. |
| T-SEC-001-PROT-04 | FX-SEC-PROT-04 | RECORD-TEXT | MIXED_TEXT: QA_ONLY <img src=x onerror=QA_ONLY> مرحبا & punctuation | Markup-looking text remains inert; no element/event handler; exact text content preserved. |
| T-SEC-001-PROT-05 | FX-SEC-PROT-05 | ATTRIBUTE | QUOTE_BREAK: " onmouseover="QA_ONLY" data-probe="x | No new attribute or event handler; fixed attribute remains unchanged; no script execution. |
| T-SEC-001-PROT-06 | FX-SEC-PROT-06 | RECORD-TEXT | MIXED_TEXT: QA_ONLY <img src=x onerror=QA_ONLY> مرحبا & punctuation | Markup-looking text remains inert; no element/event handler; exact text content preserved. |
| T-SEC-001-PROT-07 | FX-SEC-PROT-07 | RECORD-TEXT | MIXED_TEXT: QA_ONLY <img src=x onerror=QA_ONLY> مرحبا & punctuation | Markup-looking text remains inert; no element/event handler; exact text content preserved. |
| T-SEC-001-PROT-08 | FX-SEC-PROT-08 | RECORD-TEXT | MIXED_TEXT: QA_ONLY <img src=x onerror=QA_ONLY> مرحبا & punctuation | Markup-looking text remains inert; no element/event handler; exact text content preserved. |

## Execution controls

- Re-resolve source file/line at execution commit; baseline line numbers are not permanent locators.
- Use a fresh isolated profile with synthetic-only storage. Record pre-run storage state and reset afterward.
- Capture exact commit, browser/OS/viewport, DOM snapshot, console and network evidence, tester and independent verifier.
- A fixture is PASS only if all context-specific assertions succeed. Missing harness/evidence = NOT RUN, not PASS.
- No test is authorized against deployed application or real customer/site data.
