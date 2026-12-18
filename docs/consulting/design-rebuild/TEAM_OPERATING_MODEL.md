# Design Office — Team Operating Model

## Operating principle
The design office is a coordinated set of specialist responsibilities managed by one execution lead. These are not independent people, persistent agents, or background workers. Every handoff is performed in sequence and recorded in the product memory ledger.

## Role charters

| Role | Owns | Must deliver | Must not do |
|---|---|---|---|
| Creative Director | Product art direction and visual coherence | Design thesis, visual decision log, final creative review | Approve a screen based only on color or personal taste |
| UX Architect | Information architecture and task flow | User journeys, navigation model, task maps, error/empty states | Add steps without reducing user effort or risk |
| Visual Designer | Layout, typography, composition and visual hierarchy | Screen specs, type scale, spacing and component compositions | Use decorative cards, gradients or motion without purpose |
| Motion / Diagram Designer | Process diagrams, SVG illustration and state transitions | Interactive process visuals, motion rules and reduced-motion behavior | Invent plant layout, process data or operational status |
| Design Systems Specialist | Tokens and reusable components | Semantic tokens, component states, responsive rules and consistency checks | Append conflicting CSS overrides |
| Accessibility Designer | Accessibility and inclusive interaction | Contrast checks, focus order, labels, keyboard and touch review | Treat visual appearance as proof of accessibility |
| Frontend Design Engineer | HTML/CSS/JS implementation | Working UI, event wiring, local persistence and offline cache | Break existing IDs, data hooks or local records |
| Product Memory Custodian | Continuity and decision traceability | Memory ledger, decisions, rationale, risks, open questions and commit log | Mark unverified work as complete |
| Integration Lead | Cross-role coordination and interface contracts | Dependency order, handoff checks, integration plan and release readiness | Allow incompatible outputs or bypass quality gates |
| Independent Design QA | Independent challenge and regression review | Defect log, reproducible tests, acceptance evidence and rejection reasons | Approve untested claims or hide failed checks |

## Stage assignment and handoffs

### Stage 0 — Baseline and inventory
- **Lead:** UX Architect
- **Execution:** Frontend Design Engineer inventories all pages, IDs, event hooks, storage keys, exports, imports, service worker and manifest.
- **Consulted:** Accessibility Designer, Design Systems Specialist.
- **Memory Custodian:** records baseline commit, constraints, risks and existing behavior contract.
- **Integration Lead:** verifies the inventory is complete before any redesign.
- **Deliverable:** source inventory + baseline critique.
- **Gate:** no existing workflow or data hook may be removed without a migration plan.

### Stage 1 — User journeys and information architecture
- **Lead:** UX Architect
- **Execution:** map setup, scope, assessment, evidence, NC, CAPA, verification, report, backup and restore.
- **Consulted:** food safety domain review, Frontend Engineer, Accessibility Designer.
- **Memory Custodian:** records terminology, task priority and decisions.
- **Integration Lead:** checks that every page maps to a user task and has a clear next action.
- **Deliverable:** page map, task flows, state matrix.
- **Gate:** no orphan screen, duplicate destination or dead-end workflow.

### Stage 2 — Art direction
- **Lead:** Creative Director
- **Execution:** Visual Designer develops concept boards; Motion Designer defines illustration and motion language.
- **Consulted:** UX Architect and Accessibility Designer.
- **Memory Custodian:** records the chosen concept and rejected alternatives with reasons.
- **Integration Lead:** checks feasibility against RTL, offline, responsiveness and current HTML structure.
- **Deliverable:** visual concept and screen-level direction.
- **Gate:** concept must be distinctive, legible and technically feasible.

### Stage 3 — Design system
- **Lead:** Design Systems Specialist
- **Execution:** tokens, typography, spacing, grids, controls, forms, tables, status labels, dialogs, empty states and focus states.
- **Consulted:** Visual Designer, Accessibility Designer, Frontend Engineer.
- **Memory Custodian:** records token names and semantic intent.
- **Integration Lead:** checks component contracts and prevents conflicting CSS layers.
- **Deliverable:** tokens, component catalogue and usage rules.
- **Gate:** every component has default, hover, focus, active, disabled and error behavior where relevant.

### Stage 4 — Application shell
- **Lead:** UX Architect
- **Execution:** Frontend Engineer implements header, navigation, active page, mobile navigation and persistent local-state feedback.
- **Consulted:** Visual Designer, Accessibility Designer.
- **Memory Custodian:** records navigation labels and behavior.
- **Integration Lead:** checks page IDs and existing data-page hooks.
- **Deliverable:** desktop and mobile shell.
- **Gate:** navigation is usable by keyboard and touch; no horizontal page overflow.

### Stage 5 — Page redesign and workflow implementation
Each workstream is assigned explicitly:
- **Home / command center:** UX Architect + Visual Designer; data visualization by Motion / Diagram Designer; logic by Frontend Engineer.
- **Assessment setup:** UX Architect + Accessibility Designer; picker interaction by Frontend Engineer.
- **Audit execution:** Food Safety Domain Review + UX Architect; evidence and clause presentation by Visual Designer; implementation by Frontend Engineer.
- **NC / CAPA:** Food Safety Domain Review + UX Architect; stage gates and history by Frontend Engineer; independent review by QA.
- **Document library:** UX Architect + Visual Designer; document authoring, preview, print and export by Frontend Engineer.
- **Reports / backup / restore:** Data/Excel Specialist + UX Architect; integrity and restore behavior by Frontend Engineer.
- **Memory Custodian:** records each page decision, file path, commit and remaining gap.
- **Integration Lead:** validates shared navigation, component contracts and data compatibility across all pages.
- **Deliverable:** functional screens, not static mockups.
- **Gate:** no control may advertise an action that it does not perform.

### Stage 6 — Domain visualizations and motion
- **Lead:** Motion / Diagram Designer
- **Execution:** process flow, factory zones, audit coverage, NC lifecycle and traceability diagrams.
- **Consulted:** domain reviewer, UX Architect, Accessibility Designer.
- **Frontend Engineer:** binds metrics to real local records and preserves offline operation.
- **Memory Custodian:** records which visuals are actual data versus illustrative.
- **Integration Lead:** checks that diagrams do not imply false plant layout or fabricated performance.
- **Deliverable:** accessible, data-backed SVG/CSS diagrams.
- **Gate:** every metric has a source, denominator and empty state.

### Stage 7 — Implementation and data integrity
- **Lead:** Frontend Design Engineer
- **Execution:** small commits, backward-compatible local data normalization, service worker cache updates and no runtime dependencies.
- **Consulted:** Integration Lead, Memory Custodian, QA.
- **Deliverable:** integrated build and migration notes.
- **Gate:** existing records remain readable; offline shell is current; no paid API/CDN/dependency.

### Stage 8 — Independent QA and release
- **Lead:** Independent Design QA
- **Execution:** Playwright smoke tests, viewport checks, accessibility walkthrough, backup/restore, offline reload and regression tests.
- **Consulted:** all specialist roles.
- **Memory Custodian:** records evidence, run IDs, failures and unresolved gaps.
- **Integration Lead:** releases only after every critical gate passes.
- **Deliverable:** QA report, screenshots, successful workflow run and verified deployment state.
- **Gate:** never claim Pages deployment based solely on a source commit or CI success.

## RACI summary

| Work item | Responsible | Accountable | Consulted |
|---|---|---|---|
| Baseline inventory | Frontend Engineer | UX Architect | QA, Accessibility |
| Visual direction | Visual Designer | Creative Director | UX, Motion, Accessibility |
| Design tokens | Design Systems Specialist | Creative Director | Frontend, Accessibility |
| Page flows | UX Architect | Integration Lead | Domain Reviewer, Visual |
| SVG / motion | Motion Designer | Creative Director | UX, Frontend, Accessibility |
| Local data and offline | Frontend Engineer | Integration Lead | Memory, QA |
| Decision continuity | Memory Custodian | Integration Lead | All roles |
| Final acceptance | Independent QA | Integration Lead | All roles |

## Product Memory Custodian protocol
After each stage, record:
1. Decision and date.
2. Reason and evidence.
3. Files and exact commit.
4. Tests executed and result.
5. What remains unverified.
6. Next owner and next gate.

Never infer missing facts, silently overwrite prior decisions, or describe a planned action as completed.

## Integration Lead protocol
For every handoff:
1. Confirm input artifacts and source commit.
2. Check dependencies and preserved interfaces.
3. Integrate one bounded change.
4. Run static checks and browser tests.
5. Record failure before fixing it.
6. Re-run after the fix.
7. Promote only verified output to the next stage.

## Definition of done
A stage is complete only when its deliverable exists in the repository, the memory ledger records it, the relevant tests pass, and the next stage's input is unambiguous. “Looks finished” is not a completion criterion.
