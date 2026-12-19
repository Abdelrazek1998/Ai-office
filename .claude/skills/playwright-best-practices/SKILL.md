---
name: playwright-best-practices
description: Playwright E2E, accessibility, responsive/mobile, offline PWA and regression testing guidance for Food Safety Atlas.
license: MIT
metadata:
  author: currents.dev
  version: "1.2"
  upstream: https://github.com/currents-dev/playwright-best-practices-skill
---

# Playwright Best Practices

Adapted from the upstream MIT-licensed skill. Read the focused local references before test implementation:
- Responsive/mobile: references/mobile-testing.md
- Accessibility: references/accessibility.md
- Offline/service workers: references/service-workers.md

## Project test priorities
1. Verify core flows: create assessment, scope selection, audit status, evidence, NC/CAPA, document edit, report, backup and restore.
2. Verify every visible control has a real state transition and accessible name.
3. Test RTL content and mixed Arabic/English identifiers.
4. Test 320, 360, 390, 768, 1024 and desktop viewports; inspect screenshots rather than relying only on DOM assertions.
5. Test keyboard focus, reduced motion, validation, error recovery and touch targets.
6. Test browser reload, local persistence, backup compatibility and offline reload/service-worker behavior.
7. Fail on uncaught page errors and unexpected console errors; inspect failed traces.
8. Avoid brittle selectors and fixed sleeps. Prefer role/label/test-id locators and web-first assertions.
9. Keep tests deterministic and isolate localStorage between tests.
10. Never claim visual QA from a passing headless smoke test without inspecting screenshots.

## Release rule
Run the relevant suite after every change. If a browser cannot be launched in the current environment, report the exact limitation and mark browser verification NOT TESTED.
