# Design Rebuild Workspace

This folder is the working record for the consulting application's redesign.

## Operating documents
- [Design rebuild brief](DESIGN_REBUILD_BRIEF.md) — product direction, scope and design constraints.
- [Team operating model](TEAM_OPERATING_MODEL.md) — role ownership, sequential handoffs, memory and integration responsibilities.
- [Baseline critique](BASELINE_CRITIQUE.md) — source-level findings, priority and remediation status.
- [Visual and functional QA report](VISUAL_QA_REPORT.md) — browser evidence, viewport coverage, contrast checks and known limitations.
- [Product memory ledger](PRODUCT_MEMORY_LEDGER.md) — decisions, commits, risks, tests and next steps.

## Current implementation
- Premium Industrial Editorial Console direction.
- Dark graphite / deep teal / process-green / brass design tokens.
- Searchable product and process pickers.
- Audit coverage and CAPA stage visualizations derived from local data.
- Document editor with preview, local revision counter, print/PDF and TXT export.
- CAPA evidence gates, editable records and status history.
- Local save status, unsaved-change warning, backup export and restore preview.
- Backward-compatible normalization for legacy document records and backups.
- Offline-first shell with no runtime API, CDN, or paid dependency.
- Inline accessible validation for required fields.

## Verification
The latest successful browser/quality run is [GitHub Actions run 50244151614](https://github.com/Abdelrazek1998/Ai-office/actions/runs/50244151614). Its [screenshots artifact](https://github.com/Abdelrazek1998/Ai-office/actions/runs/50244151614/artifacts/17203430634) contains desktop and mobile captures.

## Release status
Source-level and browser smoke checks pass at the tested commit. This does not prove that GitHub Pages has published the latest version. Do not describe the public preview URL as current until deployment is independently verified.

## Remaining work
- Full field-level business-rule validation.
- A true multi-step scope wizard if usability testing confirms it is better than grouped sections.
- Versioned clause mapping only from licensed and verified references.
- Authenticated approval/role separation if a real identity model is introduced.
- Manual keyboard and screen-reader review.
- Print/PDF visual QA.
- Verified GitHub Pages deployment.
