# DSA-01 — Current Entity / Route / Data Ownership Map

**Task:** C01-01-ENG-03 follow-up  
**Owner:** DSA-01  
**Date:** 2026-12-19  
**Status:** SOURCE-BASED CURRENT-STATE MAP — NOT A FUTURE SCHEMA APPROVAL  
**Reviewer:** INSP-DATA-03

## 1. Current vs proposed distinction

The approved `DATA_MODEL_IMPLEMENTATION_SPEC_01.md` proposes normalized IndexedDB stores. The canonical application does not implement that specification. Current state is browser LocalStorage and static JavaScript structures. The map below does not imply every conceptual entity is separately normalized or independently persisted.

## 2. Current route-to-data map

| Route | Current records/state evidenced in source | Persistence / ownership | Gaps |
|---|---|---|---|
| home | audit collection, assessment totals, open NC count, document collection, filters | derived from local app state; LocalStorage blob | metric definitions and provenance not fully documented; stale/empty behavior needs tests |
| setup | organization/contact/location, industry, products, processes, standard/PRP profile, audit type/date/modules | audit setup state stored locally | site/facility separation and historical scope snapshot not proven |
| audit | audit, selected module, questions, statuses, evidence notes, references and filters | nested local state | evidence attachment/file provenance not established; no immutable event history |
| nc | finding/NC, grade, linked question/audit, description, containment/correction, root cause/action/owner/due/effectiveness/reviewer fields | local state | lifecycle gate and reviewer identity/segregation not authenticated |
| library | document metadata/content/revision/status | local state | approval identity, retention, audit trail and secure multi-user controls absent |
| reports | report view, export/import backup, restore preview | generated from local state; JSON file user-controlled | round-trip, checksum, atomic restore and corruption behavior not verified |

## 3. Current storage facts

- Main key: `fsco_offline_v1`.
- Additional keys: `fsco_saved_at_v1`, `fsco_backup_at_v1`, `fsco_global_filters_v1`.
- No IndexedDB code found in canonical `app.js`.
- No backend/auth/API/cloud sync or secure object store.
- JSON import/export code exists; no current exact-HEAD round-trip test evidence attached here.
- Service worker and manifest exist; runtime offline acceptance still requires browser test.

## 4. Conceptual relationships required by product (not asserted as implemented)

Organization → Facility → Process/Line/Zone → Product → AuditScope → Audit → RequirementAssessment → Evidence → Finding → CAPA → EffectivenessReview → Report.

Reference relationships:
Publisher/Source → Edition/Amendment → Requirement → ApplicabilityDecision → Relationship (type, direction, rationale, confidence/status) → AuditCriterion.

Document relationships:
Document → Revision → Review/ApprovalState → AuditEvidence/RecordReference.

## 5. Ownership and integrity risks

- The whole app state blob can obscure record-level ownership and change provenance.
- LocalStorage is device/browser-profile scoped and not a secure evidence repository.
- No authenticated user/role boundary exists; role names are local attribution only.
- No append-only event store or tamper-evident audit history is established.
- Reference edition snapshots per audit are not proven.
- Relationship edges and orphan handling are not implemented as a verified graph.
- Data migration from current LocalStorage to future IndexedDB requires versioned export, preflight validation, rollback and round-trip tests.

## 6. DSA disposition

**PARTIAL.** Current source and storage map accepted as a baseline. The future IndexedDB design remains a proposal/approved specification, not implementation. No migration or schema code is authorized in the current cycle.
