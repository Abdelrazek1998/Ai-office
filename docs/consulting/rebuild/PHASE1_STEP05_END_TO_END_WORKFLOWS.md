# Phase 1 — Step 05: End-to-End Product Workflows

**Owner:** OP-01  
**Review:** PM-01, FS-01, DSA-01, IVV-01

## Primary workflow: establish → scope → inspect → improve → report

```mermaid
flowchart TD
 A[Create establishment profile] --> B[Select audit purpose and scope]
 B --> C[Choose industry / category]
 C --> D[Choose products and processes]
 D --> E[Resolve applicable standards and PRPs]
 E --> F[Review scope and start audit]
 F --> G[Inspect requirement]
 G --> H{Assessment result}
 H -->|Conforming| I[Record objective evidence]
 H -->|Nonconformity| J[Create finding and evidence]
 H -->|Not applicable| K[Record rationale]
 H -->|Not assessed| L[Keep open and show coverage gap]
 I --> M[Save audit state]
 J --> N[Containment and correction]
 N --> O[Root-cause analysis]
 O --> P[Corrective-action plan and owner]
 P --> Q[Implementation evidence]
 Q --> R[Independent effectiveness verification]
 R --> S{Effective?}
 S -->|No| O
 S -->|Yes| T[Close finding]
 K --> M
 L --> M
 T --> M
 M --> U[Review coverage and open issues]
 U --> V[Generate traceable report]
 V --> W[Export / backup / archive]
```

## Workflow A — Establishment setup and scope

1. Create establishment profile with required identity and location details.
2. Select audit purpose: internal, supplier, readiness, certification-context support or other explicitly defined purpose.
3. Select food-chain activity/category; show scope caveats where category depends on product characteristics or activity.
4. Select product families and processes/lines through searchable, touch-friendly controls.
5. Resolve applicable common and sector-specific PRP references based on activity.
6. Select standards and audit modules.
7. Present a human-readable scope summary and unresolved applicability questions.
8. Start audit only after required scope fields are valid.

**Failure handling:** changing a parent selection invalidates incompatible child choices and explains what changed. Unknown/ambiguous categories remain flagged for expert review rather than being forced into a guessed category.

## Workflow B — Inspection execution

1. Show one requirement at a time or in a clear section list.
2. Display requirement wording, source, edition, clause and verification status separately.
3. Let auditor select conforming, nonconformity, N/A or not assessed.
4. Require objective evidence or a reason where the assessment type needs it.
5. Allow photos/files/notes only within the approved storage capability; if only local storage is supported, explain its limits.
6. Allow related requirements to be opened without merging their clause identities.
7. Save progress and show save status.
8. Show completion and coverage separately from conformity percentage.

**Safety:** N/A requires a rationale; not assessed remains an open coverage gap; a missing reference cannot silently be treated as verified.

## Workflow C — Nonconformity and CAPA

1. Create a finding from an assessed requirement.
2. Capture objective evidence, exact verified reference, finding statement and risk/impact.
3. Assign severity using the applicable scheme/rules and record rationale; do not infer a grade without a human decision.
4. Record containment and correction.
5. Record root-cause analysis and supporting evidence.
6. Assign corrective action, owner and due date.
7. Attach implementation evidence.
8. Define measurable effectiveness criteria and verification method.
9. Assign independent verifier.
10. Close only after verifier records evidence and accepts effectiveness.
11. If ineffective, reopen/extend root-cause and action cycle.
12. Preserve history of changes and closure decisions.

## Workflow D — Controlled document lifecycle

1. Create document from a template or blank controlled record.
2. Identify document type, owner, code, revision, status and applicable process.
3. Draft editable sections and linked records.
4. Submit revision for review.
5. Reviewer records comments; author updates and resubmits.
6. Authorized approver accepts or rejects.
7. Approved revision receives effective date and supersedes prior active version.
8. Provide readable preview and print/export.
9. Keep drafts clearly distinct from approved controlled documents.

## Workflow E — Reporting and recovery

1. Validate audit scope and required fields.
2. Display assessed population, coverage, findings and open actions with clear denominators.
3. Include source traceability and evidence links.
4. Explicitly state report limitations and unverified mappings.
5. Export report without implying certification.
6. Create backup with schema/version metadata.
7. Preview restore: number/type of records, conflicts and validation warnings.
8. Confirm replacement only after user approval; failed restore must not destroy existing data.

## Workflow F — Team/role representation

- Show role avatar/name only as a representation of assigned responsibility.
- Distinguish assigned, awaiting review, blocked and completed states.
- Never show fabricated live presence, autonomous activity or completed work.
- In the current static app, roles are workflow labels only unless secure authentication and server-side authorization are implemented.

## Step 05 acceptance

- [x] Core user journey and exception states are mapped.
- [x] Evidence, traceability and independent CAPA verification are explicit.
- [x] Report and backup/restore flows are included.
- [x] Team representation cannot imply unsupported multi-user functionality.
- [ ] Detailed screens and transition tests: later build and verification phases.
