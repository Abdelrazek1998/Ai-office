# PDD-01 — Route and Interaction Design Addendum for J-09 to J-11

**Date:** 2026-12-19  
**Status:** UX PROPOSAL — NO UI IMPLEMENTATION  
**Manager:** PDD-01  
**Independent reviewer:** INSP-UX-05

## 1. Route placement

| Journey | Proposed entry point | Main screen regions | Critical states |
|---|---|---|---|
| J-09 Source edition lifecycle | Library → Sources workspace | source list/search, edition detail, access/license evidence, review queue, supersession/impact panel | source unavailable, edition outdated, review pending, superseded, impact assessment required, verified metadata only |
| J-10 Retention/export/clear | Reports → Data management | workspace scope selector, record counts by type, backup preview, retention notice, clear confirmation, result/readback | backup missing, scope mismatch, clear cancelled, clear failed, partial result, verified complete |
| J-11 First-run help/recovery | Home/shared shell → Help & recovery | first-run checklist, local help topics, save/offline/import status, recovery steps, privacy-safe diagnostic code | no workspace, offline, save failed, persistence uncertain, import rejected, restore failed, recovery complete |

## 2. Interaction requirements

### J-09
- Source identity and edition must be separate records.
- Show publisher, edition/version, publication date, access/license status and review status.
- Supersession is a relationship, not deletion or silent overwrite.
- Affected audits keep their historical edition snapshot.
- Do not display a "verified" badge unless controlled source evidence and reviewer approval exist.
- Never present copied standard text without confirmed allowed use.

### J-10
- User chooses data scope before any destructive action.
- Preview record counts and linked-record consequences.
- Explain whether backup exists and what it contains.
- Require explicit confirmation; cancellation must leave data unchanged.
- After clear, read back remaining counts and show exact result.
- No broad "clear all" default action and no automatic deletion.

### J-11
- First-run help must be concise and dismissible, with access to revisit.
- Error states must state what happened, what was preserved, and the next safe action.
- Persistence uncertain must block edits/export and direct user to reload/reconcile.
- Diagnostic codes may be copied by user; no external telemetry or private evidence capture.

## 3. Accessibility and responsive behavior

- Source table/list supports keyboard navigation, announced sort/filter state and meaningful row actions.
- Clear confirmation dialog states exact scope and has safe cancel/default focus.
- Result/readback summary is announced as a status update without stealing focus.
- Error and recovery messages are associated with the relevant control and remain visible.
- At 320px, data-management summary stacks into labelled sections; no required action hidden in hover-only UI.
- No color-only status distinction; use text and icon plus color.

## 4. UX evidence gaps

- No user interviews, field study or usability sessions have validated these route placements.
- Existing six routes are canonical; new dedicated routes are not proposed yet.
- The route placement is a design hypothesis and requires PM-01 scope approval, OP-01 operational review and INSP-UX-05 challenge.

## 5. PDD-01 disposition

**PARTIAL — ACCEPT FOR INTEGRATED PLANNING.** No UI, route, CSS or HTML changes. These journeys remain proposed target scope pending Board/GM decision.
