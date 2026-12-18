# Board Resolution BR-TOOLCHAIN-01 — Development Environment & Quality Tooling

**Date:** 2026-12-19  
**Project:** FSA-REBUILD-2026-01  
**Task ID:** DEV-ENV-001  
**Authority:** Principal's explicit delegation recorded in BR-001-A1  
**Chair / oversight:** PCH-01  
**Executive decision owner:** GM-01  
**Accountable implementation owner:** DSA-01  
**Coordinator:** PM-01  
**Independent assurance:** IVV-01 / IA-01  
**Knowledge record:** KM-01  
**Status:** ACCEPT WITH CONDITIONS — TOOLCHAIN TASK NOT CLOSED

## 1. KM-01 continuity briefing to PCH-01

KM-01 retrieved the Principal's standing instruction before this continuation:
- KM-01 must retrieve prior context and decisions before continuing existing work, then brief PCH-01.
- The Board, not the Principal, makes and executes routine reversible project decisions within the delegated scope.
- Every task needs one owner, acceptance criteria, evidence, independent review, read-back and an explicit GM-01 decision.
- No task may be marked complete because a role was assigned or a plan was written.
- Return to the Principal with a decision/outcome report, not a routine approval question.

KM-01 also read back office/OPERATING_BOARD.md, BOARD_GOVERNANCE_ADDENDUM_01.md, PHASE2_EXECUTION_DIRECTIVE_01.md, and DEVELOPMENT_TOOLCHAIN_ASSESSMENT_01.md. No conflict with the Principal's hard constraints was found.

## 2. Board finding on the previous assistant response

**Finding: PROCESS NONCONFORMANCE.**

The previous response reported an assessment and implementation state without first presenting a recorded Board resolution or a KM-01 continuity briefing. This bypassed the agreed governance loop. The technical work is not automatically invalidated, but its decision authority and acceptance must now be regularized through this resolution and independent evidence.

## 3. Decision

**GM-01 DECISION: ACCEPT WITH CONDITIONS.**  
**PCH-01 CHALLENGE: ACCEPT the bounded toolchain direction; REJECT any claim that the full task is complete.**  
**OP-01: ACCEPT preservation controls; require canonical application regression evidence after each relevant change.**  
**IVV-01: ACCEPT the existing canonical browser run #301 as evidence for its tested commit only; new axe workflow is not yet accepted.**  
**IA-01: ACCEPT zero-secret/read-only/isolated workflow controls by source inspection; runtime security posture and account billing state are not independently verified.**  
**KM-01: Record this decision and maintain continuity.**

### 3.1 Approved now

1. Keep Playwright Test/Library as the primary browser regression harness.
2. Keep official @playwright/cli as an ephemeral, auxiliary agent-browser tool; no permanent app dependency.
3. Add axe-core as an ephemeral automated accessibility scan for the six canonical routes at mobile (390px) and desktop (1440px) widths.
4. Keep test packages pinned and installed with --no-save --no-package-lock; do not create a root package manifest solely for tooling.
5. Keep CI permissions read-only and execute only on the isolated rebuild branch.
6. Keep the current canonical app as the functional preservation baseline. Prototype tests remain a separate suite and cannot substitute for canonical application coverage.
7. Preserve screenshots and machine-readable accessibility reports only as short-retention test evidence.

### 3.2 Deferred / rejected for now

- Context7: DEFER. Hosted MCP/authentication and usage/billing ceiling are not necessary for the current static application; no connection or credential.
- Strix: DEFER. Docker/local model environment and safe test lab are not verified; no provider key.
- Lighthouse CI: DEFER until a deterministic preview/serve command and performance baseline are established.
- OWASP ZAP: DEFER until a disposable local target and explicit scan scope are established.
- Semgrep CE: DO NOT ADOPT until a rule set with compatible license terms is selected.
- Vitest: DEFER while the application remains static vanilla JS and the existing browser suite is sufficient.
- D3/Three.js: not toolchain dependencies; require separate product use-case and performance/accessibility proof.
- Do not install every popular tool merely to satisfy a list.

## 4. Corrective action — CI run churn

The first toolchain workflow used a broad docs/consulting/** push path. Consecutive documentation updates triggered repeated runs and cancellations before a stable result could be read.

**Board directive:** narrow automatic push/PR path filters to the actual test script and workflow file. Documentation-only updates must not trigger browser installs. Keep manual workflow_dispatch available. Do not weaken test assertions or use forced interactions.

## 5. Acceptance criteria and current evidence

| Criterion | Evidence / status |
|---|---|
| Existing canonical browser suite | PASS — run #301, commit 1b47aa29d4b149694ee550688d78e207715a355f; applies only to that tested commit |
| Official Playwright CLI installation and help | Step succeeded in toolchain run #1, but run was cancelled during Chromium installation before the scan |
| Pinned Playwright/axe packages install | Step succeeded in toolchain run #1 |
| Chromium installation | Incomplete/unconfirmed in first run; later runs were cancelled during trigger churn |
| axe scan of 12 route/viewport states | PENDING |
| JSON accessibility report artifact | PENDING |
| Prototype full browser suite | FAIL — backup download event timeout; separate defect remains open |
| Local Node/npm/Git versions | UNKNOWN; this repository session cannot inspect the Principal's local machine |
| Zero-cost/account billing | No paid service or billing setting was activated; account-specific billing state is not visible |
| Security scan / secrets scan | Not yet completed; do not claim security clearance |
| Regression after new workflow/test addition | PENDING |

## 6. Required owners and next work

- DSA-01: narrow workflow triggers; preserve exact test coverage; document rollback.
- DV-01: verify runner and artifact retention policy; avoid redundant workflow invocations.
- QAA-01: obtain one completed toolchain run; triage all axe findings; add manual keyboard/focus and screen-reader checklist.
- FE-01: fix confirmed accessibility defects without hiding rules or breaking canonical behavior.
- UX-01 / PDD-01: review route states and visual/focus behavior against approved Arabic-first design system.
- AS-01: perform source-level secret/dependency review; later run passive ZAP only against a disposable local test server.
- ATR-01: maintain source/license/cost provenance; do not connect Context7 or install Strix absent new evidence.
- OP-01: verify the canonical user journeys still work after every fix.
- IVV-01: independently rerun canonical regression and the new accessibility workflow on the exact final commit.
- IA-01: independently inspect permissions, data exposure, license and security evidence; do not audit own authored changes.
- PM-01: track DEV-ENV-001 with explicit subtask statuses and dependencies.
- KM-01: update the decision ledger and brief PCH-01 before the next continuation.

## 7. Closure rule

DEV-ENV-001 remains OPEN until:
1. the workflow completes successfully or all failures are fixed and retested;
2. axe results are triaged with evidence, not suppressed;
3. the canonical app regression suite passes on the final changed commit;
4. the prototype backup timeout is resolved in its own test suite;
5. independent IVV-01 and IA-01 readbacks are recorded;
6. GM-01 issues a final ACCEPT.

No merge to main, production replacement, Pages settings change or publication is authorized by this tooling resolution.

## 8. Rollback

The new workflow and test are isolated additions. If they destabilize CI, remove or revert only .github/workflows/consulting-toolchain-quality.yml and tests/consulting-accessibility.js on the rebuild branch, preserving the canonical application, existing quality workflow, all other branches and production. Do not revert unrelated work.