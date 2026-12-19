# PDD-01 — Token Usage and Hard-Coded Color Audit C01-01 / DES-05

**Date:** 2026-12-19  
**Status:** SOURCE INVENTORY — NO CSS CHANGE  
**Manager:** PDD-01  
**Independent reviewer:** INSP-UX-05

## 1. Source facts

The canonical app.css was scanned at the inspected source blob:
- File size: 34,691 characters.
- 248 literal hexadecimal color occurrences.
- 152 distinct hexadecimal strings.
- 24 distinct CSS custom properties referenced through var().
- Root token block contains a second set of semantic values that overlaps design-system/tokens.css and overrides it due stylesheet order.

The 152 distinct strings include ordinary colors and alpha/shadow notation. They are not 152 proven UI foreground/background pairs. A selector-by-selector context map is still required before replacing them.

## 2. Semantic token usage

The 24 referenced variables include:
- Typography/text: font-ui, font, ink, ink-2, muted, muted-2.
- Surfaces and lines: bg, surface, surface-2, line, line-strong.
- Brand/navigation: brand, brand-hover, brand-soft, nav-text.
- States: focus, success, success-bg, warning, warning-bg, danger.
- Effects/motion: shadow-sm, shadow-lg, motion-fast.

Some semantic token candidates in tokens.css are not used consistently by components; several status/semantic colors and secondary surfaces remain hard-coded in component rules.

## 3. Color clusters requiring classification

- Current blue-led primary/navigation values remain in root variables and several component states.
- A substantial teal/green family appears in later component styles (for example #14665f and related pale greens), alongside the blue root palette.
- Amber, red and blue status families appear in both root tokens and hard-coded variants.
- Copper/forest values in MASTER and proposed tokens are not yet mapped to every component.
- Several hex values are alpha variants used for shadows/borders; they should be mapped to effect tokens only if semantics and rendering are equivalent.

## 4. Required token-use map

DS-ENG-01 and UI-DS-01 must create a selector-level register with:
- CSS selector/component and source line.
- Current literal/variable and actual rendered purpose.
- Proposed semantic token.
- Foreground/background pair and contrast result where applicable.
- State coverage (default/hover/focus/selected/disabled/invalid/success/warning/danger/offline/uncertain).
- Exception rationale where a literal remains necessary (e.g. shadow alpha).
- Reviewer and test evidence.

No mass replacement is allowed based only on color similarity. A token must have one semantic meaning and be used consistently.

## 5. PDD-01 disposition

**PARTIAL — INVENTORY ACCEPTED; SELECTOR-LEVEL MAPPING OPEN.** MASTER remains target direction; tokens.css remains intended canonical runtime source; app.css should retain component/layout rules. No CSS/HTML edits, rendered contrast pass or visual acceptance.
