# IA-01 — Cycle 160 D19 Repository Content Scan Addendum

**Date:** 2026-12-19  
**Branch:** `rebuild/consulting-app-from-zero`  
**Opening commit inspected:** `b9b96090c012f3019bc76ba180ad4aaedfa93cc0`  
**Current work branch:** `rebuild/consulting-app-from-zero`  
**Status:** BOUNDED CONTENT SCAN — D19 OPEN.

## 1. Coverage and method

The exact opening commit's recursive Git tree returned 521 blobs, 510 text-like files and `truncated=false`. A targeted path filter identified 116 text candidates associated with Codex, standards, sources, reference/library, requirements, audit, consulting application assets, FSSC work and continuity/governance.

The fetched candidate files were scanned line-by-line for:
- the superseded `workspace.fao.org/sites/codex/Standards/CXC` URL;
- `CXC_001e.pdf`;
- DOI `10.4060/cc6125en`;
- `CXC 1-1969`;
- suspect locator `19.11.3`.

This is a targeted candidate-file scan, not a content scan of all 510 text blobs. Some candidate files contain the old URL only as a quoted historical warning or supersession explanation. A complete blob-by-blob scan, deployed runtime inspection and source-to-product consumption graph remain outstanding.

## 2. Confirmed stale or superseded occurrences

| File | Occurrence | Classification | Required treatment |
|---|---|---|---|
| `docs/consulting/rebuild/C120_FS_CODEX_01_HACCP_SOURCE_REVIEW.md` | Old workspace PDF URL is labelled Official PDF for the Rome 2023 source. | HISTORICAL SOURCE-IDENTITY ERROR | Do not use as canonical source. Preserve history; mark superseded in a later authorized documentation update. |
| `docs/consulting/rebuild/C130_FS_CODEX_01_CXC1_2023_SECTION_LOCATOR_MAP.md` | Same old URL is labelled Official PDF while naming Rome 2023. | HISTORICAL SOURCE-IDENTITY ERROR | Superseded by C140 Rome 2023 locator map. Preserve history. |
| `docs/consulting/rebuild/C130_RA_STD_01_SOURCE_PROVENANCE_AND_PERMITTED_USE.md` | SRC-CODEX-001 points to same old URL. | HISTORICAL SOURCE-IDENTITY ERROR | Superseded source locator; preserve history. |
| `docs/consulting/rebuild/C140_QAA_DV_SOURCE_REVIEW_RUNTIME_COST_GATE.md` | Mentions Section 19.11.3 as a locator. | STALE LOCATOR ASSERTION | Do not use as current Rome 2023 locator. C140 map records 19.11.1 and 19.11.2; 19.12 is Step 12. |
| `docs/consulting/rebuild/KM01_CONTINUITY_BRIEF_DEV_ENV_001.md` | Earlier historical section repeats old URL; later continuity section identifies canonical Open Knowledge PDF and DOI. | MIXED HISTORICAL/CURRENT CONTINUITY | Preserve historical note but add explicit supersession marker adjacent to the earlier record in a controlled continuity update. |

## 3. Confirmed historical references that are not propagation defects by themselves

- `docs/consulting/rebuild/C140_FS_CODEX_01_CXC1_SECTION19_COMPLETE_LOCATOR_MAP.md` quotes the old URL to explain why it must not be used. This is an intentional corrective warning, not an active source link.
- `docs/consulting/rebuild/C150_IA01_C140_D19_CODEX_DOWNSTREAM_USE_AUDIT.md` repeats the old URL when documenting the confirmed historical defect. This is an audit evidence citation, not an active product reference.
- Cycle 150/160 planning and continuity records refer to the correction and canonical DOI as historical/current governance evidence.

## 4. Current product-facing surfaces inspected

The earlier bounded app-entry scan and current candidate retrieval covered:
- `docs/consulting/index.html`
- `docs/consulting/app.js`
- `docs/consulting/app.css`
- `docs/consulting/reference-library.js`
- `docs/consulting/sw.js`
- `docs/consulting/audit-library/source-register.md`
- `docs/consulting/audit-library/industry-catalog.json`
- `docs/consulting/audit-library/process-checklists.json`
- `docs/consulting/audit-library/requirement-record.schema.json`

No obsolete workspace URL, CXC-specific clause locator or Codex clause text was identified in the inspected canonical app entry assets. The audit-library source register contains a general Codex codes-of-practice index link, not the obsolete PDF URL. The process-checklist file is marked draft and does not contain a verified Codex clause mapping.

The project laboratory source register contains a general CXC 1-1969 source reference; it does not identify the superseded PDF URL in the inspected occurrence.

## 5. Canonical source and locator control

Use the FAO Open Knowledge Rome 2023 publication:
- https://openknowledge.fao.org/3/cc6125en/cc6125en.pdf
- DOI: https://doi.org/10.4060/cc6125en

The C140 canonical locator map states:
- 19.1–19.12 are the 12 HACCP application steps;
- 19.11.1 is validation and 19.11.2 is verification;
- 19.12 is documentation and record keeping;
- 19.13 is training, not a thirteenth HACCP application step.

Do not use 19.11.3 as a current Rome 2023 locator.

## 6. D19 conclusion

**PARTIAL — additional stale references identified beyond the two Cycle 130 records.** The candidate scan found the old URL in the Cycle 120 review, Cycle 130 map, Cycle 130 source provenance record and a historical continuity entry. It also found a stale 19.11.3 locator in the Cycle 140 QA/runtime gate record. Corrective warnings and audit-history references are distinguished from active source links.

**D19 remains OPEN** because:
1. not every one of the 510 text-like blobs was fetched and scanned;
2. source-to-product consumption was not exhaustively traced;
3. deployed runtime, service-worker cache and user-facing stored sessions were not inspected;
4. historical records have not been updated with supersession notices;
5. independent inspector review is pending.

## 7. Required next actions

1. KM-01 adds a visible supersession note to the living continuity record without rewriting historical decision records.
2. IA-01 prepares a path/line occurrence register and keeps historical evidence intact.
3. DSA-01 ensures only the canonical source record can be selected for future content.
4. INSP-STD-02 independently reviews the locator correction.
5. INSP-SEC-06 and QAA-01 verify no stale reference is reachable through the app/runtime before D19 closure.
