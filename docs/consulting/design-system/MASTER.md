# FIELDNOTES — Visual Design Master

## Product concept
A field journal for food-safety professionals: part technical dossier, part operational command desk. It should feel authored by an editorial designer with manufacturing knowledge, not like a generic SaaS dashboard.

## Art direction
- Name: FIELDNOTES / Food Safety Consulting Office.
- Material language: warm mineral paper, graphite ink, deep forest green, copper annotation.
- Composition: editorial asymmetry, large Arabic headlines, disciplined grids, technical labels, numbered sections and deliberate negative space.
- Dark graphite masthead and navigation; warm stone work surface; paper-like content panels; copper for navigation and annotation; green reserved for action and positive process states.
- No generic gradient cards, glowing dashboards, glassmorphism, random decorative charts, emoji icons or stock photos.
- Existing inline SVG factory illustration is retained as an explicitly illustrative process diagram, not a depiction of the user's actual plant.
- Do not introduce remote fonts, images, CDNs, APIs or paid dependencies.

## Typography
- Arabic-first system typography with Tahoma fallback.
- Distinguish editorial display headings, operational section headings, labels, evidence text and tabular metrics.
- Use large numerals only for actual operational metrics; never fabricate values.
- Keep body copy readable and compact metadata subordinate.

## Layout
- Desktop: dark masthead, narrow persistent navigation, broad editorial work canvas.
- Mobile: compact six-item navigation grid; three-column fallback on narrow screens; single-column forms; no horizontal page overflow.
- Use panels only to express real grouping. Prefer separators, labels and whitespace over nested cards.
- Keep the next useful action obvious on every page.

## Interaction
- Controls have visible focus, hover, selected, disabled and invalid states.
- Motion is restrained and honors prefers-reduced-motion.
- All forms and operational workflows remain functional and offline-first.
- Visualizations derive from local records or are clearly labelled as illustrative.

## Non-negotiable constraints
- Preserve current localStorage schema, backup/restore, document editing, CAPA gates, audit evidence and service-worker behavior.
- Never infer standard clause references without verified, licensed sources.
- The UI is not a certification body or an authenticated approval system.
