# AI Office — design system master

## Product sentence
A food-safety / quality auditor uses this workspace to prepare an internal assessment, record objective evidence against the right requirement, and drive findings through corrective action; the first thing they should notice is the current work and the next useful action.

## Attention order
1. Current assessment and its next action.
2. Evidence coverage, open findings, and document readiness.
3. Specialist role guidance and process-area reference.

## Visual direction
- Product-specific operational language: production, hygiene, traceability, evidence, CCP/OPRP, CAPA.
- Material: clean stainless / paper-neutral surfaces with deep process-green structure and restrained amber risk markers.
- One accent role: process green for primary actions; amber only for caution/risk; red only for actual adverse status.
- No generic gradient-card dashboard, stock office photography, decorative glassmorphism, or emoji icons.
- The factory graphic is an explicitly illustrative teaching diagram, not a representation of the user's actual plant.

## Typography
- Arabic-first system font stack with Tahoma fallback; no remote fonts because the product must work offline.
- Roles: display, title, body, label, data. Use tabular numerals for scores and dates.
- Prose remains readable at 15–16px minimum; compact metadata may be smaller but must remain legible.

## Layout and density
- Desktop: persistent navigation + dense content canvas.
- Mobile: single-column priority order, touch targets >=44px, no horizontal page overflow.
- Use cards only for selectable/repeated entities or floating surfaces. Use whitespace and dividers for grouping related content.
- Forms always have visible labels; helper text and errors remain next to their field.

## Motion
- Motion explains state changes or spatial relationships only.
- Respect prefers-reduced-motion. Avoid continuous movement that distracts from audit work.
- Interactive factory annotations reveal concrete, clearly labelled example notes.

## Trust and domain controls
- Never invent clause numbers, legal limits, CCP critical limits, monitoring frequencies, or applicability.
- Clearly distinguish illustrative training content from verified scheme/standard mappings.
- The product is an internal assessment aid, not a certification decision.
- Local-only data must be described as local-only; no cloud sync or background agents are implied.

## Implementation
- Vanilla HTML, CSS, and JavaScript; preserve the existing localStorage data model.
- No paid API, external CDN, remote fonts, analytics, or runtime framework.
- Use semantic HTML, keyboard-operable controls, visible focus, sufficient contrast, and meaningful empty/error states.
