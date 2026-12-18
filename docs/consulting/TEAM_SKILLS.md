# Team Skill Pack — Food Safety Consulting Office
Version 2.0 | Reviewed: 18 Dec 2026

This pack is the shared working standard for the virtual team roles: HR, executive secretary, operations director, product/UX designer, frontend developer, Excel/reporting specialist, food-safety experts, internal audit lead and independent validation/review.

## Highest-starred GitHub references reviewed

Observed public star counts from GitHub repository metadata on 18 Dec 2026. Counts change over time and are not proof of quality; they are used as a discovery signal. Apply principles and compatible code only; do not copy entire projects or misrepresent their capabilities.

| Rank by observed stars | Repository | Stars | Focus | Team use |
|---:|---|---:|---|---|
| 1 | https://github.com/anthropics/skills | 209,160 | Agent Skills collection | Skill authoring, role workflows, clear task routing and reusable instructions |
| 2 | https://github.com/nextlevelbuilder/ui-ux-pro-max-skill | 165,071 | UI/UX design intelligence | Design direction, dashboard patterns, Arabic RTL, responsive behavior, accessibility and UX review |
| 3 | https://github.com/shadcn-ui/ui | 130,917 | Accessible composable UI patterns | Component hierarchy, forms, tables, dialogs, consistent states and design systems |
| 4 | https://github.com/tailwindlabs/tailwindcss | 99,218 | Utility-first CSS framework | Responsive layout principles, spacing scales, consistent visual tokens |
| 5 | https://github.com/vercel-labs/agent-skills | 36,062 | Agent skill collection | Frontend quality practices, role-specific skill organization and task workflows |

Additional visual reference: https://github.com/lucide-icons/lucide — consistent icon family. Use only local inline SVG/CSS or bundled assets in production; never load remote icon fonts.

The UI/UX Pro Max skill documents 80 searchable styles (51 active), 194 product palettes, 74 font pairings, 141 UX guidelines, 105 icon sets, 20 animation presets, 25 chart types and 23 stack profiles. Its priority order puts accessibility and touch interaction first, then performance, style consistency, responsive layout, typography/color, animation, forms, navigation and data visualization. For this application, follow the relevant principles, not every optional visual effect.

## Project constraints — non-negotiable

- Static, offline-first web application. Do not introduce paid APIs, subscriptions, analytics, trackers, account requirements, cloud sync, or mandatory build tooling.
- Do not add runtime dependencies on Google Fonts, remote CSS, remote JS or icon CDNs. Use system fonts and local assets so the app remains usable offline.
- Arabic RTL is the primary interface. Verify mixed Arabic/English standard names, clause IDs, dates, numerals and long text.
- Do not claim background agents or autonomous employees. The roles below are review responsibilities, not independent processes running in the background.
- Do not expose confidential customer or factory information in public GitHub commits.

## Role-specific skill assignments

### HR — team capability and workload
- Maintain a role matrix, competency requirements and reviewer independence.
- Assign work by demonstrated subject expertise; flag workload conflicts and missing skills.
- Do not invent staff members, credentials or qualifications.

### Executive secretary — records and coordination
- Maintain decision log, document register, meeting minutes, action owners and due dates.
- Track approvals and overdue actions; never mark a draft as approved without recorded approval.

### Operations director — delivery and risk
- Break delivery into sequenced milestones, define acceptance criteria and block releases with critical defects.
- Prioritize correct workflow and data integrity over decorative features.
- Escalate conflicts between deadlines, offline constraints and quality.

### Product / UX designer — design lead
- Start from user tasks: create review, select sector and reference, select modules, assess evidence, raise NC, manage CAPA, open controlled templates, report/export.
- Apply progressive disclosure: one clear next step, no crowded screens or decorative KPI clutter.
- Mobile-first layouts; no horizontal overflow; 44×44px minimum touch targets; readable body text.
- RTL must be intentional, including navigation, forms, tables, icons, status placement and mixed-direction clause identifiers.
- Use consistent hierarchy, whitespace, semantic color and a restrained palette. Avoid random gradients, emoji-as-icons, ornamental cards and placeholder-only labels.
- Provide meaningful empty, success, error, disabled, loading and destructive states.

### Frontend developer — implementation
- Use semantic HTML, explicit labels, keyboard operation, visible focus and accessible live feedback.
- Use design tokens for color, spacing, typography, borders, radius and elevation; avoid one-off values.
- Separate data logic from rendering. Escape user-entered content; do not inject untrusted HTML.
- Test local storage errors/quota, backup/restore, print, service-worker updates, offline cold start and stale cache.
- Do not state that a control works until its action has been implemented and tested.

### Excel and reporting specialist
- Use stable IDs, explicit headers, ISO dates (YYYY-MM-DD), controlled status values and UTF-8 Arabic.
- Keep tabular exports flat and analysis-friendly; avoid merged cells in data tables.
- Reconcile report totals with source records; show score numerator, denominator and assessment coverage.
- Do not present an internal checklist score as an FSSC certification pass/fail threshold.

### Food safety subject-matter experts
- Cite exact standard edition, part, clause/table and source date for every requirement.
- Never invent clause wording, FSSC grading, critical limits, monitoring frequency, legal rules or certification deadlines.
- Separate internal target dates from certification-body correction/submission timelines.
- Link every nonconformity to objective evidence, containment, correction, root cause, corrective action, owner, due date, implementation evidence and effectiveness verification.
- Generic templates remain drafts until adapted to the actual site, process, hazard analysis, sector category, legal requirements and customer requirements.

### Internal audit lead
- Ensure audit criteria, scope, evidence, sampling and auditor competence are clear.
- The auditor determines Minor/Major/Critical using the applicable licensed scheme rules; software must not automatically assign a grade.
- Do not close a case solely because a correction was entered; require effectiveness evidence.

### Independent validation / quality reviewer
- Review each release independently against acceptance criteria and regression tests.
- Verify scoring math, exclusions, applicability, evidence persistence, report totals, CAPA workflow and data restoration.
- Log defects with severity, reproduction steps, expected/actual result, owner and retest evidence.

## Design system v2 — visual and interaction contract

- Palette: deep blue-green navigation, restrained teal primary actions, warm neutral page background, white content surfaces, slate text.
- Semantic statuses: green success, amber warning, red nonconformity, blue information. Never use color alone; always show a text label.
- Typography: system font stack only; clear Arabic hierarchy; body text should remain comfortably readable on mobile.
- Spacing: 4px base rhythm; consistent 8/12/16/20/24/32px increments.
- Components: navigation, cards, fields, select controls, status tags, score panel, audit question, NC record and document tile must share consistent states.
- Motion: subtle, short and nonessential; respect prefers-reduced-motion.
- Accessibility: WCAG AA target (4.5:1 normal text, 3:1 large text and meaningful UI components), keyboard navigation, visible focus, labels and error messages.

## Release acceptance checklist

- [ ] Tested at 360, 390, 768, 1024 and desktop widths.
- [ ] No horizontal page overflow at mobile sizes.
- [ ] RTL and mixed-direction clause identifiers render correctly.
- [ ] Main task and primary action are obvious.
- [ ] Every interactive control has a real action and clear feedback.
- [ ] Keyboard-only navigation and visible focus work.
- [ ] Form labels, validation and error messages are accessible.
- [ ] Empty, success, warning, error and destructive states are present.
- [ ] Score formula, denominator, applicability and coverage are explained.
- [ ] No automatic FSSC grade assignment or certification pass/fail claim.
- [ ] Print, export, import, offline reload and backup recovery are verified.
- [ ] No external network dependency or paid service was introduced.
