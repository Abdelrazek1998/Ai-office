# CTRL UX Alignment — Method Adaptation 01

Status: BOARD-READY WORKING STANDARD (not a claim of certification or proprietary-method adoption)
Owner: UX Researcher (virtual role), accountable: Design Director
Scope: Solutions Online / Food Safety Atlas
Date: 2026-12-19

## 1. Source verification and naming

The public CTRL UX website describes a research-led consulting practice, not a formally published, named, step-by-step framework called "CTRL-UX". Its publicly described principles and services include:
- evidence over assumptions, direct user research and real interaction observation;
- auditing the existing product before proposing redesign changes;
- validating ideas and identifying friction before build;
- information architecture grounded in audience mental models, with card sorting/tree testing;
- accessibility review;
- redesign foundations and wireframing before implementation.

Primary public references:
- https://www.ctrl-ux.com/
- https://www.ctrl-ux.com/about-ctrl-ux
- https://www.ctrl-ux.com/website-strategy-wireframing

Accordingly, this project uses a **CTRL-UX-aligned adaptation** of those published practices. We do not claim to possess, reproduce, or be certified in a proprietary CTRL-UX method. If the user intended a different named framework or a specific downloadable CTRL-UX skill, that remains unverified; this adaptation is the evidence-backed interpretation currently available.

## 2. Operating cycle

### C — Context and current-state audit
Inventory routes/screens, controls, state, data entities, persistence, dependencies, accessibility, responsive behavior, and existing test evidence. Record what exists, what is a prototype, and what is missing. Preserve working behavior unless a defect is reproduced.

### T — Target users and task evidence
Define role hypotheses and critical tasks from the actual product domain. Separate observed evidence from inferred needs. Use interviews, contextual inquiry, task observation, analytics and support evidence when legitimately available. No invented interview quotes, sample sizes, analytics or usability findings.

### R — Research synthesis and requirements
Create role/task matrix, pain-point hypotheses, journey maps, task success criteria, risk ranking and traceability from each UX requirement to a user task and acceptance test. Validate labels and hierarchy with card sorting/tree testing when real participants become available.

### L — Layout, flows and low-fidelity validation
Approve information architecture, navigation model, user flows, screen inventory and wireframes before visual polish. Walk through critical tasks using realistic test data and keyboard/touch interactions.

### U — UI system and interaction specification
Define semantic tokens, typography, spacing, grids, components, states, iconography, motion, responsive breakpoints and accessible patterns. UI is a translation of the approved workflows, not a replacement for them.

### X — eXperience validation and iteration
Run moderated/unmoderated usability tests with representative users when available; automate deterministic functional and responsive checks with Playwright; conduct independent accessibility and design QA. Log issues, severity, owner, evidence, fix and retest result. Iterate until release gates pass.

## 3. Evidence labels

- VERIFIED: observed in source, runtime, user evidence, or reproducible test.
- INFERRED: reasoned from domain/product context; requires user validation.
- PROPOSED: design decision not yet implemented.
- BLOCKED: cannot be verified with available access or test environment.
- REJECTED: failed a gate or contradicted by evidence.

Never convert an inferred persona into a claim about actual customers. Never treat Playwright as a substitute for human usability research.

## 4. Quality gates

1. Audit complete and existing behavior baseline recorded.
2. User/task hypotheses and unknowns explicitly labeled.
3. IA and user flows approved before wireframes.
4. All current screens represented in wireframes.
5. Design system tokens and component states approved.
6. Implementation preserves data model and workflows.
7. Playwright suite passes on desktop and mobile viewports.
8. Accessibility checks and manual keyboard review pass.
9. Independent design/UX/QA reviewers close findings.
10. Executive release decision is evidence-based.

## 5. Limitations

No real customer interview, session recording, analytics, card sort, tree test or external usability panel is evidenced in the repository at this point. This first package is a source-based product audit and a set of hypotheses/design foundations. Human research is a release-readiness gap, not something to fabricate.


## 6. Existing repository design skills integrated into the CTRL-UX-aligned cycle

The project already includes locally stored, licensed design/review references. They are development-time guidance, not runtime dependencies:
- Design Taste + Anti-slop: product-specific hierarchy, subtraction, avoidance of generic dashboard patterns.
- Dashboard: operator queues, meaningful metrics, record-first information and filtering.
- Frontend Design: subject-grounded visual identity and purposeful typography/layout.
- UI/UX Pro Max: accessibility, touch, responsive, forms, navigation and data visualization review.
- Typography: readable hierarchy, line measure and tabular data.
- Motion: state-based movement and reduced-motion behavior.
- Impeccable Audit / Critique / Operate / Craft Floor: technical quality, cognitive load, product UI states and final craft checks.

These references are used as review lenses in the U/R/L/U/X stages. They do not replace real user research, browser tests or specialist judgment. The existing Operations Studio v2 decision is the canonical visual baseline; Atlas identity must be reconciled with it rather than creating a second competing theme.
