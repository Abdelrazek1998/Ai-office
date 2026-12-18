# Design skills installed for AI Office

These are development-time reference skills stored in the repository. They are not runtime dependencies of the public web app and do not require an API, paid service, external CDN, or global machine installation.

## Installed sources

1. **Anthropic Frontend Design** — `design-skills/frontend-design/SKILL.md`
   - Distinct product-specific visual direction, purposeful typography, layout planning, restraint, copy and self-critique.
   - Source: https://github.com/anthropics/skills/tree/main/skills/frontend-design
   - License: Apache-2.0 (included beside the skill).

2. **UI/UX Pro Max** — `design-skills/ui-ux-pro-max/SKILL.md`
   - Design system planning, accessibility, touch targets, responsive layout, forms, motion and data visualization.
   - Source: https://github.com/nextlevelbuilder/ui-ux-pro-max-skill
   - License: MIT (included beside the skill).
   - Its optional Python search corpus/CLI is not installed into the static app; no runtime or paid dependency was added.

3. **Design Taste** — `design-skills/design-taste/SKILL.md`
   - Product-specific hierarchy, restraint, density, semantic grouping, useful imagery and anti-template review.
   - Source: https://github.com/imranbru99/design-taste-skills
   - License: MIT (included beside the skill).

4. **Typography** — `design-skills/typography/SKILL.md`
   - Arabic-capable font fallback, readable type roles, line length, numeric alignment and contrast.
   - Source: https://github.com/imranbru99/design-taste-skills
   - License: MIT (included beside the skill).

5. **Dashboard** — `design-skills/dashboard/SKILL.md`
   - Operator dashboard density, queues, meaningful metrics, tables and filtering.

6. **Motion** — `design-skills/motion/SKILL.md`
   - State-based animation, timing, easing and reduced-motion behavior.

7. **Anti-slop** — `design-skills/anti-slop/SKILL.md`
   - Final pass to remove generic AI-generated interface patterns.

The UI/UX Pro Max quick reference and professional UI review rules are also included beside its skill file.


8. **Impeccable** — `design-skills/impeccable/`
   - Existing-product critique, Operate-mode product UI rules, craft/finish checks, cognitive-load rubric, accessibility and responsive audit guidance.
   - Source: https://github.com/pbakaus/impeccable
   - Repository metadata checked 2026-12-18: 127,866 stars; Apache-2.0 (license preserved in the folder).
   - Selected reference files are copied into the project. The upstream CLI/detector/browser overlay is **not** installed or claimed to be active. No runtime dependency was added.

## Owl-Listener status

The earlier reference named an Owl-Listener designer-skills repository, but the available public repository copies did not expose a verifiable `SKILL.md` or readable skill instructions during this installation. It is therefore **not marked as installed** and no rules are attributed to it. This avoids pretending an unverified package was installed.

## Application constraints

- Keep the current vanilla HTML/CSS/JavaScript architecture.
- No paid APIs, remote fonts, CDN dependencies, build step, or framework migration.
- Treat skill documents as design/review guidance, not executable code or a substitute for browser testing.
- Keep Arabic RTL, mobile touch usability, localStorage data integrity and offline caching.
- Before release: inspect desktop and mobile screenshots, keyboard navigation, focus states, reduced-motion behavior, empty/error states, and console/network failures.
