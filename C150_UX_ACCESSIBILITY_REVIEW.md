# UX-AR-01 — Cycle 150 UX and Accessibility Review

**Date:** 2026-12-19  
**Decision:** DESIGN REQUIREMENTS ONLY — ACCESSIBILITY NOT VALIDATED.

## Required interaction model
- Keep Arabic RTL as the primary layout while handling standard identifiers, clause numbers, URLs and Latin abbreviations in stable bidirectional spans.
- Separate source reference, independent Atlas interpretation, practical guidance, audit questions and facility evidence visually and semantically.
- Distinguish source states: current, historical, outdated, unverified, rights restricted, metadata only, interpretation draft and human reviewed.
- Never use color alone to communicate source or finding status.
- Preserve entered data and focus when filters, dialogs or source panels open/close.
- Ensure keyboard navigation, visible focus, semantic labels, dialog focus management, screen-reader announcements and mobile reflow.
- Filters must operate on actual records and show a meaningful empty state; no decorative or inert controls.
- Do not display fake source freshness, fake audit counts, fake team presence or unsupported KPI values.

## Known carry-forward
C100-D05: UI ID/accessibility concerns; C100-D09: accessibility not cleared. Prior IVV review also identified dialog accessibility and evidence-integrity gaps.

No DOM audit, keyboard test, screen-reader test, contrast check, responsive browser run or visual regression test was performed.

**UX disposition:** requirements accepted as design inputs only. Accessibility NOT CLEARED.
