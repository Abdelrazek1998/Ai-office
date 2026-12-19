# FE-01 — Current Domain Model and Persistence Invariant Review

**Date:** 2026-12-19  
**Cycle:** C01-01 / Cycle 100 Step 03  
**Employee owner:** FE-01  
**Department manager:** DSA-01  
**Independent reviewer:** INSP-DATA-03  
**Status:** SOURCE-READBACK / DESIGN GAP REGISTER — NO CODE OR SCHEMA CHANGE

## Exact source baseline

- \`docs/consulting/app.js\` blob SHA: \`f667ed3b42ae35ab030f37857e13cdc7c653fd15\`
- \`docs/consulting/index.html\` blob SHA: \`363a707f57b185de1b7ddbcc737699c0eb36864a\`

## Persisted top-level collections

The current canonical app normalizes three top-level collections:
- \`audits\` (up to 500 records)
- \`ncs\` (up to 5,000 records)
- \`docs\` (up to 2,000 records, plus seeded documents)

The current implementation persists a single JSON object under LocalStorage key \`fsco_offline_v1\`; save timestamp and backup timestamp are stored separately. No IndexedDB, transactional repository, authenticated multi-user store or server database is evidenced in this source.

## Observed entity structure

| Entity | Current embedded structure | Key relationship | Integrity concern |
|---|---|---|---|
| Audit | org, location, standard, date, industry, products[], processes[], sections[] | Audit → sections → questions/items | Product/process are embedded strings; no normalized master records or stable references |
| Audit section | id, name, items[] | Section → audit questions | Parent identity and ordering/version semantics need explicit invariants |
| Question / item | id, question, status, standard/clause/subclause, related clauses, evidence, reference IDs | Question → audit and possible NC | Reference verification is forcibly normalized to needs-review in current code |
| Nonconformity | auditId, questionId, description, clause, correction, root, action, owner, due, implementationEvidence, effectiveness, verifier, status, history | NC → audit/question | Foreign-key existence, deletion behavior, status transition history and evidence provenance need validation |
| Document | code, type, title, revision, state, approver, approvalDate, content sections | Document is currently a standalone collection | No demonstrated immutable version history, approval event log or controlled linkage to audits/CAPAs |
| Product / process | strings embedded in each audit | Audit scope only | No enterprise master data, aliases, lifecycle or cross-audit identity |

## Observed invariants and behaviors

- IDs are cleaned/generated during normalization; arrays are bounded.
- Question status is restricted to pending/yes/no/na.
- NC status is restricted to four Arabic lifecycle values.
- NC closure gate checks correction, root cause, corrective action, owner and due date; implementation evidence is required before effectiveness verification; effectiveness evidence and a verifier distinct from owner are required for closure.
- The persistence path calls LocalStorage setItem on the whole DB object. There is no compare-and-swap or atomic cross-tab commit.
- JSON backup is downloaded from the current in-memory object. Import checks required arrays and record count limits, then previews and replaces the local DB after confirmation.
- Backup timestamp is written to LocalStorage after download preparation; this does not prove the downloaded file is durable or restorable.
- No explicit schema version or migration lineage is visible in the described current top-level normalization path.

## Critical gaps before schema approval

1. Define stable facility, department, line, product, process, ingredient, packaging, hazard, control measure and source-requirement identities.
2. Define immutable audit snapshot and exact edition/source provenance.
3. Define relationship cardinality and referential-integrity policy for audit, question, evidence, finding and CAPA.
4. Define append-only evidence metadata and event/audit history.
5. Define CAPA lifecycle transitions and role-based separation, including independent effectiveness verification.
6. Define versioning, migrations, concurrent edit conflict policy and recovery.
7. Define archive/purge semantics and dependency-graph impact.
8. Define backup manifest, integrity checks, partial failure and isolated restore verification.
9. Define retention/export/privacy boundaries and local-device ownership.
10. Define repository interfaces only after domain invariants and acceptance gates are approved.

## FE-01 disposition

**ACCEPT AS CURRENT-STATE SOURCE REVIEW.** No schema is approved. LocalStorage remains non-transactional. No migration, destructive operation or production persistence claim is authorized.
