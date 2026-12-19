# P07 — Integrated Arabic-first cinematic microsite

## Concept
**مَدَى — معرض الضوء والذاكرة**: a fictional, premium digital exhibition about light, material, and place. This is an original end-to-end design exercise, not a production client site and not a copy of a reference website.

## Audience and task
A visitor lands from a campaign link, understands the exhibition in seconds, explores three curated works, changes the featured material, and finds the visit/contact action. The experience must remain understandable and usable without WebGL.

## Art direction
- Mood: architectural, contemplative, tactile, precise; avoid generic neon sci-fi and decorative 3D for its own sake.
- Palette: near-black ink, warm limestone, muted brass, and a restrained mineral-blue highlight.
- Typography: Arabic-first editorial display with clear line-height; Latin labels isolated with `bdi`; no letter-spacing applied to Arabic glyph runs.
- Composition: asymmetric hero, strong negative space, 3D sculpture offset opposite the copy, consistent chapter grid, deliberate mobile reflow.
- Motion: one normalized story progress drives camera/object/ring; native scroll remains in control; material selection is an explicit DOM control.
- 3D: one focal sculpture, one orbit, limited lights, capped DPR, offscreen pause, reduced-motion static mode, WebGL fallback/context-loss handling.

## Information architecture
1. Hero: exhibition proposition, location/date metadata, primary explore action.
2. Featured work: three material states (stone, glass, bronze) with matching accessible buttons.
3. Story: three scroll chapters (origin, refraction, memory) tied to the same scene progress.
4. Visit/contact: clear next step and concise supporting information.

## Interaction contract
- All meaningful actions have native HTML controls.
- Keyboard: Tab, Enter, Space; focus-visible state is apparent.
- Selection state is exposed with `aria-pressed`; status changes use a polite live region.
- Canvas is decorative and hidden from the accessibility tree; no essential information exists only in WebGL.
- Reduced-motion preference disables continuous motion and scroll choreography but keeps content and material controls usable.
- WebGL initialization failure and context loss show a readable fallback; automatic context restoration is not promised.

## Technical architecture
- Semantic HTML owns content, navigation, controls, and state announcements.
- Three.js owns only the decorative scene.
- GSAP + ScrollTrigger map native scroll to one clamped normalized progress value.
- Renderer lifecycle is explicit: observer/listener teardown, animation stop, GPU resource disposal.
- No paid APIs, remote databases, or accounts. CDN modules are the only network dependency in this learning prototype.

## Acceptance gates
- Chromium smoke at 1440×900 and 390×844.
- Native keyboard control and `aria-pressed` state for all material choices.
- Reduced-motion, WebGL-disabled, and injected context-loss checks.
- axe-core scan for WCAG A/AA tags (not a WCAG conformance claim).
- Screenshot review of hero, each chapter, and mobile layout.
- Performance data recorded as lab diagnostics only; hardware GPU and physical mobile testing remain separate gates.
