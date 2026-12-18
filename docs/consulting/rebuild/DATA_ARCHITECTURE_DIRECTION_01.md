# Data Architecture Direction — Local-First, Sync-Later

**Decision proposal:** ADR-DATA-001  
**Owner:** DSA-01  
**Product/data review:** PDD-01, PM-01, OP-01  
**Security/cost review:** IA-01  
**Independent verification:** IVV-01  
**Status:** Architecture direction for prototype and implementation planning; production persistence not yet accepted.

## 1. Current repository reality

The isolated rebuild branch currently contains a static HTML/CSS/JavaScript prototype. A root `package.json` was not found at the checked branch reference. The prototype stores one serialized application object in browser LocalStorage and exports JSON. There is no production database, API server, authentication service, multi-user authorization or cloud synchronization in this prototype.

The existing GitHub Pages application is a static frontend. GitHub Pages cannot itself host a private database service or execute a secure application API. A browser must not connect directly to a database using privileged credentials.

## 2. Immediate architecture decision

Adopt a **local-first IndexedDB repository** for the first production-capable static application increment, subject to browser compatibility and recovery tests.

Why:
- Zero external service cost and no billing account.
- Works offline and keeps records in the user's browser.
- Structured object stores and indexes are better suited than one large LocalStorage JSON document.
- Supports transactional writes and versioned schema upgrades.
- Avoids exposing database credentials in a public JavaScript bundle.

Limitations must be visible:
- Data belongs to the browser profile/device unless exported or transferred.
- Browser storage can be cleared, evicted or lost with device failure.
- No shared live collaboration, central identity, cross-device sync or centralized backup.
- This is not a substitute for a controlled enterprise record repository.
- The product must clearly label local-only records and show backup age/status.

## 3. Proposed frontend data flow

```text
React screens / accessible components
              |
       typed domain services
              |
    use-case / validation layer
              |
       repository interfaces
              |
    IndexedDB implementation
              |
   versioned object stores + indexes
              |
   encrypted/exportable backup package
```

Rules:
1. UI components never issue ad hoc IndexedDB requests.
2. All reads/writes pass through typed use-case services and repository interfaces.
3. Validate imported data at the boundary; treat all JSON files as untrusted.
4. Use stable IDs, schemaVersion, createdAt, updatedAt and provenance metadata.
5. Use transactions for related writes (e.g. inspection result + evidence + finding creation).
6. Maintain an append-only audit event trail for consequential actions; do not silently rewrite historical approval/effectiveness events.
7. Use explicit migration functions with backup-before-upgrade and rollback/recovery tests.
8. Never store secrets, passwords, tokens or privileged credentials in IndexedDB.
9. Provide JSON backup export and validated import/restore; include schema version and checksum.
10. Do not claim encryption at rest unless an independently reviewed cryptographic design is actually implemented.

## 4. Domain model / source of truth

| Entity | Purpose | Core relationships |
|---|---|---|
| Workspace | Local user workspace and preferences | contains organizations/facilities |
| Organization | Legal/business owner | owns one or more facilities |
| Facility / Site | Physical operating location | has products, processes, audits |
| Product | Product family/SKU scope | belongs to facility and process context |
| Process / Line | Production or service flow | belongs to facility; contains checkpoints |
| Audit | A defined assessment instance | has scope, requirements, inspections |
| AuditScope | Snapshot of selected scope | references facility/product/process and scope version |
| StandardEdition | Standard title, edition, publication and source provenance | referenced by requirements |
| Requirement | Requirement metadata and verified clause reference | links to standard edition and applicability |
| ApplicabilityDecision | Reasoned in-scope/out-of-scope decision | belongs to audit and requirement |
| Inspection | Evaluation of a requirement in an audit | has result and evidence |
| Evidence | Text/file/hash/source metadata | belongs to inspection, finding or CAPA |
| Finding / NC | Nonconformity record | links to inspection and CAPA |
| CAPA | Corrective action lifecycle | has containment, cause, action, evidence, effectiveness |
| EffectivenessCheck | Independent check of sustained result | belongs to CAPA; reviewer identity required in multi-user mode |
| Document | Controlled procedure/form/record | has revisions and approval history |
| DocumentRevision | Immutable version of a document | belongs to document |
| Approval | Approval event and authority | references immutable revision or CAPA state |
| Role / Permission | Authorization policy | assigned to user in multi-user mode |
| AuditEvent | Traceability of consequential changes | links to actor and target entity |

Use normalized records and explicit foreign-key-like IDs. Avoid copying the same facility name, standard title or user role into many records as the only relationship. Keep snapshots where historical audit context must remain stable even if master data changes.

## 5. Future synchronization boundary

Do not introduce a cloud database in the current zero-cost release unless the cost/security review proves it is genuinely free for the intended workload and the Principal has explicitly approved the service/account setup.

If multi-user or cross-device sync becomes a hard requirement, the target architecture is:

```text
Browser UI
   |
Authenticated HTTPS API (server-side only)
   |
Authorization + tenant isolation + validation
   |
PostgreSQL relational database
   |
Object storage for evidence attachments
```

Potential services (not selected or approved):
- PostgreSQL hosting: Neon / Supabase / self-hosted PostgreSQL.
- Authentication: Clerk / Supabase Auth / self-hosted OIDC.
- Object storage: Cloudflare R2 or equivalent.
- Transactional email: Resend or equivalent.

Every candidate must be checked for current free quota, payment-card requirement, automatic upgrade, overage/billing exposure, inactivity suspension, data export, regional availability, backup/restore, retention, privacy terms and license. A nominally free tier is rejected if it can create an unapproved bill or needs a payment method that enables charges.

R2 object storage is not a relational database. It stores file objects; PostgreSQL remains the system of record for structured entities and metadata. Never put database credentials or R2 secret keys in client-side code. If approved later, use short-lived, narrowly scoped signed upload/download URLs generated by a trusted server API.

## 6. Multi-user integrity requirements before cloud sync

- Authenticated user identity must be verified server-side.
- Tenant/facility isolation must be enforced in every API query and database policy.
- Authorization is checked on the server, not only hidden in the UI.
- CAPA reviewer must be a different authorized identity from the action owner where independence is required.
- Approval events reference immutable record versions.
- Evidence uploads are size/type checked, malware-scanned where feasible, hashed and access-controlled.
- Concurrency uses optimistic versioning and explicit conflict resolution; never silently overwrite.
- Audit events are tamper-evident and retention-controlled.
- Backups are encrypted, tested and recoverable.
- Data export and deletion/retention policies are documented.

## 7. Data-to-dashboard contract

The dashboard must query actual domain services, not hardcoded decorative metrics. Every metric has:
- Exact definition and denominator.
- Data source and query scope.
- Time window and timezone.
- Last calculated/updated time.
- Empty state when no records exist.
- Demo label if it uses fixtures.
- Link to the underlying records.

Initial dashboard modules:
- Current workspace/facility and active audit scope.
- Work queue: pending inspections, evidence gaps, CAPA actions, reviews due.
- Audit progress calculated from applicable requirements only.
- Open findings by verified status/severity, without invented severity.
- CAPA aging based on real timestamps and defined business rules.
- Reference verification status and source edition.
- Backup status and last successful export.

Do not display completion percentages until applicability, denominator and status rules are formally defined.

## 8. Required implementation and test gates

1. Define TypeScript domain types and runtime validation schemas.
2. Define repository interfaces independent of IndexedDB.
3. Implement versioned IndexedDB stores and indexes.
4. Test transaction atomicity and failed writes.
5. Test migration from every released schema version.
6. Test quota exhaustion, malformed records, corrupted export and interrupted restore.
7. Test backup/restore round-trip and data integrity checks.
8. Test offline reopen and browser storage loss warning.
9. Verify no secret or privileged token appears in source/build output.
10. IVV-01 independently tests repository behavior.
11. IA-01 reviews privacy, retention, data-loss and threat model.
12. GM-01 accepts or rejects the persistence layer based on evidence.

## 9. Decision status

**Accepted as direction:** Local-first IndexedDB with typed repository boundary, schema migrations and explicit backup/restore.  
**Not yet implemented or accepted:** IndexedDB production repository, API, authentication, PostgreSQL, object storage, cloud sync, multi-user roles, secure evidence uploads.  
**Deferred:** Any hosted backend until a current zero-cost and no-billing-risk review is completed and the required Principal approvals are obtained.
