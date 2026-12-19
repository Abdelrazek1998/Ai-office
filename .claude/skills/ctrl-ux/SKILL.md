---
name: ctrl-ux
description: Project-specific UX control workflow for Food Safety Atlas. Use before any redesign, new workflow, navigation change, form, filter, audit interaction, dashboard, or usability review.
---

# CTRL-UX — Controlled UX Delivery

This is a project-specific workflow inspired by product-design practice. It is not the official ctrl-ux extension and does not claim to reproduce proprietary tooling.

## Product context
Food Safety Atlas is an Arabic-first, RTL, local-first operational tool for food-safety and quality professionals. Core journeys: define establishment scope → select products/processes → assess requirements → attach evidence → raise NC → manage correction/CAPA → verify effectiveness → report/export/backup. It is not a certification engine or a substitute for licensed standards.

## Non-negotiable constraints
- Preserve the vanilla HTML/CSS/JS architecture unless a measured need justifies a change.
- Zero cost: no paid APIs, subscriptions, cloud services, card trials, external fonts/CDNs or runtime dependencies.
- Preserve localStorage compatibility, backup/restore, offline PWA behavior, print/export and current user data.
- Never invent standard editions, clause numbers, legal obligations, audit results, plant configuration or user research.
- Distinguish verified source mapping from manual/unverified references.
- Arabic RTL and mobile use are first-class, not late adaptations.
- Existing IDs and JS selectors are contracts until a migration is designed and tested.

## Required sequence — do not skip gates

### 0. Context and handoff
Read AGENTS.md, the operating charter, task workflow, current workboard, relevant design system, and prior task evidence. Produce a concise context brief: user outcome, existing decisions, files, completed work, blockers, privacy/cost boundaries and rollback path. Do not invent independent agents; role names are review lenses within the current session.

### 1. Discover the real task
Identify primary user, frequency, environment, device, expertise, risk of error and success moment. Separate confirmed facts from assumptions. If research evidence is absent, state what is unknown and design a low-cost validation test rather than inventing personas or quotes.

### 2. Task and journey model
Map trigger → user action → system response → decision → completion. Include alternate paths, interruptions, empty states, validation errors, undo/recovery, save/offline behavior and permission/approval boundaries. Record the current workflow before changing it.

### 3. Information architecture
Define each screen's single primary job, navigation placement, content hierarchy, labels and next action. Use progressive disclosure for long scope setup. Do not hide critical status or evidence behind decorative cards.

### 4. Interaction contract
For every control specify: initial state, action, visible response, validation, disabled/loading/error/success states, keyboard behavior, touch behavior and persistence. Filters must actually compose and update results; dependent filters must constrain downstream options and offer reset. No decorative or inert controls.

### 5. Design direction
Choose one coherent visual concept grounded in food manufacturing, technical inspection and evidence traceability. Define tokens for color, typography, spacing, density, radii, focus, motion and status. Avoid generic AI dashboard patterns, decorative hero illustrations, fake charts, meaningless metrics and repetitive cards. One memorable visual device is enough; operational clarity wins.

### 6. Prototype and critique before implementation
Create a concise wireframe/state inventory for the affected journey. Challenge it from three lenses: first-time user, experienced auditor under time pressure, and mobile user. Identify cognitive load, ambiguity, wrong-action risk, recoverability and accessibility. Revise weak choices before coding.

### 7. Implement safely
Make a small, reversible change. Preserve data schema and selectors. If data changes, implement migration plus backup/restore test first. Update service-worker cache version for changed shell assets. Keep secrets and confidential factory data out of the public repository.

### 8. Verify in a real browser
Use Playwright where available. Test desktop and 320/360/390/768/1024 widths, RTL mixed-script content, keyboard-only focus, reduced motion, validation, save/reload, backup/restore, offline reload, console errors, network requests and every changed control. Capture screenshots before and after. If browser tooling is unavailable, label visual verification NOT TESTED; source inspection is not browser QA.

### 9. Independent review
A reviewer who did not author the change checks:
- journey completion and interaction contract;
- accessibility and responsive behavior;
- visual consistency and information hierarchy;
- data preservation, offline and rollback;
- domain claims and reference traceability;
- zero-cost and privacy constraints.
Record findings with severity, evidence, disposition and owner. No self-approval.

### 10. Release gate and report
Do not merge or publish until required checks pass and approvals are recorded. Report exact changed files, commit/PR, tests actually run, screenshots/artifacts, remaining risks and NOT TESTED items. Never equate a successful CI workflow with a successful redesign.

## Acceptance checklist
- [ ] User can identify the screen's purpose and next action immediately.
- [ ] Every interactive control works and has complete states.
- [ ] Main task works on narrow mobile widths without horizontal overflow.
- [ ] Arabic RTL and mixed Arabic/English identifiers remain readable.
- [ ] No unsupported standard clause or compliance claim is generated.
- [ ] Existing records survive reload and backup/restore.
- [ ] Offline mode remains functional.
- [ ] Keyboard focus, labels, contrast and reduced motion are checked.
- [ ] Browser screenshots were inspected or visual QA is explicitly NOT TESTED.
- [ ] Independent review and release decision are documented.
