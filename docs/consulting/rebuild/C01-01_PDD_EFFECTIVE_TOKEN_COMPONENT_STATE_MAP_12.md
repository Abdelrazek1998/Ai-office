# PDD-01 — Effective Token Contract and Selector-State Mapping Proposal

**Date:** 2026-12-19  
**Cycle:** C01-01 / Cycle 80 Step 09  
**Employee owner:** UI-DS-01  
**Department manager:** PDD-01  
**Independent reviewer:** INSP-UX-05 / A11Y-01  
**Status:** DESIGN PROPOSAL — NO CSS CHANGE

## 1. Effective root token mapping

The later app.css :root block overrides overlapping values from the earlier app.css root and design-system/tokens.css. The following table describes effective values in the inspected stylesheet, not a proposed final visual redesign.

| Token | Effective value | Semantic role | Component/state dependencies |
|---|---|---|---|
| --bg | #f2f6f4 | page canvas | body, main background |
| --paper | #ffffff | primary surface | panels and white cards |
| --surface | #f8fbfa | secondary surface | cards, fields and neutral containers |
| --surface-2 | #eaf1ee | elevated/alternate surface | section and secondary panels |
| --ink | #172d2a | primary text/icon | headings, body, control text |
| --ink-2 | #3c5650 | secondary text | labels and supporting content |
| --muted | #536a62 | muted text | metadata and helper text |
| --line | #d9e5e0 | default divider | borders and separators |
| --line-strong | #bdcec6 | strong divider | form/control boundaries |
| --brand | #14665f | brand/action | primary controls, active navigation |
| --brand-hover | #10544e | hover action | primary control hover |
| --brand-ink | #ffffff | text on brand | primary action label |
| --brand-soft | #e6f3ef | brand-tinted surface | selected/active surfaces |
| --nav | #ffffff | navigation surface | sidebar |
| --nav-2 | #f2f7f4 | secondary navigation surface | navigation states |
| --nav-text | #36534b | navigation text | sidebar labels |
| --success / --success-bg | #176b48 / #e5f4eb | success state | status, completion and positive feedback |
| --warning / --warning-bg | #87590a / #fff4dc | warning state | caution and pending feedback |
| --danger / --danger-bg | #b33b36 / #fff0ee | danger state | error and critical feedback |
| --info / --info-bg | #176b80 / #e8f4f7 | information state | informational guidance |
| --focus | #c36a32 | focus indicator | keyboard focus ring |
| --brass / --brass-soft | #85531b / #fbf1e6 | accent family | decorative/secondary emphasis; exact usage needs selector review |
| --shadow-* | teal/green alpha values | elevation effects | component depth, not foreground status colors |

## 2. Component/state mapping — first pass

| Selector family | Component / state | Effective treatment | Review gap |
|---|---|---|---|
| .topbar, .sidebar, .nav, .nav.active | App shell / active navigation | white and pale green surfaces; teal active edge/text | computed style and focus/hover pair |
| .brandmark, .primary | Brand / primary action | teal gradient or solid teal with white foreground | contrast in all hover/disabled states |
| .hero, .panel, .stat, .insight-panel | Overview / neutral information | white/pale green surfaces, dark ink, teal emphasis | contrast and hierarchy across responsive layouts |
| .audit-row, .question | Audit / selectable record | white surface, teal edge, border and focus ring | selected/expanded/disabled state coverage |
| .global-filter, .filter-live-count | Filter / active result | pale green, teal count and focus border | combined-filter empty/error states |
| .fssc-v7-index, .fssc-clause | Reference navigator / clause card | white and pale green; teal heading | normative-content verification is separate from UI |
| .fssc-bos-alert | Reference caution | warm warning surface and brown foreground | warning contrast and icon/text semantics |
| .industry-scope-note, .fssc-question-reference | Scope/reference context | pale neutral/information surfaces | distinguish advisory vs verified state |
| .doc-editor-grid controls | Document form | white fields, strong border, dark text | invalid, disabled, focus and unsaved states |
| .capa-advisor-panel, .capa-advisor-warning | CAPA guidance / warning | pale green and warm warning treatment | guidance vs verified CAPA status must be distinct |
| .capa-advisor-result-head | CAPA result summary | pale green surface, dark green text | no inference that advisory result is approved |

## 3. Conflicts and exceptions

- tokens.css and the first app.css root retain a blue-led palette but are overridden by the later root for duplicate custom properties.
- Component rules still contain literal teal/green values and some legacy blue/other colors; they do not all follow semantic variables.
- Literal colors used in shadows/alpha effects, gradients, print rules, avatar variants and state indicators require separate semantic treatment.
- Some declarations may be unreachable or overridden; only computed browser styles can establish the effective rendered result per route/state.

## 4. Accessibility evidence still required

- Compute contrast from actual foreground/background pairs for default, hover, active, selected, disabled, warning, error and info states.
- Check focus indicator contrast and visibility against adjacent surfaces.
- Verify non-text contrast for borders, icons and state indicators.
- Color must never be the only signal; pair with labels/icons/text.
- Validate at narrow mobile widths and browser zoom.
- Include keyboard and assistive technology checks; static palette mapping cannot establish WCAG conformance.

## 5. PDD-01 disposition

**PARTIAL — EFFECTIVE ROOT AND MAJOR COMPONENT FAMILIES MAPPED.** This is not a final one-to-one mapping of all 244 declarations and does not replace the 248-occurrence inventory. Computed styles, full selector mapping, rendered contrast, screenshots and user validation remain open. No CSS/HTML edit or token replacement authorized.
