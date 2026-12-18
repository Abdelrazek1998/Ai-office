# Design Rebuild Program — Food Safety Consulting Office

## Product mandate
Create a distinctive, premium, highly usable Arabic-first (RTL) consulting and internal-audit workspace for food manufacturing and food safety. The experience must feel art-directed and purpose-built for technical work—not a generic admin dashboard.

## Non-negotiable constraints
- Preserve the existing vanilla HTML/CSS/JavaScript architecture and localStorage data model.
- Preserve all existing page IDs, form IDs, data-* hooks, event hooks, backup/restore and print workflows unless a migration is explicitly designed and tested.
- Offline-first; no remote fonts, CDN, analytics, paid API, subscriptions, framework or runtime network dependency.
- Do not imply cloud sync, background agents, certification authority, or a real factory layout.
- Never invent standard clause numbers, legal limits, CCP limits, frequencies, or applicability.
- Arabic-first RTL; responsive down to 320px; keyboard access, visible focus, reduced-motion support, sufficient contrast and touch targets.
- Every visual element must improve hierarchy, comprehension, navigation, feedback or domain understanding. No decorative noise.

## Design direction decision
Adopt **Premium Industrial Editorial Console**: a dark graphite / midnight teal technical workspace, controlled process-green accent, warm brass for attention, and restrained red for actual adverse states. Use editorial typography hierarchy, strong grid geometry, purposeful asymmetry, fine technical rules, compact evidence-led data displays, and custom inline SVG/CSS illustrations. Avoid generic gradient cards and excessive rounded rectangles.

## Team responsibilities (managed as review lenses by the coordinator)
1. Creative Director — visual thesis, differentiation, art direction.
2. UX Architect — information architecture, workflows, task priority, cognitive load.
3. Visual Designer — typography, composition, color, iconography, visual rhythm.
4. Motion / Diagram Designer — purposeful diagrams, interaction states, process visualization.
5. Design Systems Specialist — tokens, components, consistency, responsive rules.
6. Accessibility Reviewer — semantic controls, contrast, focus, reduced motion, RTL.
7. Frontend Engineer — semantic implementation, progressive enhancement, no dependencies.
8. Product Memory Custodian — decisions, rationale, constraints, accepted/rejected proposals, known gaps.
9. Integration Lead — dependency coordination, interface contracts, sequential handoffs, regression prevention.
10. Independent Design QA — challenge each stage and reject weak or unverified work.

These are role responsibilities coordinated by the assistant, not independent employees or background agents.

## Detailed work sequence and exit gates

### Stage 0 — Baseline and risk inventory
- Read all current HTML, CSS, JS, tokens, service worker, manifest and existing design references.
- Inventory every page, interactive control, form, selector, data attribute, storage key, export/import path and print path.
- Record current visual defects, accessibility risks, mobile risks, data-loss risks and misleading domain claims.
- Capture a baseline file hash / commit references.
**Exit:** no redesign begins until the existing behavior contract is documented.

### Stage 1 — Product architecture and user journeys
- Define primary user: food safety / QA professional conducting an internal assessment.
- Map journeys: setup → scope → assessment → evidence → NC → correction/CAPA → verification → report → backup.
- Define global navigation, contextual navigation, page-level hierarchy, empty/loading/saved/error/offline states.
- Identify where the user needs explanation versus a fast data-entry surface.
**Exit:** every current page and workflow has a named purpose and entry/exit state.

### Stage 2 — Visual concept and art direction
- Compare three concepts: Industrial Control Room; Editorial Technical Console; Premium Engineering Studio.
- Score each on task clarity, domain specificity, differentiation, RTL, accessibility, offline feasibility and responsive resilience.
- Choose one concept with documented rationale; do not blend incompatible styles.
**Exit:** approved art direction, typography roles, palette, density and illustration language.

### Stage 3 — Design system
- Define semantic color tokens (canvas, raised surface, panel, text, muted, border, focus, success, warning, danger).
- Define typography scale, line lengths, spacing, radii, elevation, motion, breakpoints and touch targets.
- Define components: navigation, buttons, status labels, forms, evidence rows, tabs, progress, empty states, notices, tables, document tiles and dialogs.
- Define component states: default, hover, focus, active, disabled, invalid, saved, pending, offline.
**Exit:** components have consistent visual and interaction contracts.

### Stage 4 — Information architecture and shell
- Design desktop sidebar and mobile navigation without hiding core destinations.
- Build page header, contextual breadcrumbs / metadata, primary action location and persistent system status.
- Establish a strong first-screen hierarchy with useful data and a clear next action.
**Exit:** users can identify where they are, what matters and what to do next.

### Stage 5 — Page-by-page redesign
- Home / command center.
- New assessment setup and scope selection.
- Audit execution and evidence capture.
- Nonconformity and CAPA management.
- Document library and document authoring.
- Reporting, print and data backup/restore.
For every page specify purpose, primary action, secondary actions, content priority, field grouping, validation, empty/error/success states and mobile behavior.
**Exit:** no orphan screen, inconsistent form, dead control or placeholder masquerading as a feature.

### Stage 6 — Domain visualizations and interaction
- Create original, inline SVG/CSS visualizations: process stages, evidence coverage, audit status, NC lifecycle and traceability.
- Visuals must be connected to actual application data when presented as metrics.
- Illustrative diagrams must be explicitly labelled as examples, not a representation of the user's plant.
- Motion must explain transitions, state changes or relationships; respect prefers-reduced-motion.
**Exit:** no chart or 3D-like element is decorative-only or misleading.

### Stage 7 — Implementation and data integrity
- Implement in small, reversible commits.
- Keep storage schema backward compatible; if a schema change is necessary, write a migration and backup path first.
- Avoid replacing application logic during a visual-only change.
- Cache every local runtime asset and bump service-worker cache version when shell assets change.
**Exit:** existing data and all established workflows remain intact.

### Stage 8 — Independent QA and release
- Test 320, 360, 390, 768, 1024 and desktop widths.
- Test keyboard navigation, focus, labels, contrast, reduced motion, Arabic punctuation/numerals and long text.
- Test create/edit/status changes, backup, restore, print, offline reload and stale-cache update.
- Check browser console and network requests where a browser is available.
- Verify GitHub Actions / Pages before claiming deployment.
**Exit:** publish only verified facts; list any unavailable test explicitly.

## Review scorecard (0–5 each)
- Visual distinction and craft
- Information hierarchy
- Task efficiency
- Domain specificity
- RTL quality
- Mobile usability
- Accessibility
- Data integrity
- Offline resilience
- Functional completeness

Minimum acceptance: no zero in any category; at least 4/5 for hierarchy, task efficiency, data integrity and responsive behavior. A visual redesign cannot pass by color change alone.

## Immediate known baseline
- Existing app uses vanilla HTML/CSS/JS and localStorage.
- Existing pages: home, setup, audit, NC/CAPA, document library, reports/data.
- Existing data hooks include page IDs and many IDs/data attributes consumed by app.js; preserve them.
- Existing UI contains an illustrative factory SVG with interactive receive/process/pack hotspots, four specialist role panels, summary counters, and functional audit/NC/library/report flows.
- Existing CSS contains multiple appended override layers and conflicting light/dark declarations. A clean, consolidated stylesheet is required.
- Existing tokens use a dark green palette but current CSS still contains hard-coded pale surfaces and text colors; this causes inconsistent contrast and visual language.
- Current service worker cache is fsco-shell-v8. Bump only when app assets change.

## Current release status
The source files have been inspected. A source update is not equivalent to a successful Pages deployment. No visual browser test or deployment success is claimed until separately verified.
