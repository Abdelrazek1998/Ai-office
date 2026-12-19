# PDD-01 — Correction Notice: Effective app.css Cascade Was Under-Reviewed

**Date:** 2026-12-19  
**Status:** MATERIAL SOURCE-REVIEW CORRECTION  
**Affected earlier records:** C01-01_PDD_TOKEN_AND_STATE_RECONCILIATION.md; C01-01_PDD_DEPARTMENT_REVIEW_TOKEN_STATE.md; earlier design descriptions calling the current UI blue-led.

## 1. Corrected source finding

A deeper read of all 396 lines of canonical app.css found a second :root block at lines 248–258, after the initial blue-led root block at lines 4–14. Because it appears later in the same stylesheet, the second root block overrides duplicate variables from both the initial app.css root and design-system/tokens.css.

The later effective root values are predominantly teal/green:
- --bg #f2f6f4
- --surface #f8fbfa
- --ink #172d2a
- --brand #14665f
- --brand-hover #10544e
- --nav #ffffff
- --nav-text #36534b
- --focus #c36a32
- --brass #85531b

This means the earlier description of the effective canonical UI as simply "blue-led" was incomplete and materially misleading. The actual current implementation is a mixed light teal/green visual system with residual blue hard-coded styles, not the MASTER target graphite/warm-paper/forest/copper system.

## 2. Evidence

- tokens.css defines an initial semantic palette.
- app.css lines 4–14 define a blue-led root block.
- app.css lines 248–258 define a later teal/green root block.
- app.css lines 259 onward add further teal/green component overrides.
- app.css contains 248 hex literal occurrences and 152 distinct hex strings; 24 custom properties are referenced. Many literal values are shadows/alpha values and require selector-level classification.
- The current route HTML loads tokens.css before app.css; the later root block in app.css is therefore the effective variable source.

## 3. Impact

1. Previous PDD descriptions of the effective palette must be corrected.
2. Token-use mapping must account for both root blocks and later component overrides, not just the first root.
3. Any future single-source token change must remove/reconcile both duplicate root blocks and the component-level hard-coded palette, but only under separate implementation authorization.
4. No CSS edit or redesign is authorized by this correction.

## 4. PDD-01 disposition

**CORRECTION ACCEPTED.** Earlier "blue-led" characterization is superseded by this notice. Current effective UI: light teal/green with residual hard-coded blue/other colors. MASTER remains the target art direction; tokens.css remains intended single runtime token source. Independent review required.
