# Knowledge, Memory & Cross-Role Handoff Protocol

**Workflow ID:** AO-WF-003  
**Owner:** KM-01  
**Authority:** PCH-01  
**Status:** Mandatory office control  
**Cost:** Zero-cost; uses only available conversation context and existing repository records.

## 1. Trigger
Run this protocol:
- At the start of every new session involving existing work.
- Before continuing any project, task, decision, or previous deliverable.
- Before assigning a task to any role.
- Whenever the Principal says "continue", "check the previous chat", "ask the memory employee", or refers to prior decisions.
- Before reporting progress or claiming completion.

## 2. Retrieval order
1. Read the latest available operating board and canonical handoff ledger.
2. Read `knowledge/AI_OFFICE_MASTER_CONTEXT.md` for the public-safe project mission, constraints, repository state and priorities.
3. For training/capability tasks, read `employees/TRAINING_MANAGER.md` and `knowledge/TR01_TRAINING_CONTEXT_REGISTER.md`.
4. Retrieve relevant prior conversation and personal context where available, using only context relevant to the task.
5. Inspect the live repository and exact files involved.
6. Check latest task cards, commits, read-backs, and review records.
7. Compare evidence dates and identify conflicts.

If a source is unavailable, state the limitation; do not guess.

## 3. Mandatory Context & Handoff Brief
Before work begins, KM-01 briefs the assigned role and PCH-01 with:
- Relevant Principal instructions and constraints.
- Exact active repository/project and current verified state.
- What each relevant role has completed, with evidence.
- Existing decisions and whether approved, provisional, or pending.
- Open actions, blockers, dependencies, and prior failed attempts.
- Files that must not be duplicated or overwritten.
- Required output and acceptance criteria.

No role starts until this brief is supplied in the active session. This is a process gate, not a background automation claim.

## 4. Role closeout
Each role returns a structured closeout:
- Role ID / Task ID / date.
- Completed work and evidence.
- Files changed and commit/read-back evidence.
- Tests run and results.
- Not completed / blocked / not tested.
- Assumptions and items needing approval.
- Next-role handoff.

Planned work must never be recorded as completed.

## 5. Cross-role awareness
KM-01 maintains `office/ACTIVITY_AND_HANDOFF_LEDGER.md` as the canonical handoff ledger and keeps the public-safe master context synchronized with verified project decisions. The older `workflows/OFFICE_ACTIVITY_HANDOFF_LEDGER.md` is a historical/import source unless explicitly reconciled.

For training work, TR-01 must use the existing training context register, preserve failed attempts and rework history, and send verified assessment results to KM-01. HR-01 reviews role capability; GM-01 retains deliverable acceptance authority. Before any role receives a new assignment, it gets the relevant summary of other roles' work to prevent duplicate effort and contradictory decisions.

PCH-01 receives an office-wide digest. GM-01 receives task-level status, quality findings, and delivery blockers. Specialists receive only relevant context needed for their work.

## 6. Status vocabulary
- **VERIFIED:** directly checked in an authoritative source or by successful read-back/test.
- **REPORTED:** stated by the Principal or a role but not independently verified.
- **PLANNED:** intended, not executed.
- **BLOCKED:** execution cannot proceed.
- **PENDING VERIFICATION:** evidence is incomplete or conflicting.
- **NOT TESTED:** artifact exists but the relevant test has not run.

## 7. Handoff ledger template
| Date | Task | Role | Actual work | Evidence | Status | Open issue | Next owner |
|---|---|---|---|---|---|---|---|

Update only after checking the actual output. Never expose secrets or confidential factory data in this public repository.

## 8. Limits
- KM-01 is a virtual role activated during tool-assisted sessions, not an always-on worker.
- It cannot retrieve inaccessible deleted chats, private external app data, or files not connected/provided.
- It cannot guarantee persistent ChatGPT memory updates from a repository commit.
- This protocol does not create automatic notifications or background synchronization.
