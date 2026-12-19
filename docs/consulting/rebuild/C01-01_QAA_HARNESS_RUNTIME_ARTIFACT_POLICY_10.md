# QAA-01 — Harness Runtime, Browser Isolation and Artifact Convention

**Date:** 2026-12-19  
**Cycle:** C01-01 / Cycle 80 Step 07  
**Employee owner:** QAA-01  
**Department manager:** IVV-01  
**Independent reviewer:** INSP-QA-07  
**Status:** TEST INFRASTRUCTURE DESIGN — NOT IMPLEMENTED

## 1. Runtime pin policy

- Use the browser automation and browser binaries already available in the repository toolchain; do not download a paid browser or enable a metered service.
- Record exact Playwright package version and browser revision from the lockfile/toolchain.
- If the exact browser binary is absent, mark the suite BLOCKED rather than downloading an unreviewed binary.
- Lockfile and package manager integrity must be checked before execution.
- No floating latest version and no silent browser auto-update during a test run.

## 2. Local server lifecycle

1. Verify selected port is available on loopback.
2. Start static server bound to 127.0.0.1 only.
3. Verify server PID/process and exact served commit/build identity.
4. If port is occupied, choose a deterministic configured fallback from an approved range; if all are unavailable, mark BLOCKED.
5. Confirm all assets resolve from the local server and no unexpected redirect occurs.
6. Shut down server in finally/cleanup path and verify process exit.
7. Server startup/shutdown failure is infrastructure BLOCKED, not an application FAIL.

## 3. Browser isolation

- Fresh context per fixture; no persistent user profile.
- Disable service worker registration or use a disposable context with service worker isolation; verify no stale cached asset is served.
- Block all requests except loopback origin; off-origin attempt fails the test and is captured.
- Set fixed locale, timezone, viewport, reduced-motion and color scheme.
- Capture console, page errors, request failures and navigation events.
- Do not permit clipboard, downloads, external file access or connected account use.
- Never run against the production GitHub Pages URL.

## 4. Artifact convention

Use deterministic paths:
- artifacts/security/<commit-short>/<subcase-id>/<fixture-id>/metadata.json
- artifacts/security/<commit-short>/<subcase-id>/<fixture-id>/dom.txt
- artifacts/security/<commit-short>/<subcase-id>/<fixture-id>/console.txt
- artifacts/security/<commit-short>/<subcase-id>/<fixture-id>/network.txt
- artifacts/security/<commit-short>/<subcase-id>/<fixture-id>/screenshot.png (only when needed)

Metadata records exact environment, input field, expected/actual result, timestamps, tester and verifier. SHA-256 checksums are recorded for each artifact. Artifact files must contain only synthetic test data.

## 5. Telemetry and privacy

- Test runner telemetry must be disabled where supported.
- If telemetry cannot be disabled or verified, execution is BLOCKED.
- No fixture payloads, DOM snapshots or local evidence may be sent to third-party services.
- Network allowlist is loopback only; any off-origin request is an immediate test failure and a security event.
- Logs must not include real facility/customer identifiers, credentials, tokens or evidence.

## 6. Suite status semantics

- PASS: all assertions pass and artifacts exist.
- FAIL: application behavior violates an assertion with reproducible evidence.
- BLOCKED: infrastructure, environment, isolation or evidence capture prerequisite failed.
- NOT RUN: no execution was attempted.
- No aggregate PASS if any case is NOT RUN or BLOCKED.

## 7. Current disposition

**SPECIFICATION ONLY.** Browser/runtime pinning, server lifecycle and artifact naming are defined. No harness code or test run. All 39 sink subcases remain NOT RUN.
