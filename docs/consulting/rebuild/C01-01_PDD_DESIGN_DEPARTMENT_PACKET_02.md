# PDD-01 — Design Department Integrated Work Package C01-01 / DES-04

**Date:** 2026-12-19  
**Manager:** PDD-01  
**Status:** PARTIAL — DESIGN PROPOSAL AND TEST PROTOCOL READY FOR INDEPENDENT REVIEW; NO IMPLEMENTATION

## 1. Employee-by-employee outputs

| Employee | Assigned task | Deliverable in this packet | Manager review |
|---|---|---|---|
| DS-ENG-01 | Canonical token source | Proposed semantic token contract and token ownership; tokens.css intended single runtime source | ACCEPT FOR REVIEW; no CSS edit |
| UI-DS-01 | Component/state map | Button, navigation, form, process selector, save, audit, CAPA, evidence, import and report state coverage | ACCEPT FOR REVIEW; component-level rendered validation open |
| IX-DS-01 | State transitions | Unresolved alias, save failure, persistence uncertainty, recovery, import and CAPA blocked transitions | ACCEPT FOR REVIEW; implementation/runtime paths open |
| A11Y-01 | Accessibility protocol | Contrast spot-checks, keyboard/dialog/AT protocol and non-color status requirements | PARTIAL; manual test not run |
| QA-DES-01 / UX-01 | Visual QA protocol | Six routes × responsive viewport matrix, key states and screenshot evidence requirements | ACCEPT FOR REVIEW; screenshots not captured |
| PDD-01 | Department integration | Canonical target direction and consolidated proposal | PARTIAL; return to INSP-UX-05 and PM-01 |

## 2. Canonical direction

The prior PDD decision remains: MASTER.md is the target art direction; current app.css/tokens.css appearance is the implementation baseline. tokens.css is intended as the single runtime token source; app.css should retain component/layout rules only. No redesign or CSS/HTML change is authorized.

## 3. Accessibility protocol

Before any future visual acceptance:
1. Keyboard-only completion of all six routes, including navigation, selectors, search/filter, evidence entry, CAPA, document editing and import/restore.
2. Verify visible focus order, focus visibility, focus return after dialogs, focus trap only where appropriate, Escape/cancel behavior and no keyboard trap.
3. Verify accessible names, labels, descriptions, error associations, status announcements and table/list semantics with a screen reader.
4. Test text contrast to WCAG 2.2 AA: 4.5:1 for normal text and 3:1 for large text; verify non-text UI/focus indicators separately at 3:1 where applicable.
5. Verify semantic status is not color-only; icons and explicit text remain present.
6. Verify zoom/reflow, 320px width, touch target usability and reduced-motion behavior.
7. Record browser, OS, assistive technology, viewport, exact commit, screenshots/recording, findings and independent reviewer.

## 4. Responsive visual test matrix

| Route | 320/360/390 | 768 | 1024 | Desktop |
|---|---|---|---|---|
| Home | nav wrapping, metrics stack, no overflow | two-column balance | sidebar/main spacing | editorial hierarchy |
| Setup | single-column forms, dependent selectors | grouped form sections | form grid | long-form readability |
| Audit | question/evidence controls remain usable | section navigation | split layout | dense evidence review |
| NC/CAPA | queue and editor stack | staged layout | queue/editor balance | lifecycle and evidence clarity |
| Library | search/editor stack | metadata/preview | two-column | document review workflow |
| Reports | preview and actions stack | readable report | controls/preview | print/export hierarchy |

Each viewport run must capture initial, populated, empty, filtered-empty, invalid, disabled, unsaved, offline, persistence-uncertain and recovery states where relevant. A state that is not implemented must be marked NOT IMPLEMENTED, not visually simulated as complete.

## 5. State-transition requirements

- Process label unknown → unresolved warning → retain original source label → user can continue only under an explicit unverified state; no silent mapping.
- Save requested → saving → saved locally OR save failed; read-back failure → persistence uncertain → block further edits/export → reload/reconcile.
- Import selected → isolated preview → validation accepted/rejected → durable write/readback → active state swap; any failure retains prior active state.
- CAPA action completed → evidence submitted → independent verification → effectiveness check → closure only after prerequisites; no self-verified close.
- Standard reference selected → source/version/applicability shown → verified only after controlled source review; otherwise provisional/unverified.

## 6. Department acceptance and open items

**Accepted for independent review:** design direction, semantic token proposal, route/component state coverage and test protocols.

**Still open:** actual component-to-token mapping for every selector, status tint contrast, non-text contrast, keyboard/dialog/screen-reader execution, visual screenshot baseline, field user research, exact runtime state coverage and PM/OP cross-domain acceptance.

No implementation, CSS/HTML change, visual pass or accessibility clearance is claimed.
