# AI-Office Cinematic Experience — Implementation Plan

**ID:** AO-CINE-001  
**Owner:** DSA-01  
**Training owner:** TR-01  
**Continuity:** KM-01  
**Delivery review:** GM-01 / IVV-01  
**Status:** IMPLEMENTATION IN PROGRESS — Phase 1 decision-center slice authorized under PD-2026-12-23-01  
**Branch:** office/km-training-continuity  
**Date:** 2026-12-23

## 1. Objective

Apply the verified engineering lessons from cinematic-web-mastery P01–P09 to the existing AI-Office product, improving visual identity, orientation, interaction quality and perceived craft without sacrificing task usability, accessibility, mobile performance, privacy or the zero-cost constraint.

This is an implementation specification, not evidence that the production interface has been changed.

## 2. Current product baseline

- The main AI-Office interface is a static Arabic-first HTML/CSS/JavaScript prototype under `docs/`.
- Its task, project, CAPA, audit and document records are browser-local. They do not synchronize across devices, call ChatGPT, or activate virtual employees.
- The Food Safety Consulting Office is a separate offline-capable application under `docs/consulting/`, with its own FIELDNOTES visual system and operational workflows.
- Preserve the distinction between the virtual-office product and the consulting application. Share engineering practices and accessibility rules, not necessarily one visual identity.
- Principal decision PD-2026-12-23-01 waives the external human-review dependency for the current phase and delegates bounded operational decisions to ES-01. Controlled incremental implementation may proceed on the current branch; technical/privacy gates remain active and merge/deploy remain approval-gated.

## 3. P01–P09 capability transfer map

| Training evidence | Transfer to AI-Office | Decision |
|---|---|---|
| P01 Three.js cinematic hero | Optional, isolated visual layer for the welcome/portfolio entry only | Adopt the composition and progressive-enhancement pattern; WebGL is not a prerequisite |
| P02 scroll-directed 3D + GSAP | Guided transitions between high-level product sections | Defer until a measured UX need exists; no scroll hijacking |
| P03 GLSL image transition | Subtle transition between product spaces or project views | Defer; avoid GPU effects in dense operational screens |
| P04 fixed-step particle simulation | Consistent time-step and bounded animation work | Adopt principles only if a particle feature is justified |
| P05 raycaster + keyboard equivalent | Pointer interactions must have semantic keyboard-operable equivalents | Adopt the accessibility pattern; no canvas-only controls |
| P06 Arabic RTL composition | Arabic-first layout, mixed Arabic/Latin strings, numbers and bidi | Mandatory acceptance area; real-device shaping review still required |
| P07 integrated Arabic-first experience | End-to-end visual and interaction consistency | Reuse the integration checklist, not the prototype's visual design |
| P08 product configurator | Explicit UI state model and resource lifecycle | Apply to employee/task/project detail interactions |
| P09 Noor Atelier | Cohesive art direction, hierarchy, interaction and commercial polish | Apply principles; do not copy its brand, assets or lighting aesthetic |

A CI smoke pass or emulated viewport is not proof of physical-device GPU performance, Arabic screen-reader correctness or production readiness.

## 4. Target experience architecture

### Layer A — Semantic product shell (required)
- Keep navigation, headings, employee names, tasks, forms, tables, status and evidence in semantic HTML.
- Establish a clear command-center hierarchy: current priorities, blocked decisions, active work, employee/role access and recent evidence.
- Use the existing vanilla HTML/CSS/JS stack. Do not migrate frameworks to obtain visual effects.
- Keep Arabic as the default language and RTL as the document direction; explicitly isolate mixed-direction identifiers, URLs, codes and numbers where required.

### Layer B — Art direction and design system (required)
- Define a distinct AI-Office visual identity rather than copying the FIELDNOTES consulting product.
- Use a restrained, high-contrast command-center palette, disciplined typography, deliberate spacing, strong information hierarchy and consistent interaction states.
- Motion must communicate navigation, state change or feedback. Decorative motion must never compete with task information.
- Use CSS and lightweight SVG before introducing a 3D runtime.

### Layer C — Motion system (selective)
- Use one coordinated motion timeline per interaction; do not create competing scroll listeners or animation clocks.
- Respect `prefers-reduced-motion`, provide immediate non-animated state changes, and avoid scroll hijacking.
- Animate only transform/opacity where possible; do not animate layout-heavy properties continuously.
- No audio autoplay, forced sound, or motion-dependent information.

### Layer D — Optional WebGL enhancement (deferred)
- A single optional scene may enhance the welcome/portfolio area after the semantic shell is complete.
- Load Three.js only when the scene is visible and the device/user preference permits it.
- Provide a static CSS/SVG/poster fallback; the product must remain fully usable with WebGL unavailable or context lost.
- Cap device pixel ratio, scene complexity and asset size; pause rendering when hidden or idle.
- Dispose geometries, materials, textures, listeners and renderer resources on teardown.
- No WebGL canvas may contain the only copy of product information or controls.

## 5. Product-specific application

### AI-Office dashboard
1. Rework the first viewport around actionable office state, not decorative hero content.
2. Add clear visual hierarchy for portfolio health, tasks awaiting decisions, blocked work and recent verified deliverables.
3. Improve role cards and project navigation with consistent hover, focus, selected and disabled states.
4. Use cinematic depth only in the introductory/portfolio layer; operational lists and forms stay calm, dense and readable.
5. Keep local-only storage warnings explicit until a tested backend/sync exists.

### Food Safety Consulting Office
1. Preserve FIELDNOTES editorial identity; do not replace it with a generic dark cinematic SaaS theme.
2. Transfer interaction-state discipline, semantic DOM, resource lifecycle, reduced motion and performance lessons.
3. Use motion only to explain audit progression, evidence relationships or navigation.
4. Preserve localStorage schema, backup/restore, offline shell, audit evidence, NC/CAPA gates and human decision authority.
5. Never let animation imply that an audit is approved, a nonconformity is closed, or a site is certified.

## 6. Implementation sequence after approval gates

| Phase | Deliverable | Accountable | Acceptance gate |
|---|---|---|---|
| 0 | Record Principal waiver, reconcile portfolio, complete security/privacy and test evidence | ES-01 / IA-01 / KM-01 / GM-01 / DSA-01 | Waiver recorded; remaining evidence and management disposition tracked; no independent assurance claim |
| 1 | Product UX map, navigation model, design tokens and component/state inventory | DSA-01 | Reviewable spec; no existing workflow omitted |
| 2 | Semantic dashboard shell and responsive visual system | DSA-01 | Existing links and data workflows preserved |
| 3 | Motion and interaction layer | DSA-01 | Keyboard, reduced-motion and no-motion paths pass |
| 4 | Optional hero/WebGL proof of concept | DSA-01 | Lazy load, fallback, context-loss and resource cleanup pass |
| 5 | Integration and regression verification | IVV-01 | Functional, RTL, accessibility and performance evidence |
| 6 | GM-01 review and Principal release decision | GM-01 / PCH-01 | Explicit acceptance; deployment remains separately approval-gated |

## 7. Mandatory acceptance tests

### Functional regression
- Existing task, project, CAPA, audit and document workflows continue to work.
- Existing localStorage keys and record formats remain backward compatible.
- Backup/restore and offline behavior remain intact where applicable.
- No decorative control is inert; every visible control has a real action.
- No new feature implies cross-device sync, background agents or AI execution unless implemented and verified.

### Responsive and Arabic
- Test widths: 320, 360, 390, 768, 1024 and 1440 CSS px.
- No horizontal page overflow; controls remain usable at touch sizes.
- Check Arabic shaping, diacritics, mixed RTL/LTR content, numerals, punctuation, line wrapping and focus order.
- Test on physical Android and iOS devices before claiming mobile compatibility.

### Accessibility
- Keyboard-only navigation and visible focus.
- Semantic headings, labels, landmarks and status announcements.
- Reduced-motion behavior and no-motion functional equivalence.
- Screen-reader checks with at least one desktop and one mobile screen reader.
- Contrast and status communication not dependent on color alone.

### Performance and resilience
- Record browser, device, CPU/GPU, viewport, DPR and test conditions.
- Measure load, interaction responsiveness, long tasks, memory and frame pacing on real hardware.
- Verify WebGL-unavailable and context-loss fallback.
- Verify idle rendering stops, assets are bounded, and all resources are disposed.
- No claims based solely on Chromium/SwiftShader or emulated mobile.

### Security, privacy and cost
- No credentials or confidential user/employer/site data in the public repository.
- No new paid service, paid asset, remote font, CDN, metered API or card-required trial.
- No new account connection or public deployment without explicit approval.

## 8. Explicit non-goals

- No framework migration solely for animation.
- No full-screen 3D background behind forms, tables or audit evidence.
- No scroll hijacking, autoplay audio, excessive parallax or inaccessible canvas UI.
- No redesign of the consulting application's FIELDNOTES identity into the AI-Office identity.
- No change to repository visibility, permissions, GitHub Pages or deployment.
- No claim that P01–P09 establish production mastery or real-device compatibility.

## 9. Decision and handoff

**Current decision: HOLD implementation.** This specification may be reviewed and refined on the dedicated branch. Production code changes begin only after the existing IA-003 independent-review/portfolio gate and Principal approval are recorded.

**KM-01 handoff:** retain this plan as the source of truth for transferring cinematic-web training into AI-Office.  
**TR-01 handoff:** convert each accepted phase into a practical competency assessment with artifact, tests, reviewer and re-test evidence.  
**DSA-01 handoff:** do not add dependencies until a measured requirement justifies them.  
**GM-01 handoff:** do not mark the product redesign started or complete based on this specification alone.


## DSA-001 architecture decision — 2026-12-23
- Current root dashboard remains vanilla HTML/CSS/JS with browser-local localStorage; no backend/auth/sync/agent runtime is evidenced.
- Separate docs/consulting FIELDNOTES app is not part of the AI Office dashboard redesign.
- Retain zero-cost vanilla architecture; defer backend and autonomous runtime.
- Assessment: projects/AI_OFFICE_CINEMATIC_INTEGRATION/DSA-001_ARCHITECTURE_ASSESSMENT.md.
