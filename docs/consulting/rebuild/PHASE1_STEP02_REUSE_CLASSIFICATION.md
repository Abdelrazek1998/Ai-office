# Phase 1 — Step 02: Reuse / Rebuild / Exclude Register

**Project:** FSA-REBUILD-2026-01  
**Baseline commit reviewed:** `e4d008fd3298bc63a21ed4ba1ff414ee16d95d58`  
**Classification owner:** DSA-01  
**Operational review:** OP-01  
**Independent challenge:** IVV-01 / IA-01  
**Status:** Source-level classification; no module is approved for blind copy.

## 1. Classification principles

- **Preserve candidate:** useful business data or behavior worth retaining, subject to extraction, correctness, security and regression review.
- **Rebuild:** user-facing structure or code whose current implementation is coupled to the rejected design.
- **Refactor:** capability is useful but architecture, state ownership, validation or testability needs improvement.
- **Retain as evidence:** historical critique, prior decisions and tests that help explain risks; not a visual/product blueprint.
- **Restricted:** do not publish, redistribute or integrate without permission/source verification.

## 2. File and module register

| Path / area | Decision | Reason | Required action before reuse |
|---|---|---|---|
| `docs/consulting/index.html` | REBUILD | Current page composition and DOM structure belong to the rejected UI | Replace with new semantic application shell; preserve only requirement-level workflow intent |
| `docs/consulting/app.css` | REBUILD | Old visual language must not constrain new product | Replace entirely; no legacy component styling carried forward |
| `docs/consulting/design-system/tokens.css` | REBUILD | Old design tokens are not a design foundation | Define new token system after design exploration and usability review |
| `docs/consulting/app.js` — domain concepts | PRESERVE CANDIDATE | Contains audit, NC/CAPA, documents, filters, reporting and persistence behaviors | Extract domain logic and test independently; do not transplant DOM-bound rendering |
| `docs/consulting/app.js` — DOM rendering/event handlers | REBUILD / REFACTOR | UI, state and business behavior are coupled in one large file | Replace UI layer; separate domain services, state, persistence and view components |
| `docs/consulting/reference-library.js` | PRESERVE CANDIDATE | Contains reference catalogue and source metadata | Validate every source/version, applicability rule, license and verification status |
| `docs/consulting/audit-library/industry-catalog.json` | PRESERVE CANDIDATE | Industry/product/process catalogue supports dependent scope selection | Validate IDs, taxonomy, duplicates, applicability and source provenance |
| `docs/consulting/audit-library/process-checklists.json` | PRESERVE CANDIDATE / RESEARCH | Audit question content may be reusable but is not automatically verified | Map each record to source/version/clause, applicability and verification state; quarantine unsupported references |
| `docs/consulting/audit-library/requirement-record.schema.json` | PRESERVE CANDIDATE | Useful data-contract starting point | Review required fields, validation and migration compatibility |
| `docs/consulting/audit-library/clause-traceability-and-reporting.md` | PRESERVE AS POLICY CANDIDATE | Describes traceability/reporting rules | Technical and FS review against current product needs |
| `docs/consulting/sw.js` | REFACTOR | Offline shell behavior is useful; cache strategy and fallback need review | Versioned cache manifest, update safety, offline failure tests and stale-asset prevention |
| `docs/consulting/manifest.webmanifest` | REBUILD | Theme/branding metadata reflects old visual identity | Replace metadata and icons after brand system is approved |
| `tests/consulting-smoke.js` | PRESERVE / EXPAND | Existing test file covers many important flows | Retain as regression evidence, review assertions and adapt to new DOM; add unit and accessibility coverage |
| `.github/workflows/consulting-quality.yml` | REVIEW BEFORE USE | CI installs Playwright/Chromium and consumes Actions resources | Verify free allowance and billing exposure under zero-cost policy; do not trigger workflow until safe |
| `docs/consulting/README.md` | UPDATE | Current MVP description does not fully reflect newer test/source capabilities | Rewrite after feature inventory and validated implementation scope |
| `docs/consulting/design-rebuild/BASELINE_CRITIQUE.md` | RETAIN AS HISTORICAL EVIDENCE | Captures source-level risks and explicitly says it was not browser-verified | Reconcile each finding against later code and tests; do not assume every finding is still current |
| `docs/consulting/design-rebuild/OPERATIONS_STUDIO_V2_DECISION.md` | RETAIN AS HISTORY ONLY | Previous design direction was rejected by the Principal | Do not use its Light visual direction as a design reference |
| `docs/consulting/design-skills/` and `.agents/skills/` | RETAIN / LICENSE REVIEW | May train design and engineering roles | Check source, license, attribution and maintenance individually; do not assume stars imply quality or permission |
| `employees/`, `office/`, `workflows/` | PRESERVE | Governs roles, handoffs, zero-cost policy and continuity | Update only through controlled governance; no product redesign deletion |
| `MIGRATION/REPOSITORY_RECONCILIATION.md` | PRESERVE AS GOVERNANCE RECORD | Repository history and reconciliation evidence | Keep available for traceability |
| Private/source-only FSSC project materials | RESTRICTED | May contain private or licensed content | Never copy into public repository without explicit rights and approval |
| `TEST_WRITE_ACCESS.md` | REMOVE ONLY AFTER STATUS CHECK | Temporary file may be obsolete | Confirm it is test-only and no longer needed before any deletion |

## 3. Important reconciliation: prior critique vs current source/tests

The 2026-12-18 baseline critique was explicitly a source-only review, not a live browser test. The currently inspected application/test sources contain later or additional capabilities that must not be incorrectly discarded:
- The JavaScript contains an NC/CAPA gate function (`ncGateMessage`), CAPA advisor logic, document editor/preview functions, and global filter logic.
- The smoke-test source includes assertions for CAPA closure blocking without evidence, successful closure after evidence, document editing/revision, backup/restore preview, hostile-import sanitization, multiple viewport widths, keyboard focus and reduced-motion behavior.
- The smoke-test source includes checks for dependent filter behavior and FSSC/ISO reference display.

Therefore:
1. The critique remains useful as a historical risk register, not proof that every gap still exists.
2. The presence of assertions is not proof the test currently passes; execution evidence is still required.
3. The README is not a complete feature inventory and must be reconciled against implementation and test results.
4. No CAPA, document, filter or standards feature is approved solely because a function or assertion exists.

## 4. Exclusions and hard boundaries

- No legacy visual component, CSS theme, navigation composition or decorative artwork is carried into the new interface.
- No private source-only FSSC project content is copied to the public repository.
- No third-party skill, image, avatar, font, 3D model or library is redistributed before license review.
- No paid or potentially billable API, asset service, hosting, database, storage or build service is integrated.
- No claim of cloud sync, secure multi-user collaboration or account-based permissions while the deployed product remains a static local application.
- No unverified standard clause is promoted to verified status.

## 5. Step 02 acceptance

- [x] Core UI files classified for complete rebuild.
- [x] Domain/data modules classified as candidates, not blindly accepted.
- [x] Offline and CI components flagged for deeper review.
- [x] Tests and historical critique reconciled to avoid stale assumptions.
- [x] Private and licensing restrictions recorded.
- [ ] Detailed module extraction and dependency map: Step 07 architecture/data modeling.
- [ ] Test execution: reserved for the verification plan and must not incur cost.

**Step 02 result:** Accepted as a source-level reuse decision register. Step 03 may begin: convert user/product expectations into testable requirements and acceptance criteria.
