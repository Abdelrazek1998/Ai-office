# Board Resolution BR-DEV-ENV-003 — Accessibility Remediation

**Date:** 2026-12-19  
**Parent plan:** BR-DEV-ENV-002  
**Execution cycle:** Steps 7–10  
**Status:** ACCEPT WITH CONDITIONS

## Evidence reviewed
- Toolchain run #10, run ID 50407989332, commit 2126d62951a19f89db5e89de1bf74c3ec1a3170c: FAIL, 10 rule/route findings, 8 critical/serious.
- Artifact `consulting-accessibility-run-10.zip` inspected in full.
- The serious color-contrast findings clustered immediately after route changes at the mobile viewport and largely disappeared at desktop viewport scans. The active page uses a 240ms entrance animation; the axe script scanned before this transition had settled. This is a test-timing confounder, not sufficient evidence to recolor the interface. The next scan must wait for finite active-page animations to finish before deciding whether contrast defects persist.
- Persistent semantic findings: four generated audit result selectors lack accessible names; `#doc-filter` lacks a label.
- Persistent structural finding: document cards use `h4` directly under the page-level `h2`, skipping the expected `h3` level.
- Persistent target-size finding: the FSSC index source link does not meet the 24px minimum target-size criterion.
- Canonical browser run #310, run ID 50407861607, commit bb42dfbc2d1f709f73668bb96d13623c2494dc1b: PASS.
- Prototype browser run #23, run ID 50407400057: PASS.

## Decision
**GM-01: ACCEPT WITH CONDITIONS.** Authorize a bounded remediation on the rebuild branch only:
1. Make each dynamically generated audit result select accessible by assigning a contextual accessible name based on its question.
2. Associate the document-type filter with a visible or visually-hidden label.
3. Correct the document-card heading level from h4 to h3 and preserve its visual hierarchy.
4. Increase the FSSC index source link hit area to at least 24px in both dimensions without obscuring adjacent controls.
5. Update the axe test to wait until finite animations within the active page have completed before scanning. Do not use arbitrary suppression or ignore color-contrast rules.
6. Re-run all 12 axe route/viewport states and canonical smoke tests. If contrast findings persist after animation completion, fix the actual affected tokens/components based on the fresh artifact.
7. Keep all existing assertions; add explicit checks for accessible names, heading hierarchy and target size where practical.

## Owners
- FE-01: semantic and visual implementation.
- QAA-01: deterministic scan timing and regression tests.
- UX-01: target size and visual hierarchy review.
- DV-01: monitor CI; no additional workflow changes unless evidence requires them.
- IVV-01: independent exact-commit rerun.
- IA-01: independent evidence and governance review.

## Constraints
No axe rule suppression, forced clicks, test weakening, paid service, secret, external account, permission change, main-branch change, deployment or production modification.

## Stage gate
After implementation, QAA-01 must read back the diff and results. IVV-01 independently reruns the tests. IA-01 reviews the evidence. GM-01 then issues ACCEPT / REVISE / HOLD. Until then, DEV-ENV-001 remains OPEN.
