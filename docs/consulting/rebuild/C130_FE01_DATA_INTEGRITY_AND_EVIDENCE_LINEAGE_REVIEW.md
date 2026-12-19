# FE-01 — Data Integrity, Evidence Lineage and Recovery Review (Cycle 130)

**Date:** 2026-12-19  
**Status:** DESIGN REVIEW ONLY — NO SCHEMA/PERSISTENCE CHANGE  
**Manager:** DSA-01 | **Independent reviewer:** INSP-DATA-03

## 1. Source-to-record lineage

Each source-backed audit criterion should retain:
- immutable source identity (publisher, title, edition/version, publication date);
- amendment/position-statement/BoS decision identity and effective date;
- stable locator and source-access/licence status;
- applicability decision, rationale, reviewer and date;
- audit snapshot reference so later source updates cannot silently change a completed audit.

Each operational record should retain:
- stable ID, organization/site, creator, owner, timestamp and timezone;
- links to process/product/lot/control/audit/finding as applicable;
- evidence provenance, file identity/hash where available, revision and access classification;
- append-only correction history with reason and authorization.

## 2. Failure and integrity cases

| Case | Required invariant | Existing evidence / status |
|---|---|---|
| Import save fails after candidate normalization | Active in-memory state must not diverge from persisted state | Prior static review identified risk; no runtime test |
| Duplicate offline replay | Operation identity prevents duplicate application | Design requirement only |
| Two tabs edit same finding | Conflict detected; no silent last-write-wins for controlled records | LocalStorage limitation documented |
| Source changes during audit | Snapshot retains source version effective at audit start | Design only |
| Evidence parent saved but attachment fails | Parent shows incomplete evidence state; no false completion | Design only |
| Restore omits evidence/CAPA relation | Referential reconciliation fails restore acceptance | No isolated restore evidence |
| CAPA effectiveness fails | Closure prohibited; failure event retained | Design only |
| KPI cohort changes | Numerator and denominator share the same eligible set | C100-D01 remains OPEN |

## 3. Data architecture decision constraints

- LocalStorage is not an atomic multi-tab transaction store.
- Typed repositories/domain services and schema migration are future options, not implemented facts.
- IndexedDB is not present in the currently reviewed architecture record; no migration is authorized.
- JSON export is not equivalent to verified backup/restore.
- A backup must prove IDs, relationships, source snapshots, evidence metadata, revisions and audit history survive restoration.
- Evidence storage/access controls require security design; public or permanent links are not the default.

## 4. Whole-product impact

Source dossier versioning, audit workflow, NC/CAPA, evidence library, reporting and offline operation are AFFECTED. No code/schema/runtime change occurred. C100-D04 and C100-D10 remain OPEN; data integrity NOT CLEARED.
