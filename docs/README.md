
## Root dashboard source checks

A dependency-free Node.js test suite is provided at tests/ai-office-dashboard.test.mjs.

Run it from the repository root with:

    node --test tests/ai-office-dashboard.test.mjs

The checks cover source structure and selected safeguards only. They do not simulate a browser, verify localStorage interactions at runtime, or replace keyboard, screen-reader, visual RTL, mobile-device or security testing. Node.js is required to run the suite; no package installation is needed.
