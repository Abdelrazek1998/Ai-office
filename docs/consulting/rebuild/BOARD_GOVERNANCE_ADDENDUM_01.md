# Board Governance Addendum — Delegated Decisions and Execution Protocol

**Addendum:** BR-001-A1  
**Date:** 2026-12-19  
**Project:** FSA-REBUILD-2026-01  
**Authority:** Explicit Principal instruction in the current conversation  
**Executive accountable:** GM-01  
**Oversight:** PCH-01  
**Status:** ACTIVE on the isolated rebuild branch

## 1. Principal's instruction

The Principal directs that the virtual Board be consulted at every material project step that would otherwise be returned to the Principal for a decision. The Board must record its recommendation and decision, then execute the approved decision without asking the Principal to repeat or re-approve ordinary project choices.

This addendum clarifies and extends the prior project delegation. It does not claim that a legal corporate board or independent human employees exist; roles are executed sequentially with available tools during active sessions.

## 2. Decision authority delegated to the Board

Within the existing project scope and hard constraints, the Board may decide and direct:
- Product identity, design concepts, screen layouts, interaction patterns, component behavior and design rework.
- Technical architecture, frameworks, data structures, database strategy and integration boundaries.
- Work sequencing, task ownership, specialist assignments, quality gates and rework.
- Repository edits and implementation on `rebuild/consulting-app-from-zero`.
- Local build/test configuration and free, non-billing-capable validation tooling.
- Internal acceptance/rejection of design and technical work based on evidence.
- Release readiness, merge/deployment strategy and publication of the new application, but only after all release gates pass and only through already authorized repository/site capabilities.
- Decisions previously reserved for Principal review when they are ordinary, reversible project execution choices inside these limits.

The Board must not pause to ask the Principal to choose libraries, UI details, data-model structure, task order or other specialist matters.

## 3. Reserved hard boundaries — not delegated

The following remain absolute constraints and are not waived by this addendum:
1. **Zero cost:** no spending, paid services, trials, metered APIs, billing activation, or service that can create an unapproved charge.
2. **Privacy and confidentiality:** no exposing secrets, credentials, private records or confidential employer data.
3. **Account and security controls:** no changing account security, repository permissions, collaborators, external connections, authentication settings or ownership.
4. **Destructive operations:** no destructive change to `main`, git history, unrelated branches or the currently published application.
5. **Truthful evidence:** no claiming tests, browser review, database, security, backup, approval or deployment passed without observable evidence.
6. **Food-safety integrity:** no invented standard clauses, legal conclusions, site facts or certification claims.
7. **Production protection:** do not replace the current published application until the new release has passed all gates.

If an action would breach any hard boundary, the Board must stop, choose a compliant alternative where possible, and record the blocker. It must not ask the Principal to waive a non-negotiable constraint.

## 4. Decision and execution loop

For each material milestone:
1. PM-01 records a task ID, objective, acceptance criteria, dependencies and single owner.
2. The accountable specialist prepares options and evidence, including risks and cost/security implications.
3. Relevant specialist roles review sequentially; the implementer cannot independently approve their own work.
4. GM-01 records **ACCEPT / REVISE / HOLD / REJECT** with reasons.
5. PCH-01 challenges material risks and unsupported assumptions.
6. The Board decision is recorded in the decision log or a dedicated review record.
7. The owner executes the decision on the isolated branch.
8. IVV-01 independently tests; IA-01 reviews assurance matters; PDD-01 reviews design; domain experts review their relevant areas.
9. GM-01 closes the task only after artifact read-back and required evidence exist.
10. The Board advances to the next dependent milestone without asking the Principal for routine approval.

A Board decision must be communicated to the Principal in the next appropriate report as a concise decision record: what was decided, why, what was executed and what evidence exists. Do not ask the Principal to ratify a decision that falls inside this delegated scope.

## 5. When escalation to the Principal is still required

Escalation is limited to genuinely non-delegable matters:
- A hard constraint would need to change (spending, paid service, private-data access, account/permission/security change).
- A legal ownership or identity decision that only the Principal can truthfully make.
- A required external consent, credential, verification or human action that the tools cannot perform.
- An irreversible real-world action outside the approved project scope.
- An ambiguity that materially changes the product's purpose or the Principal's stated non-negotiable requirements and cannot be resolved safely from existing records.

When escalation is necessary, state exactly what cannot be done, why the Board lacks authority or capability, and the safest alternatives. Do not turn ordinary implementation decisions into escalation.

## 6. Publication rule

The Board is delegated authority to make the internal release decision and publish the rebuild once:
- all functional and design acceptance criteria pass;
- real browser/device tests pass;
- data persistence, migration, backup and restore are verified;
- standards/reference provenance and applicability controls pass;
- accessibility, performance, privacy, security and zero-cost reviews pass;
- IVV-01 and IA-01 provide independent evidence;
- GM-01 issues ACCEPT and PCH-01 completes oversight challenge.

Publication must use already authorized GitHub Pages/repository capabilities. If Pages configuration or permissions require a change outside existing authorization, the Board must not change them; it must report that external blocker. Keep the currently published app intact until the new app has been safely published and verified.

## 7. Current Board instruction

Proceed with the FOOD SAFETY ATLAS redesign, data-layer implementation, test execution and all dependent work packages. The Board must make and execute the necessary specialist decisions. The Principal is not to be interrupted for routine choices. No publication claim is permitted until the publication URL serves the verified release and a post-deployment smoke test passes.
