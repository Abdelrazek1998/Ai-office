# Food Safety Operations Studio — Interactive Design Prototype

**Status:** Working source prototype — not yet browser-verified or deployed.  
**Branch:** `rebuild/consulting-app-from-zero`  
**Purpose:** Validate the visual direction and representative user journeys before production architecture is locked.

## What is implemented in source

- Arabic-first, RTL, responsive dark workspace shell.
- Overview screen with an illustrative food-manufacturing process scene and selectable process zones.
- Establishment/scope screen with dependent selection:
  - industry → facility type → product family → process/line.
  - changing a parent clears all descendants.
  - incomplete scope cannot be saved.
- Inspection screen with text search, status and domain filters, requirement detail, reference verification warning, evidence notes and result states.
- Nonconformity/CAPA screen with a staged record and a closure gate requiring containment, root-cause analysis, action, implementation evidence, effectiveness result and a named independent reviewer.
- Local browser persistence and JSON backup export.
- Reduced-motion styling, keyboard focus, responsive layouts and 2D/text alternatives.

## Deliberate limitations

- All visible sample records and metrics are demonstration data. They are not site records, audit findings, validated performance metrics or certification evidence.
- Reference clause identifiers are deliberately shown as unverified. The prototype does not establish normative clause accuracy or applicability.
- The process illustration is a generic conceptual diagram, not a real facility layout. It is an interactive isometric SVG illustration, **not a Three.js 3D scene**.
- The app is not an authentication system, multi-user workspace, cloud service or secure records-management system.
- LocalStorage persistence is a prototype convenience only. It is not the approved production persistence layer and has not been benchmarked for quota, corruption, migrations or recovery.
- CAPA workflow is a client-side demonstration. A typed reviewer name is not proof of independence or an actual approval.
- Document editing, controlled approval, reporting/export, production reference management, attachments and evidence integrity are not implemented.
- No remote assets, fonts, APIs, analytics, CDN or external services are loaded.

## Preview

Open `index.html` from a local web server or static file preview with the adjacent `studio.css` and `studio.js` files preserved in the same directory. The prototype has no package install or network dependency.

A public preview has **not** been enabled. Do not replace the currently published app with this prototype.

## Required verification before acceptance

1. Run JavaScript syntax checks and browser smoke tests.
2. Test dependent selectors for every branch, including changing each parent after selecting descendants.
3. Test filtering combinations, empty states and search.
4. Test evidence persistence and backup round-trip, including malformed JSON handling (import is not implemented yet).
5. Test CAPA closure gate and independent reviewer controls.
6. Test 320/360/390/768/1024 px and desktop viewports.
7. Test keyboard-only navigation, reduced motion, contrast and no-SVG fallback.
8. Measure mobile performance and memory.
9. Replace the illustrative SVG with a genuine Three.js scene only after local dependency/build validation; retain an equivalent 2D view.
10. Independent IVV-01 review must record pass/fail evidence; author review is not accepted.

## File ownership

- Design/DSA-01: `index.html`, `studio.css`.
- DSA-01: `studio.js` and domain behavior.
- IVV-01: separate test records; must not silently edit implementation files.
- PM-01: acceptance matrix and workflow coverage.
- FS-01/RA-01: source integrity and clause verification.
- GM-01: integration decision and defect disposition.
