# FOOD SAFETY ATLAS — Design System 02

Status: CANONICAL DIRECTION / IMPLEMENTATION SYNC REQUIRED
Owner: Design System Engineer; approver: Design Director
Canonical visual baseline: Operations Studio v2 on main
Date: 2026-12-19

## 1. Identity and design thesis

Product identity: **FOOD SAFETY ATLAS**
Descriptor: **Operational Food Safety Workspace**

Visual thesis: a calm, light operational workspace for complex food-safety work. The product should feel precise, trustworthy and task-led—not like a generic admin template, not like a dark neon dashboard, and not like a decorative 3D showcase.

The identity may use a compass/atlas-inspired mark and an interactive process map only where the visual helps users understand scope, process or workflow. Do not imply that an illustrative process diagram is the user's actual factory layout. The canonical v2 direction removes the illustrative factory scene from first-screen dominance; if an Atlas map is reintroduced, it must be compact, evidence-linked and paired with a full semantic list alternative.

## 2. Canonical palette (from current main design tokens)

| Token | Value | Role |
|---|---|---|
| bg | #F4F6F8 | Cool neutral app canvas |
| surface | #FFFFFF | Work surfaces |
| surface-2 | #EDF1F5 | Grouped/secondary surfaces |
| surface-3 | #DCE4EA | Hover/selected neutral surface |
| ink | #172B3A | Primary text |
| ink-2 | #405465 | Secondary text |
| muted | #596D7B | Supporting text |
| line | #DCE4EA | Dividers/borders |
| line-strong | #C5D1DA | Stronger boundaries |
| brand | #2456D7 | Primary actions and selected navigation |
| brand-hover | #1946BD | Primary hover |
| brand-soft | #E9EFFF | Soft selected/brand surface |
| focus / brass | #E46A3B | Focus and attention accent |
| success | #18794E | Success state |
| warning | #805200 | Warning state |
| danger | #BD3D36 | Error/destructive state |
| info | #176B91 | Information state |

Use semantic color only to reinforce labels and icons; never rely on color alone. Do not reintroduce the old dark teal tokens as a competing theme. Any Atlas accent must be approved as an extension, not a second palette.

## 3. Typography

- Arabic-first Tahoma, Arial, sans-serif system stack; no remote fonts.
- Product UI uses one consistent family and a compact role-based scale.
- Current body baseline: 15px / 1.7; essential controls and helper text must remain readable.
- Use fixed type roles for display/title/body/label/data; no arbitrary section-specific sizes.
- Tabular numerals for metrics, dates, measurements and identifiers.
- Keep prose lines readable; avoid truncation of names, clauses or audit evidence.

## 4. Layout and density

- Use one primary navigation system and one clear page title/primary action.
- Preserve the global filter model and responsive collapse behavior.
- Home is an overview that directs users to real records; queues/lists remain the main work surface.
- Setup uses grouped, progressive sections; audit supports dense technical content with clear hierarchy.
- NC/CAPA uses a staged workflow; library uses an editor/preview workspace; reports uses preview plus data actions.
- Use panels only for meaningful grouping; avoid nested cards and repeated equal-sized decorative grids.
- Keep context visible so users do not need to remember details from a prior screen.

## 5. Component contracts

Every interactive component must define: default, hover, focus-visible, active/pressed, disabled, loading, error, empty and selected states as applicable.

### Navigation
- Primary nav active state is restrained and readable.
- Mobile nav and global filter toggles expose expanded/collapsed state.
- Focus must not be hidden behind sticky bars, drawer backdrops or overlays.

### Buttons
- Primary: one dominant action per view.
- Secondary: safe alternate action.
- Tertiary: low-emphasis.
- Icon-only: accessible name and adequate hit area.
- Destructive: consequence clearly described and confirmed.
- Workflow gate: disabled with explicit reason, not a silent dead button.

### Forms and pickers
- Persistent visible labels, helper text and field-level validation.
- Searchable multi-select controls expose selected count and clear action.
- Keep the existing data model synchronized with the visual picker.
- Error messages associate with fields through aria-invalid / aria-describedby.

### Data components
- Metrics derive from local database records and active filters.
- Each metric must expose definition, denominator, scope and time window; omit or qualify unsupported figures.
- Audit question rows preserve status, evidence, clause mapping and reference verification.
- CAPA stages preserve linked finding, owner, due date, evidence and history.
- Document editor preserves revision and preview behavior.
- Restore preview states the record replacement consequence and requires explicit confirmation.

## 6. Iconography and illustration

- Use consistent inline SVG icons; no emoji as structural navigation or status icons.
- One icon family, consistent stroke and optical size.
- Decorative icons are hidden from assistive technology; meaningful icons have text alternatives; icon buttons have accessible names.
- Illustrations must explain a real workflow or process concept and remain explicitly illustrative.
- Charts must use real database values and accessible labels/alternatives.

## 7. Motion

- Motion communicates state, feedback, reveal or spatial continuity only.
- Use shared quick transitions (typically 140–220ms) and avoid orchestrated page-load sequences.
- Avoid layout-shifting animation.
- Honor prefers-reduced-motion while preserving state feedback.
- Drawer, filter panel and editor transitions must never block focus or task completion.

## 8. Responsive behavior

| Range | Expected behavior |
|---|---|
| >= 1151px | Full desktop shell and multi-column work areas |
| 851–1150px | Compact navigation and responsive content columns |
| 561–850px | Collapsed navigation; stacked task surfaces |
| <= 560px | Single-column forms, cards and full-width actions |
| 320px minimum | No horizontal overflow; controls remain operable |

The main application CI has already tested 320, 360, 390, 768 and 1024 CSS-pixel widths at a previously passing commit. Re-run after every style change; emulated viewport is not a physical-device test.

## 9. Accessibility baseline

Target WCAG 2.2 AA as the project baseline, with 2.1 AA compatibility where required. This is a target, not a conformance claim.

- Semantic landmarks, heading hierarchy and labels.
- Full keyboard operation and visible focus.
- Logical focus order and restoration after dialogs/menus.
- Contrast: 4.5:1 normal text, 3:1 large text; meaningful UI boundaries/icons 3:1 where applicable.
- No color-only status.
- Touch targets 24×24 CSS px minimum where WCAG 2.2 AA applies; prefer 44×44px for frequent mobile actions.
- Reduced motion, screen-reader names, live announcements and field-level validation.
- Charts/process diagrams have text alternatives.

## 10. Preservation and implementation

- Keep the existing vanilla HTML/CSS/JS architecture and localStorage data contract.
- Preserve all 145 current HTML IDs, data attributes, page routes, selectors, backup/restore, print and offline workflows.
- Do not change keys fsco_offline_v1, fsco_saved_at_v1, fsco_backup_at_v1 or fsco_global_filters_v1 without migration tests.
- Keep the service worker cache manifest synchronized whenever app assets change.
- No paid services, remote fonts, CDNs, runtime APIs or framework migration.
- Reuse the repository's existing design skills: Design Taste, Dashboard, Frontend Design, UI/UX Pro Max, Typography, Motion, Anti-slop and Impeccable.
- This document is accepted as the design-system direction only. Actual components and screens remain subject to browser, accessibility and independent visual QA.
