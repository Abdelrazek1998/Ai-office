# PM-01 — Cycle 150 Step 03 Source Rights and Downstream Reconciliation

**Date:** 2026-12-19  
**Inputs:** C140-D19 IA downstream-use audit; ISO rights packet; BRCGS licensing packet; metadata/monitoring feasibility; principal clarification; independent clause interpretation content standard.

## 1. Work delivered

- Identified two confirmed historical records containing the superseded Cycle 130 Codex PDF URL:
  - `C130_FS_CODEX_01_CXC1_2023_SECTION_LOCATOR_MAP.md`
  - `C130_RA_STD_01_SOURCE_PROVENANCE_AND_PERMITTED_USE.md`
- Confirmed that both should remain historical and be treated as superseded; no silent history rewrite.
- Inspected a bounded sample of current lab/audit source registers and current app entry-point assets. No old PDF URL or Codex CXC 1-1969 clause locator was found in the inspected app source assets.
- Did not establish an exhaustive repository-tree scan or deployed-runtime/user-session audit. C140-D19 remains OPEN.
- Documented ISO and BRCGS publisher rights boundaries, including their specific restrictions for digital integration, commercial products and AI processing.
- Clarified the product content method: original professional interpretation linked to exact clause ID, not copied clause text.
- Created the content-authoring standard separating source locator, Atlas interpretation, practical guidance, evidence examples and audit findings.
- Defined metadata-only provenance and manual source monitoring; no archives, hashes or automation were created.

## 2. PM reconciliation

| Topic | PM finding | Status |
|---|---|---|
| Codex source correction | Canonical Rome 2023 map exists; two old historical records confirmed | PARTIAL — D19 OPEN |
| Current app propagation | No match in inspected entry-point source assets | PARTIAL — no runtime proof |
| ISO rights | Digital integration and AI terms need exact licence/permission review | RIGHTS GATE OPEN |
| BRCGS rights | Commercial product/training/guidance use requires publisher permission as described | RIGHTS GATE OPEN |
| Independent wording | Approved as the intended authoring method; no verbatim copying | DESIGN ACCEPTED |
| Commercial product use | Independent wording is not a blanket licence exemption | BLOCKED PENDING RIGHTS REVIEW |
| Source archive/hash | Metadata manifest feasible; protected PDF handling not authorized | DESIGN ONLY |
| Monitoring | Manual monthly target plus pre-use recheck | NOT CONFIGURED |
| Competence | Virtual assignment separation checked; human competence absent | NOT ESTABLISHED |

## 3. Required product architecture distinction

A future requirement record must not conflate:
1. publisher source metadata;
2. exact clause locator;
3. independently authored Atlas interpretation;
4. practical implementation guidance;
5. audit questions;
6. facility-specific evidence and findings;
7. rights status;
8. competent human review status.

This separation prevents an Atlas explanation from being misrepresented as publisher text, a verified audit criterion, or evidence of site compliance.

## 4. Defect decisions

- C140-D19 remains OPEN pending complete repository and product-surface coverage.
- C100-D01..D10 remain OPEN.
- C120-D11..D15 remain OPEN.
- No rights, competence, security, accessibility, runtime, data-integrity or backup/restore defect is closed by this reconciliation.

## 5. Step 03 disposition

**ACCEPT WITH LIMITATIONS — DOCUMENTARY SOURCE AND RIGHTS PACKETS COMPLETE FOR THIS CYCLE'S BOUNDED SCOPE.**

No normative interpretation is promoted. No standard content is ingested by AI or embedded in the commercial application. No implementation or release authorization.
