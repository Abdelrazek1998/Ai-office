# Team Skill Pack — Food Safety Consulting Office

Version: 1.0 | Purpose: shared design, frontend, usability, accessibility and quality rules for this offline-first Arabic application.

## Source repositories reviewed

| Resource | Stars observed 18 Dec 2026 | License / use | What the team should learn |
|---|---:|---|---|
| https://github.com/shadcn-ui/ui | 130,917 | MIT | Design-system foundations, composable UI, accessible components, realistic states, consistent page composition |
| https://github.com/tailwindlabs/tailwindcss | 99,218 | MIT | Consistent spacing, responsive layout, utility-first styling concepts |
| https://github.com/saadeghi/daisyui | 43,214 | MIT | Reusable component patterns, semantic themes and stateful components |
| https://github.com/tabler/tabler-icons | 23,061 | MIT | Consistent, legible iconography |
| https://github.com/lucide-icons/lucide | 26,590 | ISC / verify per release | Coherent icon family and visual rhythm |
| https://github.com/openai/plugins/tree/main/plugins/build-web-apps/skills/shadcn-best-practices | OpenAI skill | Open source repository | Component composition, forms, semantic tokens, accessible controls, avoid reinventing primitives |

Star counts are a snapshot from the review date, not a quality guarantee. We are adopting design principles and reusable patterns; this static vanilla-JS app does not become a React/shadcn project simply by borrowing the guidance. Do not add npm, build steps, external runtime libraries, paid APIs, analytics, or network dependencies.

## Mandatory role instructions

### 1. Product / UX designer
- Design around actual tasks: create assessment, select standard and industry, select audit sections, inspect evidence, manage NC/CAPA, open a controlled document, print/export.
- Use progressive disclosure: show the next required decision, not every control at once.
- Keep Arabic RTL as the primary layout; test Arabic labels, mixed Arabic/English clause codes, dates, numbers and long names.
- Mobile-first: touch targets at least 44px, readable text, no horizontal page overflow, forms one column on narrow screens.
- Use meaningful empty, loading, error, success, disabled and destructive states.
- Avoid decorative gradients, excessive cards, random icons, emoji, and ornamental dashboards that compete with work.
- Use real food-safety terminology and examples; no lorem ipsum.

### 2. Design-system lead
- Define semantic color roles: page, surface, primary, secondary, muted, border, success, warning, destructive and focus.
- Maintain a spacing scale, type scale, radius scale and elevation scale.
- Every component must have a consistent default, hover, focus-visible, active, disabled and error state where relevant.
- Keep contrast at WCAG AA targets (4.5:1 normal text; 3:1 large text and meaningful UI boundaries).
- Prefer composed, reusable patterns over one-off markup. Do not copy a visual component without its interaction and accessibility behavior.

### 3. Frontend engineer
- Preserve the offline-first constraint. No CDN fonts, remote icon fonts, remote JS, external API or build tool in production.
- Use semantic HTML, labels connected to controls, keyboard navigation, visible focus and accessible status announcements.
- Keep business logic separate from rendering; avoid unsafe HTML interpolation for user-entered data.
- Test LocalStorage failure/quota, backup/restore, print, service-worker update and stale-cache recovery.
- Never claim data sync, AI judgments or background agents unless actually implemented and verified.

### 4. Accessibility and QA reviewer
- Test at 360px, 390px, 768px, 1024px and desktop widths.
- Test keyboard-only, zoom to 200%, screen-reader labels, color contrast and RTL.
- Verify every button performs its stated action; no decorative/inert controls.
- Validate form errors, destructive confirmations, empty states, long Arabic strings, missing data and offline mode.
- Regression-test scoring, applicability, unassessed items, NC grade selection, due dates and report exports.

### 5. Food safety subject-matter reviewers
- Never invent clause text, FSSC grading, certification timelines, critical limits, monitoring frequencies or legal requirements.
- Record exact source, edition, part, clause/table and source date for each rule.
- Separate internal audit due dates from certification-body timelines.
- The auditor decides Minor/Major/Critical using the licensed applicable scheme requirements and objective evidence. The software must not automatically grade an NC.
- Link every NC to containment, correction, root cause, corrective action, owner, due date, evidence and effectiveness verification.
- Clearly mark generic checklists and document templates as drafts until reviewed against the facility, sector, hazards, legal/customer requirements and licensed standards.

### 6. Excel and reporting specialist
- Design exports with stable IDs, explicit column headers, ISO dates (YYYY-MM-DD), controlled status values and no merged cells in data tables.
- Preserve Arabic text and UTF-8; make print layouts readable in A4.
- Ensure report totals reconcile with the underlying checklist records; show score denominator and assessment coverage.
- Do not imply that a score is a certification pass/fail threshold.

## Design acceptance checklist

- [ ] Arabic RTL and mixed-language identifiers render correctly.
- [ ] No horizontal overflow on a 360px viewport.
- [ ] Main task is obvious within the first screen.
- [ ] Navigation labels are understandable without icons.
- [ ] Forms show labels, hints, validation and keyboard focus.
- [ ] Tables/cards distinguish status by text as well as color.
- [ ] Empty/error/success states are present.
- [ ] Print and JSON backup/restore still work.
- [ ] Offline operation does not depend on third-party network resources.
- [ ] No new paid service, API key, account or subscription is introduced.

## Design references

- shadcn design-system page: https://github.com/shadcn-ui/ui/blob/main/skills/shadcn/design-system-page.md
- OpenAI shadcn best practices: https://github.com/openai/plugins/tree/main/plugins/build-web-apps/skills/shadcn-best-practices
- Tailwind CSS: https://github.com/tailwindlabs/tailwindcss
- daisyUI: https://github.com/saadeghi/daisyui
- Tabler icons: https://github.com/tabler/tabler-icons
