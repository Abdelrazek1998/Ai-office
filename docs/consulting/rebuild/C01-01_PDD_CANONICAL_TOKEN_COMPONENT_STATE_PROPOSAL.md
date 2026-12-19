# PDD-01 — Canonical Token and Component-State Proposal C01-01 / DES-04 to DES-07

**Date:** 2026-12-19  
**Status:** DESIGN PROPOSAL ONLY — NOT IMPLEMENTED  
**Design authority:** PDD-01  
**Basis:** MASTER.md selected as target art direction; tokens.css intended canonical runtime token source; app.css component/layout layer.

## 1. Proposed token contract

Values below are a design proposal for review, not accepted production tokens. They were checked with WCAG relative-luminance contrast arithmetic for the listed foreground/background pairs. Full component-context contrast and non-text contrast testing remains required.

| Semantic role | Proposed value | Intended use |
|---|---|---|
| --bg | #eee9df | Warm mineral page canvas |
| --surface | #faf8f2 | Paper content surface |
| --surface-2 | #e5dfd3 | Recessed/secondary grouping |
| --surface-3 | #d6cec0 | Tertiary separation, only where needed |
| --ink | #202522 | Primary graphite text |
| --ink-2 | #3f4942 | Secondary text |
| --muted | #555e57 | Metadata and helper text |
| --line | #d4cec3 | Subtle separators |
| --line-strong | #aaa397 | Strong boundaries |
| --brand | #214d3b | Forest primary/action |
| --brand-hover | #183a2c | Darker interaction state |
| --brand-ink | #ffffff | Text on forest action |
| --copper | #8a452b | Annotation/active accent |
| --focus | #8a452b | Focus ring on warm paper |
| --success | #214d3b | Positive status text |
| --warning | #78540a | Warning text |
| --danger | #8b3b32 | Error/danger text |
| --info | #245c78 | Informational text |
| --nav | #202522 | Graphite navigation/masthead surface |
| --nav-text | #faf8f2 | Navigation text |
| --paper | REMOVE AS DUPLICATE | Use --surface unless a distinct semantic need is proven |

Contrast spot-checks:
- Graphite #202522 on mineral #eee9df: 12.86:1.
- Muted #555e57 on mineral #eee9df: 5.55:1.
- Forest #214d3b on mineral #eee9df: 7.93:1.
- Copper #8a452b on mineral #eee9df: 5.85:1.
- White #ffffff on forest #214d3b: 9.59:1.
- White #ffffff on graphite #202522: 15.57:1.
- Danger #8b3b32 on mineral #eee9df: 6.27:1.
- Warning #78540a on mineral #eee9df: 5.65:1.
- Info #245c78 on mineral #eee9df: 6.03:1.

These values do not validate disabled text, thin icons, borders, focus against every adjacent surface, tinted status backgrounds or the final rendered components.

## 2. Component-state mapping requirements

| Component | States required | Feedback requirement |
|---|---|---|
| Primary/secondary buttons | default, hover, focus-visible, active, disabled, pending | Text label remains visible; pending does not imply success |
| Navigation | default, hover, selected, focus-visible, disabled | Selected route indicated by shape/weight plus color |
| Inputs/selectors | default, focus, invalid, disabled, no options, no results | Error text tied to control; selected value preserved |
| Process selector | canonical, unresolved, ambiguous, unavailable | Never silently remap; show original label and unresolved reason |
| Save status | saved locally, save failed, persistence uncertain, recovery required | Distinct wording/icon; uncertain blocks edits/export |
| Audit question | not assessed, compliant, NC, N/A, provisional reference, evidence missing | Status is explicit text and icon, not color only |
| CAPA | draft, action assigned, implementation pending, verification pending, effectiveness pending, closure blocked, closed | Gate reason and required next action visible |
| Evidence attachment/reference | absent, entered, rejected, source unavailable, unverified | Provenance and reviewer state explicit |
| Import/restore | preview, invalid, unsupported version, write failed, read-back failed, restore failed, complete | Candidate isolated until durable write/readback; never imply completion early |
| Reports/export | empty, generated, failed, stale, restore required | Timestamp/scope and data source disclosed |

## 3. Route-state completion checklist

- Home: no records, partial records, filtered-empty, stale records, local save failure, offline, integrity warning.
- Setup: initial, invalid field, no options, search-empty, selected, dependent selection invalidated, save success/failure, unsaved leave.
- Audit: not assessed/compliant/NC/N/A, provisional reference, source unavailable, missing/rejected evidence, save failure, interruption/resume.
- NC/CAPA: prerequisite missing, owner absent, action overdue, evidence rejected, verification unavailable, effectiveness pending, closure blocked, reopen.
- Library: empty, draft, pending review, approved label, revision conflict, missing approver, save failure, export.
- Reports: empty, export, malformed import, unsupported version, oversized payload, write/readback/restore failure, recovery.

## 4. Ownership and transition gates

- DS-ENG-01: prepare canonical token file diff proposal and map every existing token use; do not edit CSS.
- UI-DS-01: map tokens to all components and visual states.
- IX-DS-01: map transitions and recovery actions, especially unresolved process and persistence uncertainty.
- A11Y-01: verify contrast in rendered contexts and specify keyboard/dialog/AT protocol.
- QA-DES-01: route/viewport visual evidence protocol at 320, 360, 390, 768, 1024 and desktop widths.
- PDD-01: integrate, resolve design conflicts and return to INSP-UX-05.
- PM-01: check cross-domain scope; OP-01: verify operational workflow impacts.

## 5. Explicit non-claims

No CSS/HTML change, screenshot pass, manual keyboard test, screen-reader test, complete WCAG conformance or runtime accessibility pass is claimed. Proposed colors are not accepted final tokens until contrast and component review is complete.
