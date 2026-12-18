# WP-11A — Prototype Source Audit & Remediation Plan 01

**Date:** 2026-12-19  
**Branch:** `rebuild/consulting-app-from-zero`  
**Authority:** PHASE2_EXECUTION_DIRECTIVE_01; Board delegation BR-001-A1  
**Accountable executive:** GM-01  
**Oversight:** PCH-01  
**Cycle:** 10 controlled steps  
**Status:** BOARD-APPROVED WITH CONDITIONS — no implementation changes before step 4.

## 1. Scope

Review and correct the current interactive prototype in `docs/consulting/prototype/` before it is treated as a candidate for the FOOD SAFETY ATLAS experience.

This cycle covers:
- Source-level design and functional audit of the current prototype.
- Defect classification, prioritization and bounded remediation.
- Evidence capture, inspection-state integrity and CAPA gate behavior.
- Scope cascade, search/filter correctness, backup/persistence and responsive behavior.
- Keyboard/accessibility semantics and accurate disclosure of demo/reference status.
- Independent regression, cost/privacy review and a GM-01 disposition.

This cycle does **not** authorize production deployment, merge to main, account changes, paid tools, hosted services, production data, or normative-reference claims.

## 2. Baseline and acceptance criteria

Baseline source files:
- `docs/consulting/prototype/index.html`
- `docs/consulting/prototype/studio.css`
- `docs/consulting/prototype/studio.js`
- `docs/consulting/prototype/README.md`
- `tests/consulting-prototype-smoke.js`

Known successful baseline: prototype run #23, ID `50407400057`, commit `342436cfc1f1382b8e7fe8f164d04a831eb2a57e`. It confirms the covered smoke journeys only; it does not prove all branch combinations, full accessibility, normative accuracy, independent reviewer identity or production readiness.

Acceptance:
1. Every defect has a unique ID, severity, source evidence, owner and retest condition.
2. No inspection result is represented as verified without the required evidence.
3. CAPA cannot be closed or remain closed after evidence/reviewer state is invalidated; typed names are explicitly demo-only and never proof of independent identity.
4. Search/filter state and selected requirement detail remain coherent.
5. Scope changes persist only after confirmed save; unsaved state is visibly communicated.
6. Backup/restore claims match implemented behavior; imported JSON is validated as untrusted input if restore is implemented.
7. Every supported scope branch and filter combination has reproducible tests.
8. Mobile/tablet/desktop, keyboard, reduced-motion, contrast and semantic states are reviewed; limitations are explicit.
9. Sample normative references remain unverified until RA-01/FS-01 prove exact edition, clause, applicability, provenance and licensing/access status.
10. IVV-01 and IA-01 independently review the final changed commit; GM-01 decides ACCEPT / REVISE / HOLD.

## 3. Ten-step execution sequence

| Step | Owner | Work | Gate / evidence |
|---:|---|---|---|
| 1 | KM-01 / PM-01 | Read back Phase 2 directive, design mandate, data architecture, source files and run #23; freeze source SHAs and acceptance matrix | Baseline and dependencies recorded |
| 2 | IVV-01 | Source-level review only; no implementation edits; create defect register with reproducible conditions | Findings linked to exact file/function/element |
| 3 | PCH-01 / OP-01 / FS-01 | Challenge severity, workflow impact, food-safety risk and scope | Risk disposition; no fabricated requirements |
| 4 | GM-01 / Board | Approve remediation subset, owners and rollback boundaries | Explicit ACCEPT / REVISE / HOLD before code changes |
| 5 | DSA-01 / FE-01 | Implement highest-priority integrity fixes in isolated, separately reviewable commits | CAPA/evidence/filter invariants satisfied |
| 6 | DSA-01 / QAA-01 | Complete bounded persistence, validation, responsive and accessibility corrections; update tests | No weakened assertions; repeatable test matrix |
| 7 | IVV-01 | Independently rerun smoke and expanded branch/filter/viewport tests | Exact commit, logs and artifacts; defects pass/fail/block |
| 8 | PDD-01 / UX-01 / OP-01 | Inspect rendered screens and task flows; issue critique and revision direction | Rendered evidence, not source-only approval |
| 9 | IA-01 / AS-01 / RA-01 / FS-01 | Review privacy/security/cost and a small source-verifiable reference sample | Explicit limitations; no unverified clause is promoted |
| 10 | GM-01 / PCH-01 / KM-01 | Board meeting, independent findings reconciliation, final decision and continuity update | ACCEPT / REVISE / HOLD recorded; next cycle only after report |

## 4. Staffing — HR-01

HR-01 finds no need for an additional permanent virtual role. Existing roles are sufficient:
- IVV-01: independent source and behavior verification.
- DSA-01 / FE-01: implementation and architecture.
- QAA-01: test design and automation.
- PDD-01 / UX-01: design direction and rendered critique.
- OP-01 / FS-01 / RA-01: operational and domain correctness.
- AS-01 / IA-01: application security, privacy, licensing and cost assurance.
- PM-01 / KM-01 / ES-01: work control, continuity and records.
No implementer may approve their own changes.

## 5. Stage gates and constraints

- Step 2 is source review only. No implementation change before step 4 Board approval.
- Fix one defect class at a time; preserve prior blob SHAs and avoid unrelated rewrites.
- Do not use `force: true`, suppress axe findings, lower assertions or mark a demo identity as independent.
- Keep all work on `rebuild/consulting-app-from-zero`.
- Do not change main, Git history, unrelated branches, Pages settings, account permissions, secrets, billing or external connections.
- No paid service, trial, metered API or credential.
- If evidence is insufficient, mark UNVERIFIED / BLOCKED rather than guessing.
- A passing smoke test is evidence only for covered journeys and exact tested commit.

## 6. Rollback

Revert only the isolated prototype file or test change responsible for a confirmed regression, using its recorded prior blob SHA. Preserve canonical application files, other branches, main, history and the published app.
