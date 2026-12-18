# Development Toolchain Assessment & Adoption Record — 01

**Date:** 2026-12-19  
**Branch:** `rebuild/consulting-app-from-zero`  
**Owner:** DSA-01 (architecture and integration)  
**Delivery coordinator:** PM-01  
**Specialist roles:** DevOps Engineer, Senior Frontend Engineer, UI/UX Designer, QA Automation Engineer, Application Security Engineer, AI Tools & Skills Researcher  
**Oversight:** OP-01 / GM-01 / PCH-01  
**Status:** PARTIAL IMPLEMENTATION — toolchain CI added; first run pending

## 0. Specialist assignment and accountability

These are project-specific specialist hats performed sequentially within the existing virtual office governance; they do not create duplicate permanent employees or imply background agents.

| Specialist | Accountable scope | Required evidence |
|---|---|---|
| DevOps Engineer (DV-01) | CI workflows, runner selection, reproducible setup, artifacts and rollback | Workflow YAML, runner/billing check, completed run links |
| Senior Frontend Engineer (FE-01) | Preserve canonical vanilla app, assess browser compatibility and dependency impact | Source diff, runtime behavior, regression evidence |
| UI/UX Designer (UX-01) | Apply existing design skills and PDD-approved system without introducing a competing design language | Design-system mapping, route/state review, visual evidence |
| QA Automation Engineer (QAA-01) | Playwright smoke/regression, screenshots, responsive checks and axe automation | Re-runnable tests, reports, failure logs and retests |
| Application Security Engineer (AS-01) | Threat review, secrets hygiene, dependency/supply-chain checks and scoped ZAP assessment | Scope statement, scan configuration, findings and remediation |
| AI Tools & Skills Researcher (ATR-01) | Verify upstream source, license, data access, authentication, cost ceilings and compatibility | Source URLs, license evidence, cost decision and install/readback proof |
| DSA-01 | Overall architecture and integration owner; resolves conflicts and protects existing data contracts | Approved implementation plan and readback |
| PM-01 | Task IDs, dependencies, owners, acceptance criteria and change/rollback log | Task register and stage-gate record |

No specialist may approve its own implementation. OP-01 checks operational preservation; IVV-01 and IA-01 independently verify evidence; GM-01 issues the stage decision.

## 1. Decision summary

The requested toolchain is adopted as a governed evaluation stream, not as permission to migrate the application or add production dependencies.

The canonical consulting application remains the existing static HTML/CSS/JavaScript application with local/offline storage. The root of this branch has no `package.json` or lockfile. The GitHub Actions workflows install test dependencies ephemerally; they do not add runtime dependencies to the app or mutate package manifests.

No paid API, subscription, card-required trial, external credential, secret, database, or account permission was added.

## 2. Environment facts and limits

| Item | Verified state |
|---|---|
| Project runtime | Static HTML/CSS/JS; canonical app at `docs/consulting/` |
| Root package manifest | `package.json` absent at inspected branch ref |
| Node in existing CI | Node 22; latest observed smoke log reports Node 22.24.0 |
| Git in existing CI | Git 2.56.1 in observed runner cleanup log |
| npm version | Not captured in the existing workflow logs |
| Local developer machine | Not accessible from this repository session; local Node/npm/Git versions are UNKNOWN |
| Canonical app browser suite | PASS in run 297, job 155521223536, commit `cb4e2dbd65b389fea80397c8565d07f3dfdcfa60` |
| Prototype browser suite | FAIL in run 20, job 155521440054; backup download event timed out at 30 seconds |
| Release | Not authorized |

The canonical app and the experimental prototype are separate targets. A pass in one is not evidence that the other passes.

## 3. Core requested tools

| Tool | License / cost model | Fit and risk | Decision |
|---|---|---|---|
| Playwright Test / Library | Apache-2.0; open-source packages, no subscription | Already used in canonical CI for browser smoke tests, screenshots and responsive states. Browser binaries are downloaded by the runner. | ADOPTED in ephemeral CI; canonical suite has an observed PASS. |
| Official Playwright CLI `@playwright/cli` | Apache-2.0; npm package, no paid service | Agent-oriented interactive browser CLI, distinct from the Playwright Test runner. Requires Node 20+. Not needed as a runtime app dependency. | Added a pinned ephemeral CI installation and `--help` smoke check. Result PENDING first run. |
| Context7 MCP | Free tier currently documents 1,000 API calls/month for public libraries; hosted service, OAuth/API-key authentication | Helpful for current library documentation, but it is not fully local. Usage is quota-limited and the service can charge for usage above included amounts. This project has no framework dependency manifest to drive meaningful lookups yet. | DEFERRED. No account linking, OAuth, key, MCP endpoint or billing change without explicit review. |
| UI/UX Pro Max (interpreted as “Skill UI”) | Upstream root license MIT; local project copy retains MIT notice | The project already contains local reference files: `SKILL.md`, `LICENSE`, `pro-rules.md`, `quick-reference.md`. It does not contain the upstream CLI, Python search script or searchable data bundle; therefore the copied material is reference guidance, not an executable search tool. | EXISTING REFERENCE ONLY; no duplicate install. Continue manual application of its rules. |
| Strix | Apache-2.0; agent itself is open source | Requires Docker and an LLM provider key; fully local operation requires a locally served model such as Ollama/vLLM plus suitable compute. No local Docker/model environment has been verified. Active testing must remain limited to this owned project and a controlled local target. | DEFERRED; do not install/run until a local-model lab and safe target are verified. |

### UI/UX Pro Max license note

The project's local copy includes only the root MIT license and reference documents listed above. The upstream full distribution also contains a `ui-styling` subskill whose frontmatter says MIT while its adjacent `LICENSE.txt` contains Apache-2.0 text. The root project and CLI metadata declare MIT, but this subskill-level mismatch is a reason not to copy the full CLI/subskill bundle into this project until upstream licensing is unambiguous. The project has not copied that subskill.

## 4. Additional tools evaluated

| Tool | License | Use in this project | Decision |
|---|---|---|---|
| axe-core 4.14.1 | MPL-2.0 | Automated WCAG checks on each canonical route, executed in Playwright; automated results do not replace keyboard/screen-reader testing. | ADDED to ephemeral toolchain CI; first result pending. |
| Lighthouse / Lighthouse CI | Apache-2.0 | Performance, accessibility, SEO and offline regression budgets. Useful after a deterministic local preview/build command exists. | DEFERRED until a stable local preview command and baseline are defined. |
| OWASP ZAP | Apache-2.0 core; add-ons have their own licenses | Passive baseline scan against a local test server; active scan only against an explicitly scoped owned test target. | DEFERRED until a stable local test environment exists. |
| Semgrep Community Edition | Community engine is free; rule licensing differs from engine licensing | Useful SAST, but Semgrep-maintained rules have a separate license with internal/non-competing/non-SaaS restrictions. | NOT ADOPTED for this product until a suitable rule set/license is selected. |
| Vitest | MIT | Unit/component tests become useful if a modular JS/TS build is introduced. Current app is static and Playwright covers current workflows. | DEFERRED; avoid duplicate test runners today. |
| D3.js | ISC | Useful for custom, data-backed visualizations, not a general dashboard decoration dependency. | NOT INSTALLED; add only for a validated chart requirement. |
| Three.js | MIT | Could power an interactive process map, but adds bundle/performance/accessibility complexity. | Separate proof-of-value only; not part of the toolchain installation. |
| Playwright screenshot comparisons | Part of existing Playwright capability | Baseline visual regression without a hosted service; requires stable screenshots and controlled fonts/viewport. | Existing screenshots retained; visual-diff gate deferred until design stabilizes. |

## 5. Work implemented in this increment

### 5.1 New repeatable accessibility test

Added `tests/consulting-accessibility.js`.

It:
- serves the canonical application locally from `docs/consulting/`;
- launches Chromium through Playwright;
- injects axe-core from the pinned local npm package;
- scans all six canonical routes at both 390px mobile and 1440px desktop widths (12 route/viewport states);
- evaluates WCAG 2.0 A/AA, WCAG 2.1 A/AA, WCAG 2.2 AA and axe best-practice tags;
- writes `artifacts/accessibility-report.json`;
- fails the job on critical or serious violations and reports moderate/minor findings for triage.

This is an automated screening layer, not a claim of WCAG conformance. Manual keyboard, focus-order, zoom, contrast-context and screen-reader review remains mandatory.

### 5.2 New isolated CI workflow

Added `.github/workflows/consulting-toolchain-quality.yml`.

The workflow:
- runs only on the isolated rebuild branch, relevant consulting paths, or manual dispatch;
- uses read-only repository permissions;
- installs the official Playwright CLI ephemerally and checks `playwright-cli --help`;
- installs pinned Playwright and axe-core packages with `--no-save --no-package-lock`;
- installs Chromium and runs the accessibility scan;
- uploads only the generated JSON report with one-day retention;
- does not modify app runtime dependencies, project manifests, database or production configuration.

The workflow's first run is pending. No installation or test success is claimed until its completed run is read back.

### 5.3 Existing canonical browser CI evidence

Canonical quality run 297 completed successfully:
- JavaScript syntax validation: PASS.
- Playwright browser smoke tests: PASS.
- UI screenshots: uploaded successfully.
- HTML hooks, CSS structure, contrast token pairs and offline cache checks: PASS.

This is evidence for the exact commit tested, not a blanket guarantee that every possible UI state is defect-free.

### 5.4 Existing prototype failure remains open

Prototype quality run 20 failed:
- Playwright and Chromium installation succeeded.
- JavaScript syntax validation succeeded.
- Browser suite failed because no download event occurred within 30 seconds at the JSON backup assertion.

Do not weaken the assertion or use forced clicks. The backup behavior must be diagnosed and retested independently.

## 6. Cost and privacy controls

- npm packages selected here are open-source and do not require a paid account to install.
- GitHub Actions uses the standard `ubuntu-latest` runner on a public repository; GitHub documents standard hosted runners for public repositories as free. Larger runners are prohibited.
- The workflow does not change billing settings or add a payment method. Artifact retention is limited to one day to reduce storage.
- GitHub account-specific billing settings and any accumulated artifact/storage usage are not visible to this workflow. No claim is made about the user's account billing configuration.
- No secrets, environment variables containing credentials, user records, production data or private files are included in the new test.
- Browser tests use synthetic fixture data only.
- No external API is called by the new accessibility scan; axe-core is loaded from the ephemeral local npm install.

## 7. Reproducible commands

Run from the repository root on a machine with Node.js 20+ and npm:

```bash
npm install --global @playwright/cli@0.1.26
playwright-cli --help

npm install --no-save --no-package-lock playwright@1.66.1 axe-core@4.14.1
npx playwright install chromium
node --check tests/consulting-accessibility.js
node tests/consulting-accessibility.js
```

Existing canonical smoke test:

```bash
node tests/consulting-smoke.js
```

These commands are not a substitute for the GitHub Actions evidence. The project currently does not have a root package manifest, so these dependencies are intentionally installed only for the test session.

## 8. Outstanding work / release blockers

1. Read the first toolchain workflow result; fix critical/serious axe findings without hiding rules or suppressing evidence.
2. Triage moderate/minor accessibility findings; complete manual keyboard and screen-reader review.
3. Resolve the prototype JSON backup timeout and obtain a full passing run.
4. Add console and failed-request assertions to the canonical suite if not already covered; retain trace/screenshot evidence for failures.
5. Establish a repeatable local preview command before adding Lighthouse CI.
6. Establish a disposable local test environment before ZAP passive/active scans; no production target scans.
7. Review dependency licenses and supply-chain provenance whenever the actual application framework/build dependencies are selected.
8. Do not add React, Vite, TypeScript, D3, Three.js, a database, or hosted APIs as part of this toolchain task. Those require separate architecture decisions and evidence.
9. Do not merge, deploy, or replace the public application based on toolchain checks alone.

## 9. Board disposition

**GM-01:** ACCEPT the toolchain stream with staged gates; do not call the task complete yet.  
**OP-01:** ACCEPT the preservation and zero-cost controls; canonical workflows and local-data behavior remain authoritative.  
**IVV-01:** Canonical app browser gate PASS for run 297; prototype gate FAIL for run 20; new axe/CLI workflow pending.  
**IA-01:** No account permissions, secrets, billing settings, production data or external target scope changed.  
**PCH-01:** Continue on the isolated branch. Release remains unauthorized.

## 10. Official references

- Playwright CLI docs: https://playwright.dev/docs/getting-started-cli
- Playwright CLI package: https://www.npmjs.com/package/@playwright/cli
- axe-core: https://github.com/dequelabs/axe-core
- Playwright accessibility guidance: https://playwright.dev/docs/accessibility-testing
- Context7 plans: https://github.com/upstash/context7/blob/master/docs/plans-pricing.mdx
- Context7 installation/authentication: https://context7.com/docs/installation
- Strix open-source requirements: https://www.strix.ai/open-source-pentesting
- Strix quickstart: https://github.com/usestrix/strix/blob/main/docs/quickstart.mdx
- Lighthouse CI: https://github.com/GoogleChrome/lighthouse-ci
- OWASP ZAP setup: https://www.zaproxy.org/getting-started/
- Semgrep Community Edition: https://semgrep.dev/products/community-edition/
- Semgrep rule license notice: https://semgrep.dev/blog/2024/important-updates-to-semgrep-oss
- GitHub Actions public runner billing: https://docs.github.com/en/actions/concepts/billing-and-usage


## 11. Final verification update — 2026-12-19

This section supersedes the earlier pending statements in this assessment.

### Completed runs and evidence
- Official Playwright CLI and pinned ephemeral Playwright/axe-core setup completed successfully in toolchain run #21 (ID `50410418206`).
- The accessibility report artifact `17276277630` was downloaded and inspected. It contains six canonical routes at 390px and 1440px (12 states total), each with an empty violations array.
- Canonical browser regression run #328 (ID `50410430216`) passed on code verification commit `29dc9858ec0bdd9413ec9c7278067ad9fcce209f`. Its log confirms setup validation, audit evidence, CAPA gates, document editing, backup/restore, hostile-backup sanitization, responsive layouts, local persistence and offline reload.
- Prototype browser regression run #23 (ID `50407400057`) passed, including backup behavior and responsive/keyboard checks.
- The toolchain run's commit `881717d501dc31fb9838eef1bb66302d52455f4a` differs from the canonical code verification commit only by the service-worker cache version bump. Canonical run #328 covers the latest cache/offline shell; HTML/CSS/application JS and accessibility test source were unchanged between the commits.

### Independent assurance and disposition
- IVV-01: ACCEPT for DEV-ENV-001, based on the completed runs and inspected artifact.
- IA-01: ACCEPT WITH LIMITATIONS; read-only CI permission and ephemeral dependency installation verified by source review. Account-specific billing settings and production security posture are not visible from repository evidence.
- GM-01: FINAL ACCEPT; DEV-ENV-001 CLOSED.
- PCH-01: accepted closeout and confirmed no blocker remains within the defined toolchain task scope.

### Remaining limitations — separate product/release gates
- Real assistive-technology/screen-reader testing remains outstanding; axe is automated screening, not proof of full WCAG conformance.
- No SAST/DAST clearance is claimed. ZAP remains deferred until a disposable local target is available; Semgrep CE remains deferred pending compatible rule licensing.
- Lighthouse CI remains deferred until a deterministic preview and performance baseline exist.
- Context7 and Strix remain deferred; no credentials or hosted services were connected.
- The application remains a static/local-first prototype using LocalStorage; IndexedDB, production database, authentication, sync and secure evidence storage are outside this toolchain task.
- Toolchain results do not establish standards-clause accuracy, food-safety compliance or production readiness.
- Account-specific GitHub billing state and local developer machine versions were not independently inspected.

### Release and safety boundary
No merge to main, deployment, Pages configuration change, permission/collaborator change, secrets action, billing change or external service connection was performed. The published application remains untouched. Closing DEV-ENV-001 does not authorize release of the rebuilt application.
