# DSA-01 — Import/Restore Failure-Safe Design Proposal

**Task:** ENG-DATA-03 / AS-SRC-03 response  
**Status:** DESIGN PROPOSAL ONLY — NOT IMPLEMENTED OR TESTED  
**Owner:** DSA-01  
**Reviewers:** AS-01, INSP-DATA-03, QAA-01, IVV-01

## 1. Defect being addressed

Current import-confirm path assigns `db = normalizeDB(pendingImport)` before `save()`. If `save()` fails (for example quota/storage exception), the active in-memory state has already changed even though durable persistence may still contain the previous record. This can create a misleading session state and complicate recovery.

## 2. Proposed state machine

1. **SELECTED:** file selected; current database remains untouched.
2. **PARSED:** parse JSON into a temporary candidate; enforce file-size and top-level count limits.
3. **NORMALIZED:** normalize into a candidate object without assigning it to live `db`.
4. **VALIDATED:** validate schema version, nested record shape, allowed enums, identifiers, lengths, references and relationships; record warnings/rejected rows.
5. **PREVIEWED:** display counts, schema version, compatibility warnings and replacement impact.
6. **CONFIRMED:** user explicitly confirms replacement.
7. **PERSISTING:** serialize candidate and attempt the durable write to the existing DB key. Keep the old in-memory `db` untouched until write success is confirmed.
8. **COMMITTED:** only after successful persistence, swap live `db` to candidate, update metadata and render.
9. **FAILED:** if write fails, keep old live `db`, keep old stored data, retain preview and explain failure; allow retry/cancel.
10. **CANCELLED:** discard candidate; no mutation.

## 3. Proposed invariants

- The live in-memory state is never replaced before persistence succeeds.
- A cancelled/invalid import never changes current data.
- A failed storage write leaves the previous in-memory state active.
- No import path bypasses normalization/schema validation.
- The imported data's verification states are downgraded where source verification cannot be preserved.
- User-visible counts distinguish imported, rejected and normalized records.
- Import is not a secure backup, signature or proof of provenance.
- No data is sent remotely.

## 4. Required test cases

| Test ID | Scenario | Expected result |
|---|---|---|
| T-BKP-001A | Valid backup | Preview then persist and restore exact expected records |
| T-BKP-001B | Cancel preview | Old in-memory and stored data unchanged |
| T-BKP-001C | Invalid JSON | Reject; old data unchanged |
| T-BKP-001D | Oversized file | Reject before parse; old data unchanged |
| T-BKP-001E | Wrong/missing arrays | Reject; old data unchanged |
| T-BKP-001F | Malformed nested record | Reject or safely normalize with explicit warning; no runtime crash |
| T-BKP-001G | LocalStorage quota/write failure | Old in-memory and stored state remain active; preview stays recoverable |
| T-BKP-001H | Legacy schema version | Explicit migration path; no silent data loss |
| T-BKP-001I | Re-import same backup | Deterministic result; no unintended duplicate generation |
| T-BKP-001J | Browser reload after success | Imported data reopens and matches preview counts |

## 5. Approval and implementation gate

This proposal must be reviewed by AS-01, INSP-DATA-03, QAA-01 and IVV-01; integrated by DSA-01; checked by PM-01 and OP-01; then separately approved by Board and GM-01 before code changes. No implementation is authorized by this document.
