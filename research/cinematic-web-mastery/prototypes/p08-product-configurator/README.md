# P08 — أَثَر: Arabic-first 3D product configurator

## Learning objective
Build a product configurator where the 3D preview is a progressive enhancement, while product options, selection state, and price remain fully usable as semantic HTML. The prototype extends P07 from a narrative exhibition into a stateful commerce-style interaction without adding checkout, user data, or backend services.

## Product brief
A premium architectural desk lamp with:
- Three body finishes: graphite, aged brass, and ceramic ivory.
- Three light temperatures: warm (2700K), balanced (3500K), and cool (5000K).
- A transparent illustrative price model: base SAR 890; brass + SAR 180; ivory + SAR 120; balanced/cool light + SAR 40.
- Reset to the default configuration and an alternate camera/object view.
- Pointer drag to rotate the lamp; all actual product choices remain keyboard-operable HTML buttons.

## Design direction
- Arabic-first RTL interface with restrained Latin technical labels.
- Dark mineral studio, warm metallic accents, generous whitespace, editorial type scale.
- One hero object, one dominant light source, restrained fill/rim lighting, no decorative particle noise.
- Responsive split composition on desktop and stacked preview/configuration on mobile.
- The canvas is decorative; it does not contain product information or essential controls.

## State architecture
- `configurator-state.mjs` owns immutable state transitions, validated option keys, labels, and price derivation.
- DOM buttons expose selection through `aria-pressed`.
- Summary price and selected configuration derive from the same state object.
- Unknown option keys are ignored without mutating the current state.
- No server, account, payment, or personal data.

## Rendering and lifecycle
- Three.js 0.180.0 is loaded from a CDN.
- Rendering is demand-driven: initial render, option changes, resize, pointer drag, alternate view, and observer re-entry request a render.
- No continuous idle animation loop.
- Geometries and materials are tracked in a Set and explicitly disposed; resize/intersection observers and DOM listeners are disconnected on `pagehide`; renderer loop is stopped and renderer disposed.
- WebGL initialization failure and context loss leave the HTML configurator usable.
- The CDN dependency means the prototype is not offline-ready.

## Automated acceptance gates
1. Deterministic unit tests for defaults, immutable transitions, option validation, and exact price calculation.
2. Chromium desktop (1440×900) and mobile (390×844) browser smoke.
3. Keyboard selection for finish and light, price updates, reset, and alternate view.
4. Pointer drag requests a render when WebGL is available.
5. Reduced-motion preference leaves product options usable.
6. WebGL-disabled and context-loss fallbacks preserve configuration controls.
7. Explicit pagehide cleanup assertion: disposed state, zero tracked resources, and removed canvas.
8. axe-core critical/serious violation gate; this is not a full WCAG conformance claim.
9. SwiftShader performance profile is lab-only and not a real-GPU benchmark.

## Review questions
- Does the 3D preview communicate the exact selected finish and light state?
- Does price always derive from the same canonical state as the selected controls?
- Are shared resources disposed exactly once and only when no longer used?
- Does the canvas remain optional, with no essential information hidden from assistive technology?
- Does mobile drag behavior preserve vertical page scrolling?
- Does the visual hierarchy prioritize the product and decision task over decoration?

## References
- Three.js cleanup guide: https://threejs.org/manual/pages/cleanup.html
- Three.js disposal guidance: https://threejs.org/manual/pages/how-to-dispose-of-objects.html
- WebGLRenderer API: https://threejs.org/docs/pages/WebGLRenderer.html
