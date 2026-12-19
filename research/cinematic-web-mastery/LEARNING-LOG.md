# Cinematic Web Mastery — Research & Practice Log

> **Purpose:** A living engineering and art-direction notebook for developing the ability to conceive, design, implement, critique, and validate high-quality cinematic web experiences.
>
> **Status:** Research foundation in progress. This document does not claim professional mastery. Reading a case study is not equivalent to reproducing, profiling, or validating its implementation.
>
> **Scope boundary:** This is a learning artifact only. It must not change the production application, GitHub Pages configuration, deployment workflows, credentials, or user data.

## Working principles

1. **Meaning before effects.** Every visual effect must support identity, hierarchy, storytelling, orientation, or feedback.
2. **Originality over imitation.** Reverse-engineer decisions and constraints; do not reproduce a reference site's visual identity or assets.
3. **Semantic DOM first.** Keep meaningful text, navigation, controls, forms, and data in accessible HTML. Use Canvas/WebGL for enhancement, not as the sole carrier of information.
4. **One coherent motion system.** Avoid competing animation clocks and duplicated scroll state.
5. **Progressive enhancement.** The experience must remain usable without WebGL, with reduced motion, on narrow screens, and under constrained GPU/memory conditions.
6. **Measure, do not assume.** FPS claims, memory budgets, mobile compatibility, and accessibility require reproducible tests.
7. **Arabic is a first-class test case.** Validate shaping, bidi, mixed Arabic/Latin content, numerals, punctuation, line wrapping, focus order, and screen-reader output.
8. **No unnecessary migration.** Select tools to fit the existing architecture; do not migrate a vanilla application to React only to obtain cinematic effects.
9. **Zero paid dependencies by default.** No paid APIs, hosted services, subscriptions, or licensed assets without explicit approval.
10. **Production separation.** Prototypes and learning notes stay on this branch until explicitly reviewed and approved.

## Evidence labels

- **[SOURCE]** Directly stated or shown by the cited source.
- **[CODE REVIEW]** Inference from source code inspected; not runtime proof.
- **[HYPOTHESIS]** A risk or optimization idea that needs testing.
- **[REPRODUCED]** Independently implemented and run in a minimal reproduction.
- **[MEASURED]** Tested with recorded device, browser, settings, and results.
- **[VERIFIED]** Passed documented acceptance tests.

Never promote a finding to REPRODUCED, MEASURED, or VERIFIED without evidence.

---

## 1. Case-study research

### 1.1 Emotion Agency

- Live experience: https://emotion-agency.com/
- Technical walkthrough: https://tympanus.net/codrops/2026/12/18/emotion-agency/
- Stack reported by the walkthrough: Nuxt 4, Vue 3, TypeScript, Three.js, postprocessing, GSAP, ScrollTrigger, SplitText, Lenis, GLSL, Howler/Web Audio.
- **[SOURCE]** The experience treats pages as places in a connected 3D world. DOM content remains available for semantic text, links, SEO, and prerendering while WebGL supplies spatial transitions and visual atmosphere.
- **[SOURCE]** The walkthrough describes a shared Three.js renderer, coordinated animation timing, GPU particle data, shader transitions, and an opt-in audio layer.
- **[SOURCE]** A WebGPU experiment was reconsidered because of browser support; a WebGL-oriented approach was selected instead.
- **Design lesson:** A connected visual world can make navigation feel like a journey, but only if the spatial metaphor improves orientation rather than obscuring it.
- **Engineering lesson:** Centralize time and shared state; avoid independent animation loops that drift out of sync.
- **Caveat:** The walkthrough is not an independent reproduction or performance audit.

### 1.2 Trionn

- Live experience: https://trionn.com/
- Technical walkthrough: https://tympanus.net/codrops/2026/07/15/the-architecture-behind-trionn-coordinating-gsap-three-js-lenis-and-web-audio/
- Stack reported: Next.js, React, GSAP, ScrollTrigger, SplitText, Three.js, Lenis, Web Audio API, Tailwind, Swiper.
- **[SOURCE]** The walkthrough describes coordinated scroll/hover/press state, SplitText reveals, Three.js raycasting, hold-to-interact behavior, and synchronization between Lenis and GSAP.
- **[SOURCE]** Semantic headings remain in the DOM while the canvas provides the visual layer.
- **Design lesson:** Interaction should have clear states (idle, hover, pressed/charging, released/reset); audio should respond to state changes, not fire continuously per frame.
- **Engineering lesson:** A single normalized interaction value can drive multiple visual properties without creating unrelated animation state.
- **Caveat:** The case study does not establish that every technique is appropriate for a data-heavy application.

### 1.3 Phantom.land

- Live experience: https://www.phantom.land/
- Technical walkthrough: https://tympanus.net/codrops/2025/06/30/invisible-forces-the-making-of-phantom-lands-interactive-grid-and-3d-face-particle-system/
- Stack reported: Next.js/React, React Three Fiber, GSAP, SplitText, CustomEase, ScrollTrigger, custom Three.js classes, SASS, postprocessing.
- **[SOURCE]** The implementation combines an R3F canvas with custom Three.js objects and postprocessing passes. GSAP animates scalar shader uniforms; pointer position is mapped to UV space for visual response.
- **Design lesson:** Distortion, parallax, and postprocessing need a focal hierarchy. They should not compete with text or controls.
- **Engineering lesson:** React Three Fiber is an integration layer, not a requirement. Custom Three.js classes may be clearer for complex subsystems.
- **Caveat:** Every full-screen pass adds GPU work and should be justified and measured.

### 1.4 Scroll-Revealed WebGL Gallery (J0SUKE)

- Demo: https://pixelimageeffect.pages.dev/
- Source repository: https://github.com/J0SUKE/gsap-threejs-codrops
- Walkthrough: https://tympanus.net/codrops/2026/02/02/building-a-scroll-revealed-webgl-gallery-with-gsap-three-js-astro-and-barba-js/
- **[SOURCE]** Repository uses Astro with GSAP, Three.js, Barba.js, and custom GLSL. The walkthrough/source structure includes canvas, media, scroll, text-animation, and shader modules.
- **[CODE REVIEW]** The media layer reads DOM image bounds, creates matching Three.js planes, loads image textures, and applies shader-based reveal progress.
- **[CODE REVIEW]** Page transitions use Barba.js and GSAP; Flip is used to preserve visual continuity between gallery and detail views.
- **[HYPOTHESIS]** Texture disposal and image-load error handling deserve focused review when media objects are recreated or an asset fails. These are review targets, not confirmed defects.
- **Design lesson:** DOM geometry can anchor WebGL imagery to a normal document layout, retaining responsive content structure while adding shader effects.

### 1.5 Project Universe

- Repository: https://github.com/haitham-kh/project-universe-
- Live demo: https://haitham-kh.github.io/project-universe/
- Stack observed: Next.js, React Three Fiber, Three.js, GSAP, Zustand.
- Files inspected in prior research: AssetOrchestrator, CinematicCamera, Experience, SceneDirector, useDirector, motionMath, sceneConfig, and performance/streaming hooks.
- **[CODE REVIEW]** AssetOrchestrator describes priority-based loading, limited concurrency, caching/pooling, chapter-level asset management, LOD, and VRAM budgets.
- **[CODE REVIEW]** Camera updates use scroll progress, damping, mouse parallax, and refs to avoid unnecessary React updates for some high-frequency values.
- **[CODE REVIEW]** SceneDirector coordinates GSAP timing with the R3F frame loop and centralizes scene/timeline state.
- **[HYPOTHESIS]** Some store updates may still cause React renders at high frequency; profile actual subscribed components before concluding.
- **[HYPOTHESIS]** A camera FOV value above 180 degrees is suspicious for a conventional PerspectiveCamera and should not be copied without projection tests.
- **Design lesson:** Large experiences need a director/state architecture and explicit asset lifecycle; complexity should be isolated behind scene/chapter boundaries.
- **Caveat:** A stated frame budget or VRAM tier is an architectural target, not evidence that a device achieves it.

### 1.6 Darkmoon — low-end GPU performance

- Article: https://www.dark-moon.org/blog/webgl-performance-low-end-devices/
- **[SOURCE]** The retrospective discusses a fixed viewport canvas, deferred Three.js loading, poster fallback, context-loss recovery, shader compilation scheduling, reduced-motion behavior, pixel-ratio tuning, and GPU memory problems.
- **[SOURCE]** It distinguishes physical low-end-device testing from emulation on a more powerful machine; emulation results should not be presented as equivalent to real hardware.
- **Design lesson:** Preserve the experience's visual identity while reducing invisible or expensive work; do not reflexively strip all effects from mobile.
- **Engineering lesson:** Test context loss, shader compilation hitches, texture upgrades, DPR scaling, and GPU memory explicitly.
- **Caveat:** Reported benchmark numbers belong to that site's test setup, not to our future implementation.

### 1.7 Chasing the Moment

- Live experience: https://chasing-the-moment.byholm.co/
- Walkthrough: https://tympanus.net/codrops/2026/10/12/chasing-the-moment/
- Stack reported: Three.js, GLSL, GSAP, ScrollTrigger, Lenis, Blender, Mixamo, Canvas 2D, Web Audio.
- **[SOURCE]** The walkthrough describes a multi-scene short-film structure driven by scroll, a runtime CanvasTexture, instanced city buildings, render targets, raycasting, and a screen-shatter transition.
- **[SOURCE]** Keyboard-accessible DOM controls accompany a 3D interaction; shader compilation is scheduled during loading; mobile disables an expensive transmission effect; reduced-motion users receive an alternate experience.
- **Design lesson:** A 3D interaction must have an equivalent accessible control. The cinematic layer should never be the only way to complete an action.
- **Engineering lesson:** Instancing reduces draw-call overhead for repeated geometry, but does not eliminate geometry, shader, fill-rate, or memory costs.

### 1.8 4WIDE

- Live experience: https://4wide.jp/
- Case study: https://tympanus.net/codrops/2026/07/07/4wide/
- **[SOURCE — VERIFY ARTICLE DETAILS BEFORE REUSE]** This case was added as a research lead. Revisit the walkthrough and inspect its exact implementation before recording detailed stack or technique claims.
- **Research question:** How does its visual language communicate the studio's identity while balancing motion, content hierarchy, and performance?

### 1.9 6G Studio

- Live experience: https://6g-studio.com/
- Case study: https://tympanus.net/codrops/2026/07/06/6g-studio/
- **[SOURCE — VERIFY ARTICLE DETAILS BEFORE REUSE]** Added as an art-direction research lead. Verify the article's exact date, stack, and production workflow before relying on technical claims.
- **Research question:** How are the visual system, typography, imagery, and motion rules kept coherent across the experience?

### 1.10 Podium

- Live experience: https://podium.global/
- Case study: https://tympanus.net/codrops/2026/06/23/podium-building-a-website-where-running-becomes-storytelling/
- **[SOURCE — VERIFY ARTICLE DETAILS BEFORE REUSE]** Added as a storytelling and interaction research lead. Inspect exact code examples and mobile behavior before treating any technique as confirmed.
- **Research question:** How does the site translate a physical activity into narrative pacing and scroll choreography?

---

## 2. Cross-case architectural principles

1. Keep one authoritative animation clock where possible; explicitly coordinate GSAP, scroll, and Three.js/R3F.
2. Use DOM for semantic meaning, navigation, forms, data, and accessibility. Use WebGL for visual enhancement and spatial interaction.
3. Prefer shared normalized progress/state values over multiple loosely synchronized animation values.
4. Render only when useful. Pause or reduce work when scenes are offscreen, idle, or irrelevant; test the interaction with scroll and input before adopting demand rendering.
5. Use progressive capability tiers and a real static fallback when WebGL is unsupported or context is lost.
6. Respect native scrolling. Pin only deliberate narrative sections and preserve ordinary document navigation elsewhere.
7. Centralize setup, media-query variants, event listeners, and teardown.
8. Make audio opt-in; do not autoplay unexpected sound.
9. Treat DPR, full-screen shaders, postprocessing, texture size, and overdraw as explicit GPU costs.
10. Do not choose React Three Fiber solely because it is popular. Choose it when React integration justifies it; otherwise evaluate direct Three.js.
11. Never assume Latin SplitText examples work for Arabic shaping and bidi.
12. A benchmark is only meaningful with browser/device, viewport, DPR, scene, duration, and measurement method recorded.

## 3. Cinematic direction and design craft

### 3.1 The visual hierarchy

Before coding a cinematic section, define:
- Primary message: what must the visitor understand?
- Focal subject: where should the eye land first?
- Depth layers: foreground, subject, background, atmosphere.
- Contrast plan: luminance, color, scale, and whitespace.
- Motion purpose: reveal, orient, connect, emphasize, or confirm.
- Exit condition: how does the visitor move to the next task without losing context?

### 3.2 Motion direction

For every animation, specify:
- Trigger and initial state.
- Target state and duration.
- Easing curve and intended physical feeling.
- Stagger order and hierarchy.
- Interrupt/reverse behavior.
- Reduced-motion equivalent.
- Cleanup behavior when the component unmounts or route changes.

### 3.3 Typography

- Typography is part of the art direction, not a final decoration.
- Establish a type scale, line lengths, weights, and contrast before adding animation.
- Keep meaningful text in the DOM.
- For Arabic, test joining behavior, diacritics, ligatures, bidi isolation, punctuation, mixed numerals/Latin abbreviations, line breaks, and font fallback.
- Avoid character-by-character animation until shaping and assistive-technology behavior are verified.

### 3.4 Composition and lighting

- Use light/dark contrast to create hierarchy, not to hide weak composition.
- Reserve high contrast and saturated accents for meaningful focal elements.
- Ensure text contrast remains sufficient over moving imagery.
- Design for the full frame and for the crop at narrow viewports.
- Check the design at actual content density, not with placeholder text alone.

---

## 4. Practical mastery backlog

Nothing in this section is marked complete until an independently runnable prototype and test evidence exist.

| ID | Exercise | Evidence required | Status |
|---|---|---|---|
| P01 | Three.js hero object with idle motion, pointer damping, and offscreen pause | Runnable source; lifecycle test; frame-time log | SMOKE-TESTED; not performance-verified |
| P02 | GSAP timeline drives normalized progress shared by camera and DOM title | Source; scrub/reverse/interrupt test | SMOKE-TESTED; interaction depth still to validate |
| P03 | GLSL UV distortion transition with tunable uniform | Shader source; visual states; reduced-motion alternative | SMOKE-TESTED; visual review still pending |
| P04 | Fixed-step particle simulation; compare 60 Hz and 120 Hz; bound frame delta and catch-up work | Deterministic unit tests; browser rendering; pause/fallback | UNIT + BROWSER SMOKE PASS; not performance-measured |
| P05 | Raycaster hover with keyboard-accessible DOM equivalent | Pointer, keyboard, touch, focus tests | BROWSER SMOKE PASS: pointer + Enter/Space + fallback; physical touch/screen reader pending |
| P06 | WebGL-disabled and context-lost fallback | Forced failure/recovery test | FALLBACK TESTED: WebGL-disabled + injected context-loss events; context restoration/recovery not implemented |
| P07 | Arabic RTL typography and motion proof | Real Arabic content; bidi; screen-reader test | INITIAL RTL/BIDI SMOKE PASS; visual shaping and screen reader pending |
| P08 | Performance and memory profiling | Device/browser/viewport/DPR logs; screenshots | NOT STARTED |
| P09 | Accessibility and visual regression review | Keyboard, screen reader, contrast, screenshots, responsive states | NOT STARTED |
| P10 | Original end-to-end cinematic concept, designed and implemented without copying a reference | Design rationale, source, critique, test report | NOT STARTED |

## 5. Acceptance gates for claiming professional readiness

### Art direction
- Can explain the concept, audience, mood, focal hierarchy, typography, color, imagery, and composition.
- Produces at least three genuinely distinct art directions before selecting one.
- Final direction is coherent across hero, content, navigation, transitions, and responsive states.
- Effects are purposeful; removing an effect does not remove essential meaning.

### Interaction and motion
- Every interaction has defined states and predictable feedback.
- Motion timing and easing are consistent and intentional.
- Interruptions, reversals, route changes, and repeated interactions do not create stale animation state.
- Reduced-motion behavior is designed and tested.

### Engineering
- Minimal reproductions run independently.
- No duplicate uncontrolled animation loops.
- Event listeners, observers, geometries, materials, textures, render targets, and other resources have explicit lifecycle handling.
- Failure paths cover image errors, WebGL unavailability, context loss, and partial loading.
- No unsupported claim of performance based only on code inspection.

### Accessibility and localization
- Semantic DOM remains available.
- Keyboard and touch alternatives exist for canvas interactions.
- Focus order and visible focus are correct.
- Arabic shaping, bidi, mixed content, screen readers, and narrow layouts are tested.
- Reduced motion and contrast requirements are addressed.

### Performance
- Record real device/browser, viewport, DPR, GPU tier if available, scene, and test duration.
- Measure frame-time distribution, not only a single FPS number.
- Record load cost, texture sizes, GPU resource estimates where available, and memory behavior.
- Test a real phone; emulation is supplemental, not equivalent.
- Confirm fallback behavior under constrained conditions.

## 6. Research and practice log

### 2026-12-19 — Consolidation of prior research

**Work consolidated**
- Emotion Agency, Trionn, Phantom.land, J0SUKE Scroll-Revealed WebGL Gallery, Project Universe, Darkmoon, and Chasing the Moment.
- Added 4WIDE, 6G Studio, and Podium as research leads; detailed technical claims remain pending verification.

**Key learning**
- Professional cinematic web design is a synthesis of art direction, storytelling, interaction design, creative development, accessibility, and performance engineering.
- Technical complexity is not a proxy for design quality.
- A data-heavy application should not sacrifice task clarity for spectacle.
- Arabic RTL needs its own implementation and test evidence.

**Limitations**
- Prior work was primarily source/article review.
- No independent reproduction, browser QA, real-device performance measurement, or formal accessibility audit has yet been completed for these case studies.
- Therefore no practical exercise is marked mastered.

**Next actions**
1. Verify the exact source details for the newly added case studies.
2. Study cinematography/composition, lighting, typography, and motion direction with concrete visual analyses.
3. Inspect more open-source repositories with runnable code and licenses.
4. Build P01 and P02 as isolated prototypes before introducing complex shaders or particle systems.
5. Run browser tests and record evidence before changing any status.


### 2026-12-19 — Practical exercise P01 authored: Three.js cinematic hero

**Prototype**
- Path: `research/cinematic-web-mastery/prototypes/p01-threejs-hero/index.html`
- Purpose: isolate a single 3D hero scene with semantic DOM content, pointer damping, reduced-motion behavior, adaptive pixel ratio, resize observation, offscreen pause, and a visible fallback.
- Rendering: Three.js `WebGLRenderer.setAnimationLoop()`; no independent hand-written requestAnimationFrame loop.
- Visual direction: restrained metallic icosahedron, warm key light, cool rim light, thin orbital ring, large editorial headline, dark atmospheric background.
- Progressive enhancement: canvas is `aria-hidden`; heading and explanatory content remain HTML; fallback is shown if WebGL initialization fails.
- Lifecycle: IntersectionObserver pauses rendering offscreen; ResizeObserver tracks stage dimensions; pagehide disconnects observers and pointer listener, stops the animation loop, disposes scene geometry/materials, and disposes renderer.
- External dependency: Three.js 0.180.0 loaded from jsDelivr CDN. This is free to access but requires network access; it is not bundled and therefore this prototype is not yet offline/self-contained.

**Code-review findings and known limitations**
- **[CODE REVIEW]** The initial draft did not disconnect ResizeObserver or remove the pointer listener. This was corrected in a follow-up commit.
- **[CODE REVIEW]** WebGL context restoration deliberately displays a reload fallback instead of pretending GPU resources were restored. A future exercise must implement and test actual resource reconstruction.
- **[CODE REVIEW]** Reduced-motion mode still renders a static 3D frame while visible; it removes autonomous object movement and pointer response. A fully static image fallback may be preferable for devices where even one WebGL render is undesirable.
- **[CODE REVIEW]** The scene is intentionally minimal; no postprocessing, textures, particle system, route transition, or complex camera choreography is included.
- **[HYPOTHESIS]** Mobile composition, lighting readability, and actual GPU cost need device testing.

**Verification status**
- Source file committed to the learning branch.
- No browser execution, build, screenshot comparison, WebGL failure injection, accessibility audit, or physical-device profiling has been performed in this session.
- Therefore P01 status remains **AUTHORED — NOT RUN / NOT VERIFIED**. It is not counted as mastered.

**Next practical steps**
1. Run the prototype in a browser and fix runtime errors.
2. Test WebGL unavailable and context-lost states.
3. Test keyboard and screen-reader reading order; verify the canvas is ignored by assistive technology.
4. Test desktop and a real mobile device; record viewport, DPR, browser, GPU, frame-time observations, and memory behavior.
5. Build P02: a GSAP timeline that drives one normalized progress value shared by DOM typography and a 3D camera/object state.



### 2026-12-19 — Practical exercise P02 authored: scroll-directed 3D sequence

**Prototype**
- Path: `research/cinematic-web-mastery/prototypes/p02-scroll-directed-3d/index.html`
- Purpose: a three-chapter editorial narrative where native document scroll controls a Three.js camera/object sequence.
- Stack: Three.js 0.180.0, GSAP 3.14.2, ScrollTrigger.
- **[CODE REVIEW]** A single normalized `state.progress` is animated by a GSAP timeline; the same value updates camera position, object rotation/position, and orbital ring.
- **[CODE REVIEW]** Scroll remains native; text is semantic HTML and the canvas is `aria-hidden`.
- **[CODE REVIEW]** Reduced-motion mode removes ScrollTriggers and presents a static 3D frame while keeping all chapter text readable.
- **[CODE REVIEW]** DPR is capped at 1.5; ResizeObserver updates camera aspect and renderer size; pagehide disposes geometry/materials, kills triggers/timeline, disconnects observer, and disposes renderer.
- **[CODE REVIEW]** Context loss pauses GSAP and disables ScrollTriggers, then exposes an explicit fallback. Context restoration is not implemented; reload is required.
- **[HYPOTHESIS]** The scene composition and camera offsets need visual review at narrow/mobile aspect ratios.
- **[HYPOTHESIS]** The exact CDN ESM import paths/versions need a browser network/runtime check; code inspection cannot prove the modules resolve.
- **[HYPOTHESIS]** ScrollTrigger refresh behavior should be tested after font loading, viewport resizing, and dynamic content changes.

**Verification status**
- Source file committed to the learning branch.
- Not run in a browser; no screenshot, scroll-sync, reduced-motion, context-loss, keyboard, screen-reader, or physical-device test has been performed.
- P02 status: **AUTHORED — NOT RUN / NOT VERIFIED**. Do not count as mastered.

**Next actions**
1. Run P01 and P02 in a real browser; record browser/version, OS/device, viewport, DPR, and any console errors.
2. Validate scroll progress is monotonic, reversible, and stable after resize.
3. Confirm reduced-motion produces no scroll-driven camera movement.
4. Add automated checks for page content and fallback visibility.
5. Begin P03: shader-based image transition with a DOM/keyboard-safe equivalent and explicit GPU resource lifecycle.


### 2026-12-19 — Practical exercise P03 authored: GLSL image transition

**Prototype**
- Path: `research/cinematic-web-mastery/prototypes/p03-glsl-image-transition/index.html`
- Purpose: independently authored full-screen shader transition between two procedurally generated CanvasTextures. No external image assets or paid services are required.
- Shader method: UV-space noise perturbs the transition field; `smoothstep` creates a controllable threshold; a narrow highlight emphasizes the moving boundary; two texture samples are blended.
- Interaction: native HTML range input controls normalized shader progress. The slider exposes keyboard operation and an output readout; canvas is hidden from assistive technology because the control and explanatory DOM provide the interaction and meaning.
- Rendering/lifecycle: one explicit render per input/resize update (no perpetual animation loop); ResizeObserver tracks the preview frame; pagehide disconnects the observer, removes the input listener, disposes geometry/materials/textures, and disposes the renderer.
- Reduced motion: no autonomous motion is used; the transition changes only on direct user input. This is inherently compatible with reduced-motion preference, with an explanatory note added when that preference is active.
- Failure behavior: initialization errors and WebGL context loss expose a visible fallback while the DOM explanation/control remain available.

**Code-review findings and limitations**
- **[CODE REVIEW]** A first draft attached an anonymous input callback but attempted to remove a different function during teardown. Corrected by storing and removing the same `onInput` callback.
- **[CODE REVIEW]** The shader declares a resolution uniform that is currently unused. Remove it or use it for aspect-correct shader math after visual validation; it is not evidence of a runtime defect.
- **[HYPOTHESIS]** The transition field and distortion may produce different visual pacing at portrait aspect ratios; inspect on a narrow viewport.
- **[HYPOTHESIS]** The procedural CanvasTexture composition is a teaching asset, not finished art direction. Replace it only with original/licensed assets after the shader behavior is understood.
- **[HYPOTHESIS]** Context loss displays a fallback; context restoration/rebuilding GPU resources is not implemented.
- **[HYPOTHESIS]** The exact CDN ESM import path and shader compilation need browser/network verification.

**Verification status**
- Source committed on the dedicated learning branch.
- Source review and a listener-cleanup correction completed.
- No browser runtime, screenshot, shader compilation, console, keyboard, screen-reader, mobile, context-loss injection, or performance test was run.
- P03 status: **AUTHORED — NOT RUN / NOT VERIFIED**. It is not counted as mastered.

**Learning**
- A shader transition is a field/threshold problem: define a scalar field over UV coordinates, compare it to progress, soften the boundary, and add distortion only where it improves the reveal.
- Keep the control in semantic HTML. The canvas is a visual output, not the only interaction surface.
- Prefer demand rendering for a static transition controlled by discrete input; a perpetual frame loop would waste GPU work here.

**Next actions**
1. Obtain a real browser execution path and verify all three prototypes' module loading and runtime behavior.
2. Inspect P03 at landscape and portrait sizes; test slider endpoints, intermediate values, keyboard operation, and context loss.
3. Remove or use the unused resolution uniform after deciding the desired aspect behavior.
4. Build a repeatable automated smoke test that runs only against the learning prototypes and does not alter production workflows.


### 2026-12-19 — Isolated browser smoke-test harness added

**Files**
- Test: `research/cinematic-web-mastery/tests/prototype-smoke.mjs`
- Workflow: `.github/workflows/cinematic-prototype-smoke.yml`

**Coverage authored**
- Launches Chromium using Playwright and serves only the three learning prototypes from a temporary local HTTP server.
- Tests desktop (1440×900) and narrow mobile (390×844) viewports.
- Checks successful HTTP navigation and expected semantic headings.
- P01: waits for the scene-ready or explicit fallback state.
- P02: waits for initialization, scrolls to the final chapter, and checks that native document content remains visible.
- P03: operates the native range control with keyboard End/Home and checks the accessible output value.
- Captures uncaught page errors and fails the run if any are present.
- Workflow triggers only for changes under the cinematic learning prototypes/tests or its own workflow file, and only on `learning/cinematic-web-mastery` pushes (plus manual dispatch). It does not edit or run the consulting app quality workflow.

**Execution evidence**
- GitHub Actions accepted the workflow and created run `50450991514` for commit `f69166579edd3c66e25419c5d5520df1b08091b6`.
- At the time of this log update, the run is **QUEUED**; no browser test result exists yet.
- A queued run is not a pass. Do not mark any prototype as run or verified until the job completes and its logs are inspected.



**CI failure analysis and correction**
- First run `50450991514` failed before executing the prototype tests. The runner resolved `ubuntu-latest` to Ubuntu 26.04, while the pinned Playwright 1.56.1 installer did not support that runner image.
- This is an environment/setup failure, not a prototype test failure; no browser assertions ran.
- Corrected the workflow to pin `ubuntu-24.04`, a supported runner target for this Playwright setup. A new push-triggered run is expected; its result must be checked independently.

**Known limits**
- Chromium's SwiftShader WebGL path is a CI smoke check, not a substitute for physical GPU/mobile testing.
- The harness does not yet perform screenshot baselines, axe-core accessibility checks, memory profiling, context-loss injection, or real-device testing.
- CDN imports require network access in the runner.


---

## 7. Change log

- **2026-12-19:** Created the learning notebook on a dedicated non-production branch. Consolidated research notes, evidence labels, practical exercises, and mastery criteria. Added P01 Three.js hero, P02 scroll-directed 3D, and P03 GLSL image-transition prototypes, plus a branch-scoped Playwright smoke harness. Source review corrected P01 observer/pointer cleanup and P03 input-listener cleanup. The first browser workflow run was queued and had not completed at log time; prototypes remain unverified.


---

## 7. Browser smoke run 50451035506 — 2026-12-19

- **Environment:** GitHub Actions, Ubuntu 24.04.5, Node 22.23.5, Playwright 1.56.1, Chromium 141 with SwiftShader; viewport matrix 1440×900 and 390×844.
- **Runner setup:** PASS. Pinning the runner to Ubuntu 24.04 resolved the earlier Playwright/Ubuntu 26.04 incompatibility. Chromium installation completed.
- **P02:** PASS at both viewports. Semantic heading, readiness/fallback detection, and final chapter native-scroll visibility passed.
- **P03:** PASS at both viewports in the WebGL-enabled path. Slider keyboard End/Home and output synchronization passed.
- **P01:** The page completed the harness iteration at both viewports, but the initialization assertion timed out twice. Root cause: the test required `SCENE READY`, while the implementation reports `SCENE ACTIVE` after its IntersectionObserver starts the render loop. This is a test-contract mismatch, not evidence of a rendering failure. The assertion is corrected to accept `SCENE ACTIVE`, `REDUCED MOTION`, or the explicit fallback.
- **Overall run:** FAIL, 2 assertion failures, both from the same P01 status mismatch. Do not label the suite green yet.
- **Hardening action:** Move P03 slider input handling outside the WebGL initialization `try` path. This preserves a functional keyboard-operable control and truthful numeric readout if renderer/shader initialization fails; the shader uniform is updated only when the material exists.
- **Evidence boundary:** SwiftShader is software-rendered browser automation, not a physical GPU or real phone test. No FPS, GPU-memory, physical mobile, screen-reader, or context-restoration claim is made.
- **Next gate:** rerun the browser matrix after these changes; inspect logs. If green, add explicit WebGL failure-path and reduced-motion tests before starting the particle-simulation exercise.


## 8. Browser smoke rerun 50451214883 — runner dependency failure

- The rerun did not reach prototype tests. `playwright install --with-deps chromium` invoked apt to refresh all system package repositories; the Microsoft Ubuntu 24.04 package feed returned HTTP 403, causing apt to fail and Playwright browser installation to abort.
- This is an external runner package-feed/setup failure, not a prototype failure.
- **Remediation:** use `npx playwright install chromium` without `--with-deps`. GitHub's Ubuntu hosted runner supplies the common browser libraries; avoid unnecessary apt repository mutation. If Chromium reports a missing shared library, add only the specific missing package or use a documented Playwright-supported runner image rather than retrying the broad apt install.
- The corrected P01 assertion and P03 fallback-control hardening remain committed, but they are **not yet rerun**. No pass claim is made.


## 9. Browser smoke run 50451264883 — PASS

- **Workflow:** https://github.com/Abdelrazek1998/Ai-office/actions/runs/50451264883
- **Commit under test:** `152495bf1005721b4fae317d2fdcb096b094973e`.
- **Environment:** Ubuntu 24.04 hosted runner, Node 22, Playwright 1.56.1, Chromium 141 + SwiftShader.
- **Result:** all six viewport/prototype combinations passed: P01, P02, and P03 at 1440×900 and 390×844. Harness output ended with `All cinematic prototype smoke checks passed.` No page errors were reported by the harness.
- **P01:** initialization assertion now matches the real status contract; desktop and narrow viewport pass.
- **P03:** keyboard slider End/Home and readout pass in the normal WebGL path; control event handling is now installed outside the renderer initialization try block, preserving the control/readout in a WebGL initialization failure.
- **What this proves:** browser navigation, semantic heading presence, scene initialization/fallback readiness, P02 final-chapter native scroll visibility, P03 keyboard endpoints/readout, and absence of captured page errors in this Chromium/SwiftShader matrix.
- **What it does not prove:** visual design quality, screenshot regression, WCAG/axe compliance, screen-reader behavior, real GPU performance, real mobile-device behavior, context-loss recovery, or memory stability. Those remain separate acceptance gates.
- **Decision:** P01–P03 are now **SMOKE-TESTED**, not professionally validated or production-ready. Next: strengthen failure-path/reduced-motion/accessibility tests, then begin P04/P06 only after those gates are defined.


## 10. Expanded resilience smoke run 50451358965 — PASS

- **Workflow:** https://github.com/Abdelrazek1998/Ai-office/actions/runs/50451358965
- **Commit tested:** `37ff7b5ca091d8b108e33b85dc59b09a15ebe910`.
- **Baseline matrix:** P01/P02/P03 passed at 1440×900 and 390×844 (6 checks).
- **Reduced motion:** P01 static-scene state and P02 reduced-motion state passed (2 checks). P01 now renders one frame rather than leaving a perpetual animation loop running when reduced motion is requested; resize redraws the static frame.
- **Forced WebGL-disabled mode:** all three prototypes displayed their fallback and retained semantic heading content (3 checks). P03's slider remained keyboard-operable and its output updated to 100% without WebGL.
- **Total:** 11 explicit checks passed; harness ended with `All cinematic prototype smoke checks passed.`
- **Limitations remain:** This is automated Chromium + SwiftShader validation. It does not replace visual screenshot review, WCAG/axe and screen-reader tests, real-device GPU profiling, real mobile touch testing, or WebGL context-loss restoration/recovery. The prototypes intentionally display a reload/fallback message rather than claiming context restoration.
- **Status decision:** P01–P03 have baseline, reduced-motion, and forced-WebGL-failure smoke coverage. They remain practice prototypes, not certified accessible, performance-validated, or production-ready.


## 11. P04 — Fixed-step particle field: first implementation and tests

- **Files:** `research/cinematic-web-mastery/prototypes/p04-fixed-step-particles/index.html`, `simulation.mjs`; unit tests at `research/cinematic-web-mastery/tests/particle-simulation.test.mjs`.
- **Simulation model:** deterministic seeded initialization; fixed 1/60-second integration step; frame-delta clamp at 100 ms; maximum five catch-up steps per rendered frame; explicit accounting for dropped simulation time when overloaded.
- **Rendering:** Three.js `Points`/`BufferGeometry`, capped DPR, observer-based offscreen pause, semantic DOM explanation, pause/resume button, reduced-motion static frame, WebGL fallback, resource cleanup.
- **Unit evidence:** 5 Node built-in tests passed: seeded initialization repeatability; 60 Hz vs 120 Hz state equivalence over equal simulated duration; large-delta clamping and bounded work; invalid input rejection; repeated-run determinism.
- **Browser evidence:** run 50451537710 passed P04 at desktop and narrow viewport, pause/resume behavior, and forced WebGL-disabled fallback. Workflow: https://github.com/Abdelrazek1998/Ai-office/actions/runs/50451537710
- **Known follow-up:** Add a reduced-motion assertion for P04; make the pause control explicitly static/disabled under reduced motion. Review the visual composition with screenshots and test pause/resume while the section leaves/re-enters the viewport. The prototype has not been measured on a physical GPU or mobile device.
- **Decision:** P04 has initial unit and browser smoke evidence, not a measured performance result or professional sign-off.


## 12. P04 reduced-motion correction — rerun PASS

- **Workflow:** https://github.com/Abdelrazek1998/Ai-office/actions/runs/50451621259
- Five deterministic Node unit tests passed again (5/5).
- Browser smoke passed P01–P04 at 1440×900 and 390×844 (8 checks), reduced-motion checks for P01/P02/P04 (3 checks), and forced WebGL-disabled fallback checks for P01–P04 (4 checks). P04 pause/resume also passed in the normal desktop/mobile paths.
- P04 now disables the pause/play control and labels it `Static mode` when reduced motion is requested. The fallback disables the motion control when WebGL cannot initialize. Event-listener teardown uses the same named callback registered during setup.
- **Total browser checks:** 15 explicit PASS lines, plus 5/5 unit tests. Workflow conclusion: SUCCESS.
- Still unverified: real-device performance, GPU memory, screenshot-level art direction, touch testing on physical devices, screen-reader audit, and context-loss restoration.


## 12. P04 hardening rerun 50451621259 — PASS

- **Workflow:** https://github.com/Abdelrazek1998/Ai-office/actions/runs/50451621259
- **Commit tested:** `f5e07aef57234719e77c336dc479ad460ff36075`.
- **Unit tests:** 5/5 passed, 0 failed. This includes deterministic seeded state, equivalent simulated state at 60 Hz and 120 Hz, bounded catch-up under a 2-second frame stall, invalid-input rejection, and repeatability.
- **Browser matrix:** P01–P04 passed at 1440×900 and 390×844 (8 checks); reduced-motion checks passed for P01/P02/P04 (3 checks); forced WebGL-disabled fallback checks passed for P01–P04 (4 checks). Total 15 browser checks passed; no harness-captured page errors; final output `All cinematic prototype smoke checks passed.`
- **P04 reduced-motion behavior:** the pause/resume control is disabled and explicitly labeled `Static mode` when reduced motion is requested. Automated test confirms the static status and disabled control.
- **Scope of evidence:** this verifies code paths in Chromium/SwiftShader and deterministic simulation math; it is not a real GPU/mobile benchmark, screenshot-based visual QA, screen-reader audit, or context-restoration test.
- **Branch isolation:** `learning/cinematic-web-mastery` remains 39 commits ahead of `main`, 0 behind. No merge or production deployment was performed.
- **Gate decision:** P04 passes its current functional smoke gate. P05 raycaster work can begin in the learning branch; visual/accessibility/performance sign-off for all prototypes remains open.


## 13. P05 — Raycaster selection and accessible equivalent: initial smoke pass

- **Prototype:** `research/cinematic-web-mastery/prototypes/p05-raycaster-accessible-selection/index.html`.
- **Interaction model:** Three meshes are selectable by pointer raycasting; three native HTML buttons provide the same selection via keyboard, touch, and without WebGL. `aria-pressed` communicates the selected state; a live status message announces the current selection. The canvas is hidden from assistive technology because the DOM controls carry the interaction.
- **Browser workflow:** https://github.com/Abdelrazek1998/Ai-office/actions/runs/50451739896
- **Result:** P05 passed at 1440×900 and 390×844. Center-pointer raycast selected Signal Two; keyboard Enter selected Signal One and updated `aria-pressed`/status; forced WebGL-disabled mode retained working button selection. The overall workflow completed successfully and all five prototypes passed the baseline viewport matrix.
- **Evidence boundary:** no screen-reader audit, actual touchscreen device test, contrast audit, context-loss injection, or visual screenshot review. Pointer hit-testing was exercised in Chromium/SwiftShader only.
- **Code review follow-up:** remove the currently unused `reduced` variable; centralize and remove button listeners during teardown; add explicit reduced-motion and keyboard focus/Space assertions for P05; test pointer leave/selection-state synchronization. No autonomous motion is currently present, so reduced motion should remain a static interaction rather than a special animation mode.
- **Decision:** P05 passes initial functional smoke coverage. It is not yet accessibility-certified or production-ready.


## 14. P05 interaction hardening rerun 50451875574 — PASS

- **Workflow:** https://github.com/Abdelrazek1998/Ai-office/actions/runs/50451875574
- **Result:** 5 prototypes passed at desktop and mobile viewports; P05 also passed the explicit reduced-motion selection check and WebGL-disabled fallback selection check. Overall workflow success.
- **P05 keyboard coverage:** Enter and Space both activate native selection buttons, update `aria-pressed`, and announce the selected signal in the live status region.
- **Lifecycle repair:** selection button listeners are now named and explicitly removed during page teardown, matching the renderer/observer cleanup approach.
- **Current tested behavior:** pointer raycast, keyboard Enter/Space, reduced-motion static interaction, no-WebGL button operation, desktop/mobile viewport smoke.
- **Remaining:** focus-visible screenshot/visual check, real touch device, screen-reader audit, pointer-leave UX review, context-loss testing, and color contrast measurement.
- **Decision:** P05's current interaction smoke gate passes. It is still a prototype, not an accessibility certification.


## 15. P07 — Arabic RTL cinematic composition: initial browser pass

- **Prototype:** `research/cinematic-web-mastery/prototypes/p06-arabic-rtl-cinematic/index.html` (exercise P07 in the learning backlog; prototype filename P06 reflects creation order).
- **Design intent:** Arabic editorial hero, right-to-left document flow and heading, left-to-right isolation of Latin technical tokens with `<bdi dir="ltr">`, native buttons, live status feedback, decorative Three.js object/ring, static scene changes rather than autoplay motion, and a useful no-WebGL fallback.
- **Workflow:** https://github.com/Abdelrazek1998/Ai-office/actions/runs/50452033436
- **Result:** P01–P06 passed at desktop (1440×900) and mobile-width (390×844) viewports. P07's additional checks passed: document `lang=ar`, root `dir=rtl`, computed heading direction `rtl`, embedded `<bdi>` direction `ltr`, keyboard Enter selection, reduced-motion keyboard operation, and WebGL-disabled fallback selection. All six prototypes passed the matrix; overall workflow success.
- **Evidence limit:** computed direction and control behavior do not prove correct Arabic glyph shaping, font metrics, line wrapping, punctuation placement, mixed-script reading order for assistive technology, or actual visual quality. No screenshot review, real-device Arabic font validation, or screen-reader audit has been performed.
- **Next action:** inspect desktop/mobile screenshots, verify Arabic shaping with a real Arabic-capable font on target browsers, review punctuation/numerals/Latin acronyms, and run screen-reader checks before calling RTL support complete.


## 16. WebGL context-loss injection — all six prototypes pass

- **Workflow:** https://github.com/Abdelrazek1998/Ai-office/actions/runs/50452165376
- **Test method:** Playwright opens each prototype in Chromium/SwiftShader, obtains the active WebGL context, requests `WEBGL_lose_context`, then waits for the prototype's explicit fallback UI. This is an injected context-loss event, not a physical GPU crash.
- **Result:** P01, P02, P03, P04, P05, and P06 all showed their fallback after context loss. Semantic headings remained visible. P05 keyboard selection and P06 Arabic view selection remained functional after the loss. All baseline viewport, reduced-motion, WebGL-disabled, and context-loss checks passed; final harness output `All cinematic prototype smoke checks passed.`
- **Interpretation:** the six prototypes now demonstrate graceful fallback on both WebGL initialization failure and injected context loss. They do **not** restore the lost WebGL context automatically; users receive a fallback/reload path. Context restoration remains deliberately unimplemented and should not be described as supported.
- **Decision:** fallback resilience gate passes in automated Chromium/SwiftShader. Real GPU driver failure and recovery still require device testing.


## 17. Automated accessibility scan — axe-core initial pass

- **Workflow:** https://github.com/Abdelrazek1998/Ai-office/actions/runs/50452280018
- **Tooling:** axe-core 4.10.3 injected into Chromium/Playwright; WCAG 2.0 A/AA, 2.1 A/AA, and 2.2 AA rule tags.
- **Coverage:** all six prototypes at 1440×900 and 390×844, after their baseline interaction checks (12 page states scanned).
- **Observed output:** no `AXE:` violation lines were emitted, and the workflow passed. In this harness, any axe violation would be logged; critical and serious violations would fail the job. Therefore, no axe violations were reported in these 12 tested page states.
- **Important limit:** automated axe scans do not prove full WCAG conformance. They do not replace screen-reader/manual keyboard review, actual touch testing, visual review of focus indicators, cognitive/usability evaluation, or Arabic speech/bidi verification. The axe rule set also does not measure visual design quality.
- **Decision:** initial automated WCAG scan passes; manual accessibility validation remains open.


## 18. Screenshot-led visual QA and first performance profile

- **Visual artifact:** https://github.com/Abdelrazek1998/Ai-office/actions/runs/50453910431 (artifact `cinematic-prototype-screenshots`, retained through 2026-12-26).
- Reviewed actual Chromium screenshots, not source-only assumptions. P01 has a clear editorial hero hierarchy and restrained 3D focal object. P03's procedural GLSL mask is visible and the native slider is visually obvious. P04 particle field reads as a deliberate sparse orbital field. P05's three-object selection and selected-state control are clear. P06 Arabic composition maintains right-aligned Arabic copy, LTR isolation for Latin tokens, and a distinct visual field at desktop and mobile widths.
- **P02 visual issue found and corrected:** the original centered focal object collided with right-aligned chapter-two copy. Its position is now choreographed to the opposite side of each alternating chapter; the ring follows the object. Separate chapter screenshots are now captured at both desktop and mobile viewport sizes for review.
- **Mobile P02 refinement:** mobile chapter copy is consistently left aligned; the object is reduced and lifted above the copy; the fixed header stacks vertically to prevent its two labels from running together on narrow screens. These changes are included in workflow 50454174030 and require its final screenshot review before sign-off.
- **Performance experiment:** workflow 50453910431 measured P01 standard pixel budget at median 50.0 ms/frame (115 samples), and a test-only 768 px render-width budget at median 33.3 ms/frame (148 samples). Other five prototypes measured median 16.7 ms/frame (180 samples each). P01 sample counts differed because the profiler terminates after 180 callbacks but records only intervals after the first; fewer samples indicate missed/delayed callbacks during its fixed sampling window.
- **Interpretation:** this is a SwiftShader/Chromium lab comparison, not a real GPU benchmark. It flags P01 for further profiling but does not establish a production FPS figure or justify an automatic quality downgrade. The lower pixel budget improved the observed result in this run but did not consistently reach the other prototypes' cadence. Repeat on physical devices and a hardware-accelerated browser before selecting a default.
- **Workflow 50453910431:** deterministic tests passed, all six prototypes passed desktop/mobile, reduced-motion, WebGL-disabled and injected context-loss checks, and the performance profile completed successfully. P02 visual/mobile refinements were made afterward and are being revalidated separately.


## 19. P02 mobile visual pass + P05 keyboard-selection regression fix

- **Workflow:** https://github.com/Abdelrazek1998/Ai-office/actions/runs/50454533800 — success.
- **P02 visual QA:** captured each of the three chapters at 1440×900 and 390×844. Desktop chapter 1 places the object to the right of left-aligned copy; chapter 2 moves it left of right-aligned copy; chapter 3 returns it right. The orbit follows the focal object. Mobile now stacks the header, uses a smaller elevated focal object, and keeps the copy below it. Reviewed the final chapter-two mobile screenshot: text is unobstructed, header labels are separated, and the object is contained above the text block.
- **P05 defect found by a flaky 390px assertion:** pointer-leave reset was clearing keyboard/control selection because the handler did not distinguish the selection source. Added `activeSource`; pointer-leave now clears only pointer-originated hover selection. Button-originated keyboard selection remains selected and announced.
- **Regression rerun:** all six prototypes passed desktop and mobile smoke checks, reduced-motion checks, WebGL-disabled fallback checks, injected context-loss fallback checks, and axe-core scans. The exact P05 Space-key assertion passed at 390px after the source-aware fix. Overall workflow success.
- **P01 performance remains unresolved:** latest workflow's standard pixel budget recorded 33.3 ms median (151 samples) in one run and 50 ms median (107 samples) in the next; the 768px test mode recorded 33.3 ms median (136 samples). The variable sample count and unstable cadence under SwiftShader make this unsuitable for a reliable FPS claim. The pixel-budget test did not consistently restore 60Hz cadence. Keep P01 as a performance investigation item; do not claim 60 FPS or ship a quality downgrade based on this emulator.
- **Remaining visual/UX checks:** physical touch interaction, Arabic font fallback and shaping on real Android/iOS devices, screen-reader announcements, contrast/focus review, and hardware-GPU performance profiling. No merge/deployment.


## 20. P01 scheduling/complexity experiment — no reliable performance gain

- **Workflow:** https://github.com/Abdelrazek1998/Ai-office/actions/runs/50455300811 — success; all unit, browser, reduced-motion, WebGL-off, context-loss and axe-core checks passed after cleanup.
- Tested P01 under four controlled variants in earlier runs: standard render scale, 768px render-width budget, lighter geometry/no point light/no antialiasing, and a manual `requestAnimationFrame` loop instead of `WebGLRenderer.setAnimationLoop`.
- **Result:** the observed frame cadence remained unstable and often around 33.3 ms or slower; manual RAF and simplified geometry did not consistently improve it. The latest canonical six-prototype profile measured P01 at 50.1 ms median / 66.7 ms p95 with only 85 intervals recorded in the fixed sampling window. Other prototypes generally recorded 16.7 ms medians, though P04 showed a 33.4 ms p95 in this run.
- **Engineering decision:** all experimental quality and loop branches were removed from P01. The original renderer path and intended visual quality were restored; `stopAnimation()` remains a single cleanup helper used for offscreen pause, fallback, and page teardown. No unsupported 60-FPS claim is made.
- **Interpretation:** SwiftShader scheduling/driver behavior and browser contention remain plausible, but not proven causes. The current harness is not adequate to diagnose actual GPU frame time. Need hardware-accelerated desktop and physical mobile profiling, with GPU/CPU traces, before tuning the real scene.
- **Branch isolation:** training branch remains 83 commits ahead of `main`, 0 behind. No merge or deployment.


## 21. P07 Arabic typography contract + complete performance coverage

- **Source audit finding (clarified):** the P07 hero `h1` already used `letter-spacing:normal`; the actual defect was `.section h2{letter-spacing:-.045em}` affecting the Arabic section headings. The earlier test incorrectly asserted only on `#hero-title`, so it did not cover the defect.
- **Correction:** removed negative tracking from `.section h2`; Latin metadata retains its separately scoped monospaced tracking.
- **Regression test correction:** the browser smoke test now checks computed `letter-spacing:normal` for `#hero-title`, `#materials-title`, `#chapter-one`, `#chapter-two`, `#chapter-three`, and `#visit-title` at desktop and mobile widths.
- **Performance harness correction:** P07 is included in the canonical profile (P01–P07).
- **Validation run 50456093569:** completed successfully. It validated the previous source/test state; it did not yet test the new P07 section-heading correction.
- **Scope boundary:** CSS tracking regression test validates the declared typography rule, not actual Arabic shaping quality. Font availability, ligatures, diacritics, punctuation/bidi, screen-reader reading order, and Android/iOS rendering still need manual review on real devices.
- **No production merge or deployment.**

## 22. P07 workload experiment results + Arabic heading regression correction

- **Performance run before reduction:** https://github.com/Abdelrazek1998/Ai-office/actions/runs/50456093569 — P07 median frame interval 66.7 ms, p95 66.8 ms, max 100 ms, 77 samples, one long task (111 ms).
- **Performance run after workload reduction:** https://github.com/Abdelrazek1998/Ai-office/actions/runs/50456311030 — P07 median 50.0 ms, p95 50.1 ms, max 66.7 ms, 111 samples, one long task (64 ms). Median improved by approximately 25%; sample count increased, but P07 remains materially slower than P02–P06 (16.7 ms median in this run). This is a comparative Chromium/SwiftShader lab result, not a real-GPU or physical-device benchmark. Do not claim 60 FPS.
- **Other validation in 50456311030:** 5/5 deterministic unit tests; P01–P07 desktop and 390px mobile smoke checks; 6 reduced-motion checks; 7 WebGL-disabled fallbacks; 7 injected WebGL context-loss fallbacks; axe-core scans; no page errors in performance profile. Artifact: https://github.com/Abdelrazek1998/Ai-office/actions/runs/50456311030/artifacts/17296618361 (33 files; screenshots and performance JSON).
- **Arabic typography defect corrected:** `.section h2` had negative `letter-spacing:-.045em`; the hero `h1` was already normal. Removed negative tracking from section headings. Expanded the browser assertion to cover all six Arabic headings: hero, materials, three chapter headings, and visit heading, at desktop and mobile viewports.
- **Current validation status:** typography source and test changes were committed to the learning branch; their new CI run must pass before the correction is considered validated.
- **Next performance investigation:** profile P07 render stages rather than blindly reducing visual quality again. Candidate areas to isolate are continuous animation-loop cost, physical-material shader/light complexity, particle overdraw, and scroll-trigger updates. Any A/B experiment must use identical browser, viewport, warm-up, and sampling windows; keep visual and interaction regressions in the same CI run.
- **No merge/deployment.

## 23. P07 Arabic heading CI validation + performance variability

- **Validation run 50456540000:** completed successfully. Deterministic simulation tests, P01–P07 desktop/mobile smoke tests, reduced-motion checks, WebGL-disabled fallbacks, context-loss checks, accessibility scan gate, and desktop performance profile all completed successfully. The six-heading Arabic tracking assertion passed at both tested viewport sizes.
- **Important measurement caveat:** this run's SwiftShader profile showed P07 median 100.0 ms (p95 116.6 ms; 49 samples), while P01 also degraded to 50.1 ms; P02/P03/P05/P06 remained near 16.7 ms. This differs sharply from the immediately preceding profile and demonstrates substantial shared-runner/SwiftShader variance. Do not treat the isolated 50 ms vs 100 ms readings as stable regressions or as proof of real-device performance.
- **New diagnostic A/B profile:** added a second P07 profile with Playwright `reducedMotion:'reduce'`, alongside the normal animated P07 profile. This isolates whether the continuous render/animation loop is a major contributor: if reduced-motion pacing returns near the browser baseline while animated P07 remains slow, the animation/render loop is implicated; if both remain slow, investigate static scene/shader initialization and runner noise. This comparison is still awaiting CI results.
- **Arabic typography correction status:** source fix and six-heading assertions passed in run 50456540000; no critical/serious axe failures or page errors blocked the run.
- **No merge/deployment.**


## 24. P07 idle-render cadence A/B and 30fps optimization

- **Diagnostic run 50456739913:** completed successfully. Animated P07 recorded median 66.7 ms / p95 66.8 ms / max 83.4 ms over 75 samples; the same prototype under `prefers-reduced-motion: reduce` recorded 16.7 ms / 16.7 ms / 16.8 ms over 180 samples. P02–P06 also recorded approximately 16.7 ms medians in this run.
- **Interpretation:** the same-page reduced-motion control returning to the browser's nominal 60Hz callback cadence strongly implicates P07's continuous idle render loop as a major contributor in this SwiftShader test. It does not establish hardware-GPU frame time or physical-device performance.
- **Code change:** commit `768082e` caps P07's idle render loop at 30 renders per second, time-scales the subtle sculpture/dust rotation to preserve motion speed, and leaves GSAP scroll updates and explicit material/resize updates rendering immediately. This is a measured compromise intended to reduce idle GPU work without removing the scene's ambient motion.
- **Validation status:** the source change is committed on `learning/cinematic-web-mastery`; a new CI run for this exact commit has not yet been observed. Do not call the optimization validated until the exact commit passes the full workflow and the before/after profile is reviewed.
- **Diagnostic limitations:** the profiler measures browser `requestAnimationFrame` callback intervals, not direct GPU timestamps. The comparison is useful as a controlled relative signal in this runner only. The 30fps cap should be evaluated on real hardware for visual smoothness, thermal/power behavior, and scroll interaction.
- **No merge/deployment.**


## 25. 30fps cap validation and second P07 workload reduction

- **Run 50457395985:** completed successfully on the 30fps idle-loop change. All deterministic tests, desktop/mobile smoke tests, reduced-motion checks, WebGL-disabled fallbacks, context-loss fallbacks, and performance profiling passed; no page errors were reported.
- **Measured P07:** animated median 50.0 ms / p95 66.7 ms / max 66.8 ms over 90 samples; reduced-motion static control median 16.7 ms / p95 16.7 ms / max 16.8 ms over 180 samples. Relative to the prior A/B run (66.7 ms median / 66.8 ms p95), median improved about 25%, but p95 did not improve. The 30fps throttle is therefore a partial improvement, not a passing performance target.
- **Next experiment committed:** reduce TorusKnot tessellation from 112x14 to 72x10, orbit segments from 180 to 96, and dust particles from 144 to 72 (slightly increasing point size to retain visual presence). Commit `8fc6f54`.
- **Validation status:** this second geometry/particle reduction is awaiting its own CI run and performance profile. Do not claim a measured benefit until that run completes.
- **Interpretation limit:** callback cadence and long-task observations under SwiftShader are lab diagnostics only, not direct GPU timings or real-device benchmarks. Real mobile and desktop GPU validation remains outstanding.
- **No merge/deployment.**


## 26. P07 observer-resume path correction

- **Code review finding:** the first 30fps cap was applied to the initial idle loop, but the `IntersectionObserver` resume callback still installed the previous uncapped `setAnimationLoop` callback. When the scene became visible, that callback silently bypassed the cap. This explains why the prior profile's P07 median remained near 50 ms despite the throttle.
- **Correction:** centralized idle rendering in `startIdleLoop()`, including the 30fps cadence and delta-scaled rotation, and reused that same function for both initial startup and IntersectionObserver resume. Pausing offscreen still stops the animation loop. Commit `d84389c`.
- **Validation:** the geometry/particle-reduction run `50458149906` had passed browser smoke checks and was still profiling when this defect was found. Its performance result must not be used to validate the corrected code. A fresh CI run for commit `d84389c` is required.
- **No merge/deployment.**


## 27. Shared idle-loop scope correction

- **Follow-up code review:** centralizing `startIdleLoop()` exposed a JavaScript lexical-scope issue: the helper was outside the initialization `try` block, while `dust` had been declared with block-scoped `const` inside that block. The asynchronous animation callback could therefore reference an out-of-scope identifier when it resumed.
- **Correction:** promoted the dust mesh binding to the same outer scope as the animation helper and assigned it during scene initialization. Commit `e824cde`.
- **Validation:** the preceding run for `d84389c` had not completed its smoke-test step when this scope issue was found. That run is not accepted as validation. A new CI run for `e824cde` must pass smoke tests and profile before the shared loop is considered verified.
- **Measurement quality note:** the existing profiler's frame interval series measures the page's general `requestAnimationFrame` cadence, not an instrumented count of actual Three.js `renderer.render()` calls. Treat it as a main-thread scheduling/load proxy, not proof that the renderer itself is capped at 30fps. A direct render-call counter is a worthwhile next instrumentation improvement.
- **No merge/deployment.**


## 28. P07 loop-scope fix: CI result and performance interpretation

- **CI:** run `50458404798` completed successfully for source commit `e824cde`. Deterministic tests, desktop/mobile smoke checks, reduced-motion behavior, WebGL-disabled fallback, context-loss fallback, and the performance-profile step all passed. This validates runtime stability for the shared idle-loop and dust-scope fixes.
- **P07 lab profile (Chromium + SwiftShader, 1440×900):** animated page-level rAF interval median `66.7 ms`, p95 `83.4 ms`, max `83.5 ms`, 76 samples; reduced-motion control median `16.7 ms`, p95 `16.8 ms`, max `16.8 ms`, 180 samples. Other P02–P06 prototypes measured around `16.7 ms` median in the same run.
- **Interpretation:** despite the capped idle callback, P07's page-level rAF cadence remains poor under this software-rendered environment. This is not a direct measurement of Three.js render-call frequency and cannot isolate CPU versus software-WebGL bottlenecks. Do not claim the 30fps cap has met the performance target.
- **Next measurement:** instrument actual P07 calls to `renderer.render()` and report render calls per elapsed second alongside rAF intervals. Use that to distinguish renderer cadence from general main-thread scheduling. Consider demand rendering only after measuring scroll/material/resize invalidation and checking that the intended visual experience is preserved.
- **No merge/deployment.**


## 29. Direct P07 renderer-call instrumentation

- Added a P07-only diagnostic counter around the actual `renderer.render(scene,camera)` call, exposed as `window.__p07RenderStats()` with total calls and elapsed time.
- Extended the performance profile output to capture this renderer-specific counter alongside page-level rAF intervals. This separates actual Three.js render frequency from the browser's general frame scheduling.
- **Validation run:** CI `50458960771`, source commit `1f6a2e5`, is currently running. At the latest check, deterministic tests had passed and desktop/mobile smoke checks were still in progress; no new performance measurements are available yet.
- This instrumentation is diagnostic only; it does not change rendering behavior. Do not infer a measured render rate until the run completes and its output is inspected.
- **No merge/deployment.**


## 30. P07 direct-render measurement and demand-rendering A/B experiment

- **Completed CI run 50459246069:** all deterministic tests, desktop/mobile smoke tests, reduced-motion checks, WebGL-disabled fallback checks, context-loss fallback checks, and the performance-profile step passed. The exact run is available at https://github.com/Abdelrazek1998/Ai-office/actions/runs/50459246069.
- **Direct renderer measurement (Chromium + SwiftShader, 1440×900):** normal P07 issued 69 Three.js render calls over 5,000.3 ms, or **13.8 render calls/second**. Page-level rAF median was 50.0 ms, p95 83.3 ms, max 83.4 ms over 108 samples. P07 with reduced motion issued zero render calls during its 3,012.1 ms measured interval; its page-level rAF median remained 16.7 ms. P02–P06 also measured near 16.7 ms medians in this run.
- **Interpretation:** the 30fps threshold is only a ceiling; it does not mean the renderer achieves 30fps. The software-rendered P07 scene itself is costly enough that actual render-call throughput is about 13.8/sec in this run. The reduced-motion control strongly suggests continuous scene rendering is the main source of the observed page scheduling degradation in this environment. This is not a hardware GPU timing and cannot be generalized to physical devices.
- **A/B experiment committed:** commit `8c3940a` removes the continuous idle animation loop from P07. Scene rendering is now invalidation-driven: initial setup, scroll/GSAP updates, material selection, resize, and re-entry into view render the scene; idle time should not continuously render. This trades ambient sculpture/dust rotation for lower idle workload while preserving scroll-directed motion and material interaction. It is an experiment, not yet accepted as the final design.
- **Next gate:** run the full CI workflow for commit `8c3940a`; compare direct render calls and rAF intervals against run 50459246069, and verify scroll updates/material selection still render correctly. If performance improves but the loss of ambient motion materially weakens the visual experience, test a low-frequency idle alternative as a separate A/B rather than silently restoring an unbounded loop.
- **No merge/deployment.**


## 31. P07 demand-rendering A/B result

- **CI:** run [50459460167](https://github.com/Abdelrazek1998/Ai-office/actions/runs/50459460167) completed successfully for source commit `8c3940a`. Deterministic simulation tests, desktop and mobile smoke tests (1440×900 and 390×844), reduced-motion checks, WebGL-disabled fallback, context-loss fallback, and performance profiling all passed.
- **Direct renderer measurement (Chromium + SwiftShader, 1440×900):** P07 recorded 4 render calls before the isolated measurement interval, then **0 render calls over 3,004.7 ms** of idle measurement (**0 renders/second**). The P07 page-level rAF interval median was **16.7 ms**, p95 **16.8 ms**, max **16.8 ms** over 180 samples. The reduced-motion control also recorded zero render calls over 3,004.5 ms and the same 16.7/16.7/16.8 ms rAF profile.
- **A/B interpretation:** compared with run 50459246069 (13.8 actual render calls/sec, rAF median 50.0 ms, p95 83.3 ms, max 83.4 ms), demand rendering eliminates idle scene render calls and restores the page-level scheduling profile to the same observed cadence as P02–P06 and the reduced-motion control. This is strong evidence that continuous idle rendering caused the measured software-rendering slowdown. It is not a GPU timestamp, does not measure active scroll/render cost, and is not a real-device benchmark.
- **Visual/interaction trade-off:** ambient sculpture and dust rotation are intentionally absent while idle. Scroll/GSAP updates, material selection, resize, initial render, and observer re-entry remain wired to request renders. Existing desktop/mobile smoke tests passed, but the automated result should not be overstated as full human validation of every interaction or visual quality.
- **Decision:** accept demand rendering as P07's current performance architecture rather than reintroducing a continuous idle loop. Preserve scroll-directed motion and interaction-triggered updates. Any ambient-motion alternative must be a separately measured A/B experiment with a strict low-frequency budget and no unbounded render loop.
- **Artifact:** CI uploaded `cinematic-prototype-screenshots` (7.7 MB), available until 2026-12-26.
- **Remaining validation:** physical Android/iOS devices, real GPU profiling, sustained scroll and material-change performance, touch usability, Arabic font/shaping/bidi review, and screen-reader testing remain outstanding.
- **No merge/deployment.**


## 32. P07 interaction regression gate: trigger-boundary correction

- **Failed attempt:** run [50459713654](https://github.com/Abdelrazek1998/Ai-office/actions/runs/50459713654) failed only at the desktop P07 origin-scroll demand-render assertion. The logs showed the other prototype smoke tests, material interaction checks, reduced-motion checks, WebGL-disabled fallbacks, and context-loss fallbacks passing. The scroll assertion was too sensitive to landing exactly at the ScrollTrigger start boundary, where progress may remain zero.
- **Test correction:** the Playwright test now scrolls beyond the trigger boundary before waiting for an actual increase in `window.__p07RenderStats().renderCount`. This preserves the purpose of the assertion instead of weakening it to a DOM-only check.
- **Validation run:** [50459818895](https://github.com/Abdelrazek1998/Ai-office/actions/runs/50459818895), source commit `e88376f`. Deterministic tests and the complete desktop/mobile smoke step passed, including the new renderer-call assertions for material selection and chapter scrolling. The performance-profile step and artifact upload subsequently completed successfully. See section 34 for the measured result.
- **Learning:** test the behavior at a point where the intended state transition is guaranteed. Scroll-trigger boundary conditions are part of the test contract; the right fix is to cross the boundary explicitly, not to remove the renderer assertion.
- **No merge/deployment.**

## 33. Learning governance charter

- Added [GOVERNANCE-CHARTER.md](GOVERNANCE-CHARTER.md) in commit `0a51fbf`.
- Formalized review responsibilities, the discover-to-record operating cycle, ten-step checkpoint reports, evidence standards, acceptance/rework/block decisions, capability progression, and branch/production scope protection.
- The named roles are structured review functions, not claims of independent staff or background agents.
- Ongoing work proceeds on the learning branch without routine user prompts; decisions involving scope, spending, credentials, permissions, production data, merge, or deployment remain explicit approval gates.


## 34. P07 interaction-gate and full CI acceptance result

- **Full CI:** run [50459818895](https://github.com/Abdelrazek1998/Ai-office/actions/runs/50459818895) completed with conclusion `success` for source commit `e88376f`. Deterministic simulation tests, desktop/mobile smoke, performance profile, and artifact upload all passed.
- **Interaction regression assertions:** desktop (1440×900) and mobile (390×844) both passed. The test confirms actual renderer calls after keyboard selection of glass/bronze materials and after scroll movement across each chapter trigger boundary.
- **Compatibility checks:** reduced-motion behavior, WebGL-disabled fallbacks, and WebGL context-loss fallbacks passed for the tested prototype set. No page errors were reported in the performance profile.
- **P07 idle profile (Chromium + SwiftShader, 1440×900):** 0 renderer calls over 3,001.8 ms (0 renders/sec); page-level rAF median 16.7 ms, p95 16.7 ms, max 16.8 ms across 180 samples. Reduced-motion control: 0 renderer calls over 3,013.7 ms; rAF median 16.7 ms, p95 16.7 ms, max 16.8 ms.
- **P07 decision:** conditional acceptance for the learning prototype's automated browser scope. Demand rendering and interaction invalidation are verified in this lab. Not production acceptance: real GPU/mobile profiling, sustained scroll/material performance, touch-device validation, Arabic shaping/bidi and screen-reader review remain open.
- **Artifact:** CI uploaded screenshots and performance JSON. The workflow retains artifacts for 7 days from upload.
- **No merge/deployment.**

## 35. Governance checkpoint — P07 closeout

- **Completed:** demand-rendering A/B; direct renderer instrumentation; material/scroll renderer assertions; desktop/mobile browser smoke; reduced-motion, WebGL-disabled and context-loss fallbacks; performance profile; governance charter; documented regression analysis.
- **Accepted evidence:** runs 50459460167 and 50459818895. The failed run 50459713654 remains recorded as a useful regression-test failure, not hidden or overwritten.
- **Open risks:** no physical-device GPU evidence; no real Android/iOS interaction review; no screen-reader validation; no independent Arabic typography/shaping/bidi audit; no long-duration active-scroll/material-change benchmark.
- **Skills demonstrated:** renderer invalidation and demand rendering, instrumentation of actual render calls, test design around scroll-trigger boundaries, CI failure analysis, and evidence-based performance interpretation.
- **Next cycle:** P08 will focus on an original interactive 3D product configurator with a deterministic state model, accessible non-canvas controls, material/finish variants, responsive layout, and a testable rendering lifecycle. Its scope will include active interaction performance and cleanup/resource-disposal tests. P07's open physical-device checks remain explicitly outstanding; P08 does not convert them into completed evidence.
- **Branch protection:** current learning branch is 118 commits ahead of `main`, 0 behind at this checkpoint. No merge or deployment.


## 36. P08 — «أَثَر» product configurator: full automated validation

- **Source:** P08 configurator and state-model tests on the learning branch. Latest source/test correction: `8aaa6217a99f75ff2df3adaafef20441bc3ebfcd`.
- **Full CI:** [run 50460603407](https://github.com/Abdelrazek1998/Ai-office/actions/runs/50460603407) completed with conclusion `success`. Deterministic simulation/configurator state tests, browser smoke, runtime profile, and screenshot/performance artifact upload all completed.
- **Desktop/mobile smoke:** P01–P08 passed on Chromium at 1440×900 and 390×844. P08 checks include RTL heading, finish/light selection, computed totals (including 1070 and 1110 SAR cases), reset to 890 SAR, alternate view, pointer-drag render invalidation, and pagehide resource cleanup.
- **Compatibility/failure-path checks:** P08 reduced-motion, WebGL-disabled fallback, and simulated WebGL context-loss fallback passed. Its HTML configurator controls remained usable in fallback paths. No P08 page errors were reported in the runtime profile.
- **Regression analysis:** an earlier mobile drag assertion failed because the test attempted pointer interaction while the canvas was outside the viewport (diagnostics showed pointerDownCount=0 and pointerMoveCount=0). The test was corrected to scroll the canvas into view before the drag. The follow-up run passed; the application drag implementation was not weakened to hide the test failure.
- **Runtime profile (Chromium + SwiftShader, 1440×900):** P08 reported 180 rAF samples; median 16.7 ms, p95 16.7 ms, max 16.8 ms; one observed long task with max 141 ms; navigation DOMContentLoaded 209.0 ms and load 209.6 ms; 3 resources, 298,225 transfer bytes, 2,007,906 decoded body bytes; no page errors. These are lab diagnostics, not real GPU frame timings or physical-device results.
- **P07 idle regression control:** 0 renderer calls over 3,000.1 ms; reduced-motion control 0 renderer calls over 3,014.7 ms. Both had 16.7 ms median/p95 rAF in the same lab profile.
- **Interpretation:** P08 meets the automated learning-prototype gate. The 141 ms long task is a performance warning to investigate under active interaction and on real hardware; the idle profile alone does not measure drag/selection frame cost. JS heap output is browser-specific and should not be treated as a stable cross-browser memory benchmark.
- **Outstanding:** physical Android/iOS tests, real GPU profiling, sustained active-drag/selection performance, touch gesture review, Arabic shaping/bidi and screen-reader/manual accessibility review, and independent design review remain open. CDN availability/offline behavior also remains a known dependency.
- **Artifacts:** desktop/mobile screenshots and performance JSON uploaded by CI with 7-day retention.
- **No merge/deployment.**

## 37. Governance checkpoint — P08 closeout

- **Decision:** P08 accepted for the automated learning-prototype scope only; not production-approved.
- **Evidence:** CI run 50460603407 passed all workflow steps. Failed pointer-test run 50460445527 and its diagnostic evidence remain part of the learning history; the correction was to bring the canvas into view before dispatching pointer input.
- **Skills exercised:** immutable product configuration state, pricing derivation, non-canvas accessible controls, demand-render invalidation, responsive smoke testing, WebGL fallback/context-loss handling, lifecycle disposal, and CI-based performance profiling.
- **Capability assessment:** stronger evidence in Three.js application structure and automated QA. Still insufficient evidence for professional readiness because real-device validation, visual craft consistency, accessibility audits, and original end-to-end product delivery remain incomplete.
- **Next assignment P09:** create a complete original commercial landing experience with a clear conversion goal, a coherent design system, responsive content hierarchy, one purposeful 3D/cinematic interaction, progressive enhancement, and measurable performance/accessibility budgets. Do not add 3D merely for decoration. Require design rationale, semantic HTML, keyboard/reduced-motion equivalents, real mobile review, and a documented performance budget before acceptance.
- **Branch scope:** work remains on `learning/cinematic-web-mastery`; no merge, no production edits, no deployment.
