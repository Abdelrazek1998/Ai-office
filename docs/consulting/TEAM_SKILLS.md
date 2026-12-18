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


## Frontend engineering skill pack — developer assignment

Reviewed 18 Dec 2026. Star counts below are observed from public GitHub ranking/search sources and are approximate snapshots, not quality guarantees. The project is currently a static vanilla-JavaScript application; therefore, learn from these repositories without migrating the app to a framework or adding a mandatory build pipeline.

| Repository | Observed stars (approx.) | Why it is relevant | Required practice in this project |
|---|---:|---|---|
| https://github.com/microsoft/playwright | 102,593 | Cross-browser end-to-end testing | Build repeatable user-flow tests for audit creation, checklist answers, NC/CAPA, templates, exports and reload persistence. Keep Playwright as an optional development/test tool; never ship it to users. |
| https://github.com/prettier/prettier | 52,811 | Consistent formatting | Format JS, CSS and HTML consistently before review; formatting must not change behavior. |
| https://github.com/eslint/eslint | 27,708 | Static analysis and bug prevention | Run lint checks for undefined variables, unsafe patterns, unreachable code and accidental globals. Configure for the existing browser/vanilla JS codebase. |
| https://github.com/vitest-dev/vitest | 17,614 | Fast unit testing | Use only if a test runner is introduced; isolate scoring, applicability, validation, backup/restore and date calculations into testable pure functions. Do not add Vite just to run the app. |
| https://github.com/GoogleChrome/lighthouse | 31,400 | Performance and accessibility auditing | Audit mobile performance, accessibility and best practices on the deployed static site; fix measured issues rather than optimizing by guesswork. |
| https://github.com/GoogleChrome/puppeteer | 95,600 | Browser automation | Alternative to Playwright, not an additional required dependency. Prefer Playwright for this project to avoid duplicate tooling. |
| https://github.com/cure53/DOMPurify | 17,450 | HTML sanitization | If rich HTML rendering is unavoidable, sanitize untrusted content. Prefer textContent and DOM node creation; do not inject user input through innerHTML. |

### Developer's non-negotiable implementation rules

1. **Preserve the current architecture:** semantic HTML + CSS + vanilla JavaScript; no React/Next/Vite migration, server, paid API, analytics, or mandatory npm install for end users.
2. **Fix usability at the workflow level:** each screen must answer (a) where am I, (b) what can I do here, (c) what is the next action, and (d) what happened after I acted. Avoid dead buttons, placeholder actions and controls that only look functional.
3. **Audit workflow:** selecting a sector/reference and modules must update the actual checklist; answer states and evidence must persist; completion must distinguish assessed, not assessed and not applicable; score denominator and coverage must be explicit.
4. **NC/CAPA workflow:** create an NC from a failed finding without retyping; preserve evidence and traceability; support containment, correction, root cause, corrective action, owner, due date, implementation evidence and effectiveness verification; do not auto-grade scheme severity.
5. **Document workflow:** templates must open as usable editable forms, validate required fields, save locally, reopen accurately, print cleanly and export/import without silent data loss.
6. **Data integrity:** stable record IDs; schema versioning; defensive localStorage parsing; migration strategy; visible save/error feedback; backup before destructive import; validate imported JSON and never overwrite current data without confirmation.
7. **Security:** treat every user-entered field and imported file as untrusted; use textContent, safe DOM APIs and allowlists; avoid eval, Function, unsafe inline handlers and unsanitized HTML.
8. **RTL and mobile:** Arabic-first labels, dir-aware layout, correct mixed Arabic/English identifiers, no horizontal overflow at 360px, touch targets at least 44px, keyboard support, focus visibility and accessible labels.
9. **Performance/offline:** no runtime network calls; local assets only; cache versioning and clear update behavior; test first visit online, subsequent cold offline launch, stale cache recovery and storage quota failures.
10. **Regression discipline:** before each change record the defect and reproduction steps; after the change test the exact flow plus adjacent flows; report what was tested and what remains unverified. Never claim a feature works from code inspection alone.

### Minimum release test scenarios

- Create an audit, close/reopen the page and confirm scope, selected modules, answers and evidence remain intact.
- Mark a finding nonconforming and create an NC; verify source finding, evidence and status linkage.
- Complete a CAPA through effectiveness review; confirm it cannot be closed merely by entering a correction.
- Test N/A and unanswered questions; verify the denominator, score and coverage are correct and transparent.
- Create/edit/save/reopen/print a record; export and re-import a backup in a test dataset and compare record counts and IDs.
- Test invalid/corrupted backup, unavailable localStorage, quota error and stale service-worker cache; show recoverable error messages.
- Navigate every primary workflow using keyboard only; inspect Arabic RTL at 360px and 390px.
- Run automated browser tests and Lighthouse/axe accessibility checks as development checks; manually review every reported issue. Automated passes do not establish full WCAG conformance.

### Implementation decision

Adopt the engineering practices, not the frameworks. Playwright + ESLint + Prettier are the preferred optional developer toolchain; Lighthouse and axe-based checks are release audits. Vitest is optional only if pure business logic is extracted. None of these tools may become a runtime dependency or a paid service for the user.


# Whole-team capability and responsibility matrix
Reviewed 18 Dec 2026. This matrix assigns each virtual role a defined scope, required skill set, deliverables, handoffs and acceptance checks. Roles are coordinated by the assistant in this conversation; they are not independent employees or background agents. Star counts are live-ish GitHub metadata snapshots retrieved on the review date and will change.

## Selected engineering and specialist references (verified repository metadata)

| Repository | Stars on 18 Dec 2026 | Assigned role(s) | Practical use |
|---|---:|---|---|
| https://github.com/anthropics/skills | 209,161 | All role leads | Structured skill instructions, role boundaries, task decomposition and reusable checklists |
| https://github.com/nextlevelbuilder/ui-ux-pro-max-skill | 165,073 | UX / design | User journey design, responsive RTL, visual hierarchy, accessibility and usability review |
| https://github.com/shadcn-ui/ui | 130,917 | UX + frontend | Accessible component patterns and consistent form/table/dialog behavior; adapt patterns, do not migrate stack |
| https://github.com/tailwindlabs/tailwindcss | 99,218 | Frontend + UX | Responsive layout and design-token discipline; no requirement to add Tailwind to this vanilla app |
| https://github.com/microsoft/playwright | 102,791 | Frontend + independent validation | Browser-based regression tests across mobile and desktop |
| https://github.com/SheetJS/sheetjs | 36,337 | Excel/reporting | Spreadsheet import/export concepts, workbook parsing, tabular data validation |
| https://github.com/GoogleChrome/lighthouse | 31,390 | UX + validation | Performance, accessibility and best-practice audits |
| https://github.com/prettier/prettier | 52,817 | Frontend | Consistent formatting and readable diffs |
| https://github.com/squidfunk/mkdocs-material | 27,684 | Executive secretary + documentation owner | Information architecture, document navigation and maintainable knowledge-base structure |
| https://github.com/eslint/eslint | 27,707 | Frontend + validation | Static analysis and prevention of common JavaScript defects |
| https://github.com/exceljs/exceljs | 15,537 | Excel/reporting | Workbook structure, formatting and spreadsheet generation patterns |
| https://github.com/vitest-dev/vitest | 17,630 | Frontend + validation | Optional unit tests for pure business logic; do not introduce Vite as a runtime/build requirement |

These references are skill sources, not an instruction to install every project. Check license, maintenance, bundle size, offline behavior and compatibility before copying or bundling any code. Keep the end-user application free of paid services and external runtime dependencies.

## Role charters: ownership, output and handoff

### 1. HR / capability coordinator
**Owns:** role clarity, competency matrix, workload balance, reviewer independence and training gaps.
**Skills:** structured role/task definitions from Agent Skills; competency mapping; RACI; evidence-based performance review; risk-based prioritization.
**Must deliver:** role matrix; required competencies by role; assignment/owner/deadline register; skills-gap list; conflict-of-interest flags.
**Must not:** invent staff, certificates, qualifications or completed work. Do not score people on unsupported assumptions.
**Handoff:** sends work packages with objective acceptance criteria to Operations; confirms independent review is assigned for high-risk changes.

### 2. Executive secretary / project control
**Owns:** decision log, document register, version history, action tracker, meeting notes and follow-up.
**Skills:** documentation information architecture inspired by MkDocs Material; concise technical writing; traceable records; version control; action tracking.
**Must deliver:** dated decision register; action log with owner/status/due date; controlled document index; change log; release note.
**Must not:** mark a draft approved, invent a meeting, or close an action without evidence.
**Handoff:** gives Operations the overdue/blocked action summary and provides the reviewer with the exact version and change history.

### 3. Operations director / delivery manager
**Owns:** project sequencing, dependencies, risk register, scope control, release gates and resource priorities.
**Skills:** work breakdown, Kanban flow, risk-based planning, bottleneck analysis, acceptance criteria and change control.
**Must deliver:** prioritized backlog; milestone plan; dependency/blocker list; risk/decision log; release go/no-go recommendation.
**Must not:** declare a feature complete based only on code presence or visual appearance.
**Handoff:** allocates bounded tasks to UX, frontend, domain experts and reporting; blocks release for critical data-integrity or safety-content defects.

### 4. Product designer / UX lead
**Owns:** user journeys, information architecture, Arabic RTL, visual system, interaction patterns and usability.
**Skills:** UI UX Pro Max, shadcn accessible patterns, responsive design, WCAG principles, user-task analysis and progressive disclosure.
**Must deliver:** screen/task flow; mobile-first layout; component/state inventory; design tokens; usability defect list with severity.
**Must test:** 360/390px mobile widths, keyboard flow, focus, form labels, empty/error/success states, mixed Arabic-English text and no horizontal overflow.
**Must not:** add decorative dashboards that obscure the next action or design controls with no implemented behavior.
**Handoff:** annotated component/state requirements to Frontend; usability acceptance checklist to Validation.

### 5. Frontend developer
**Owns:** semantic HTML, CSS, vanilla JavaScript, local data model, navigation, form behavior, offline behavior and implementation.
**Skills:** Playwright, ESLint, Prettier, Lighthouse, secure DOM handling, browser storage, progressive enhancement and accessible UI implementation.
**Must deliver:** working screens and controls; stable local data model; backup/restore; print/export; regression tests; concise technical change log.
**Must test:** every primary user flow; storage persistence; malformed import; localStorage failure/quota; offline reload/cache update; mobile and keyboard use.
**Must not:** silently drop data, use unsafe innerHTML for user input, introduce paid APIs, remote runtime dependencies or claim untested functionality.
**Handoff:** testable build and change notes to Independent Validation; defect fixes back through regression testing.

### 6. Excel / reporting specialist
**Owns:** data dictionary, flat exports, workbook layout, calculations, report reconciliation and import validation.
**Skills:** SheetJS and ExcelJS concepts; stable identifiers; ISO date handling; data validation; pivot-ready tables; formula checks; Arabic UTF-8.
**Must deliver:** column/data dictionary; export/import mapping; score calculation specification; reconciled audit report; NC/CAPA aging and status summaries.
**Must test:** record counts before/after export-import; duplicate IDs; missing fields; invalid dates/statuses; Arabic text; totals against source records.
**Must not:** merge cells in raw-data tables, hard-code unsupported scoring rules or present internal scores as certification pass/fail.
**Handoff:** validated report specifications to Operations and test datasets to Validation.

### 7. Food safety / quality subject-matter experts
**Owns:** technical accuracy of audit criteria, procedures, records, checklists, hazard controls and CAPA guidance.
**Skills:** HACCP, ISO 22000, FSSC 22000 scheme interpretation, PRPs, GMP/GHP, traceability, allergen management, food defense/fraud, validation and verification.
**Must deliver:** requirement-to-evidence matrix; source/edition/clause references; applicability rationale; draft procedures and records; technical review comments.
**Must test:** each requirement against the exact applicable licensed/current source and the site's actual process, product, hazards, legal and customer requirements.
**Must not:** invent clause numbers, limits, frequencies, deadlines, grading rules or claim generic templates are approved site procedures. A GitHub star count is not evidence of food-safety competence.
**Handoff:** verified criteria and technical notes to Internal Audit; source traceability to Independent Validation.

### 8. Internal audit lead
**Owns:** audit scope, criteria, sampling, evidence sufficiency, auditor impartiality and NC record quality.
**Skills:** risk-based audit planning, evidence triangulation, interview/observation/record review, audit trail and scheme-specific classification.
**Must deliver:** audit plan; scope and criteria; evidence register; findings linked to requirement and objective evidence; NC draft for auditor decision.
**Must not:** let software assign FSSC severity automatically or close an NC solely because a correction was entered.
**Handoff:** findings with objective evidence to CAPA owner; audit coverage and unresolved risks to Operations.

### 9. Independent validation / quality reviewer
**Owns:** independent release verification, requirements traceability, defect severity, regression and data integrity.
**Skills:** Playwright, Lighthouse, accessibility review, test design, boundary/negative testing, reconciliation and risk-based verification.
**Must deliver:** test plan; requirement-to-test traceability; defect register; reproducible evidence; release validation report with pass/fail/not-tested status.
**Must test:** scoring denominator and coverage; N/A/unanswered handling; audit-to-NC linkage; CAPA effectiveness gate; save/reopen; import/export; offline; mobile RTL; keyboard/accessibility.
**Must not:** validate their own unreviewed work as independent; infer pass from code inspection; hide failed or untested checks.
**Handoff:** explicit release recommendation to Operations. Critical unresolved defects block release.

## Workflow ownership and decision rights

| Work item | Responsible | Accountable | Independent check |
|---|---|---|---|
| Requirement and source verification | Food safety experts | Food safety lead role | Independent reviewer |
| Audit design and finding quality | Internal audit lead | Audit lead role | Food safety expert / reviewer |
| UX flow and design system | UX designer | UX lead role | Mobile usability validation |
| Implementation and data persistence | Frontend developer | Operations director | Independent validation |
| Excel exports and score reconciliation | Excel/reporting specialist | Reporting lead role | Independent validation |
| Controlled document/version log | Executive secretary | Operations director | Independent reviewer |
| Team capacity and role assignment | HR coordinator | Operations director | Periodic role review |
| Release decision | Operations director | Operations director | Independent validation recommendation |

## Work sequence for every release

1. Secretary records the request, current version and intended outcome.
2. Operations breaks it into tasks, priorities, owners, dependencies and acceptance criteria.
3. HR checks capability, workload and independence; assigns the appropriate role.
4. Domain expert verifies food-safety requirements and source edition before implementation.
5. UX defines the user flow and states; frontend implements the smallest compatible change.
6. Reporting specialist verifies data fields, calculations and export compatibility where applicable.
7. Independent validation executes the test plan and records pass/fail/not-tested with evidence.
8. Operations accepts, rejects or returns the release for correction; secretary records the decision and version.
9. HR updates the competency gap list from actual defects and review findings.

## Operating discipline

- Work is performed within the available tools and current conversation; no role runs autonomously in the background.
- Never claim a meeting, test, approval, deployment or review occurred unless a tool/result or explicit user confirmation verifies it.
- No paid APIs, subscriptions, hosted databases, analytics, mandatory accounts or user-account permissions without explicit consent.
- Prioritize food-safety correctness, data integrity and task completion over number of features or visual polish.


## Role-specific skill and open-source tool library

The detailed role-by-role capability, GitHub reference, practical tool, deliverable and verification catalog is maintained in [`ROLE_SKILLS_CATALOG.md`](./ROLE_SKILLS_CATALOG.md). Each role has its own mission, required competencies, GitHub learning/tool references, practical operating tools, outputs and quality gates. The catalog distinguishes learning references from optional developer tools and separately installed applications; it does not imply that repositories have been installed or that a role's competence has been practically verified. A capability remains **documented, not practically verified** until a task and evidence are recorded.
