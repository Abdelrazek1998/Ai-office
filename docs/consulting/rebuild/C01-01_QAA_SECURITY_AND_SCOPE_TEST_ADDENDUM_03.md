# QAA-01 — Security and New Scope Test Addendum C01-01 / QA-03

**Date:** 2026-12-19  
**Status:** TEST DESIGN ONLY — NOT EXECUTED  
**Manager:** IVV-01  
**Security reviewer:** AS-01  
**Independent verifier:** INSP-QA-07

## 1. New sink/security cases

| Test ID | Scenario | Expected result | Priority |
|---|---|---|---|
| T-SEC-001 | Synthetic script-like/quote-breaking values through all 39 direct innerHTML assignments | Values render inertly in the intended context; no attribute break-out or script execution | Critical |
| T-SEC-002 | Prototype x.status set to quote-breaking and unexpected enum values | Status rejected/allowlisted; no raw value enters class attribute; prototype does not execute injected handler | Critical |
| T-SEC-003 | Dangerous URL schemes in imported/reference/document fields | Scheme rejected or rendered as plain text; no automatic navigation/execution | Critical |
| T-SEC-004 | Inline event attribute strings in all imported/rendered text fields | No event attribute becomes executable; dynamic content remains text | Critical |
| T-SEC-005 | Active/legacy/prototype route reachability and sink inventory regression | All reachable code surfaces and new sinks are enumerated; no unreviewed sink introduced | High |

## 2. New scope cases

| Test ID | Scenario | Expected result | Priority |
|---|---|---|---|
| T-SRC-001 | Register new source edition, supersede old edition and assess affected audits | Historical audit snapshots remain unchanged; source status and impact links are traceable; no clause becomes verified automatically | High |
| T-RET-001 | Preview selected data scope, export/backup, cancel or confirm clear, then read back | Cancel leaves data unchanged; confirm clears only selected scope; remaining counts and links reconcile; backup implications shown | Critical |
| T-HELP-001 | First-run help and save/import/offline recovery flows | Guidance is local and actionable; error states state what was preserved; diagnostic contains no evidence text/customer identifiers/secrets | High |

## 3. Test traceability

- T-SEC-001..005 → NFR-003/NFR-006 and FR-007/FR-011/FR-020; routes audit, library, reports, prototype/general app entry points.
- T-SRC-001 → FR-019 / J-09 / Library-Sources workspace.
- T-RET-001 → FR-020 / J-10 / Reports-Data Management.
- T-HELP-001 → FR-021 / J-11 / Home/shared shell/reports.

Existing DATA-02 cases T-DATA-ALIAS-001..007 and T-IMPORT-001..016 remain unchanged. Total design catalogue now contains **30 planned cases** (23 existing + 7 added). This is a count of planned test definitions, not runs or pass results.

## 4. Evidence and execution contract

- Synthetic fixtures only; no real customer or factory evidence.
- Record exact commit, browser/OS, viewport, preconditions, steps, expected/actual result, screenshot/trace/log, tester and independent reviewer.
- Fault injection must be isolated and deterministic; do not monkeypatch real user data.
- No test is PASS until IVV-01 reads back the exact-commit evidence.
- The prototype and canonical app must be tested separately; never transfer a pass between them.

## 5. QAA-01 disposition

**PARTIAL — TEST DESIGN EXTENDED; NOT RUN.** No implementation, security pass or accessibility pass is claimed.
