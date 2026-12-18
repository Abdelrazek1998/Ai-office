---
name: office-code-quality
description: Apply the AI Office repository's safe, testable coding workflow when changing its dashboard, scripts, documentation links, or project structure.
---

# Office Code Quality

This is a local project skill for compatible coding agents. It is an original adaptation of general engineering practices; it is not a copy of an upstream skill and does not activate itself in ChatGPT.

## When to use
Use before any code change in this repository, especially changes to the static dashboard or task manager.

## Procedure
1. Read `AGENTS.md`, the relevant role/office records and the current implementation.
2. State the user outcome, constraints, non-goals and measurable acceptance criteria.
3. Search for an existing implementation before creating a new file or role.
4. Make a concise plan with affected files, dependency impact and rollback path.
5. Keep the existing vanilla stack unless the user approves a justified migration.
6. Implement one coherent change at a time.
7. Verify changed paths and internal links; check browser console behavior where a browser is available.
8. Test the relevant behavior, including local task create/complete/reopen/delete if task logic changed.
9. Review for security, accessibility, mobile layout, Arabic RTL and mixed-direction identifiers.
10. Report exactly what changed, what was tested, and what remains unverified.

## Stop conditions
Stop and ask for approval before adding paid services, secrets, external account connections, public deployment, destructive actions, or new runtime dependencies with meaningful maintenance/security cost.

## Acceptance checklist
- [ ] Existing files and role IDs reused; no duplicate roles.
- [ ] No credentials or private data committed.
- [ ] Links and paths checked.
- [ ] Relevant tests actually executed.
- [ ] No fake background execution or synchronization claims.
- [ ] Results and limitations reported precisely.
