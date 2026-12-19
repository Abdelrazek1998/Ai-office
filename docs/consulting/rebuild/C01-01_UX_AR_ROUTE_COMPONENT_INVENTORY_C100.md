# UX-AR-01 — Canonical Route, Component and Selector Inventory

**Date:** 2026-12-19  
**Cycle:** C01-01 / Cycle 100 Step 03  
**Employee owner:** UX-AR-01  
**Department manager:** PDD-01  
**Independent reviewer:** INSP-UX-05  
**Status:** READ-ONLY INVENTORY — NO DESIGN OR CSS CHANGE

## Exact source baseline

- Entry: \`docs/consulting/index.html\`
- Entry blob SHA: \`363a707f57b185de1b7ddbcc737699c0eb36864a\`
- Script: \`docs/consulting/app.js\`
- Script blob SHA: \`f667ed3b42ae35ab030f37857e13cdc7c653fd15\`
- Stylesheet: \`docs/consulting/app.css\`
- Stylesheet blob SHA: \`506cc44a606808da09c823a7cc326700aa40e482\`

The entry point is Arabic RTL. The six canonical page selectors are home, setup, audit, nc, library and reports. The prototype under \`docs/consulting/prototype/\` is a separate route and is not the canonical application.

## Structural inventory

| Canonical page | Unique IDs inside page | Buttons | Forms | Core task |
|---|---:|---:|---:|---|
| Home | 14 | 5 | 0 | Dashboard, filters, insights and recent audits |
| Setup | 23 | 4 | 1 | Organization, products, processes, standard and audit scope |
| Audit | 16 | 1 | 0 | Inspection, sections, status and reference filters |
| NC/CAPA | 26 | 3 | 1 | Finding, cause, action, ownership and effectiveness |
| Library | 30 | 5 | 2 | Document search, editor, preview and record creation |
| Reports | 10 | 4 | 0 | Report preview, print, export and import |
| **Total within six page blocks** | **119** | **22** | **4** | |

Across the complete HTML entry there are 145 unique IDs and 33 button elements. IDs are unique in this source readback. Counts are static source counts, not evidence that all controls work or are accessible.

## Cross-cutting controls

- Save and offline status indicators.
- Global filters: search, industry, section, product, process, status and date range.
- Backup/export/import preview and confirmation.
- Audit navigation and factory/process visual zones.
- Toast feedback.

## Required state inventory still open

For every interactive control, PDD-01 must map:
1. Default, hover, focus-visible, pressed, disabled and selected states where applicable.
2. Empty, loading, populated, no-result, validation-error and save-failure states.
3. Unsaved changes, offline interruption, restore/import conflict and stale-data states.
4. Keyboard sequence, accessible name, error association and focus restoration.
5. Mobile/reflow behavior and text zoom.

## Known design/architecture caution

The HTML exposes a reports import/export flow and a document editor, but source structure alone does not prove durable backup, safe restore, full audit history or correct workflow semantics. The CSS is a single stylesheet with root variables; actual contrast requires browser-computed foreground/background values for each state.

## UX-AR-01 disposition

**ACCEPT AS READ-ONLY INVENTORY.** Full control-to-handler mapping, computed-style evidence, responsive runtime evidence, keyboard/assistive-technology testing and user validation remain open.
