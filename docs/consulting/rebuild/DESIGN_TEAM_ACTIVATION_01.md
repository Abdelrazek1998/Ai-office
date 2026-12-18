# Integrated Design Team Activation — 01

Status: ACTIVE FOR THIS PROJECT WORKSTREAM
Governance: subordinate to the existing Operating Board and release constraints
Date: 2026-12-19

## 1. Team roster and decision rights

These are sequential virtual specialist roles performed through the available tools and review steps in this project. They are not human employees or autonomous background agents. A role may challenge another role's work; the implementer may not self-approve.

| Role ID | Function | Owns | Independent review / gate |
|---|---|---|---|
| DD-01 | Design Director | Design strategy, visual direction, design quality, review coordination | Approves design deliverables after specialist reviews |
| SPD-01 | Senior Product Designer | End-to-end screen design, hierarchy, wireframes, responsive composition | Reviews task fit and visual consistency |
| UXR-01 | UX Researcher | User hypotheses, research plan, evidence synthesis, usability findings | Rejects unsupported user claims |
| UXA-01 | UX Architect | IA, navigation, journeys, flows, content hierarchy | Approves IA and flow completeness |
| UI-01 | UI Designer | Visual language, components, iconography, layout and states | Checks consistency against design system |
| IXD-01 | Interaction Designer | Interaction contracts, transitions, feedback, empty/error/loading states | Checks state coverage and recoverability |
| DSE-01 | Design System Engineer | Tokens, reusable components, CSS architecture, documentation | Checks implementation fidelity and reuse |
| A11Y-01 | Accessibility Specialist | Semantic structure, keyboard, focus, contrast, motion, screen-reader behavior | Independent accessibility gate |
| QAD-01 | QA Designer | Visual regression, screen coverage, responsive and interaction test matrix | Independent design QA gate |

## 2. Sequential workflow

1. UXR-01 and UXA-01 audit the existing experience and establish evidence boundaries.
2. UXA-01 submits IA and user flows.
3. SPD-01 submits low-fidelity wireframes for every current screen.
4. DD-01 reviews strategy and approves/revises IA and wireframes; OP-01 checks operational fit.
5. UI-01 and IXD-01 specify the visual system and interaction behavior.
6. DSE-01 implements shared tokens/components; SPD-01 checks screen fidelity.
7. A11Y-01 performs independent accessibility review.
8. QAD-01 runs the design test matrix and visual review.
9. DD-01 submits the package to OP-01 and GM-01 for acceptance or revision.
10. IVV-01 / IA-01 independently verify release-critical claims and risk controls.

No stage advances while its required reviewer has an unresolved blocking finding.

## 3. Current stage outcomes

### Stage 1 — Source-based audit and research baseline
- UXR-01: ACCEPT WITH LIMITATIONS. Current evidence is repository/source-based; no human interviews or analytics are present. User archetypes remain hypotheses.
- UXA-01: ACCEPT WITH REVISION. Six existing routes were inventoried; architecture and flows documented as proposed pending real-user validation.
- OP-01: ACCEPT WITH CONDITIONS. Existing workflows and local-only limitations must remain visible; document control must not be represented as implemented.
- DD-01: ACCEPT FOR LOW-FIDELITY DESIGN ONLY. No visual redesign sign-off at this stage.
- GM-01: PROCEED TO IA/WIREFRAME REVIEW. No release authorization.

### Stage 2 — IA and wireframe submission
Submitted:
- `INFORMATION_ARCHITECTURE_USER_FLOWS_01.md`
- `WIREFRAMES_ALL_SCREENS_01.md`
- `UX_RESEARCH_PERSONAS_JOURNEYS_01.md`

Review conditions:
- User validation remains outstanding.
- All six current routes are represented.
- Future document control, uploads, multi-user and cloud capabilities remain explicitly nonfunctional.
- Mobile drawer must be dismissible and accessible.

### Stage 3 — Design system submission
Submitted:
- `DESIGN_SYSTEM_ATLAS_01.md`
- `CTRL_UX_METHOD_ADAPTATION_01.md`

DD-01 preliminary decision: ACCEPT DIRECTION / REVISE IMPLEMENTATION. The FOOD SAFETY ATLAS identity is accepted as the design direction, but full tokenization, component coverage, visual iteration and responsive/accessibility acceptance remain incomplete.

## 4. Escalation and release rules

- Blocking accessibility, data integrity, evidence provenance, security or misleading UX defects stop acceptance.
- All findings must include evidence, severity, owner, fix and retest.
- No fake personas, user research, usage metrics, team activity or compliance status.
- No paid services, external CDNs, remote fonts or metered APIs.
- Preserve existing functionality and local data model unless a reproducible defect or approved migration plan justifies change.
- The published app and main branch remain untouched until all release gates are passed.


## 5. Canonical product correction — BR-UX-03

The initial UX package used the prototype's six route IDs. A full repository audit found that the canonical application has a different and richer six-route structure:
- home
- setup
- audit
- nc
- library
- reports

The prototype is explicitly an experimental visual surface and must not replace the canonical application. The team corrected the IA, user journeys and wireframes to cover the canonical routes and their existing controls/data hooks. The canonical data contract is localStorage-backed and must be preserved.

### Updated team decisions
- UXA-01: ACCEPT revised IA v02 for source-based baseline; human card sorting/tree testing still pending.
- SPD-01: ACCEPT revised wireframes v02 for all six canonical routes.
- UXR-01: ACCEPT revised journeys v02; no direct user evidence is fabricated.
- DSE-01: REVISE design system v01 to align with Operations Studio v2 light palette and existing tokens.
- DD-01: ACCEPT light Operations Studio v2 as canonical visual base; FOOD SAFETY ATLAS remains a brand/interaction layer, not a competing dark theme.
- OP-01: ACCEPT canonical app as behavior/data baseline; prototype cannot replace audit, CAPA, document editor, reports, restore or offline behavior.
- GM-01: PROCEED WITH CONTROLLED SYNC of main-branch canonical visual assets and test coverage onto the isolated rebuild branch. Do not modify main or the public app.
