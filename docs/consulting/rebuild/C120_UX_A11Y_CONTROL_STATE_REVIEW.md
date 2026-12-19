# UX-AR-01 / A11Y-01 — Control-State and Accessibility Review (Cycle 120)

**Status:** STATIC DESIGN REVIEW — NOT ACCESSIBILITY CLEARED  
**Owner:** UX-AR-01 | **Manager:** UI-DS-01 | **Reviewer:** INSP-UX-05

## Control state model

Every interactive control must define:
- default, hover, focus-visible, active, selected and disabled states;
- loading, success, empty, validation-error and server/local failure states where applicable;
- keyboard operation and logical focus order;
- accessible name, role, value and description;
- RTL behavior and readable focus indication;
- touch target and responsive behavior;
- persistence and reset behavior where applicable.

## Workflow-specific states

- Audit: no scope, scope selected, no criteria, criteria loaded, evidence pending, result saved, save failed, offline/conflict.
- Filters: no filter, one filter, combined filters, no results, clear all, invalid combination.
- NC/CAPA: draft, contained, assigned, overdue, action submitted, verification pending, effectiveness failed, closed.
- Library: empty, source metadata only, preview, access blocked, stale edition, superseded.
- Reports: no data, filtered cohort, denominator zero, export ready, export failed, stale data.
- Handover: awaiting acknowledgement, accepted, owner unavailable, escalation required, offline pending.

## Accessibility evidence required before clearance

- Complete reconciliation of all canonical IDs and interactive controls to handlers/state.
- Keyboard-only route completion and focus-return checks.
- Computed contrast for text, borders, controls, focus indicators and disabled states.
- Screen-reader naming and error announcements.
- Zoom/reflow and narrow viewport inspection.
- Arabic RTL, mixed numerals and long labels.
- Reduced motion and non-color status communication.
- Manual test evidence and automated checks from a verified local environment.

## Disposition

The current packet is a state/acceptance map, not proof of implementation. C100-D05 and C100-D09 remain open. No UI changes or accessibility pass are claimed.
