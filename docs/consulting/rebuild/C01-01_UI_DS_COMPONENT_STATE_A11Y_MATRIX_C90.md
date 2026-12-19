# UI-DS-01 — Component-State and Accessibility Evidence Matrix

**Date:** 2026-12-19  
**Cycle:** C01-01 / Cycle 90 Step 04  
**Employee owner:** UI-DS-01  
**Department manager:** PDD-01  
**Independent reviewer:** INSP-UX-05 / A11Y-01  
**Status:** VALIDATION PLAN — NO CSS CHANGE

## Component/state matrix

| Component family | States to inspect | Evidence required | Current status |
|---|---|---|---|
| App shell/topbar/sidebar/nav | default, active, hover, focus, collapsed/mobile | computed colors, focus visibility, viewport screenshots | NOT RUN |
| Primary/secondary buttons | default, hover, focus, disabled, pressed | foreground/background and non-text contrast | NOT RUN |
| Forms/filters | default, focus, invalid, disabled, empty, populated | labels, error association, keyboard path, contrast | NOT RUN |
| Audit questions/records | default, selected, completed, failed, pending, expanded | status text/icon plus color, state announcement | NOT RUN |
| NC/CAPA cards | open, overdue, action pending, verified, closed | lifecycle label, ownership and status distinction | NOT RUN |
| Evidence/document controls | empty, attached, unavailable, unsaved, save failed | focus, state message, persistence warning | NOT RUN |
| Dialogs/modals | open, validation error, cancel, confirm, escape | focus trap, initial focus, return focus, keyboard close | NOT RUN |
| Reference navigator | default, search result, no result, warning, scope note | source/edition labels, warning contrast, link behavior | NOT RUN |

## Required validation method

- Use browser-computed styles on the exact commit and each state, not stylesheet literals alone.
- Calculate WCAG contrast for text and relevant non-text controls; record the actual foreground/background pair and state.
- Verify keyboard-only operation, visible focus, labels, error messaging, dialog focus management and reduced-motion behavior.
- Validate at 320, 360, 390, 768 and desktop widths, with browser zoom checks.
- Color is never the sole status signal; use text/icon/shape labels.
- Screenshots document appearance but do not replace keyboard, screen-reader or contrast evidence.

## Status

This is a test plan only. No computed-style capture, contrast result, user validation or accessibility pass is claimed. No CSS/HTML change authorized.
