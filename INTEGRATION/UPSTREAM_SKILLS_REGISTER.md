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
