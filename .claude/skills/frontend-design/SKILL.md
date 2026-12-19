---
name: frontend-design
description: Design and implement distinctive, production-quality interfaces for the existing Food Safety Atlas application without generic dashboard styling.
---

# Frontend Design — Food Safety Atlas

Use with ctrl-ux. Design the real application, not a mockup.

## Direction
Create a calm, precise technical workspace for food-safety professionals: high information clarity, confident typography, restrained color, clear evidence hierarchy and fast task completion. The product should feel like a specialist inspection instrument, not a marketing landing page or generic SaaS template.

## Before coding
1. Read the existing design tokens and all affected HTML/CSS/JS.
2. Identify the user's job, primary action, data density and error cost.
3. Draw a compact screen hierarchy and list all interaction states.
4. Select one visual concept and explain why it fits this workflow.
5. Preserve RTL, existing data and application behavior.

## Visual quality rules
- Do not use a generic hero + four stat cards as the default composition.
- Do not use decorative factory illustrations, fake data, meaningless gauges, gradients or arbitrary glassmorphism.
- Use real data only; every metric has a definition, numerator/denominator and freshness state.
- Establish hierarchy with typography, alignment, whitespace, grouping and meaningful dividers—not excessive cards.
- Use semantic colors only for status, focus and action; status must also have text/icon.
- Use a deliberate Arabic-capable system font stack; do not add external fonts or CDNs.
- Keep text measure readable; prevent long labels and mixed Arabic/Latin identifiers from breaking layout.
- Touch targets should be comfortably usable (target 44px); focus must be obvious.
- Motion must communicate state change, respect prefers-reduced-motion and never block work.
- Empty states explain what is missing and provide the next useful action.
- Error states explain the cause and recovery; preserve entered data.
- Avoid visual-only controls and hover-only affordances.

## Implementation rules
- Keep current vanilla stack and design tokens; no new runtime dependency without documented need.
- Avoid CSS overrides piled on top of old styles; remove obsolete rules when safe.
- Keep selectors and IDs synchronized with JavaScript.
- Do not replace working workflows merely to achieve visual novelty.
- Update service-worker cache key for shell changes.
- Keep local-only and offline claims accurate.

## Review
Inspect screenshots at mobile and desktop widths. Compare against the brief, not personal taste alone. Reject the result if the new UI could be mistaken for the old one with only a palette change, or if a visual flourish slows an audit task.
