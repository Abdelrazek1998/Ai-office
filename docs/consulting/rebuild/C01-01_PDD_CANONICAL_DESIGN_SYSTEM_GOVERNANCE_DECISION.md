# PDD-01 — Canonical Design-System Governance Decision / C01-01-DES-03

**Date:** 2026-12-19  
**Status:** DESIGN GOVERNANCE DECISION — NO CSS/HTML CHANGE  
**Authority:** PDD-01 within GM-01 documentary planning authorization

## 1. Decision

PDD-01 selects the existing `docs/consulting/design-system/MASTER.md` as the **canonical target art direction**. The current app.css/tokens.css appearance is the **current implementation baseline**, not the target design specification.

The product direction remains:
- Arabic-first RTL field journal for food-safety professionals.
- Warm mineral/paper, graphite, forest and copper language.
- Editorial hierarchy and operational clarity, not generic SaaS cards.
- Restrained motion, strong focus, semantic states, no fake metrics.
- No remote fonts/CDNs/APIs/paid assets and no unnecessary 3D.

This decision does not approve an immediate visual redesign.

## 2. Token ownership model

- `MASTER.md`: design intent, principles and art direction; not a runtime token file.
- `tokens.css`: the one canonical runtime semantic token source.
- `app.css`: component/layout rules only; its duplicate `:root` token declarations should be removed or migrated only in a separately authorized implementation task.
- Components must consume semantic variables; one-off hard-coded colors require a documented exception.
- The token contract must include surface hierarchy, text, borders, brand, success/warning/danger/info, focus, shadow, radius, typography and motion.
- `--paper` and `--surface-3` must be reconciled explicitly; no duplicate alias values without documented meaning.

## 3. Transition controls

1. Preserve the current implementation as the baseline until visual evidence is captured.
2. Design System Engineer proposes the target token values and semantic mapping; UI Designer validates component use; Accessibility Specialist checks contrast and focus.
3. PDD-01 reviews visual hierarchy and operational fit.
4. INSP-UX-05 independently challenges accessibility and state coverage.
5. QA-DES-01 prepares exact route/viewport visual regression protocol.
6. PM-01 checks cross-domain impact; OP-01 checks operational workflows.
7. No CSS/HTML modification until a separate implementation authorization from GM-01.

## 4. Required component-state matrix

Each component must map default, hover, focus-visible, active/selected, disabled, invalid, success, warning, danger, offline, unsaved and persistence-uncertain states where relevant. State must be communicated through text/icon/structure as well as color.

## 5. Required route-state coverage

- Home: empty, populated, filtered-empty, stale data, local save failure, persistence uncertain.
- Setup: validation, dependency invalidation, unresolved process, unsaved leave, offline.
- Audit: provisional/unverified reference, missing evidence, save failure, interruption/resume.
- NC/CAPA: lifecycle prerequisite missing, evidence rejected, effectiveness pending, closure blocked.
- Library: draft/review/approved labels, revision conflict, save failure, export.
- Reports: empty, export, malformed import, write failure, read-back failure, restore failure.

## 6. PDD-01 disposition

**TARGET DIRECTION DECIDED; IMPLEMENTATION BLOCKED.** MASTER remains the target; tokens.css becomes the intended single runtime token source; app.css remains component styling. No source file changed. Return to DS-ENG-01, UI-DS-01, IX-DS-01, A11Y-01 and QA-DES-01 for detailed proposals, then independent review.
