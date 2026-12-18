# Consulting App — Full UI Reset & Rebuild

Status: approved scope; implementation branch `rebuild/consulting-app-from-zero`
Date: 2026-12-19

## Decision

Replace the consulting application's visual design and interface implementation completely. Do not preserve the old visual language, page composition, decorative art, card treatments, typography choices, or navigation styling merely for continuity.

The rebuild is a new interface over a deliberately audited set of reusable business capabilities. It is not a cosmetic reskin.

## Preserve only after technical review

- Audit and inspection domain logic, including scope selection and applicability filtering.
- Requirement/question datasets and their provenance metadata, retaining verification status and caveats.
- Evidence capture and audit result persistence.
- Nonconformity and CAPA data model, stage gates, evidence requirements and history.
- Document authoring data and document content structures.
- Local persistence, backup/restore compatibility, offline behavior and service-worker safety.
- Existing automated tests and useful validation scripts.
- AI Office governance, roles, knowledge/memory, handoff protocols, skill library and zero-cost policy.

Any reused module must be reviewed for correctness, coupling to old DOM, security, accessibility and testability. Preserve compatible data formats where safe; provide explicit migration and backup compatibility when a schema change is unavoidable.

## Replace completely

- `docs/consulting/index.html` page composition and markup.
- `docs/consulting/app.css` visual system and all legacy styling.
- `docs/consulting/design-system/` visual tokens and design specifications.
- Old decorative factory illustration, floating chips, ornamental avatars and non-operational visual elements.
- Old page/navigation layout and interaction patterns.
- Old design decision artifacts that prescribe the rejected visual direction. Historical critique and test evidence may be retained as evidence, not as a design template.

Design skill references are retained as training material, subject to license/source review. They are not part of the old product design and must not be deleted.

## New design direction

- Arabic-first, RTL, responsive and fully dark interface.
- Premium, restrained, technical visual language appropriate for professional food-safety audits.
- Strong hierarchy, readable Arabic typography, disciplined spacing and clear evidence/reference presentation.
- No decorative dashboards, fake metrics, generic gradients, glassmorphism, stock imagery, unnecessary 3D, or decorative avatars.
- Charts only when they communicate real, correctly denominated data.
- Touch-first controls and usable layouts at 320, 360, 390, 768, 1024 px and desktop.
- Keyboard-visible focus, semantic controls, reduced-motion support and accessible validation.
- No remote fonts, images, CDNs, paid APIs or dependencies that violate ZERO_COST_POLICY.md.

## Product workflow requirements

1. Establishment and audit scope setup with dependent filters: industry/category → products → processes/lines → applicable references/checklists.
2. Inspection execution with evidence capture, clear finding states, and exact standard/version/clause traceability only when independently verified.
3. Related/subordinate requirements surfaced without inventing clause mappings.
4. NC/CAPA lifecycle with containment, root cause, action owner, due date, implementation evidence, effectiveness criteria and independent verification before closure.
5. Document library as an actual authoring/revision/preview/print/export workflow, with draft status clearly distinguished from approved controlled documents.
6. Reports that distinguish assessed conformity from certification or overall compliance claims.
7. Local save state, backup/restore preview and explicit local-only/offline status until a secure backend is genuinely implemented.

## Quality gates

- No unreviewed reuse of old DOM-coupled code.
- No unsupported or fabricated standard clause references.
- No silent data loss; backup/restore and legacy data compatibility tests required.
- Automated tests for filters, audit lifecycle, evidence, CAPA gates, document editing and offline persistence.
- Real browser rendering and interaction tests at the viewport widths above.
- Keyboard and touch testing, console/network review, contrast checks and screenshot review.
- Independent review by implementation and validation roles; authors do not approve their own work.
- Do not claim deployment, browser QA or feature completion without recorded evidence.

## Safety of repository changes

- Work only on the rebuild branch until review.
- Do not force-push, rewrite Git history, delete branches or close/merge existing PRs as part of this reset.
- Keep employee roster, knowledge/memory, operating policies, zero-cost policy, useful technical reference data and test assets.
- Never copy private/source-only FSSC project files into the public application.
