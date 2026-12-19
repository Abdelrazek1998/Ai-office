# IVV-01 — QA Manager Review of Isolated 39-Sink Harness Specification

**Date:** 2026-12-19  
**Cycle:** C01-01 / Cycle 80 Step 04  
**Employee owner:** QAA-01  
**Department manager:** IVV-01  
**Independent reviewer:** INSP-QA-07  
**Status:** ACCEPT FOR INDEPENDENT REVIEW WITH REWORK

## Manager review

The harness specification includes:
- exact commit and route isolation;
- loopback-only local server and off-origin request failure;
- separate route suites for general, canonical and prototype surfaces;
- synthetic fixture execution through real input boundaries;
- DOM, attribute, URL, console and network assertions;
- deterministic browser settings and clean-context requirements;
- explicit evidence metadata and independent rerun.

## Required rework

1. Define a pinned browser/runtime version policy without adding paid services or downloads that violate zero-cost constraints.
2. Define test server lifecycle and port collision behavior.
3. Ensure service workers/cache are disabled or isolated to avoid stale assets.
4. Capture screenshot only when visually relevant; DOM snapshots and logs remain primary security evidence.
5. Verify the test runner itself does not leak fixture values to external telemetry.
6. Define a deterministic test ID to artifact path convention.
7. Separate test infrastructure failure from application failure; infrastructure failure is BLOCKED, not FAIL or PASS.

## IVV-01 disposition

**ACCEPT FOR INDEPENDENT REVIEW WITH REWORK.** No harness implementation, no test execution, no security clearance and no release approval.
