# Phase 1 — Step 07: Domain Data Model

**Owner:** DSA-01  
**Domain review:** FS-01 / OP-01  
**Validation review:** IVV-01

## 1. Existing persisted shape observed

The current app normalizes a local database object containing three principal collections:
- `audits[]`
- `ncs[]`
- `docs[]`

Audit records contain establishment/context fields, selected products/processes, sections and question items. Question items contain assessment status, evidence and reference fields. NC records link to an audit and question and contain description, clause, owner, due date, correction, root cause, action, implementation evidence, effectiveness, verifier, grade, status and history. Document records contain code/type/title/description, version/revision/state, approver fields and structured content sections.

This is the observed legacy shape, not yet the final target schema.

## 2. Proposed target domain entities

| Entity | Purpose | Key relationships |
|---|---|---|
| Workspace | Logical local workspace boundary | Owns establishments, users/role assignments and settings |
| Establishment | Site identity, location, activities and scope context | Has products, processes, audits and documents |
| Product | Product family with attributes relevant to applicability | Belongs to establishment; associated with processes and audit scope |
| Process / Line | Manufacturing or service operation, line and flow stage | Belongs to establishment; handles products and equipment |
| Standard Source | Controlled source identity, publisher, edition and license status | Owns requirements and source revisions |
| Requirement | Original audit criterion with stable ID | Has one primary reference and zero or more related references |
| Applicability Rule | Defines sector/product/process applicability | Evaluated against establishment and audit scope |
| Audit | A dated assessment with purpose, scope, team and state | Belongs to establishment; contains audit sections/items and findings |
| Audit Requirement Assessment | One requirement's state and evidence within one audit | Links audit + requirement; has result, evidence, notes and history |
| Evidence | File, photo, observation, measurement or record reference | Linked to assessment, finding, CAPA or document; has metadata and storage location |
| Finding / NC | A nonconformity or other finding | Links to audit assessment and verified source mapping |
| CAPA Action | Containment, correction, root cause, action and verification stages | Belongs to finding; assigned to owner and independent verifier |
| Controlled Document | Procedure, form, checklist, record or manual | Has revisions, owner, review and approval lifecycle |
| Document Revision | Immutable revision snapshot | Belongs to document; includes content, author, review and approval events |
| Report | Generated view of a specific audit state | Links audit, scope, requirement assessments, findings and source metadata |
| Audit Event | Traceable event for sensitive state changes | Links actor/role, entity, timestamp and before/after context |
| Backup Package | Versioned export of workspace data | Contains schema version, export metadata, payload and integrity metadata |

## 3. Relationship model

```mermaid
erDiagram
 WORKSPACE ||--o{ ESTABLISHMENT : contains
 ESTABLISHMENT ||--o{ PRODUCT : offers
 ESTABLISHMENT ||--o{ PROCESS_LINE : operates
 ESTABLISHMENT ||--o{ AUDIT : receives
 STANDARD_SOURCE ||--o{ REQUIREMENT : defines
 REQUIREMENT ||--o{ APPLICABILITY_RULE : governed_by
 AUDIT ||--o{ AUDIT_ASSESSMENT : includes
 REQUIREMENT ||--o{ AUDIT_ASSESSMENT : assessed_as
 AUDIT_ASSESSMENT ||--o{ EVIDENCE : supported_by
 AUDIT_ASSESSMENT ||--o{ FINDING : may_raise
 FINDING ||--o{ CAPA_ACTION : resolved_by
 CONTROLLED_DOCUMENT ||--o{ DOCUMENT_REVISION : versioned_as
 AUDIT ||--o{ REPORT : summarized_by
 WORKSPACE ||--o{ AUDIT_EVENT : records
 WORKSPACE ||--o{ BACKUP_PACKAGE : exports
```

## 4. Data integrity constraints

- Stable IDs are independent of display labels and translated names.
- Every assessment belongs to exactly one audit and one requirement.
- A finding must reference the originating audit and assessment; its primary clause must not be inferred from related references.
- Related clauses are separate relationships, not concatenated into one ambiguous reference field.
- Requirement source edition is immutable for an issued audit snapshot; updating the source creates a new revision, not a silent rewrite of historical evidence.
- Evidence is not stored as an unbounded data URL in ordinary metadata. Storage adapter owns binary persistence and quota behavior.
- CAPA owner and independent verifier must be different identities when identity enforcement exists.
- Document revisions are append-only snapshots; approval is an event, not merely a freely editable status string.
- Backup import validates schema, record IDs, references, sizes and relationships before changing active data.
- No cloud identity/team security is implied while the application remains local/static.

## 5. Migration approach

1. Preserve a raw backup of legacy `audits/ncs/docs` before migration.
2. Parse and normalize legacy data into a staging model.
3. Assign stable IDs to legacy records lacking them.
4. Link NC records to audits/questions; flag unresolved links.
5. Preserve source text and mapping status; do not promote legacy clause strings to verified.
6. Convert document content to revision 1 and preserve original status as a legacy status.
7. Run integrity checks and produce a migration preview.
8. Require explicit confirmation before replacing local data.
9. Verify counts, references and sample content after migration.
10. Keep rollback backup until the new schema has passed verification.

## 6. Step 07 acceptance

- [x] Existing storage shape inspected from source.
- [x] Target entities and relationships proposed.
- [x] Evidence, traceability, revision and audit-trail constraints defined.
- [x] Migration and rollback requirements documented.
- [ ] Final schema and migrations: after architecture Gate 1 and before build.
