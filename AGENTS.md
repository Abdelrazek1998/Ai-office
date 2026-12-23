# AI Office — Coding Agent Instructions

This repository is a public, zero-cost virtual office project. Read this file and `office/ZERO_COST_POLICY.md` before changing code. Zero spending is mandatory: do not introduce paid plans, paid APIs, card-required trials, metered billing, or possible overages.

## Source of truth
- `OFFICE_CHARTER.md`: authority, approval and privacy boundaries.
- `employees/ROSTER.md`: canonical role IDs and reporting lines.
- `office/OPERATING_BOARD.md`: current project decisions and verified status.
- `workflows/TASK_WORKFLOW.md`: task lifecycle and review rules.
- `docs/DESIGN_SYSTEM.md`: dashboard visual language.
- `INTEGRATION/UPSTREAM_SKILLS_REGISTER.md`: upstream skill/design references and adoption constraints.

## Mandatory memory and handoff gate
Before starting any task that continues existing work or depends on prior instructions, decisions, preferences, or project state:
1. Read `employees/KNOWLEDGE_MANAGER.md`, `workflows/KNOWLEDGE_MEMORY_HANDOFF_PROTOCOL.md`, and `knowledge/AI_OFFICE_MASTER_CONTEXT.md`.
2. When training or assessing role capability, also read `employees/TRAINING_MANAGER.md` and `knowledge/TR01_TRAINING_CONTEXT_REGISTER.md`.
3. Retrieve relevant prior context and inspect the live repository; do not rely on stale summaries alone.
4. Obtain a KM-01 Context & Handoff Brief covering the Principal's constraints, completed work by relevant roles, evidence, decisions, open items, blockers, and next actions.
5. Give every assigned role the relevant cross-role brief before it starts.
6. For role training, TR-01 must retrieve the prior training register, define measurable criteria, and submit test evidence and reviewer outcome.
7. Require every role to return an evidence-backed closeout; pass it to KM-01 for the shared handoff ledger and brief PCH-01/GM-01.
8. Distinguish VERIFIED, REPORTED, PLANNED, BLOCKED, PENDING VERIFICATION, and NOT TESTED. Never convert plans into completed work.

This is a mandatory active-session process, not a claim of always-on memory or background agents.

## Required engineering loop
1. Clarify the requested outcome, constraints, non-goals and acceptance criteria before implementation.
2. Inspect the current code and linked project files; do not invent paths or duplicate existing roles.
3. Propose a small implementation plan and identify security, privacy, cost and rollback risks.
4. Prefer the existing vanilla HTML/CSS/JS stack. Do not add a framework or dependency without a demonstrated need.
5. Implement the smallest coherent change.
6. Test syntax, links, RTL rendering, responsive behavior, keyboard focus, empty/error states and all changed interactions.
7. Review the diff for regressions, accessibility and unnecessary complexity.
8. Report exact files changed, tests actually run, failures and unverified items. Never claim a test passed if it was not run.

## Hard boundaries
- Never put credentials, tokens, passwords, personal identifiers or confidential factory data in this public repository.
- Never publish GitHub Pages, change repository permissions, connect accounts, send external messages, spend money or perform destructive actions without explicit user approval.
- Never claim that role prompts are autonomous agents or that browser-local tasks sync to GitHub.
- Keep FSSC content separate from generic software/UI expertise. Coding skills do not establish food-safety conformity.
- Do not copy third-party code or design assets unless exact license, attribution and compatibility are checked.

## Upstream methodology
Use the ideas of spec-first clarification, small composable engineering practices, test-first verification, and independent critique as inspiration from the projects recorded in `INTEGRATION/UPSTREAM_SKILLS_REGISTER.md`. Those upstream projects are not installed by this file; local skills are project-specific adaptations.


## Project-local coding skills
- Project-local design and QA skills live under `.claude/skills/`; read `.claude/skills/README.md` before redesign work.
- For Food Safety Atlas UX work, run `ctrl-ux` first, then `frontend-design`; use `ux` for usability/accessibility critique and `playwright-best-practices` for browser verification.
- These are instruction files for compatible coding agents (for example Claude Code). They do not activate inside ChatGPT, do not create background workers, and do not execute in the static application.
- `ctrl-ux` and `frontend-design` are project-authored workflows, not official upstream extensions. Third-party skill sources and licenses are recorded in `INTEGRATION/UPSTREAM_SKILLS_REGISTER.md`.
