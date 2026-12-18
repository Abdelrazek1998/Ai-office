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


## 7. Exact current runtime object shape — source readback

The canonical application initializes the root state from `normalizeDB(JSON.parse(localStorage.getItem("fsco_offline_v1")))`. The normalized root object retains other source properties through object spread and explicitly normalizes three collections:

- `audits[]`: audit identity and setup fields (id, org, city, country, standard, date, industry, industryLabel, products, processes, referenceIds), with nested `sections[]` and `items[]`. Each question item carries question/status/referenceStandard/clause/subclause/relatedClauses/fsscClause/fsscParagraph/evidence/referenceIds and reference verification flags.
- `ncs[]`: finding identity and links (id, auditId, questionId), description, clause/related clauses, owner, due date, correction and other CAPA fields normalized later in the same function.
- `docs[]`: document identity/code/type/title/description/version/revision/state/approver/approvalDate and a nested content object with purpose/scope/responsibilities/procedure/monitoring/records/verification.

Additional localStorage keys are `fsco_saved_at_v1`, `fsco_backup_at_v1`, and `fsco_global_filters_v1`. The root state is a single JSON blob; nested arrays are not separate persistent tables. This source map does not prove actual user's stored records, counts, uniqueness or relationship completeness.

## 8. Import transaction behavior — source-level finding

The import handler parses a JSON file, rejects files larger than 10 MiB, checks that `audits`, `ncs` and `docs` are arrays, and applies count limits (500 audits, 5,000 NCs, 2,000 docs). It stores the parsed object in `pendingImport` and asks for confirmation. On confirmation, current code assigns `db = normalizeDB(pendingImport)` **before** calling `save()`. If `localStorage.setItem` fails, the new imported state remains in memory for the current session while the previous persisted blob may remain unchanged. Therefore the import operation is not proven atomic and the active session may diverge from durable storage after a quota/storage exception. This is a source-observed defect, not a runtime test result.

## 9. Required owner response

DSA-01 / FE-01 must propose a non-destructive staged import transaction: preserve old in-memory state, normalize into a candidate, validate full schema, attempt persistence, then switch active state only after durable write succeeds. Test quota/security exceptions and verify both current UI state and persisted prior data remain coherent. This is a future fix proposal; no source change was made in this cycle.
