# IA-01 — Cycle 150 C140-D19 Codex Downstream-Use Audit

**Date:** 2026-12-19  
**Audit mode:** read-only documentary inspection of identified branch records and the current consulting app source entry points.  
**Branch:** `rebuild/consulting-app-from-zero`  
**Scope limitation:** no repository-wide filesystem export or runtime/browser test was performed.

## 1. Audit objective

Determine whether the superseded Cycle 130 Codex CXC 1-1969 source URL and its locators have propagated into current product-facing content or other controlled project records.

Canonical source established by Cycle 140:
- FAO Open Knowledge Rome 2023 PDF: https://openknowledge.fao.org/3/cc6125en/cc6125en.pdf
- DOI: https://doi.org/10.4060/cc6125en
- Required bibliographic identity: FAO and WHO (2023), *General Principles of Food Hygiene*, CXC 1-1969, Codex Alimentarius Commission, Rome.
- Licence: CC BY-NC-SA 3.0 IGO; commercial reproduction/adaptation remains blocked absent written permission.

## 2. Confirmed affected historical records

| Record | Exact finding | Impact | Disposition |
|---|---|---|---|
| `C130_FS_CODEX_01_CXC1_2023_SECTION_LOCATOR_MAP.md` | Labels `https://workspace.fao.org/sites/codex/Standards/CXC%201-1969/CXC_001e.pdf` as the official PDF while naming Rome 2023 and DOI 10.4060/cc6125en. The map lists 19.11, 19.12 and 19.13 but does not enumerate 19.11.1 / 19.11.2 and does not provide a full locator set for 19.6–19.10. | Source identity / edition provenance mismatch; incomplete nested locator detail. Do not use as current canonical source map. | HISTORICAL — SUPERSEDED BY C140 map; retain history, mark as superseded. |
| `C130_RA_STD_01_SOURCE_PROVENANCE_AND_PERMITTED_USE.md` | SRC-CODEX-001 repeats the same workspace PDF URL while identifying the Rome 2023 document and CC BY-NC-SA licence. | Same source-identity mismatch in source register. | HISTORICAL — SUPERSEDED SOURCE LOCATOR; preserve history. |

**Important precision:** the old map's top-level labels 19.12 documentation/records and 19.13 training are not independently treated here as proof of a numbering error. The demonstrated defects are the URL/source identity mismatch and missing nested/detail locators. The C140 map is the canonical current locator record.

## 3. Canonical replacement records

| Record | Finding | Status |
|---|---|---|
| `C140_FS_CODEX_01_CXC1_SECTION19_COMPLETE_LOCATOR_MAP.md` | Uses FAO Open Knowledge Rome 2023 PDF and DOI; records 19.1–19.12 as the 12 HACCP application steps, 19.11.1 validation, 19.11.2 verification, 19.12 documentation/records, and 19.13 training. | CURRENT INTERNAL LOCATOR MAP; source and locator evidence recorded in Cycle 140. |
| `C140_RA_STD_01_SOURCE_EDITION_AND_RETRIEVAL_REGISTER.md` | Identifies the FAO Open Knowledge Rome 2023 publication and DOI. | CURRENT SOURCE IDENTITY RECORD. |
| `C140_RA_STD_01_SOURCE_RIGHTS_AND_MONITORING_CONTROL.md` | Records CC BY-NC-SA 3.0 IGO and the commercial-use block. | CURRENT RIGHTS CONTROL. |

## 4. Downstream sample and current app source scan

The following branch files were fetched and inspected for the superseded URL, PDF filename, canonical DOI, CXC 1-1969, and suspect Section 19 numbering:

| Path | Result |
|---|---|
| `office/ACTIVITY_AND_HANDOFF_LEDGER.md` | Generic Codex/CXC 1-1969 and CXG 50 references; no superseded CXC PDF URL in inspected lines. |
| `projects/FSSC22000_V7/LABORATORY_SOURCE_REGISTER_AND_COMPLIANCE_REVIEW.md` | SRC-15 identifies Codex CXC 1-1969; its listed Codex URL is a general Codex publications page, not the superseded PDF URL. |
| `projects/FSSC22000_V7/LABORATORY_TESTING_MASTER_PLAN.md` | HACCP references and source-traceability requirements; no CXC 1-1969 URL/locator hit. |
| `docs/consulting/audit-library/source-register.md` | Generic CXC 1-1969 link to Codex's codes-of-practice index; no superseded PDF URL. |
| `docs/consulting/README.md` | States the app does not reproduce copyrighted standard text; no Codex-specific content. |
| `docs/consulting/index.html` | No Codex CXC 1-1969 or superseded URL match. |
| `docs/consulting/app.js` | No Codex CXC 1-1969 or superseded URL match. |
| `docs/consulting/app.css` | No Codex CXC 1-1969 or superseded URL match. |
| `docs/consulting/design-system/tokens.css` | No Codex CXC 1-1969 or superseded URL match. |
| `docs/consulting/reference-library.js` | No Codex CXC 1-1969 or superseded URL match. |
| `docs/consulting/sw.js` | No Codex CXC 1-1969 or superseded URL match. |

The app entry-point scan followed the script/style references in `docs/consulting/index.html` and the local script registration/fetch references found in `app.js`. This is a source-level scan of those discovered assets, not a runtime test or proof that no other repository file contains a reference.

## 5. Historical and product-use classification

- The Cycle 130 PM plan, GM disposition and continuity history refer to the Cycle 130 Codex map as a past deliverable. Those are historical governance records and should not be silently rewritten.
- The two confirmed affected source records are the Cycle 130 map and Cycle 130 source provenance dossier.
- The inspected current application source and reference-library asset do not contain Codex CXC 1-1969 locators or text.
- No evidence was found in the sampled laboratory/audit-library records that the superseded PDF URL or the old locator map was promoted into a current audit criterion.
- No runtime, user-session, deployed-app or exhaustive repository-wide audit was performed.

## 6. Required corrective actions

1. Keep both Cycle 130 records explicitly historical/superseded; do not rewrite immutable history.
2. Ensure future references use only the Cycle 140 canonical map and FAO Open Knowledge URL.
3. Add a visible supersession note to the Cycle 130 map and source dossier only if a later bounded documentation change is authorized; current Cycle 150 plan does not authorize source mutation beyond the documentary records already scoped.
4. Before any Codex content is promoted into the product, independently verify exact source edition, locator, licence and intended commercial use.
5. Extend the audit to any additional app data/catalogue assets if a complete branch tree becomes available.

## 7. IA-01 audit conclusion

**PARTIAL DOWNSTREAM AUDIT — NO CURRENT APP CODE PROPAGATION FOUND IN THE INSPECTED ASSETS.**

C140-D19 remains **OPEN** because:
- the complete repository tree was not enumerated;
- the exact source-to-product consumption chain for all historical records was not proven;
- no deployed runtime/user-facing session was inspected;
- additional catalogue/data assets outside the inspected entry-point dependency set have not been exhaustively ruled out.

Do not close D19 based on the sampled negative search alone.
