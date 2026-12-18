---
name: office-ui-review
description: Critique and improve the AI Office dashboard's visual hierarchy, Arabic RTL usability, responsive behavior, accessibility, and role identity system.
---

# Office UI Review

This is an original local project skill informed by the UI/UX references listed in `INTEGRATION/UPSTREAM_SKILLS_REGISTER.md`. It is not the upstream UI UX Pro Max or Impeccable package.

## When to use
Use before and after any dashboard redesign or change to `docs/index.html`, `docs/styles.css`, or `docs/app.js`.

## Review sequence
1. Read `docs/DESIGN_SYSTEM.md` and inspect the actual dashboard.
2. Identify the primary user task and the most important decision on the screen.
3. Review hierarchy: command center, workstreams, people/roles, task register, evidence.
4. Review Arabic RTL and mixed Arabic/English role IDs at narrow and wide widths.
5. Review contrast, typography, spacing, tap targets, focus visibility and semantic labels.
6. Ensure status uses explicit text and does not rely on color alone.
7. Remove generic decoration, fabricated metrics, fake online states and unnecessary animation.
8. Check empty, error, long-text and narrow-screen states.
9. Make focused changes; do not redesign unrelated pages.
10. Record findings by severity and verify every claimed fix.

## Character/role identity rules
- Use the canonical IDs and role titles from `employees/ROSTER.md`.
- Use stable monograms/glyphs and department accents; do not invent photorealistic employee identities.
- Keep role identity distinct from authority: a visual badge never grants permission.
- Every role card must link to its canonical employee file.

## Acceptance checklist
- [ ] All 13 documented roles appear exactly once.
- [ ] Each role card links to an existing role file.
- [ ] Task owner options include all documented roles.
- [ ] Layout works on mobile and desktop.
- [ ] RTL, keyboard focus and reduced-motion behavior are checked.
- [ ] No fake KPIs, online presence or agent execution indicators.
- [ ] Browser test evidence is recorded; if no browser is available, say so.
