# QAA-01 — Cycle 100 Fixture Metadata and Harness Reproducibility

**Date:** 2026-12-19  
**Cycle:** C01-01 / Cycle 100 Step 04  
**Employee owner:** QAA-01  
**Department manager:** IVV-01  
**Independent reviewer:** INSP-QA-07  
**Status:** SPECIFICATION ONLY — ALL TESTS NOT RUN

## Baseline evidence

- Fixture register SHA: \`ceb5d303fc4fc1f820fb5c9f48e93f2ec8a99f75\`.
- Harness specification SHA: \`7f2f9173f22d9021edc9c7f9473c8fa50a5b84c0\`.
- Three source groups: canonical consulting app (21), general app (10), prototype (8).
- Existing fixture register assigns stable IDs FX-SEC-CAN-01..21, FX-SEC-GEN-01..10 and FX-SEC-PROT-01..08.
- No executable harness or test run exists.

## Required metadata additions per fixture

| Field | Acceptance requirement |
|---|---|
| Fixture ID | Unique stable ID and manifest version |
| Test ID | Stable T-SEC-001 route-specific subcase |
| Exact source | File, blob SHA, line and token/statement index |
| Input boundary | Form field, import field, storage value or internal enum |
| Rendering route | Exact HTML entry and state trigger |
| Context | DOM text, attribute, enum/class, URL, option, mixed |
| Synthetic value | Named fixture ID and deterministic payload class; no real user data |
| Expected result | Explicit DOM text/attribute/class/URL assertions |
| Negative assertion | No breakout, unexpected node, handler, script or navigation |
| Isolation | Loopback-only origin, disposable context, no external requests |
| Artifact | DOM snapshot/trace/screenshot/log with checksum and exact commit |
| Status | PASS / FAIL / BLOCKED / NOT RUN, never inferred |

## Reconciliation notes

- Existing 39-case fixture register has route/file/context categories, but not yet a proven one-to-one source token and input-boundary mapping for every case.
- The canonical script has 18 lines containing direct innerHTML assignments, with 21 lexical assignment tokens. The source mapping must be token-level, not one row per line.
- Prototype and general app require separate suites and exact current blob SHA readback.
- Fixture metadata must not imply tests have run.

## Reproducibility protocol

1. Pin exact repository commit and source blob SHAs.
2. Use local loopback server only and disposable browser context.
3. Block every non-loopback network request.
4. Pin browser/runtime versions from existing free local installation; no download or install that incurs cost.
5. Reset only synthetic test origin storage; verify clean state.
6. Record test command, environment, artifacts and SHA-256.
7. Any environment prerequisite unavailable without a paid service is BLOCKED, not bypassed.

## QAA-01 disposition

**ACCEPT AS METADATA / REPRODUCIBILITY SPECIFICATION.** 39 tests remain NOT RUN. No test code, application code, hosted workflow or deployed route was modified or executed.
