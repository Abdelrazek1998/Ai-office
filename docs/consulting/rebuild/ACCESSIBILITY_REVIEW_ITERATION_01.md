# Accessibility Review — Iteration 01

Date: 2026-12-19
Tool: axe-core 4.14.1 / Playwright Chromium
Standard scanned: WCAG 2.2 AA, WCAG 2.1 A/AA, WCAG 2.2 AA and axe best-practice tags
Scope: canonical routes home, setup, audit, nc, library, reports at 390px and 1440px
Run: Consulting Toolchain Verification #9, ID 50407234491
Artifact: consulting-accessibility-report / 17275676371

## 1. Result

The first automated scan failed. It recorded 11 route/viewport violation groups, including critical accessible-name issues, serious target-size and contrast groups, and moderate heading-order groups. It is not acceptable to report WCAG conformance.

## 2. Findings and actions

| Finding | Impact | Route / target | Action |
|---|---|---|---|
| Dynamic audit status selects lack accessible names | Critical | Audit, select[data-status] | Add aria-label derived from the actual question text |
| Document type filter lacks accessible name | Critical | Library, #doc-filter | Add explicit Arabic aria-label |
| Document card heading skips heading level | Moderate | Library, .doc-card h4 | Change dynamic card heading to h3 |
| FSSC source link touch target too small | Serious | Audit, .fssc-index-head a | Increase min-height and padding to at least 28px |
| Color contrast groups across setup/audit/library/reports | Serious | Multiple | First scan ran during the 200ms page reveal animation, so computed foreground colors were blended. Re-run with reduced-motion emulation and settled route state before changing tokens. Do not lower contrast requirements. |

## 3. Implemented fixes

- Audit question status select now receives an accessible name that includes the question text.
- Audit clause, subclause, related-reference and evidence inputs receive explicit accessible names.
- Document type filter now has an explicit Arabic accessible name.
- Document card heading level changed from h4 to h3.
- FSSC source link now has a 28px minimum target height and padding.

## 4. Scanner correction

The first scanner navigated to a route and ran axe immediately, while the page was still in its 200ms opacity reveal animation. This produced transient, blended foreground colors (for example #c2c9c7) that do not exist in the source token palette. The scanner now emulates prefers-reduced-motion and waits briefly after navigation before evaluating. This removes transient animation from the audit without altering the final visual colors.

## 5. Retest

A new toolchain verification run is required after the accessible-name, heading, target-size and scanner changes. The current state remains **ACCESSIBILITY RETEST PENDING** until the new report is inspected. A passing axe scan would still not replace manual keyboard-only, screen-reader, zoom and physical-device testing.


## 6. Automated retest — run #11

Run #11, ID 50408201065, completed **PASS** after the scanner was changed to emulate reduced motion and wait for route state to settle. axe-core reported **0 violations across 12 route/viewport combinations**:
- Home, Setup, Audit, NC, Library and Reports.
- 390px and 1440px each.
- No critical, serious, moderate or minor axe violations in the report.

This confirms that the earlier large contrast groups were transient animation artifacts rather than persistent final-state color failures. The first scan was not a valid settled-state contrast measurement.

Subsequent implementation changed recent audit rows from clickable divs to semantic buttons for keyboard operation. Run #12 is required to recheck the latest markup and behavior; do not extend run #11's result beyond its tested commit.


## 7. Latest automated retest — run #12

Run #12, ID 50408545841, completed **PASS** on the commit containing the latest accessible audit-control labels, document filter label, heading hierarchy, FSSC link target and semantic recent-audit button. axe-core again reported **0 violations across 12 route/viewport combinations** (six routes at 390px and 1440px).

The accessibility suite now also checks that the recent-audit action is a semantic button and activates it with Enter. This validates the new keyboard-operable navigation affordance.

Final manual review remains open: keyboard-only walkthrough, focus order/return, screen-reader announcements, 200% zoom and physical Android device. Automated axe success is not a certification.


## 8. Final retest — run #21

Toolchain verification run #21, ID 50410418206, completed **PASS** after the route synchronization and diagnostic cleanup. axe-core reported zero violations on all 12 route/viewport states:
- Home, Setup, Audit, NC/CAPA, Library and Reports.
- 390px and 1440px.
- No critical, serious, moderate or minor violations.

The scan also revalidated the recent-audit semantic button and keyboard Enter activation. This is the final automated accessibility result for the current design candidate. Manual screen-reader, physical Android and formal WCAG conformance review remain explicitly unclaimed.
