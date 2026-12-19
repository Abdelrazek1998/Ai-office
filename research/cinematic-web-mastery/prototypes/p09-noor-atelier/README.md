# P09 — نُور أتيليه: architectural lighting landing page

## Commercial objective
Convert a qualified visitor into a lighting-design consultation request. The primary CTA leads to an email composition; this is a front-end learning prototype, not a connected booking or lead-capture system. The `.example` recipient is intentionally non-operational and must be replaced only with a user-approved business address before any real deployment.

## Experience strategy
- Arabic-first RTL commercial narrative with a clear value proposition and one primary conversion action.
- The first screen pairs the proposition with an interactive architectural lighting study.
- The 3D scene demonstrates a meaningful decision: warm 2700K, balanced 3500K, and cool 5000K lighting states alter the point-light color and intensity.
- Supporting sections explain the design method and build credibility without adding fabricated clients, metrics, testimonials, or project claims.
- The 3D canvas is decorative and optional. All controls and explanatory content remain semantic HTML.

## Visual system
- Mineral charcoal / muted green architectural palette with restrained warm-metal accent.
- Arabic editorial headline hierarchy; compact Latin technical labels.
- Large spatial preview, thin structural rules, low-noise composition, and responsive split-to-stack layout.
- No fabricated imagery, testimonials, customer logos, or unverified claims.

## Interaction and accessibility
- Semantic navigation, sections, headings, buttons, and links.
- Keyboard-operable temperature controls with `aria-pressed` and live status text.
- Visible focus states.
- Reduced-motion stylesheet removes smooth scrolling and transitions; no perpetual 3D animation loop is used.
- WebGL-disabled and context-loss fallback preserve the page narrative and consultation CTA.
- The canvas is `aria-hidden`; it contains no essential information.

## Rendering lifecycle
- Three.js 0.180.0 loaded from jsDelivr CDN; the prototype is not offline-ready.
- Demand rendering only: initial scene, temperature selection, resize, and pointer drag.
- DPR capped at 1.5 and renderer uses low-power preference.
- Geometry and material resources tracked and disposed; ResizeObserver and registered DOM listeners are disconnected on pagehide; renderer is disposed and canvas removed.
- The preview supports pointer rotation; vertical page scrolling is preserved with `touch-action: pan-y`.

## Acceptance gates
1. Chromium desktop (1440×900) and mobile (390×844) smoke.
2. RTL language/direction and semantic heading contract.
3. Keyboard selection and visible state updates for all three color temperatures.
4. Pointer drag requests a renderer call when WebGL is available.
5. Reduced-motion keeps controls usable.
6. WebGL-disabled and context-loss fallbacks preserve content and controls.
7. pagehide lifecycle cleanup disposes resources and removes renderer canvas.
8. axe-core automated critical/serious gate; not a complete WCAG conformance audit.
9. SwiftShader profile is comparative lab evidence only, not a real-GPU or real-device benchmark.

## Open review questions
- Are lighting temperatures perceptually distinct without misleading color calibration claims?
- Does the scene remain legible on small screens and at high DPR?
- Does the first viewport communicate the service and CTA before the 3D preview distracts?
- Is the contact action truthful and functional after a real recipient is approved?
- Does actual touch interaction preserve page scroll and remain comfortable?
- Are Arabic shaping, screen-reader announcements, and contrast adequate in manual review?
