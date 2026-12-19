# PDD-01 — Design System Token-to-Code Reconciliation C01-01

**Task:** C01-01-DES-02 follow-up  
**Date:** 2026-12-19  
**Status:** SOURCE BASELINE VERIFIED; RECONCILIATION PROPOSAL ONLY  
**Inputs:** `design-system/MASTER.md`, `design-system/tokens.css`, `app.css`, `index.html`, quality gates  
**No application CSS/HTML changed.**

## 1. Source-of-truth finding

The canonical HTML loads `design-system/tokens.css` first and `app.css` second. Both define overlapping root custom properties. Because the app.css root block appears later, its values override token-file values for duplicate names. Therefore `tokens.css` is not currently the sole effective source of truth.

The visual master describes warm mineral paper, graphite, forest green and copper editorial direction. The effective canonical UI is a light Operations Studio v2 palette with blue primary actions, white surfaces and blue navigation accents. This is a real documented design-to-code divergence, not a reason to redesign blindly.

## 2. Token comparison

Compared 41 shared/unique root token names in the two files. The following differences were observed:

| Token | tokens.css | app.css | Impact |
|---|---|---|---|
| --surface | #ffffff | #f8fafc | Surface hierarchy differs |
| --surface-3 | #dce4ea | not defined | Token exists but is not effective in app root |
| --muted | #596d7b | #687b89 | Secondary text contrast may differ |
| --brand-ink | #ffffff | #fff | Equivalent color notation, not semantic mismatch |
| --nav | #ffffff | #fff | Equivalent color notation |
| --warning | #805200 | #98610b | Warning foreground differs |
| --brass | #9a3d1c | #e46a3b | Copper/brass accent differs materially |
| --paper | not defined | #fff | App-only token |
| --font-ui | Tahoma, Arial, sans-serif | Tahoma,Arial,sans-serif | Equivalent stack formatting |

The remaining common values are aligned. Some differences above are notation-only (#fff vs #ffffff; whitespace in font stack), while surface, muted, warning and brass are material differences.

## 3. Design-system interpretation

- The warm paper/graphite/forest/copper language in MASTER is not reflected in the current effective root palette. The current interface is blue-led and white/light.
- The master also asks for a dark graphite masthead/navigation, but current topbar/sidebar are white with blue active states.
- MASTER says preserve current localStorage schema, backup/restore, document editing, CAPA gates and service-worker behavior. Any future visual work must preserve these.
- MASTER prohibits fake metrics, remote fonts/CDNs/APIs and unnecessary 3D. These constraints remain appropriate.
- The visual discrepancy is not automatically a defect: the current app may be an intentional intermediate design. PDD-01 must decide whether to revise MASTER to current implementation or authorize a controlled design evolution. Do not make both files fight as simultaneous masters.

## 4. Proposed design-system governance

1. Declare one canonical token source and one documented build/runtime precedence rule.
2. Choose whether MASTER art direction is current target or historical aspiration; record an explicit decision.
3. Keep semantic tokens for background/surface/text/line/brand/status/focus/spacing/radius/motion.
4. Map each semantic token to components and states: default, hover, focus, selected, disabled, invalid, success, warning, danger, offline and persistence-uncertain.
5. Verify contrast for text, icons, focus rings and status surfaces; color must not be the only signal.
6. Maintain Arabic RTL and Tahoma fallback; no external font dependency.
7. Do not add dark navigation, forest/copper palette or layout changes until the design decision and screenshot baseline are approved.
8. Require responsive screenshots at 320/360/390/768/1024/desktop and keyboard/dialog checks.
9. Preserve all existing data and workflow behaviors through visual changes.

## 5. Required state map additions

The existing six-route map must explicitly cover:
- Unresolved process alias / process label not in canonical catalogue.
- Persistence saved locally / save failed / persistence uncertain / recovery required.
- Import preview / validation error / write failure / read-back failure / restore failure.
- CAPA missing prerequisite / effectiveness verification unavailable / closure blocked.
- Reference unverified / source unavailable / applicability unknown.
- Empty, filtered-empty, offline, stale and unsaved states.

These are required state definitions; not all are currently implemented.

## 6. PDD-01 disposition

**PARTIAL — RECONCILIATION BASELINE ACCEPTED.** No visual redesign or CSS changes authorized. Return to Design System Engineer and UI Designer to prepare a single-source token proposal and component-state matrix. Accessibility Specialist and INSP-UX-05 independently review before PM-01 integration.


## 7. Correction after full stylesheet read — supersedes earlier palette characterization

A later full-file inspection found a second app.css :root block at lines 248–258. It overrides the first blue-led root block and tokens.css values. The effective root palette is teal/green (#14665f brand, #172d2a ink, #f2f6f4 background), with residual hard-coded blue and other colors in component rules. Therefore earlier wording that the effective UI is simply blue-led is incomplete and is superseded by C01-01_PDD_CASCADE_CORRECTION_NOTICE.md. No CSS change was made.
