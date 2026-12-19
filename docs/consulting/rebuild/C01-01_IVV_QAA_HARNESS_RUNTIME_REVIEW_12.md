# IVV-01 — QA Manager Review of Harness Runtime and Artifact Policy

**Date:** 2026-12-19  
**Cycle:** C01-01 / Cycle 80 Step 07  
**Employee owner:** QAA-01  
**Department manager:** IVV-01  
**Independent reviewer:** INSP-QA-07  
**Status:** ACCEPT FOR INDEPENDENT REVIEW WITH OPEN ITEMS

## Manager verification

- Browser and Playwright versions must be pinned from the existing lockfile/toolchain.
- Missing browser binaries result in BLOCKED; no unreviewed download.
- Static server is loopback-only with explicit startup, port and shutdown checks.
- Service worker/cache isolation must be verified.
- Artifact naming is deterministic and includes exact commit, subcase and fixture.
- Telemetry must be disabled or verified absent; otherwise execution is blocked.
- PASS/FAIL/BLOCKED/NOT RUN semantics are separated.

## Remaining work

1. Specify artifact manifest format and required checksums.
2. Define deterministic local server identity proof and route list.
3. Verify all fixture inputs are synthetic and no real profile is used.
4. Add cleanup failure handling and post-run verification.
5. Keep 39 cases NOT RUN until executable harness and evidence exist.

## IVV-01 disposition

**ACCEPT FOR INDEPENDENT REVIEW WITH OPEN ITEMS.** No harness code or test execution.
