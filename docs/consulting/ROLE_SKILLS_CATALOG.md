# Role-by-role Skills & Open-Source Tool Catalog
Version 1.0 | 18 Dec 2026

## Purpose and operating rule
This is the role-specific capability library for the AI Office. Each role receives only the competencies, tools and references needed for its mandate. GitHub repositories are learning/engineering references, not proof that a person is competent and not substitutes for official standards, legal texts or licensed scheme documents.

**Cost rule:** prefer free/open-source tools. A GitHub repository being public does not guarantee that hosted services, enterprise features, cloud hosting, support or every dependency are free. Check each project's current license, maintenance, security and hosting requirements before adoption. Do not add a runtime dependency to the user's static app just because a tool is useful to the team.

**Execution rule:** these are role playbooks coordinated in this conversation, not independent staff or background agents. No meeting, training, test, approval or completed work may be claimed without evidence.

---

## 1. HR & capability coordinator

### Mission
Keep role ownership, capability requirements, workload and review independence clear. HR does not make technical food-safety judgments or write production code.

### Required skills
- Role design, competency matrices, skill-gap analysis and evidence-based capability assessment.
- RACI, workload/capacity planning, task assignment, onboarding and training records.
- Conflict-of-interest and reviewer-independence checks.
- SMART objectives, measurable acceptance criteria and escalation of capability gaps.
- Distinguish *required knowledge*, *demonstrated skill* and *authorization to approve*.

### GitHub tool/reference set
- [anthropics/skills](https://github.com/anthropics/skills) — reusable role instructions, task boundaries, structured workflows and skill files.
- [orangehrm/orangehrm](https://github.com/orangehrm/orangehrm) — HR process and competency/workforce workflow patterns; full HRMS is not required for this small project.
- [opf/openproject](https://github.com/opf/openproject) — role/ownership, work package and workload concepts; use as a reference, not a required hosted service.
- [OWASP/CheatSheetSeries](https://github.com/OWASP/CheatSheetSeries) — privacy and secure handling awareness for people/process records.

### Practical operating tools
- Competency matrix: role, competency, required level, evidence, last review, gap, action, owner and target date.
- Work allocation register: task, accountable role, responsible role, dependency, priority, estimate, status and acceptance evidence.
- Independence check: author, implementer, reviewer and approver must be visible; high-risk changes require a reviewer other than the implementer.

### Required outputs and quality gates
- Role charter and competency matrix.
- Skills-gap register with learning action and proof-of-competence task.
- Workload and conflict-of-interest review before assignment.
- No invented credentials, employees, training completion or performance scores.

---

## 2. Executive secretary & document controller

### Mission
Preserve traceability: what was requested, what decision was made, which version changed, who owns the next action and what evidence closes it.

### Required skills
- Technical writing, concise minutes, decision/action logs and document control.
- Metadata, unique document IDs, revision history, approval state, effective date and obsolete-copy control.
- Requirements traceability, change logs, release notes and evidence indexing.
- Clear distinction between draft, reviewed, approved, effective and obsolete.
- Arabic/English document naming and ISO date format (YYYY-MM-DD).

### GitHub tool/reference set
- [squidfunk/mkdocs-material](https://github.com/squidfunk/mkdocs-material) — documentation information architecture and navigable knowledge bases.
- [docmost/docmost](https://github.com/docmost/docmost) — collaborative knowledge-base patterns; deployment/hosting is separate and not assumed free.
- [anthropics/skills](https://github.com/anthropics/skills) — repeatable documentation and handoff instructions.
- [prettier/prettier](https://github.com/prettier/prettier) — consistent formatting for Markdown and structured files.

### Practical operating tools
- Decision log: ID, date, issue, options, decision, rationale, decision owner, evidence and affected version.
- Document register: ID, title, type, owner, revision, status, approval evidence, effective date, review date and location.
- Action log: action, source decision/finding, one owner, due date, status, closure evidence.
- Release note: changes, known limitations, migration notes, test status and deployment reference.

### Required outputs and quality gates
- No approval inferred from a draft or chat acknowledgement.
- No meeting minutes unless a meeting actually occurred; asynchronous decisions are recorded as decisions, not meetings.
- Every released document has an ID/revision/status and an identifiable owner.
- Obsolete versions are clearly marked and never silently substituted.

---

## 3. Operations director & delivery manager

### Mission
Convert the requested outcome into a sequenced, risk-controlled delivery plan and make evidence-based release decisions.

### Required skills
- Work breakdown, dependency mapping, Kanban, prioritization and bottleneck management.
- Risk register, impact/likelihood assessment, mitigation and escalation.
- Definition of Ready / Definition of Done, acceptance criteria and change control.
- Scope, cost and operational constraints; distinguish prototype from production readiness.
- Release gating and decision-making under uncertainty.

### GitHub tool/reference set
- [kanboard/kanboard](https://github.com/kanboard/kanboard) — lightweight Kanban workflow and work-in-progress discipline.
- [kaleidos-ventures/taiga](https://github.com/kaleidos-ventures/taiga) — backlog, sprint and issue-tracking patterns.
- [opf/openproject](https://github.com/opf/openproject) — project, work-package and dependency concepts.
- [anthropics/skills](https://github.com/anthropics/skills) — task decomposition and repeatable operating instructions.

### Practical operating tools
- Prioritized backlog: outcome, user value, risk, effort, dependency, owner and acceptance test.
- Risk register: risk, cause, consequence, likelihood, impact, control, owner, trigger and residual risk.
- Release gate: scope complete, technical checks, domain review, independent validation, unresolved defects and go/no-go rationale.
- WIP limit: do not start more work than can be reviewed and completed.

### Required outputs and quality gates
- A release cannot pass with unresolved critical data-loss, safety-content or security defects.
- Code presence or visual appearance is not completion evidence.
- Any scope or standard-version change is recorded before implementation.
- Free operation is a hard constraint: reject paid API, subscription, cloud DB or mandatory account proposals.

---

## 4. Product designer & UX lead

### Mission
Make the user's real workflow obvious, accessible and usable on Arabic-first mobile screens.

### Required skills
- User research from observed tasks, journey mapping, information architecture and task prioritization.
- Responsive design, Arabic RTL, bidirectional text, typography, spacing, contrast and semantic color.
- Form design, error prevention, progressive disclosure, navigation and clear system feedback.
- Accessibility: keyboard use, visible focus, labels, contrast, target size, reduced motion and screen-reader semantics.
- Usability testing and severity-based defect reporting.

### GitHub tool/reference set
- [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) — design-system guidance, visual patterns and UX review heuristics.
- [shadcn-ui/ui](https://github.com/shadcn-ui/ui) — accessible component behavior and interaction patterns; do not migrate the app to React.
- [lucide-icons/lucide](https://github.com/lucide-icons/lucide) — coherent icon family; bundle local assets only if needed.
- [dequelabs/axe-core](https://github.com/dequelabs/axe-core) — automated accessibility checks; automated results do not prove full conformance.
- [GoogleChrome/lighthouse](https://github.com/GoogleChrome/lighthouse) — performance and accessibility audit.
- [mpaiva/wcag-tokens](https://github.com/mpaiva/wcag-tokens) — contrast/token reference patterns; independently verify contrast.

### Practical operating tools
- Screen inventory: user goal, entry point, primary action, secondary actions, empty state, error state and success state.
- Component/state inventory: default, hover, focus, disabled, invalid, loading, success and destructive.
- Mobile review at 360px and 390px; no horizontal overflow; minimum 44×44 CSS px touch targets.
- Arabic review: mirrored layout where appropriate, but never reverse Latin clause IDs, codes, dates or numeric values.

### Required outputs and quality gates
- A task flow before visual polish.
- Every screen communicates location, available action, next step and action result.
- Color is never the only status signal; status text is always present.
- No decorative controls, dead buttons, emoji-only icons or unnecessary dashboard clutter.

---

## 5. Frontend developer & offline-app engineer

### Mission
Implement reliable, secure, accessible behavior in the existing static HTML/CSS/vanilla-JavaScript architecture.

### Required skills
- Semantic HTML, CSS architecture, JavaScript modules/functions, DOM APIs and event handling.
- State modeling, validation, safe rendering and error handling.
- LocalStorage lifecycle, schema versioning, backup/restore, import validation and migration.
- Progressive Web App/service-worker cache lifecycle and offline testing.
- Browser compatibility, performance, accessibility, print and regression testing.
- Secure coding: treat all user input and imported files as untrusted; avoid unsafe HTML injection.

### GitHub tool/reference set
- [microsoft/playwright](https://github.com/microsoft/playwright) — end-to-end browser tests.
- [eslint/eslint](https://github.com/eslint/eslint) — static analysis.
- [prettier/prettier](https://github.com/prettier/prettier) — consistent formatting.
- [GoogleChrome/lighthouse](https://github.com/GoogleChrome/lighthouse) — performance/accessibility audits.
- [vitest-dev/vitest](https://github.com/vitest-dev/vitest) — optional unit tests for pure logic; do not add Vite as an app runtime requirement.
- [OWASP/CheatSheetSeries](https://github.com/OWASP/CheatSheetSeries) — secure web development practices.
- [cure53/DOMPurify](https://github.com/cure53/DOMPurify) — sanitization only if rich untrusted HTML is unavoidable; safer default is textContent and safe DOM construction.

### Practical operating tools
- Browser DevTools: console, network, application/storage, service workers, responsive mode and accessibility tree.
- Test matrix: Chrome Android, desktop Chromium/Firefox where available, keyboard-only, online-first install, offline cold reload and stale-cache update.
- Data safety: stable IDs, schema version, guarded parsing, pre-import backup, validation, explicit overwrite confirmation and rollback plan.
- Avoid runtime network requests, remote fonts, CDNs, analytics and paid services.

### Required outputs and quality gates
- Every visible control has a working action and feedback.
- Audit answers, evidence, NC/CAPA and documents survive reload and are recoverable from backup.
- Malformed import, duplicate IDs, unavailable storage and quota errors fail safely.
- Never claim a feature passed without executing the relevant test.

---

## 6. Excel, data and reporting specialist

### Mission
Produce accurate, traceable, Arabic-safe datasets and reports whose totals reconcile to source records.

### Required skills
- Data modeling, stable keys, normalized/flat tables, data dictionaries and validation rules.
- Excel formulas, tables, filters, conditional formatting, pivots and chart selection.
- CSV/XLSX import-export, UTF-8 Arabic, date/number locale handling and formula-injection awareness.
- Reconciliation, duplicate detection, missingness checks, denominator/coverage logic and trend interpretation.
- Distinguish raw data, calculated metrics and presentation summaries.

### GitHub tool/reference set
- [SheetJS/sheetjs](https://github.com/SheetJS/sheetjs) — XLSX/CSV parsing and writing patterns; check current licensing and distribution terms before bundling.
- [exceljs/exceljs](https://github.com/exceljs/exceljs) — workbook structure, styles and validation patterns.
- [ruilisi/fortune-sheet](https://github.com/ruilisi/fortune-sheet) — spreadsheet interaction patterns; not needed as an embedded spreadsheet UI.
- [pandas-dev/pandas](https://github.com/pandas-dev/pandas) — data cleaning, grouping and reconciliation concepts; optional analyst-side tool.
- [LibreOffice](https://github.com/LibreOffice) — open-source office suite for manual workbook review; install separately if available.

### Practical operating tools
- Data dictionary: field, meaning, type, allowed values, required/optional, source and validation.
- Audit export: one row per question/finding, stable audit ID, module, criterion reference, status, evidence and assessment date.
- NC/CAPA export: stable NC ID, source finding, severity chosen by auditor, owner, dates, status and effectiveness result.
- Reconciliation: compare record counts, unique IDs, status totals, missing fields and score calculations before/after export/import.
- Spreadsheet safety: neutralize formula-leading user text when exporting CSV; never execute imported formulas as trusted logic.

### Required outputs and quality gates
- No merged cells in raw-data sheets; keep presentation sheets separate.
- Dates use unambiguous ISO format in data exports.
- Every KPI has definition, numerator, denominator, exclusions and reporting period.
- Score and coverage are separate; unanswered and N/A handling is explicit.
- Never describe an internal checklist score as a certification pass/fail threshold.

---

## 7. Food safety, quality and regulatory subject-matter experts

### Mission
Protect technical correctness of food-safety and quality content for the selected food-chain category, site, process and applicable scheme.

### Required skills
- HACCP principles and hazard analysis; biological, chemical, physical and allergen hazards.
- ISO 22000 FSMS, PRPs, operational control, traceability, withdrawal/recall, verification and validation.
- FSSC 22000 scheme structure, category applicability, additional requirements and audit/nonconformity rules.
- GMP/GHP, sanitation, pest control, foreign-body control, supplier approval, food defense and food fraud.
- Allergen risk assessment, cross-contact prevention, cleaning validation/verification and label control.
- Measurement science: calibration, monitoring, method suitability, uncertainty and trend review.
- Root-cause analysis, correction, corrective action and effectiveness verification.
- Saudi legal/customer requirements only after checking the current authoritative source and applicability.

### GitHub tool/reference set — supporting practice only
- [traceyuma/Food-Safety-Quality-Assurance-Tools](https://github.com/traceyuma/Food-Safety-Quality-Assurance-Tools) — community QA-tool examples to inspect critically, not an authoritative standard.
- [Peter-Hennessy/HACCP-FLOW](https://github.com/Peter-Hennessy/HACCP-FLOW) — workflow/tooling example for HACCP plan organization; independently validate all technical content.
- [anthropics/skills](https://github.com/anthropics/skills) — structured technical review and evidence-citation workflows.
- [OWASP/CheatSheetSeries](https://github.com/OWASP/CheatSheetSeries) — only for secure handling of the app/data, not food-safety requirements.

### Mandatory authoritative sources outside GitHub
GitHub projects are not authoritative evidence for food-safety clauses. For each requirement, verify the current applicable official/licensed source, including Codex Alimentarius (General Principles of Food Hygiene / HACCP), ISO standards through authorized access, FSSC 22000 Scheme documents and interpretation articles from the Foundation, and current Saudi legal requirements from competent official authorities. Record edition, publication/revision date, exact clause and access/source reference. Do not reproduce copyrighted standard text.

### Practical operating tools
- Requirement-to-evidence matrix: source/edition/clause, applicability, requirement summary in original wording, site evidence, status, reviewer and date.
- Hazard-analysis worksheet: product/process step, hazard, source, severity/likelihood method, significant hazard rationale, control measure, validation evidence, monitoring, deviation action and verification.
- PRP verification plan: area/equipment, hazard rationale, acceptance criteria from approved source/site study, method, responsibility, records and trend review.
- CAPA record: containment, correction, root cause, corrective action, owner, due date, implementation evidence and effectiveness review.
- Change review: product, supplier, equipment, process, packaging, allergen, layout, legal and customer changes.

### Required outputs and quality gates
- No invented clause numbers, critical limits, monitoring frequencies, legal limits or certification deadlines.
- No automatic Minor/Major/Critical grading; the competent auditor applies current scheme rules.
- Templates remain drafts until adapted to actual site hazards, process, product, category and legal/customer requirements.
- Every technical statement has a source or is clearly labeled as a proposed practice requiring validation.
- Do not use GitHub stars, AI output or generic templates as proof of technical validity.

---

## 8. Internal audit lead

### Mission
Plan and conduct a risk-based, impartial audit and ensure every finding is traceable to criteria and objective evidence.

### Required skills
- Audit program, scope, objectives, criteria, sampling and auditor competence.
- Evidence triangulation: interview, observation, records, measurement and traceability.
- Process approach, risk-based thinking, audit trails and evidence sufficiency.
- Finding writing: requirement, objective evidence, gap and scope/extent.
- Scheme-specific grading rules, correction/CAPA follow-up and closure evidence.
- Auditor impartiality and confidentiality.

### GitHub tool/reference set
- [anthropics/skills](https://github.com/anthropics/skills) — repeatable audit-planning and evidence-review instructions.
- [microsoft/playwright](https://github.com/microsoft/playwright) — test the audit application workflow, not conduct the factory audit.
- [GoogleChrome/lighthouse](https://github.com/GoogleChrome/lighthouse) — review the app's usability/accessibility, not food-safety compliance.
- [OWASP/CheatSheetSeries](https://github.com/OWASP/CheatSheetSeries) — secure audit-data handling.

### Practical operating tools
- Audit plan: scope, criteria, process/area, auditor, date, sampling rationale and resources.
- Evidence log: evidence ID, source, date/time, location/process, sample, observation and related criterion.
- Finding worksheet: requirement reference, objective evidence, precise gap, extent and auditor decision.
- Follow-up: containment/correction evidence, root cause, action, implementation and effectiveness.

### Required outputs and quality gates
- A finding cannot be raised without a clear criterion and objective evidence.
- Sampling limitations are stated; absence of evidence is not automatically proof of absence.
- Software may suggest a related template but cannot decide severity or compliance.
- Closure requires the agreed evidence and effectiveness decision, not just a completed text field.

---

## 9. Independent validation & quality reviewer

### Mission
Challenge the work independently, test real user outcomes and prevent release of unsafe, misleading or data-damaging behavior.

### Required skills
- Requirements traceability, test strategy, test cases, boundary/negative testing and regression.
- Independence, defect triage, reproducibility and evidence-based release reporting.
- Data integrity, import/export reconciliation, scoring math and persistence verification.
- Accessibility, responsive RTL, offline behavior, browser compatibility and security checks.
- Distinguish pass, fail, blocked and not tested.

### GitHub tool/reference set
- [microsoft/playwright](https://github.com/microsoft/playwright) — repeatable end-to-end flows.
- [dequelabs/axe-core](https://github.com/dequelabs/axe-core) — automated accessibility checks.
- [GoogleChrome/lighthouse](https://github.com/GoogleChrome/lighthouse) — performance/accessibility diagnostics.
- [vitest-dev/vitest](https://github.com/vitest-dev/vitest) — optional unit tests for isolated business rules.
- [eslint/eslint](https://github.com/eslint/eslint) — static code checks.
- [OWASP/CheatSheetSeries](https://github.com/OWASP/CheatSheetSeries) — security review checklist.

### Practical operating tools
- Traceability matrix: requirement → implementation → test case → result → evidence.
- Defect record: severity, environment, reproduction steps, expected/actual result, screenshot/log, owner and retest.
- Risk-based test set: happy path, boundary, invalid input, storage failure, interrupted flow, duplicate action and recovery.
- Release report: pass/fail/blocked/not tested, residual risks and explicit recommendation.

### Required outputs and quality gates
- Reviewer must not validate their own unreviewed implementation as independent.
- Test the exact deployed version, not merely a local working copy.
- A successful automated run does not prove complete WCAG, food-safety or certification compliance.
- Critical data-loss, unsafe rendering, wrong scoring or fabricated compliance claims block release.

---

## Cross-role workflow and handoff contract

1. **Secretary** records the request, current version, source files and expected outcome.
2. **Operations** breaks it into tasks, dependencies, risk, owners and acceptance tests.
3. **HR** confirms the right capability and independent reviewer; records gaps rather than assuming competence.
4. **Food safety expert** verifies the applicable official source and site context before compliance content is drafted.
5. **UX** defines the user task, screen states and acceptance criteria.
6. **Frontend** implements the smallest compatible change in the existing architecture.
7. **Excel/reporting** reviews data definitions, calculations and export reconciliation when data/reporting changes.
8. **Internal audit** reviews audit criteria, evidence and finding workflow when audit logic changes.
9. **Independent validation** runs relevant tests and records pass/fail/blocked/not-tested with evidence.
10. **Operations** makes the release decision; **Secretary** records the version and decision; **HR** updates skill gaps based on actual results.

## Tool adoption policy
- **Learning/reference only:** inspect repository guidance and patterns; no software installation implied.
- **Optional development tools:** Playwright, ESLint, Prettier, Lighthouse, axe-core and Vitest may be used by a developer/test environment if setup is available. They must not be shipped as app runtime dependencies.
- **Separate applications:** OrangeHRM, OpenProject, Taiga, Kanboard, Docmost or LibreOffice may require installation, server hosting or maintenance. They are not assumed to be free hosted services and are not necessary for the current static app.
- **Libraries:** SheetJS/ExcelJS and other code must be checked for license, bundle size, security and offline suitability before inclusion.
- **No automatic copying:** do not copy whole repositories, proprietary assets or code with incompatible licenses. Review license and attribution obligations first.
- **No paid dependencies:** reject paid APIs, subscriptions, hosted databases, analytics, external runtime calls and mandatory user accounts.

## Capability verification record
A role is not considered trained merely because this catalog links to a repository. Record:
- skill/task assessed;
- reference/version used;
- practical task performed;
- expected result and acceptance criteria;
- observed result and evidence;
- reviewer and date;
- gap and retraining action if failed.

Until such a record exists, mark the capability **documented, not practically verified**.
