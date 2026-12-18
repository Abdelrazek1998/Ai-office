# PDD-01 — Design Team Department Integration Packet / C01-01-DES

**Department:** Product Design & UX  
**Manager:** PDD-01  
**Date:** 2026-12-19  
**Status:** PARTIAL DEPARTMENT PACKET — BASELINE INVENTORY DELIVERED; FIELD VALIDATION AND INTERACTION QA OPEN  
**Inputs:** canonical `index.html`, `app.css`, `design-system/tokens.css`, `design-system/MASTER.md`, `quality-gates.md`, IA, wireframes, UX research hypotheses, ISEP and IIC review

## 1. Employee-level outputs

| Employee role | Task | Output / finding | Manager verification |
|---|---|---|---|
| UX Researcher | C01-01-DES-01 | Existing persona/journey document explicitly states hypotheses only; no interviews/analytics/field study. | ACCEPT as evidence-boundary inventory; research validation remains OPEN |
| UX Architect | C01-01-DES-02 | Six canonical routes mapped to home/setup/audit/nc/library/reports; additional admin/identity/authenticated multi-user journeys are not implemented. | ACCEPT route baseline; missing journeys remain OPEN |
| Senior Product Designer | C01-01-DES-03 | Canonical interface is light Operations Studio v2, not the older dark prototype. Product identity uses editorial field-journal direction and task-led layout. | ACCEPT baseline; no redesign approved |
| UI Designer | C01-01-DES-04 | Tokens define paper/surface/ink/brand/success/warning/danger/focus states; HTML is Arabic RTL. | PARTIAL: contrast and full component-state audit not performed |
| Interaction Designer | C01-01-DES-05 | Global filters, nav buttons, setup selectors, audit statuses, CAPA forms, document editor, import preview/confirm and restore flows exist in source. | PARTIAL: no full runtime interaction execution in this packet |
| Design System Engineer | C01-01-DES-06 | `tokens.css` and `app.css` use overlapping semantic variables; MASTER art direction and current implementation differ in some palette/hero treatments. | REWORK: create token-to-component reconciliation, do not replace styles yet |
| Accessibility Specialist | C01-01-DES-07 | Visible focus styles and reduced-motion support are in source; dialog focus management and manual AT proof remain unverified. | PARTIAL: require keyboard/dialog and screen-reader test plan |
| QA Designer / UX-01 | C01-01-DES-08 | Six-route baseline can be tested at phone/tablet/desktop; empty/error/unsaved/offline/interruption states need explicit screen-state matrix. | PARTIAL: matrix below is initial only |

## 2. Canonical route and state inventory

| Route | Current design evidence | Required state coverage |
|---|---|---|
| Home | Brand/hero, four local metrics, insights, recent audits, illustrative process SVG | no records, partial data, stale data, filter no-results, storage error, offline, data integrity warning |
| Setup | Organization/contact, country/city, industry, products, processes, standards/PRP profile, audit type/date/modules | initial, validation error, no options, search no-results, selected items, invalidated child selections, save success/failure, unsaved leave |
| Audit | Context, section navigation, question list, search/status filters, evidence and references | not assessed, compliant, NC, N/A, provisional reference, missing source, evidence empty/entered/rejected, save error, offline interruption, resume |
| NC/CAPA | Finding queue and CAPA editor | each lifecycle stage, overdue, missing prerequisite, rejected evidence, re-open, independent verification unavailable, close blocked |
| Library | Search/type filter, document editor, metadata, revision, preview/print/export | empty, draft, pending review, approved label, revision conflict, missing approver, save error, print/export |
| Reports | Report preview, print, JSON export/import and restore confirmation | no data, export failure, malformed import, oversized file, count mismatch, cancel, restore success, restore failure with old data preserved |

These are required states, not claims that every state is currently implemented.

## 3. Design-to-code findings

1. Canonical HTML declares `lang="ar"` and `dir="rtl"`; maintain Arabic-first RTL.
2. Canonical navigation has six routes. Do not substitute the separate prototype.
3. `app.css` currently uses a white/light Operations Studio visual base with blue primary actions, while design-system MASTER describes a warmer editorial paper/graphite/forest/copper language. Reconcile deliberately rather than arbitrarily changing tokens.
4. Current hero hides `.hero-art` via CSS; source HTML still contains a large illustrative factory SVG. Ensure hidden artwork does not create misleading content or accessibility noise.
5. CSS provides visible focus outlines and reduced-motion rules, but these alone do not prove keyboard or assistive-technology usability.
6. The HTML's local save/offline status and local-only data notice are important trust signals; preserve and clarify their exact meaning.
7. Static team/expert cards must not imply real employees or autonomous agents. If retained, label them as role guidance, not live staff presence.
8. No 3D scene should be added without a user task, measurable value, non-3D equivalent and performance gate.

## 4. Design department defects and actions

| Finding | Severity | Owner | Required action |
|---|---|---|---|
| DES-GAP-01 | High | Design System Engineer | Token-to-component reconciliation across MASTER/tokens/app.css |
| DES-GAP-02 | High | Interaction Designer | Complete state-transition map including error/unsaved/offline/interruption |
| DES-GAP-03 | High | Accessibility Specialist | Dialog focus, keyboard-only, labels/errors, contrast and AT test plan |
| DES-GAP-04 | Medium | UX Researcher | Mark personas/journeys as hypotheses; prepare user validation protocol |
| DES-GAP-05 | Medium | Senior Product Designer | Visual QA at 320/360/390/768/1024/desktop on canonical routes |
| DES-GAP-06 | High | UX Architect | Map unrepresented admin/role/identity/audit history capabilities without implying they exist |
| DES-GAP-07 | Medium | QA Designer / UX-01 | Build route-state coverage and regression checklist |

## 5. Manager integration decision

PDD-01 verifies that each role has a defined bounded output and that the design packet covers all six canonical routes. This is **not a design acceptance or release approval**. The token reconciliation, interaction states, accessibility evidence, field research and visual QA remain open.

**Department disposition:** PARTIAL — RETURN DES-GAP-01 through DES-GAP-07 as assigned follow-up tasks; deliver current-state mapping to PM-01 for integration.

**Independent reviewer:** INSP-UX-05.
