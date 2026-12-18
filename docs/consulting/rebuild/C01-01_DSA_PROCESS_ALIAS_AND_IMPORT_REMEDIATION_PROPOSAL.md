# DSA-01 — Controlled Process Alias Proposal and Import Transaction Remediation Design

**Task:** C01-01-DATA-02  
**Owner:** DSA-01  
**Supporting employee:** FE-01  
**Date:** 2026-12-19  
**Status:** PROPOSAL ONLY — NOT APPROVED FOR SOURCE DATA OR APPLICATION CHANGE  
**Independent reviewer:** INSP-DATA-03; domain reviewers FS-01 and OP-01

## 1. Evidence baseline

Current source files inspected:
- `docs/consulting/audit-library/industry-catalog.json` — 28 canonical process options.
- `docs/consulting/audit-library/process-checklists.json` — 15 checklist groups, 99 draft questions.
- `docs/consulting/app.js` — checklist/process selection and import code.

The previous deterministic scan found 47 process-label occurrences across 21 distinct labels that do not exactly match the canonical process options. The current proposal separates purely lexical variants from semantically ambiguous labels. No source file or persisted record is changed.

## 2. Candidate lexical aliases — pending domain approval

These pairs are strong lexical normalization candidates only. They are not yet approved as operationally equivalent process steps.

| Existing checklist label | Canonical option candidate | Occurrences | Basis | Approval required |
|---|---|---:|---|---|
| خلط وعجن | خلط/عجن | 5 | conjunction vs slash separator | FS-01 + OP-01 |
| طبخ وتسخين | طبخ/تسخين | 2 | conjunction vs slash separator | FS-01 + OP-01 |
| بسترة وتعقيم | بسترة/تعقيم | 3 | conjunction vs slash separator | FS-01 + OP-01 |
| تبريد وتجميد | تبريد/تجميد | 1 | conjunction vs slash separator | FS-01 + OP-01 |
| طحن وغربلة | طحن/غربلة | 1 | conjunction vs slash separator | FS-01 + OP-01 |

**Potential coverage:** 12 occurrences, subject to approval. No automatic normalization is authorized.

## 3. Ambiguous or one-to-many candidates — do not map automatically

| Checklist label | Occurrences | Why automatic mapping is unsafe | Required disposition |
|---|---:|---|---|
| تبريد | 5 | May mean cooling only; canonical option combines cooling/freezing | Split/extend catalogue or retain distinct process after FS/OP review |
| تشكيل | 3 | Broad forming may not equal moulding | Clarify process meaning and product context |
| حشو وكريمة | 1 | Candidate "حشو/كريمة" is close lexically but may cover distinct operations | Domain confirmation |
| تعبئة | 10 | Could mean primary, secondary or both | Require explicit packaging level; never default |
| تتبيل | 1 | No dedicated seasoning process option | Decide whether to add a canonical process |
| تجهيز | 1 | Generic preparation has no unique target | Clarify source context |
| عصر | 1 | Juice/oil extraction not represented explicitly | Add process option or preserve distinct value |
| معالجة المياه | 1 | Utility/water treatment is not a product process equivalent | Model as utility/support process if in scope |
| خلط | 3 | Could be mixing without kneading | Decide whether a separate process is needed |
| تخزين | 3 | Raw material, WIP and finished product storage differ | Resolve storage stage |
| تحضير | 1 | Could mean preparation, soaking or other prep | Clarify stage |
| تقديم | 1 | Serving is not equivalent to a manufacturing process | Confirm industry/service scope |
| تحبيب | 1 | Granulation is a distinct operation | Add canonical process or preserve |
| طباعة | 1 | May mean coding/printing, but scope differs | Domain confirmation |
| قص | 1 | Cutting may not equal slicing | Domain confirmation |

No semantic inference is accepted from text similarity alone.

## 4. Proposed controlled alias data contract

If approved, aliases should be separate versioned data, not destructive edits to checklist source values:

- `aliasId`: stable unique ID.
- `sourceLabel`: exact legacy label.
- `canonicalProcessId`: exact target ID, nullable while unresolved.
- `mappingType`: `LEXICAL`, `SEMANTIC`, `ONE_TO_MANY`, `UNRESOLVED`.
- `rationale`: concise explanation.
- `industryScope` / `productScope`: explicit applicability constraints.
- `status`: `PROPOSED`, `DOMAIN_REVIEWED`, `APPROVED`, `REJECTED`, `SUPERSEDED`.
- `sourceVersion`, `reviewer`, `reviewedAt`, `decisionReference`.
- Original checklist label remains intact for traceability.
- Filters may include an approved alias only after approval; unresolved labels remain visible and must not disappear silently.

## 5. Acceptance tests required before implementation

1. Every checklist process label is either an exact canonical option or has an approved active alias.
2. No ambiguous label is silently mapped to one target.
3. Primary and secondary packaging remain distinguishable.
4. Raw material, WIP and finished product storage remain distinguishable.
5. Alias resolution preserves the original source label and provenance.
6. Industry/product applicability is respected.
7. Search/filter counts remain consistent and no checklist group disappears.
8. Rejected/superseded aliases are not used for current filtering.
9. Import/export round-trip preserves aliases and source labels.
10. Unmapped values are surfaced to the user as unresolved, not dropped.

## 6. Import transaction remediation design

### Current defect
The current confirmation path assigns the normalized import to active `db` before `save()`. A LocalStorage write exception can leave the active in-memory state changed while the previous persisted value remains. This is a source-level finding; runtime exception behavior has not been executed.

### Proposed safe transaction
1. Parse file into an isolated candidate object.
2. Validate schema version, required collections, nested record shapes, count/size limits and relationship integrity.
3. Normalize candidate without mutating active `db`.
4. Serialize candidate once; validate serialized byte size.
5. Capture current active reference and previous persisted blob for recovery diagnostics (do not expose sensitive content).
6. Attempt one durable `localStorage.setItem` for candidate.
7. Only after successful write, replace active in-memory `db`, update saved timestamp and render UI.
8. On any exception, retain old active state and old persisted blob; show actionable failure message. Do not report import success.
9. Verify read-back parse and schema after write before considering transaction complete; if read-back fails, restore previous blob when possible and retain old in-memory state.
10. Add tests for quota exceeded, SecurityError, malformed JSON, malformed nested objects, unsupported schema version, duplicate IDs, orphan references and interrupted import.

### Implementation alternatives and limits
LocalStorage does not provide a multi-key transaction or database-grade atomicity. A single-key replacement is the narrowest safe operation available in the current architecture, but it still requires careful failure/read-back handling. If robust transactional guarantees are required, an approved IndexedDB migration is a separate architecture decision and is not authorized by this proposal.

## 7. Cross-domain impact

- **FS-01:** process meaning, sector applicability, and checklist activation.
- **OP-01:** process flow and audit planning continuity.
- **PDD-01:** selection labels, unresolved states, filter feedback.
- **FE-01:** safe resolver and import transaction implementation proposal.
- **QAA-01:** alias/filter and import negative test cases.
- **AS-01:** storage failure and untrusted import boundary.
- **PM-01:** traceability and acceptance evidence.
- **KM-01:** version and decision history.

## 8. DSA-01 disposition

**PARTIAL — design proposal submitted.** No source implementation is authorized. Return to FS-01 and OP-01 for semantic review; then INSP-DATA-03 challenges the proposal. FE-01 must not implement until PM-01 confirms scope/dependencies and GM-01 issues a separate implementation authorization.


## 9. Independent-review refinements (IIC-C01-01-DATA-04)

- Exact per-occurrence source locator is now provided in `C01-01_DATA_PROCESS_ALIAS_OCCURRENCE_INVENTORY.md`: 47 rows, 21 distinct labels, each with checklist group ID and 1-based process-array position. The source schema has no stable ID for an individual process entry; array position is only a snapshot locator. A future approved schema should add stable entry IDs.
- FS-01/OP-01 conditionally accepted only five lexical candidate labels (12 occurrences). The remaining 16 labels remain unresolved.
- The import state machine must treat write/read-back/restore failures as separate states. A successful `setItem` followed by failed read-back creates **PERSISTENCE_UNCERTAIN**. If restoration also fails, the app must retain the prior in-memory state, block further mutations/export, display an explicit unresolved persistence warning, and require reload/reconciliation. Do not claim rollback succeeded.

## 10. Schema and identity validation policy proposal

- Add explicit `schemaVersion` and `exportFormatVersion` fields; reject unsupported future versions rather than guessing.
- Legacy imports without a version must enter a documented compatibility path and be normalized into a candidate; do not silently treat them as current schema.
- IDs must be non-empty strings and unique within each collection. Duplicate IDs are rejected for import; no silent overwrite or automatic ID regeneration without a documented user-visible repair path.
- Cross-references such as NC → audit and NC → question must resolve to existing records or be explicitly marked orphaned for user repair; never silently drop the reference.
- Validate nested sections/items and document content types, enum values, string limits and array limits before persistence.
- Candidate validation errors must identify record location and field without exposing evidence contents in logs.
- Import acceptance evidence must include positive, malformed, duplicate, orphan, legacy, unsupported-version, quota, SecurityError, read-back failure and restore-failure tests.

This refinement remains design-only. It does not establish LocalStorage as transactional or secure storage.
