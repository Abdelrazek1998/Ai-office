# RA-STD-01 / IA-01 — Cycle 170 Step 03: Full Repository Codex Reference Scan

**Date:** 2026-12-19  
**Scanned commit:** `f9848a83a7ca9ca99349da6600231f5b7498708d`  
**Workflow:** Consulting App Quality run 357 — SUCCESS  
**Status:** FULL TEXT-LIKE REPOSITORY SCAN COMPLETE; DEPLOYED RUNTIME D19 REMAINS OPEN.

## 1. Method and coverage

A dependency-free Node script recursively enumerated repository files in the GitHub Actions checkout and scanned every text-like file matching the repository's supported text extensions.

- Files discovered: **534**
- Text files scanned: **534**
- Read/UTF-8 errors: **0**
- Binary assets: excluded from text scan
- Git internals, node_modules and generated build directories: excluded
- Matching occurrences: **127**

The scanner searched for:
1. Superseded workspace Codex URL prefix.
2. Superseded PDF filename `CXC_001e.pdf`.
3. Canonical DOI `10.4060/cc6125en`.
4. Codex identifier `CXC 1-1969`.
5. Suspect locator `19.11.3`.

Artifact: `artifacts/d19-repository-scan.json` from run 357. The script is `tests/d19-repository-scan.js` and runs in the quality workflow.

This is exhaustive for the 534 text-like files in the exact scanned checkout, not for binary files, deployed runtime, browser caches, LocalStorage or external copies.

## 2. Scan counts

| Pattern | Occurrences | Interpretation |
|---|---:|---|
| Obsolete workspace URL prefix | 8 | Historical/corrective references; no current product-facing source asset hit |
| Obsolete PDF filename | 8 | Same eight historical/corrective paths |
| Canonical Rome 2023 DOI | 23 | Expected source identity/provenance references |
| Codex CXC 1-1969 identifier | 77 | Metadata, historical and governance references; not inherently a defect |
| Suspect locator 19.11.3 | 11 | Three stale pre-correction assertions/plans plus explicit historical/corrective warnings |

Counts overlap when multiple patterns occur on the same line.

## 3. Obsolete URL — all eight paths classified

| File | Line | Classification |
|---|---:|---|
| `docs/consulting/rebuild/C120_FS_CODEX_01_HACCP_SOURCE_REVIEW.md` | 5 | Historical source-identity error; not canonical. |
| `docs/consulting/rebuild/C130_FS_CODEX_01_CXC1_2023_SECTION_LOCATOR_MAP.md` | 5 | Historical source-identity error; superseded by C140 locator map. |
| `docs/consulting/rebuild/C130_RA_STD_01_SOURCE_PROVENANCE_AND_PERMITTED_USE.md` | 14 | Historical source-register error; superseded. |
| `docs/consulting/rebuild/KM01_CONTINUITY_BRIEF_DEV_ENV_001.md` | 654 | Earlier historical continuity entry; later continuity sections identify the canonical replacement and explicitly mark earlier occurrences historical/superseded. |
| `docs/consulting/rebuild/C01-01_CYCLE_160_STEP01_REPOSITORY_AND_SOURCE_INVENTORY.md` | 21 | Investigation evidence quoting the URL under “URL in question”; not an active source link. |
| `docs/consulting/rebuild/C140_FS_CODEX_01_CXC1_SECTION19_COMPLETE_LOCATOR_MAP.md` | 13 | Intentional corrective warning explaining why the old URL must not be used. |
| `docs/consulting/rebuild/C150_IA01_C140_D19_CODEX_DOWNSTREAM_USE_AUDIT.md` | 22 | Audit evidence documenting the historical defect. |
| `docs/consulting/rebuild/C01-01_IA01_CYCLE_160_D19_REPOSITORY_CONTENT_SCAN_ADDENDUM.md` | 14 | Pattern/defect description in the corrective audit record. |

All eight matches are in `docs/consulting/rebuild/` governance/history records. No match was found in the canonical app's `index.html`, `app.js`, `app.css`, `reference-library.js`, `sw.js`, audit-library schema, source register, industry catalog or process checklist.

## 4. Suspect locator 19.11.3 — classification

**Stale pre-correction assertions / planning records:**
- `docs/consulting/rebuild/C140_QAA_DV_SOURCE_REVIEW_RUNTIME_COST_GATE.md:8` states that the 19.11.1–19.11.3 locators are represented. This is superseded and must not be used as current Rome 2023 evidence.
- `docs/consulting/rebuild/C01-01_PM_INTEGRATED_WHOLE_PRODUCT_PLAN_CYCLE_140.md:63` retains a task to verify 19.11.1–19.11.3; that task was superseded by the C140 canonical locator map.
- `docs/consulting/rebuild/C01-01_PCH_REVIEW_PM_INTEGRATED_PLAN_CYCLE_140.md:12` retains the earlier nested-structure wording; it is historical and superseded.

**Corrective/history references, not active locator claims:**
- `C01-01_CYCLE_140_PCH_CROSS_DOMAIN_REVIEW_STEP04.md:14` explicitly says not to carry forward the earlier structure.
- `C140_FS_CODEX_01_CXC1_SECTION19_COMPLETE_LOCATOR_MAP.md:55` explicitly rejects the earlier 19.11.3/19.12 arrangement.
- `C01-01_IA01_CYCLE_160_D19_REPOSITORY_CONTENT_SCAN_ADDENDUM.md` records the stale locator and correction.
- The two Cycle 160 entries in KM continuity summarize the finding and supersession.

The C140 canonical map states the Rome 2023 structure: 19.11.1 validation, 19.11.2 verification, 19.12 documentation/records (HACCP Step 12), and 19.13 training. Do not use 19.11.3 as a Rome 2023 locator.

## 5. Canonical source

FAO Open Knowledge, Rome 2023:
- `https://openknowledge.fao.org/3/cc6125en/cc6125en.pdf`
- DOI: `10.4060/cc6125en`

The C140 map remains the canonical internal locator artifact. Historical C120/C130 records are preserved as history and must not be treated as current source records.

## 6. D19 disposition

**PASS** — complete text-like repository scan at commit `f9848a83a7ca9ca99349da6600231f5b7498708d`, 534/534 text files, zero read errors.

**PARTIAL** — all obsolete URL occurrences were classified; all are historical/corrective governance records, not canonical app source assets. Three stale 19.11.3 assertions/planning records were identified and marked superseded by this report.

**OPEN** — deployed GitHub Pages runtime, browser service-worker caches, user LocalStorage, external copies and binary assets have not been inspected. The scan also does not establish that all Codex identifier references are correct; each requirement/locator still needs source verification.

## 7. Required follow-up

1. Keep C120/C130/C140 historical records intact; use this manifest as their supersession record.
2. Update the living source/quality register to point to C140 canonical locator map and mark the three stale pre-correction artifacts superseded.
3. Verify deployed runtime and cache behavior only after separate authorization; do not change Pages settings or publish.
4. Keep D19 OPEN until runtime/external-consumption scope is either verified or explicitly bounded and accepted by GM.
