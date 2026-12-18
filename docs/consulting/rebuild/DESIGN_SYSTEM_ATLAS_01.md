# FOOD SAFETY ATLAS — Design System 01

Status: PROPOSED FOUNDATION / NOT FULLY IMPLEMENTED
Owner: Design System Engineer; approver: Design Director
Date: 2026-12-19

## 1. Product identity

**Name:** FOOD SAFETY ATLAS
**Descriptor:** The Operational Control Room
**Design principle:** Make complex food-safety work legible, traceable and calm. The interface should feel like a professional operational instrument, not a generic analytics dashboard or decorative 3D demo.

Brand mark direction: a geometric compass/atlas mark. Use as a consistent local SVG asset; no external icon/font/CDN dependency. The process map is a working navigation and context surface, not decoration. A fully accessible 2D/list alternative is mandatory.

## 2. Foundation tokens

These tokens extend the current prototype palette; values are CSS-ready proposals. Existing CSS is not yet fully tokenized.

| Token | Value | Use |
|---|---|---|
| color.canvas | #0A1118 | App background |
| color.surface | #101C26 | Main panels |
| color.surface-raised | #14232E | Cards / raised areas |
| color.surface-emphasis | #1B303B | Hover / selected backgrounds |
| color.border | #263B47 | Dividers |
| color.border-strong | #36515D | Emphasized borders |
| color.text-primary | #E9F0F2 | Main text |
| color.text-secondary | #91A5AD | Supporting text |
| color.text-soft | #BAC9CC | Secondary emphasis |
| color.brand-primary | #70C9B4 | Main brand / action |
| color.brand-bright | #A3E0CE | High contrast brand accent |
| color.warning | #D9B57A | Caution / pending verification |
| color.danger | #E58D83 | Error / destructive |
| color.info | #88B8D0 | Informational state |
| color.success | #70C9B4 | Verified success (pair with text/icon) |

Semantic colors must never be used as the sole carrier of meaning; add label/icon/state text. Confirm contrast ratios on actual component backgrounds before acceptance.

## 3. Typography

- Arabic-first system stack: Tahoma, Arial, sans-serif; no remote font dependency.
- Use a clear Arabic UI font fallback chain available on platform.
- Suggested scale: 12, 13, 14, 16, 18, 22, 28, 34 px; avoid microcopy below 12px for essential controls.
- Body line-height 1.6–1.8 for Arabic legibility.
- Use tabular numerals for measurements, dates and KPI values.
- Technical abbreviations and standard IDs retain Latin direction and use bidi isolation where needed.
- Heading levels are semantic, not only visually styled.

## 4. Layout and spacing

- 4px base spacing scale: 4, 8, 12, 16, 20, 24, 32, 40, 48.
- Desktop content max-width: 1440px; page gutters 24–36px.
- Main desktop navigation: persistent sidebar; context remains visible in header or context spine.
- Tablet: collapse sidebar; retain clear page navigation and context.
- Mobile: single-column flow, drawer navigation, no horizontal page overflow at 320px.
- Panel radius: 12–16px; use borders and tonal surfaces before heavy shadows.
- Dense data tables may remain dense, but alignment, hierarchy, filters and detail-on-demand must be consistent.

## 5. Breakpoints (proposed)

| Breakpoint | Behavior |
|---|---|
| >= 1151px | Full desktop shell; multi-column panels |
| 851–1150px | Compact sidebar/context; reduced panel columns |
| 561–850px | Tablet/mobile navigation model; stack main work areas |
| <= 560px | Single-column mobile; compact cards and full-width actions |
| 320px | Minimum supported viewport; no horizontal overflow |

Breakpoints must be validated with Playwright screenshots and real devices before release.

## 6. Component inventory and variants

### Navigation
- Primary nav item: default, hover, active, focus, disabled.
- Mobile drawer: closed, open, focus-visible, dismissible, backdrop.
- Breadcrumb/context chip: current facility/process, stale/unsaved state.

### Buttons
- Primary: one dominant action per screen/stage.
- Secondary: safe alternate action.
- Tertiary / text: low-emphasis actions.
- Icon-only: accessible name, tooltip where appropriate, minimum touch target.
- Destructive: explicit consequence and confirmation/undo strategy.
- Workflow gate: disabled with visible reason; never silently blocked.
- Filter chip: selected/unselected/clearable.
- Save state: idle/saving/saved/error/local-only.

### Forms
- Text input, textarea, select, date input, search.
- Default, focus, filled, invalid, disabled, read-only, helper, error.
- Field labels persistent; placeholders are examples, not labels.
- Validation appears near field and in a summary for long forms.
- Parent selector changes explain cleared child selections.

### Data and workflow
- Requirement row/card, selected requirement, verification badge.
- Evidence entry and evidence status.
- Finding/CAPA stage, owner label, due date, blocked reason.
- Reference provenance card with source/edition/license/verification.
- Empty, loading, error, no-results and offline/local states.

### Metrics
- Metric card must declare metric definition, numerator/denominator, scope, time window and source.
- If any element is missing, do not render a numeric KPI as authoritative.
- Sample metrics must be labeled as sample data.

## 7. Iconography and illustration

- Prefer locally authored SVG line icons with consistent 1.6–1.8 stroke and 18–20px optical size.
- No emoji as the only icon in core product navigation or compliance status.
- Each icon-only control needs accessible name and tooltip/visible label on mobile.
- Atlas process illustration must encode actual process zones and selected state; provide equivalent semantic list and textual description.
- Do not use 3D motion to convey critical compliance status; 2D remains fully functional fallback.

## 8. Motion and interaction principles

- Motion communicates state change, spatial relationship or feedback only.
- Typical duration: 120–200ms for hover/press; 180–260ms for drawer/panel transition.
- Use ease-out for entry and ease-in for exit; avoid parallax/continuous motion.
- Respect prefers-reduced-motion by removing nonessential transitions and animations.
- Never delay a critical save or gate behind animation.
- Focus, pressed, loading, disabled and error states must be visible.
- Mobile drawer must remain dismissible while open; close button must be above backdrop and keyboard-accessible.

## 9. Accessibility baseline

Target WCAG 2.2 AA as the project acceptance baseline (with 2.1 AA compatibility where the public CTRL UX reference specifically describes 2.1 AA). This is a project target, not a claim of conformance.

- Semantic landmarks, headings and labels.
- Full keyboard operation and visible focus.
- Logical focus order and focus restoration after dialogs/drawers.
- Text contrast at least 4.5:1 for normal text and 3:1 for large text/UI components where applicable.
- Touch targets at least 24×24 CSS px minimum under WCAG 2.2 AA (with 44×44px preferred for primary mobile actions).
- No color-only status.
- Reduced motion support.
- Screen-reader announcements for save/error/toast changes.
- Form errors programmatically associated with fields.
- Charts/maps have text alternatives.

## 10. Quality and implementation rules

- CSS custom properties are the source of truth for tokens.
- Components share states and spacing; no one-off color values without a documented exception.
- No external paid dependency, CDN, remote fonts or analytics.
- Keep all icons/assets local.
- Design system changes require screenshot review on desktop and mobile.
- Any component with a disabled state must explain why.
- Design system is not accepted until actual implemented components match these specifications and pass accessibility/visual QA.
