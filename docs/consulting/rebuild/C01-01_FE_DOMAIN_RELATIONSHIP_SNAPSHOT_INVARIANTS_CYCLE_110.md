# FE-01 — Domain Relationship, Snapshot and Evidence Provenance Invariants

**Date:** 2026-12-19  
**Cycle:** C01-01 / Cycle 110 Step 03  
**Employee owner:** FE-01  
**Department manager:** DSA-01  
**Independent reviewer:** INSP-DATA-03  
**Status:** DOMAIN INVARIANT SPECIFICATION — NO SCHEMA / CODE CHANGE

## 1. Proposed domain boundaries

| Domain entity | Purpose | Required relationships |
|---|---|---|
| Organization / Site | Legal or operating entity and facility scope | Site belongs to organization |
| Department / Line / Area | Operational location and responsibility | Child of site; process steps reference line/area |
| Product / Product family | Product identity and lifecycle | Linked to process, ingredients and packaging |
| Process / Process step | Flow and transformation | Ordered steps; line/site applicability |
| Hazard / Hazard assessment | Biological, chemical, physical or allergen hazard | Linked to process step, product and control decision |
| Control measure | PRP, OPRP or CCP with validation/monitoring | Linked to hazard assessment and evidence |
| Standard edition / Requirement | Versioned normative source and requirement locator | Requirement belongs to exact edition; applicability is scoped |
| Audit / Audit snapshot | Time-bound assessment of a frozen scope | Snapshot references exact site/process/product/source versions |
| Audit section / Inspection item | Organized assessment and result | Item belongs to audit snapshot and has stable requirement provenance |
| Evidence artifact | Objective observation or file/record reference | Evidence links to audit item/finding, author and capture metadata |
| Finding / NC | Documented deviation | Finding links to audit, item, evidence and severity rationale |
| CAPA | Containment, cause, corrective action and effectiveness | CAPA links to finding; verification is by independent role |
| Document / Revision | Controlled procedure, record or form | Revision history and approval events are immutable |
| Audit event | Append-only change and decision trail | Event references actor, entity, time, reason and before/after digest |

These are domain concepts, not an approved physical schema.

## 2. Referential integrity invariants

1. Every audit snapshot references an existing site and its selected department/line/product/process scope.
2. Every inspection item references one audit snapshot and either a verified requirement edition/locator or an explicit UNVERIFIED state.
3. Every evidence record references an audit item or finding and retains author, capture time, evidence type, provenance and integrity metadata.
4. Every NC references an existing audit and, where applicable, an inspection item; orphan references block closure and export.
5. Every CAPA references one finding; all lifecycle events remain available after closure.
6. Every verifier is distinct from the CAPA implementation owner.
7. Every document revision references its predecessor and preserves approval metadata; editing a new revision does not overwrite historical content.
8. Deleting a parent cannot silently cascade-delete evidence, findings, CAPA or audit history. Archive/purge requires explicit dependency preview and policy approval.
9. Standard requirement relationships are versioned and have a source edition and review provenance.
10. Cross-site or cross-product relationships require explicit scope, not fuzzy text matching.

## 3. Immutable audit snapshot invariants

At audit start, freeze:
- organization/site/department/line;
- product and process IDs and ordered process steps;
- standard editions and requirement source locators;
- applicability decisions and their evidence;
- audit type, date, scope owner and approver.

A later source edition or scope edit must not rewrite the historical snapshot. It creates a controlled amendment or a new audit snapshot with impact links.

## 4. Evidence integrity invariants

- Original evidence is immutable after capture; correction creates a new version/event.
- File metadata includes content hash, byte size, media type, capture timestamp, author, parent record and provenance.
- Hash proves content consistency only, not author identity or authenticity.
- Partial upload/export is explicitly PARTIAL and cannot be treated as complete evidence.
- Evidence deletion requires retention/legal policy and explicit dependency preview.
- Export/restore must preserve parent relationships, versions, history and hashes.

## 5. Concurrency and recovery invariants

- Every committed workspace mutation has a monotonically increasing revision.
- Concurrent edits must detect stale base revision and require explicit merge/resolve; no silent overwrite for critical records.
- A multi-record operation is all-or-nothing or reports a recoverable explicit partial state.
- Migration validates the entire dependency graph before promotion.
- Backup has manifest, counts, schema version, digest and status; restore is isolated and reconciles counts and relationships.
- Destructive purge is prohibited until preview binding, transaction boundary and restore proof are independently accepted.

## 6. Lifecycle constraints

- Audit: draft → scoped → active → completed/reviewed; completed snapshots remain immutable.
- Inspection item: pending → yes/no/na; changes are events with actor/time and evidence.
- Finding: open → contained → cause analyzed → action planned → implementation evidenced → effectiveness independently verified → closed.
- CAPA closure cannot occur if implementation evidence or independent effectiveness evidence is missing.
- Document revision: draft → review → approved → superseded/withdrawn; historical revisions remain readable.
- Standard source: candidate → access verified → edition verified → competence reviewed → applicability reviewed → independently approved; no auto-promotion.

## FE-01 disposition

**ACCEPT DOMAIN INVARIANT SPECIFICATION FOR INDEPENDENT REVIEW.** No database schema or persistence implementation is approved. Current LocalStorage remains non-transactional.
