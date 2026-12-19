# Cycle 170 — Step 01: Opening Baseline and Controlled Build Plan

**Date:** 2026-12-19  
**Branch:** `rebuild/consulting-app-from-zero`  
**Verified opening HEAD:** `f39340290a01c398f9eef2a7ba022d841cb019e1`  
**Recursive tree:** 579 entries; 542 blobs; 531 text-like blobs; `truncated=false`  
**Executive owner:** GM-01  
**Oversight:** PCH-01  
**Status:** OPENING BASELINE COMPLETE; CONTROLLED BUILD AUTHORIZED WITHIN GM-C160-10 BOUNDARY.

## 1. Mandatory continuity retrieval

Before opening Cycle 170, KM-01 retrieved and read:
- active branch and exact HEAD;
- `office/OPERATING_BOARD.md`;
- `docs/consulting/rebuild/KM01_CONTINUITY_BRIEF_DEV_ENV_001.md`;
- `GM_EXECUTIVE_DISPOSITION_C01-01_CYCLE_160_STEP10.md`;
- Cycle 160 PM/OP/IVV/IA/Inspector closeout records;
- current application, requirement schema/engine and test baseline.

PCH-01 was briefed on the exact branch state, GM decision, unresolved defects, inspector dissent and proposed scope. No code changes were made before this baseline.

## 2. Governing executive decision

GM-C01-01-160-10:
**ACCEPT WITH LIMITATIONS — CLOSE CYCLE 160 — AUTHORIZE CONTROLLED CYCLE 170 BUILD — RELEASE HOLD.**

The accepted Requirement Explorer is a local-only draft authoring/filtering feature. It is not a verified standards catalogue, authoritative checklist, approval system or production evidence repository.

## 3. Exact application/test baseline

- Current branch HEAD: `f39340290a01c398f9eef2a7ba022d841cb019e1`.
- Tested application/schema/test baseline: `cb235a8f779b0e71ba2591bd9d6cd85dd0c269eb`.
- The current app.js, index.html, app.css, requirement-engine.js and sw.js blobs were compared with the tested baseline and were identical.
- QA run 356: SUCCESS.
- Toolchain run 31: SUCCESS; axe-core found zero automated violations on six routes at 390px and 1440px.
- Live published application remains unchanged.
- Current app remains static HTML/CSS/JS with LocalStorage and offline cache; no production database, authentication, secure multi-user storage or immutable audit log.

## 4. Open defects and non-negotiable limits

- C100-D01..D10: OPEN.
- C120-D11..D15: OPEN.
- C140-D19: OPEN.
- C130-D16..D18: narrow prior CLOSED scope only.
- Security NOT CLEARED; data integrity/restore NOT fully verified; manual accessibility not complete; runtime/operational readiness not established.
- No verified normative requirement catalogue exists.
- No named competent human reviewer or independent professional assurance is established.
- No draft requirement may be used as an authoritative inspection criterion or included in compliance scoring.
- No rights, reviewer, verification or approval claims from local imports are trusted.

## 5. Cycle 170 objective

Turn the isolated Requirement Explorer into a controlled, traceable *draft workflow* connected to the facility context, without implying authoritative conformity decisions.

The cycle must implement and verify:
1. Requirement revision/version history and local change-event lineage.
2. Facility/process applicability decisions with explicit rationale and evidence references.
3. Draft-only links from audit records to requirement snapshots, visibly non-authoritative and excluded from score/pass/fail calculations.
4. Source edition supersession and impact view.
5. Backup/restore and migration compatibility tests.
6. Full feasible D19 content scan and current-head source/security review.

## 6. Ten-step work plan and ownership

| Step | Lead | Manager | Independent reviewer | Deliverable |
|---|---|---|---|---|
| 01 | KM-01 / PM-01 | PCH-01 | GM-01 | Exact baseline and integrated plan |
| 02 | HR-01 | PCH-01 | IA-01 | Role separation, competence and review matrix |
| 03 | RA-STD-01 / IA-01 | RA-01-MGR | INSP-STD-02 | Full D19 scan manifest, source edition/supersession register |
| 04 | DSA-01 / FE-01 | PM-01 | IVV-01 | Revision/event model, migration and data invariants |
| 05 | UX-AR-01 / UI-DS-01 | DSA-01 | INSP-UX-05 | Scope/applicability and audit-link IA, wireframes and state model |
| 06 | DSA-01 | PM-01 | IVV-01 | Implement revision history and change-event lineage |
| 07 | OP-01 / FS-01 | PM-01 | INSP-OPS-08 / INSP-FS-01 | Facility/process applicability workflow |
| 08 | DSA-01 / OP-01 | PM-01 | IVV-01 / INSP-DATA-03 | Draft-only audit linkage, immutable snapshot semantics clearly disclaimed |
| 09 | QAA-01 / AS-01 | DV-01 | INSP-QA-07 / INSP-SEC-06 | Exact-head browser, security, backup/restore and responsive retests |
| 10 | PCH-01 / GM-01 | GM-01 | Independent Inspector Council | Board hearing, dissent and executive disposition |

Owners, managers and reviewers must be distinct. These are virtual task roles, not employees or credentialed professionals. Real human competence must remain NOT ESTABLISHED until evidence exists.

## 7. Implementation controls

- Work only on `rebuild/consulting-app-from-zero`.
- Preserve old LocalStorage records and legacy backup import compatibility.
- Every requirement revision must retain source edition, locator, interpretation revision, applicability state and change reason.
- Local change history is not immutable or tamper-proof; label it honestly.
- Applicability is a site-specific decision, not inferred from standard title or similar wording.
- Audit linkage is `DRAFT_REFERENCE_ONLY`, excluded from scoring, conformity conclusions and pass/fail.
- No source text, table, figure or licensed PDF is embedded.
- Use official publisher sources for metadata and source updates; human reviewer authors original interpretation from the authorized source copy.
- No new runtime dependency unless licence, cost, compatibility, security and maintenance are reviewed.
- No paid service, trial, metered API, billing, secret, account/permission/connector/Pages setting or production backend.
- No merge, deployment, live replacement or main-branch modification.

## 8. Step 01 disposition

**PASS — opening baseline, governing GM decision, defect carry-forward and Cycle170 scope recorded.**

**Next:** Step 02 HR assignment/competence and independence matrix, then Step 03 complete feasible D19 content scan. Preserve all release holds.
