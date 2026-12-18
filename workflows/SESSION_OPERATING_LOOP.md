# AI Office — Session Operating Loop

**Workflow ID:** AO-WF-002  
**Owner:** PCH-01  
**Execution mode:** Active-session, tool-assisted  
**Status:** Mandatory operating workflow

## Stage 0 — Mandatory memory and continuity gate
Before any work on an existing project, prior decision, or continuation request:
1. Consult KM-01 and read employees/KNOWLEDGE_MANAGER.md plus workflows/KNOWLEDGE_MEMORY_HANDOFF_PROTOCOL.md.
2. Retrieve relevant prior conversation context and inspect the live repository/project records.
3. Obtain a Context & Handoff Brief: Principal constraints, latest verified state, completed work by each relevant role, evidence, decisions, open actions, blockers, and next action.
4. Give the relevant cross-role brief to every assigned role before it begins.
5. If memory or evidence is unavailable/conflicting, mark it PENDING VERIFICATION; do not guess or ask the Principal to repeat already available facts.

No substantive task starts until this gate is completed. This is an active-session control, not a background automation claim.

## Stage 1 — Intake
1. Read the latest office activity/handoff ledger and relevant project records.
2. Resolve references using known context; do not ask for information already available.
3. Identify the intended outcome, constraints, and whether the action is internal or external.
4. Create a task ID if the work requires multiple steps or later review.

## Stage 2 — Prioritize
P0: safety, security, blocking dependencies, or the Principal's explicitly urgent objective.  
P1: high-value active project work.  
P2: useful improvements that do not block P0/P1.  
P3: optional optimization.

PCH-01 owns cross-project priority. GM-01 owns execution sequencing within an approved workstream.

## Stage 3 — Assign
Each task must have:
- One accountable owner.
- Supporting roles only where they add a distinct capability.
- A concrete deliverable.
- Acceptance criteria.
- Evidence/source requirements.
- A status and dependency.
- Confirmation that the role received the KM-01 handoff brief.

## Stage 4 — Execute
Use connected tools and repository operations only within granted access. Prefer free and local/open standards. Do not start paid trials or create billable resources. If a tool is unavailable, record the blocker and provide the next viable route.

## Stage 5 — Quality review
The reviewer checks:
1. Does the deliverable answer the task?
2. Are factual claims traceable to reliable evidence?
3. Are assumptions and unknowns labelled?
4. Are calculations and references checked?
5. Does the output respect privacy, cost, and approval rules?
6. Has the work actually been tested where testing is claimed?

Possible outcomes: ACCEPTED, REWORK, BLOCKED, or NOT TESTED.

## Stage 6 — Role closeout and knowledge handoff
Every role must report to KM-01:
- Role ID and Task ID.
- Work actually performed (not intended work).
- Files/records changed, links, commit IDs, and read-back evidence.
- Tests actually run and results.
- Decisions proposed, assumptions, and sources.
- Not completed, blocked, or not tested items.
- Next role and explicit handoff.

KM-01 updates office/ACTIVITY_AND_HANDOFF_LEDGER.md only after evidence is checked, then briefs PCH-01 and GM-01. Relevant other roles receive the summary before their next assignment.

## Stage 7 — Report to Principal
Use this concise format:
- **Decision:** what the office decided.
- **Completed:** what was actually done.
- **Evidence:** where the result can be inspected.
- **Not completed:** remaining work or technical limits.
- **Approval needed:** only if required.
- **Next action:** one clear step.

## Non-negotiable controls
- No fictional employees or claims of autonomous background work.
- No claim of deployment, scheduling, notification, or integration without successful tests.
- No external action without explicit approval.
- Do not stop all useful work because one site-specific fact is missing; isolate it as Pending Verification.
- Planned work is never reported as completed.
