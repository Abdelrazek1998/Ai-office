# RA-01 — Product Scope and NFR Traceability Addendum C01-01 / PM-09

**Date:** 2026-12-19  
**Employee owner:** RA-01  
**Department manager:** PM-01  
**Status:** DRAFT FOR PLANNING MANAGER REVIEW

## 1. Scope recommendation for J-08 to J-11

| Journey | Recommendation | Phase / priority | Boundaries and acceptance |
|---|---|---|---|
| J-08 Admin / role ownership / reviewer conflict | Keep role attribution and reviewer-conflict visibility in core scope; authenticated multi-user identity/permission enforcement is a separate future phase | P1 | Current local app may show responsible/reviewer labels only, with explicit "not authenticated" limitation. No claim of enforced segregation. Multi-user access remains out of scope until a zero-cost secure architecture and threat review are approved. |
| J-09 Source edition update / review / supersession / impact assessment | Include as a controlled source-governance capability | P1 | Manual controlled register with publisher, edition, date, source access/license status, reviewer, superseded state and affected requirement/audit references. No automated scraping, unlicensed text storage or unverified clause promotion. |
| J-10 Workspace export / retention / clear local data / verify | Include in core safety and user-control scope | P0 | Export/backup before clear, explicit preview/confirmation, scoped deletion, read-back verification and recovery guidance. Do not silently delete; preserve backup provenance. |
| J-11 First-run help / support / error report / recovery | Include as a core usability and reliability capability | P1 | Local first-run guidance, error explanation, diagnostic report excluding evidence/private content, and actionable recovery. No paid external support or telemetry service. |

## 2. Individual NFR traceability

| NFR | Primary journeys/routes | Accountable department | Planned test ID | Required evidence |
|---|---|---|---|---|
| NFR-001 Zero cost | All journeys; dependency/build/release | DV-01 / AS-01 / IA-01 | T-COST-001 | Dependency and workflow inventory; no billing/paid/metered path |
| NFR-002 Data integrity | J-02, J-03, J-04, J-06, J-10; setup/audit/nc/reports | DSA-01 / QAA-01 | T-DATA-001 | Schema/ID/reference validation, backup round-trip, import atomicity, restore and deletion tests |
| NFR-003 Privacy by default | All journeys; shared shell/reports | AS-01 / IA-01 | T-PRIV-001 | Network and storage data-flow review, shared-device/export warnings, no secrets or external transfer |
| NFR-004 Mobile usability | J-01 to J-11; all six routes and help/error surfaces | PDD-01 / UX-01 | T-MOB-001 | 320/360/390 px route/task evidence, no horizontal overflow, controls usable |
| NFR-005 Accessibility | All journeys/routes/dialogs | A11Y-01 / PDD-01 | T-A11Y-001 | Keyboard, focus, labels, dialog, contrast, screen reader limitation and reduced-motion evidence |
| NFR-006 Reliability | J-02 to J-07, J-10, J-11; setup/audit/nc/library/reports | DSA-01 / QAA-01 / OP-01 | T-REL-001 | Exact-HEAD runs, failure preservation, recovery, no uncaught core-flow errors |
| NFR-007 Performance | J-01, J-02, J-03, J-04; home/setup/audit/nc | FE-01 / UX-01 | T-PERF-001 | Reproducible load/interaction baseline and low-device fallback |
| NFR-008 Progressive enhancement | J-02, J-03, J-07; home/setup/audit | FE-01 / PDD-01 | T-FALL-001 | No-WebGL/reduced-motion/offline functional fallback |
| NFR-009 Maintainability | All routes and data/reference/report boundaries | DSA-01 / FE-01 / QAA-01 | T-MAINT-001 | Approved module boundaries, migrations, reproducible tests and dependency record |
| NFR-010 Responsive visual quality | J-01 to J-11; all routes | PDD-01 / QA-DES-01 | T-VISUAL-001 | Exact-commit screenshot set and design review at agreed viewports |

## 3. FR coverage and journey mapping gaps

- FR-001..FR-003 → J-01/J-02, home/setup; tests T-SET-001/002 and T-FLT-001.
- FR-004..FR-007 → J-03, audit; tests T-AUD-001 and T-REF-001/002.
- FR-008..FR-009 → J-04, nc; tests T-NC-001 and T-CAPA-001.
- FR-010 → J-03/J-04, reports; test T-RPT-001.
- FR-011..FR-012 → J-06/J-07/J-10, reports/shared shell; tests T-BKP-001 and T-OFF-001.
- FR-013 → J-05, library; test T-DOC-001.
- FR-014..FR-015 → J-04/J-05/J-08; tests T-HIS-001 and T-ROL-001.
- FR-016..FR-017 → J-02/J-03, home/setup; tests T-VIS-001 and T-AST-001.
- FR-018 → J-01/J-03/J-04, home/reports; test T-MET-001.
- J-09 requires source-version lifecycle tests beyond the current 18 FRs; J-10 extends backup and local data control; J-11 extends first-run/recovery support. These are capability extensions and need explicit FR IDs in the next matrix revision rather than being hidden under existing FRs.

## 4. New requirement candidates for PM-01 decision

| Candidate | Requirement | Priority | Status |
|---|---|---|---|
| FR-019 | Controlled source edition register and supersession/impact workflow | P1 | Proposed; no implementation |
| FR-020 | User-controlled local data retention, export and clear with verification | P0 | Proposed; partial overlap with FR-011 |
| FR-021 | First-run guidance and local error/recovery support | P1 | Proposed; no implementation |

## 5. RA-01 disposition

**DELIVERED FOR PM-01 REVIEW.** This is a scope/traceability proposal, not a product acceptance or implementation authorization. J-08 authenticated multi-user remains excluded from current release scope unless separately approved under zero-cost/security constraints.
