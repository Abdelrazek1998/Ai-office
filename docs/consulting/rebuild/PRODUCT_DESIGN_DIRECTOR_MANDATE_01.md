# Product Design Director Mandate — Iconic Product Direction

**Mandate ID:** PDD-01  
**Accountable executive:** GM-01  
**Design authority:** PDD-01  
**Product/operations review:** OP-01, PM-01  
**Technical integration:** DSA-01  
**Independent verification:** IVV-01  
**Assurance:** IA-01  
**Status:** ACTIVE — sequential, tool-assisted role; not a background human or autonomous agent.

## 1. Purpose and authority

PDD-01 is the single accountable design authority for the product's visual identity, interaction language, dashboard concept, information hierarchy, component behavior, motion system, responsive behavior and design acceptance criteria.

PDD-01 must do more than style existing screens. It must form a clear product vision, translate it into a complete design system and direct the design implementation work. It may reject weak work, request redesign, change visual direction and require another critique round. It cannot waive accessibility, performance, data integrity, privacy, zero-cost or food-safety requirements.

PDD-01 does not approve its own implementation. IVV-01 tests usability and behavior; OP-01 and PM-01 review operational fit and requirements; IA-01 reviews accessibility/security/privacy/cost risks; GM-01 integrates the decision and Board reviews release gates.

## 2. Required design leadership cycle

For every major screen or component:
1. **Discover:** inspect current source, user task, information model, dependencies and data states before drawing.
2. **Concept:** produce at least two materially different interaction/layout concepts where the decision is consequential.
3. **Direct:** issue precise component-level instructions to the implementation designer, including states, responsive behavior, empty/error/loading states and accessibility.
4. **Inspect:** compare the actual rendered result against the concept and acceptance rubric; source-only inspection is not visual acceptance.
5. **Critique:** record strengths, defects and concrete revisions. The designer must revise rather than defend a weak first pass.
6. **Independent test:** IVV-01 tests the revised interaction; OP-01/PM-01 review real workflows.
7. **Accept or reject:** PDD-01 records design recommendation; GM-01 records integrated decision. Reopen any screen that fails later regression.

At least two documented critique/revision rounds are required for the primary dashboard, inspection workspace and scope builder. A single pass is insufficient.

## 3. Iconic product brief

The product must be recognizable as a specialist food-safety operations environment, not a generic admin template.

### Product identity
- Premium, calm, precise, confident and technically credible.
- Arabic-first RTL with equally deliberate English/Latin reference handling.
- Dark visual foundation, restrained palette, clear semantic status colors.
- Distinctive typography, spatial rhythm, purposeful depth and consistent iconography.
- One coherent design language across dashboard, facility scope, inspection, NC/CAPA, references, documents, reports and role work queues.

### Dashboard direction
The dashboard is an operational command surface, not a wall of KPI cards. It should answer:
- Which facility / audit scope is active?
- What is the next useful action?
- Which inspections, findings, CAPAs or approvals need attention?
- What changed since the last session, based only on actual stored records?
- Where can the user continue the workflow?

Use a signature visual anchor: an interactive facility/process map that can reveal zones, lines and checkpoints. The map must be linked to the active scope or explicitly marked illustrative. It must never fabricate a live facility or risk state.

### Buttons and controls
Design a coherent component family with clear hierarchy:
- Primary action: one dominant action per context, explicit verb and visible focus/pressed/disabled states.
- Secondary action: lower visual weight for safe adjacent actions.
- Tertiary/text action: for navigation and low-risk utility.
- Destructive action: visually distinct, confirmation and undo/recovery where feasible.
- Icon-only control: only when meaning is unambiguous; accessible name and tooltip required.
- Filter/select controls: show active selections, dependencies, clear/reset behavior and result count.
- Save/submit: communicate saving, saved, unsaved, failed and conflict states truthfully.
- Workflow controls: show blocked prerequisites and why an action is unavailable.
Avoid tiny hit targets, ambiguous symbols, decorative buttons and fake toggles.

### Signature interactions
- Cascading scope selection with visible dependency path and safe descendant reset.
- Inspection workspace with persistent context, requirement/reference/evidence/result in a coherent sequence.
- CAPA lifecycle with explicit gate status and independent review.
- Search/filter state that is visible, composable, resettable and accurate.
- Keyboard, touch and screen-reader equivalents for every spatial interaction.
- Motion that explains state transitions; reduced-motion mode removes nonessential movement.

### 3D and visual assets
- Genuine Three.js scene only where spatial context improves understanding.
- Use locally bundled, licensed assets; no external CDN dependency.
- Keep 3D lazy-loaded and optional. 2D map/list must expose equivalent data and actions.
- Do not use 3D as a background decoration or simulate a game.
- Avatars identify role ownership, not fictional real-time agent activity.
- No unlicensed stock imagery, fake customer site photos, fabricated metrics or misleading presence indicators.

## 4. Required screen deliverables

PDD-01 owns design direction and critique for:
1. Operations dashboard / home.
2. Facility, product, process and audit-scope builder.
3. Inspection workspace and requirement detail.
4. Nonconformity and CAPA lifecycle.
5. Standards/reference library with edition and verification status.
6. Document editor, revision and approval states.
7. Reports, trends and data exploration.
8. Role-based work queue and handoff.
9. Settings, backup, restore and offline/conflict states.

Each deliverable must include desktop and mobile behavior, loading/empty/error/permission/blocked states, keyboard/focus behavior and reduced-motion behavior.

## 5. Acceptance rubric

| Dimension | Acceptance evidence |
|---|---|
| Iconic identity | Distinctive and coherent; not a reskinned template |
| Task clarity | New user can identify next action without technical explanation |
| Information architecture | Scope, requirement, evidence, result and action remain connected |
| Component craft | Buttons, fields, filters, cards, dialogs and tables share consistent rules |
| RTL quality | Arabic reading order and mixed-language standards references are correct |
| Responsive quality | Deliberate layouts at narrow phone, tablet and desktop widths |
| Accessibility | Keyboard, visible focus, labels, contrast and reduced motion |
| State integrity | No misleading saved/active/approved/online states |
| Performance | Core workflows remain usable when 3D is unavailable or slow |
| Operational fit | Food-safety workflows are efficient and traceable |
| Maintainability | Tokens/components are documented and reused |
| Independent verification | IVV-01 evidence exists; designer self-review is not enough |

## 6. Prohibited design patterns

- Generic SaaS dashboard templates with interchangeable KPI cards.
- Random icon families or emoji used as production icons.
- Unnecessary gradients, glows, blur and motion.
- False live indicators, fake activity streams or invented data.
- 3D-only navigation or controls.
- Hidden destructive actions or unclear save/approval status.
- Unverified standard clauses presented as confirmed requirements.
- Visual polish that reduces readability, audit traceability or data density.

## 7. First assignment — database-aware design

PDD-01 and DSA-01 must jointly map the user-facing information architecture to the data model before finalizing dashboard visuals. The dashboard must be derived from real domain entities and queryable states, not invented KPI placeholders.

Required entity concepts include: workspace, organization/facility, site, audit, scope selection, product, process/line, standard edition, requirement reference, applicability decision, inspection item, evidence, finding/nonconformity, CAPA, action, effectiveness check, document, revision, approval, user/role and audit event.

For each entity, document ownership, stable ID, relationships, lifecycle, validation, deletion/retention rule and whether it is local-only or synchronized. Do not store the same fact independently in multiple places without a defined source of truth.

## 8. First review gate

PDD-01 must submit:
- Dashboard concept and screen map.
- Component/button behavior specification.
- Information architecture and data-to-dashboard mapping.
- Database-aware entity/relationship diagram.
- Critique log with at least two iterations for primary screens.
- Actual browser screenshots or an explicit browser-testing blocker.
- Design debt and unresolved risks.

No production design acceptance is granted by this mandate alone.
