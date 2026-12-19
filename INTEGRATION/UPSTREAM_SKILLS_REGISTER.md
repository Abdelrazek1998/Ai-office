# Upstream Skills & Design Integration Register

**Reviewed:** 2026-12-18  
**Target:** AI Office repository and its static dashboard  
**Policy:** Free-first; no secrets; no public deployment; no copied upstream code until its exact license and compatibility are verified.

## 1. What exists today

The repository already contains role charters, task workflows, an operating board, FSSC project templates, and a static Arabic dashboard. The dashboard is not an agent runtime: its task list is browser-local and it does not call ChatGPT or sync tasks to GitHub.

The office roles are virtual operating roles, not independent workers. This integration keeps the existing role IDs and reporting lines as the source of truth rather than creating duplicate personas.

## 2. High-star upstream candidates

Star counts below were read from the official GitHub repository API on 2026-12-18 (UTC). Counts are time-specific snapshots and can change. Stars are a discovery signal, not proof of quality, security, compatibility, or correctness. Repository metadata and SPDX license fields were checked; installation compatibility and source-code security still require a separate review.

| Upstream project | GitHub stars (2026-12-18) | Best use in this office | Adoption decision |
|---|---:|---|---|
| [mattpocock/skills](https://github.com/mattpocock/skills) | 351,095 | Small composable engineering workflows; requirements clarification, domain modelling, debugging, review | Primary coding-method reference; adapt workflow ideas, do not claim installed |
| [obra/superpowers](https://github.com/obra/superpowers) | 339,910 | Spec-first development, plan approval, TDD, implementation/review sequence | Primary delivery-process reference; requires a compatible coding-agent runtime |
| [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 165,057 | Design-system generation, UI patterns, accessibility and responsive design reasoning | Primary UI/UX reference; upstream project describes a skill/CLI workflow |
| [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 142,122 | Design-language references and DESIGN.md examples from real products | Reference library; select patterns, do not copy a whole brand |
| [shadcn-ui/ui](https://github.com/shadcn-ui/ui) | 130,915 | Accessible, customizable UI component patterns | Component reference for a future React rebuild; current site is vanilla HTML/CSS/JS |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | 127,843 | Critique, polish, responsive/accessibility audit and deterministic design checks | Primary visual QA reference; installation is for supported coding agents |

Source of star/license snapshots: GitHub repository API metadata fetched on 2026-12-18 for each listed repository. The previously listed ECC candidate was omitted because its repository endpoint could not be verified in this check. Upstream READMEs were previously inspected for purpose and installation assumptions.

## 3. Compatibility and honesty gate

- These upstream projects are not installed into this ChatGPT session by listing them here.
- A GitHub repository containing a SKILL.md is not automatically an active ChatGPT skill.
- The current dashboard cannot load SKILL.md files, run scripts, invoke agents, or perform background work.
- mattpocock/skills documents agent-specific installation paths; Superpowers likewise requires a supported coding-agent harness. Neither is activated by placing a link in this repository.
- UI UX Pro Max and Impeccable should be installed only in a compatible coding environment after reviewing the exact release, license, dependencies, scripts, and permissions.
- Do not copy source files, generated design assets, or brand-specific DESIGN.md files into this repository until the relevant license and attribution requirements have been checked.
- Star counts can be manipulated or become stale; selection also considers maintenance, scope fit, license, security, accessibility, and ability to test.

## 4. Office integration map

| Existing office role | Engineering/design responsibility |
|---|---|
| PCH-01 | Product direction, approval gates, prioritization |
| GM-01 | Delivery owner; accepts/rejects implementation and evidence |
| DSA-01 | Architecture, integration, code changes, deployment/security plan |
| PM-01 | Task breakdown, dependencies, milestones and change log |
| RA-01 | Verify upstream source, stars, release, license and claims |
| KM-01 | Preserve source provenance, versions, decisions and design tokens |
| HR-01 | Maintain role definitions; no duplicate personas |
| IA-01 | Independent process audit; must not audit its own work |
| IVV-01 | Verify tests and evidence; independent review where practicable |
| OP-01 | Operational usability review of the office workflow (not factory authority) |
| FS-01 | FSSC technical content; upstream coding/design skills cannot validate food-safety requirements |

## 5. Recommended development pipeline

1. **Specify:** capture user goal, constraints, acceptance criteria and non-goals before coding.
2. **Plan:** map change to existing files/roles and identify risks, dependencies and rollback.
3. **Implement:** make the smallest coherent change; preserve the vanilla stack unless a measured need justifies a framework migration.
4. **Test:** run HTML/CSS/JS checks, verify links and mobile layout, test local task add/complete/reopen/delete and browser storage behavior.
5. **Critique:** review visual hierarchy, Arabic RTL, readability, contrast, responsive breakpoints and empty/error states.
6. **Independent review:** IVV-01 checks evidence; IA-01 audits the process independently.
7. **Release gate:** GM-01 accepts only after read-back and test evidence. Public deployment remains blocked until the Principal explicitly approves.

## 6. Visual direction for AI Office

Use an executive operations-room aesthetic rather than a generic AI landing page:
- Arabic-first RTL, with English role IDs and technical labels as secondary metadata.
- Dark ink/navy base, restrained teal/sea-glass accent, warm brass for attention states only.
- Distinct role identity using initials, department color and one consistent glyph; avoid random stock avatars.
- Clear hierarchy: command center → workstreams → people/roles → tasks → evidence and decisions.
- Use status labels (ACTIVE, BLOCKED, REVIEW, APPROVED) with text, not color alone.
- Dense but readable operational tables; cards only for people, projects and key actions.
- Mobile-first layouts, large tap targets, visible focus states, semantic HTML and reduced-motion support.
- No glassmorphism overload, neon gradients, decorative dashboards with fabricated KPIs, or fake online/agent status.

## 7. Acceptance criteria

- No duplicate role IDs or inconsistent roster counts.
- Every role card links to an existing role file.
- Every project card links to an existing project file.
- Local task storage is clearly labelled as local-only.
- No claim of GitHub synchronization, autonomous execution, or deployed service without a tested implementation.
- No secrets, personal identifiers, or confidential employer data added to this public repository.
- Changes are read back from GitHub and checked in a browser before being marked complete.

## 8. Current status

**REGISTER CREATED — NOT AN INSTALLATION.** Upstream sources were identified and their repository READMEs inspected. No third-party skill/plugin was installed into ChatGPT or a coding-agent runtime. No upstream source code was copied. The next step is to finish the portfolio review and reconcile the existing repository. No dashboard redesign, framework migration or upstream skill installation is authorized until that review is accepted. Preserve the current vanilla front end and zero-cost architecture in the meantime.


## 9. Explicitly authorized consulting-app skill integration — 2026-12-18

The Principal subsequently authorized the design-skill integration and code work for the **consulting sub-application only**. This supersedes the earlier hold for that limited scope; it does not authorize a redesign of the main office dashboard, a framework migration, public deployment, new account permissions, or paid services.

### Reference skills copied into `docs/consulting/design-skills/`
- Anthropic Frontend Design — exact upstream `SKILL.md` and its Apache-2.0 license.
- NextLevelBuilder UI/UX Pro Max — exact upstream `SKILL.md`, MIT license, quick-reference rules and professional UI review rules.
- Imran Ahmed Design Taste and Typography — exact upstream skill documents and MIT license.
- Imran Ahmed Dashboard, Motion and Anti-slop — exact upstream skill documents, covered by the same MIT license.

These are repository-local **development reference documents**. They are not activated inside ChatGPT, do not execute in the static web app, and do not install the UI/UX Pro Max Python CLI or its full searchable dataset. No npm package, Python dependency, CDN, API, or paid service was added.

### Owl-Listener
The previously named Owl-Listener designer-skills candidate could not be verified to contain a readable skill file during this session. It is not installed or attributed.

### Implemented consulting-app changes
The consulting sub-app now has a dedicated product-specific design system, local CSS tokens, responsive visual refinements, reduced-motion support, and three interactive illustrative factory annotations. The diagram is explicitly labelled as generic and not the Principal's actual plant layout.

### Evidence and release status
Latest code/cache commit: `f6f756fe8df6120cb102a28178319931ef50d744`. Files were read back from GitHub. Static source-presence checks passed. Browser/device testing, JS parser execution, screen-reader testing and public Pages deployment are still **NOT TESTED / NOT APPROVED**. The user must not be told the public preview is updated until a real deployment is verified.


## 10. Project-local coding skills installed — 2026-12-19

**Scope:** repository-local instructions for compatible coding agents, primarily the consulting / Food Safety Atlas sub-application. These files do not install or activate skills inside ChatGPT and do not create independent/background agents.

| Local skill | Source / status | Purpose |
|---|---|---|
| `.claude/skills/ctrl-ux/SKILL.md` | Project-authored adaptation; not an official ctrl-ux extension | Mandatory discovery → journey → IA → interaction contract → design → implementation → browser QA → independent review gates |
| `.claude/skills/frontend-design/SKILL.md` | Project-authored | Distinctive, Arabic RTL, task-led interface direction for Food Safety Atlas |
| `.claude/skills/ux/` | Adapted from [shahab7e/ux-skill](https://github.com/shahab7e/ux-skill), MIT; upstream source and license retained | UX audit, navigation, forms, accessibility, mobile and internal dashboards; selected references included |
| `.claude/skills/playwright-best-practices/` | Adapted from [currents-dev/playwright-best-practices-skill](https://github.com/currents-dev/playwright-best-practices-skill), MIT; upstream source and license retained | Browser E2E, responsive/mobile, accessibility and service-worker/offline QA; selected references included |

**Excluded:** Anthropic's `frontend-design` upstream file was inspected but not copied because the retrieved source points to separate "Complete terms" that were not independently verified in this pass. Vercel's guideline skill was also inspected but not copied because a compatible license was not established. Instead, project-specific frontend design rules were authored locally.

**Compatibility:** Skills are stored in the project under `.claude/skills/` for a compatible Claude Code environment. They are not a ChatGPT skill installation and do not run in the static website. No npm/Python package, CLI, external runtime, API, CDN, paid service, or credential was added.

**Status:** FILES CREATED AND READ-BACK PENDING. No application redesign, merge, or deployment is included in this skill-installation task.
