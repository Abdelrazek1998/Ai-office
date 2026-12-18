# CROSS-MODEL COORDINATION PROTOCOL

## Purpose
Coordinate Claude, ChatGPT, and other AI assistants without pretending they share memory, tools, accounts, or a live agent bus.

## Work cycle
1. **Principal intake:** The Principal provides the desired outcome to the Office.
2. **Context retrieval:** KM-01 checks the current repository and relevant project decisions.
3. **Task design:** GM-01/PM-01 creates a bounded task order with acceptance criteria.
4. **HR onboarding:** HR-01 chooses the role and skill pack before execution.
5. **Manual dispatch:** The Principal pastes the task order, role card, and skill references into the selected AI assistant.
6. **Execution:** The worker performs only the assigned scope and returns the required handoff.
7. **Evidence intake:** The Principal brings the handoff back to the Office. The Office verifies claims against the repository and accessible evidence.
8. **Independent review:** QA/IVV/IA or a competent specialist reviews work; the implementer cannot be the sole approver.
9. **Correction loop:** Rejected work returns to the same worker or a better-qualified worker with explicit findings.
10. **Integration:** KM-01 records verified changes and prepares the next role's context.
11. **Management release:** GM-01 integrates and recommends ACCEPT / REWORK / HOLD.
12. **Principal decision:** Only the Principal authorizes consequential external actions and final release where required.

## Handoff packet
Every transfer between models must contain:
- Task ID and current status.
- Objective and acceptance criteria.
- Current repository URL, branch, and latest verified commit.
- Relevant decisions and constraints.
- Exact files/sources to inspect.
- Completed work and evidence.
- Known defects, assumptions, and blockers.
- Exact requested action and expected output.
- Prohibited actions.

## Conflict resolution
When two models disagree:
1. Do not average opinions.
2. Identify the exact disputed claim or implementation.
3. Compare evidence, source authority, version, and test reproducibility.
4. Ask a third competent reviewer to examine the disputed point where needed.
5. Preserve both positions and record the decision rationale.
6. Escalate to the Principal if the decision changes scope, cost, privacy, external commitments, or normative interpretation.

## No fabricated orchestration
- The Office cannot see an external model's private session unless the Principal shares its output or a supported connector exposes it.
- A GitHub prompt file is a human-readable instruction, not a remote command.
- Do not describe manual copy/paste as automatic integration.
- Do not say a worker is online, hired, trained, or connected unless that state was technically verified.
- No scheduled or background execution is implied.

## GitHub collaboration rules
- External worker should work on a dedicated feature branch.
- Read the latest default-branch state before branching.
- Avoid direct commits to main.
- Open a PR with summary, tests, risks, and screenshots only when genuine screenshots exist.
- Never merge or deploy without explicit approval.
- Keep prompts, role cards, skills metadata, and sanitized work artifacts in the repository; keep secrets and confidential records out.
