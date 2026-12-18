# Knowledge and Records Policy

## Actual repository structure
- Root: `README.md`, `OFFICE_CHARTER.md`, `AGENTS.md`, `SECURITY.md`.
- `employees/`: canonical role charters and roster.
- `knowledge/`: reusable, non-sensitive context and knowledge policy.
- `office/`: operating board, decision/escalation rules, zero-cost policy and activity ledger.
- `workflows/`: task, session and handoff procedures.
- `templates/`: task and quality-review templates.
- `tasks/`: task-specific briefs and assessments.
- `projects/FSSC22000_V7/`: FSSC project documents, registers, reports, tools and tests.
- `docs/`: static dashboard and design system.
- `INTEGRATION/`: upstream source and adoption register.
- `MIGRATION/`: source/target reconciliation.
- `.agents/skills/`: local project instructions for compatible coding environments; these do not activate in ChatGPT automatically.

Do not create a parallel folder tree unless the Principal approves a repository reorganization.

## Naming
Use descriptive stable filenames. For version-controlled records, include document ID, revision, owner, status, source and exact repository path in the document register. Do not rename a controlled file without updating every link and register entry.

## Record status
Use record lifecycle states such as DRAFT, UNDER_REVIEW, APPROVED_REFERENCE, SUPERSEDED and ARCHIVED. Use PLANNED — NOT CREATED for intended records without an actual file. Keep record lifecycle separate from task workflow states in `workflows/TASK_WORKFLOW.md`.

## Traceability
Material factual claims must be traceable to a source or labelled USER-PROVIDED / ASSUMPTION / ESTIMATE / PENDING VERIFICATION. Record source date and version. For standards, record edition/version and clause/section where available. The document register must distinguish an existing file from a planned record and provide the exact repository path.

## Change control
Do not silently overwrite approved technical documents. Record what changed, why, who reviewed it, and the new version. Preserve prior versions where practical. Never delete records without explicit user approval.

## Data protection
Do not commit credentials, tokens, passwords, identity documents, sensitive personal profile data, or confidential employer/customer/supplier/site records. Use sanitized generic examples. Treat public Git repositories as internet-accessible.
