# Standard Task Workflow — Mandatory Quality Gates

**Owner:** GM-01  
**Control:** No task may be reported COMPLETE or APPROVED merely because an owner was assigned or a draft was written.

## 1. Intake and acceptance criteria
Capture objective, output, deadline if stated, constraints, approval needs, evidence requirements, risk, and acceptance criteria before assignment.

## 2. Classification and assignment
GM-01 assigns one accountable owner and only necessary supporting roles. Every assignment includes:
- Task ID and accountable owner.
- Concrete deliverable and controlled location.
- Objective acceptance criteria.
- Required source/evidence and test method.
- Technical reviewer (IVV-01 or competent specialist).
- Process/document inspector (IA-01 where applicable).
- Independence rule and escalation route.
- Due condition, dependencies and status.

## 3. Execution and owner self-check
Owner executes and submits evidence, not merely a narrative of intended work. Owner checks completeness, sources, assumptions, privacy, cost, links, file integrity and test results.

## 4. Technical verification — IVV-01
IVV-01 records criteria, evidence sampled, checks/tests performed, findings, disposition and rationale. Outcomes: ACCEPTED, REWORK, BLOCKED, or NOT TESTED. Technical verification must not be claimed if no test/evidence was examined. IVV-01 must not be the sole independent verifier of controls they designed or implemented.

## 5. Internal inspection — IA-01
IA-01 inspects process compliance, document control, traceability, records, change history, hold/release links, CAPA and closure evidence as relevant. IA-01 must not audit their own work or implementation. Desk inspection must not be described as factory inspection or certification audit.

## 6. Correction and corrective action
For each nonconformity:
1. Record requirement/criterion, objective evidence and clear NC statement.
2. Apply immediate correction/containment where needed.
3. Analyze root cause (e.g. Five Whys/Fishbone).
4. Define action addressing the root cause, owner, due condition, evidence and independent verifier.
5. Implement and retain evidence.
6. Verify implementation and effectiveness independently.
7. GM-01 accepts/rejects closure; unresolved evidence keeps action OPEN.
Correction alone is not corrective action. HOLD is containment, not closure.

## 7. Management release gate — GM-01
GM-01 may release only when:
- Owner submission and self-check are evidenced.
- Required technical review is ACCEPTED.
- Required IA inspection is completed with no unresolved blocking finding.
- Corrections are verified.
- Required tests pass and evidence is read back.
- Privacy, zero-cost and approval constraints are met.
- Open residual risks are disclosed and authorized.

If any gate fails, status is REWORK or BLOCKED. GM-01 records the decision and evidence.

## 8. Principal reporting — PCH-01
PCH-01 receives only the management decision, completed work, evidence links, open findings/actions, and decisions actually requiring the Principal. Never present planned work as complete.

## Status vocabulary
- NOT STARTED — no work performed.
- ASSIGNED — owner named; work not necessarily started.
- IN PROGRESS — execution underway.
- SUBMITTED FOR REVIEW — owner submitted output/evidence; reviews not complete.
- REWORK — review found issues requiring correction.
- BLOCKED — missing evidence, input or approval prevents progress.
- VERIFIED — specified checks/tests passed; does not imply management approval.
- APPROVED — GM-01 accepted after all required gates.
- CLOSED — corrective action effectiveness verified and closure authorized.
- NOT TESTED — artifact exists but relevant test did not run.

Use templates/TASK_CARD.md and templates/QUALITY_REVIEW_REPORT.md. Every handoff must be recorded by KM-01 after evidence/read-back.
