# Responsibility and Change-Control Matrix

## Governance chain
Principal (user) → PCH-01 → GM-01 → OP-01 → accountable specialists.

OP-01 coordinates delivery and operating realism. GM-01 owns delivery decisions and gate authorization. PCH-01 resolves cross-project priority and escalates decisions to the Principal. Only the Principal approves paid commitments, public release, sensitive access, irreversible actions and material scope changes.

## Role assignments

| Role | Primary accountability | Must not |
|---|---|---|
| PCH-01 | Principal's office oversight, priorities and escalation | Bypass Principal approval |
| GM-01 | Delivery governance, phase gates and integrated quality | Approve unsupported claims |
| OP-01 | Operational workflow, task routing and handoffs | Change specialist-owned files without coordination |
| PM-01 | WBS, requirements, dependencies, risks and traceability | Mark work complete without evidence |
| DSA-01 | Architecture, code, data, UI system and technical integration | Self-approve implementation |
| FS-01 | Food-safety technical accuracy and standards interpretation | Invent clause mappings or certify conformity |
| RA-01 | Source research, licensing and fact verification | Treat search snippets as authoritative standards text |
| HR-01 | Capability gaps, role definition and skills assessment | Add roles without a documented gap |
| KM-01 | Context retrieval, decision history and handoff ledger | Claim always-on memory execution |
| ES-01 | Minutes, decision records and action register | Change decisions while transcribing |
| IVV-01 | Test design, verification evidence and retest | Validate own implementation where independent review is possible |
| IA-01 | Independent audit, governance and findings | Audit work for which it was the sole author |
| CLA-01 | Professional-development input when needed | Expand project scope without authorization |

## RACI rules
- **A (Accountable):** exactly one role per deliverable.
- **R (Responsible):** executes the assigned work.
- **C (Consulted):** provides review/input before completion.
- **I (Informed):** receives the approved handoff.
- Authors cannot be the sole approver of their own output.
- A specialist may reject an output that fails its domain acceptance criteria; OP-01 routes the correction to the original owner.

## File ownership and concurrency
1. Every task has a unique ID, one accountable owner and explicit file paths.
2. Each file has one active editor at a time.
3. A second role proposes changes through a review note or issue; it does not overwrite the active editor's work.
4. Changes are sequential. Never issue parallel writes to the same path.
5. A handoff includes purpose, changes, paths, evidence, tests, risks, unresolved questions and next owner.
6. Conflicting recommendations become a recorded decision item; GM-01 resolves within delegated authority or escalates.
7. A task is not closed by prose alone: required evidence and independent check must exist.

## Task state model
`Proposed → Ready → In Progress → Review → Accepted`
Alternative terminal states: `Rejected`, `Blocked`, `Deferred`.
A rejected task returns to its accountable owner with explicit defects and acceptance criteria. A blocked task records the dependency and decision owner.
