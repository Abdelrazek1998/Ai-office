# ES-01 — C01-01 Gap and Action Register

**Task:** C01-01-PM-02  
**Owner:** ES-01  
**Status:** DRAFT REGISTER FOR PM-01 INTEGRATION

| Gap ID | Severity | Gap | Accountable owner | Evidence required | Status |
|---|---|---|---|---|---|
| GAP-001 | Critical | Exact normative mappings remain unverified; draft checklist excluded | FS-01 / RA-STD-01 | authorized source, edition, exact clause and independent review | HOLD |
| GAP-002 | High | Requirement/user-journey/test traceability incomplete | PM-01 | approved coverage matrix and test IDs | Open |
| GAP-003 | High | LocalStorage used instead of approved IndexedDB design | DSA-01 | approved implementation architecture and migration tests | Open |
| GAP-004 | High | No authenticated multi-user roles or reviewer segregation | DSA-01 / HR-01 | threat/role model; honest single-user limits | Open |
| GAP-005 | High | CAPA lifecycle and effectiveness gates need end-to-end proof | FS-01 / DSA-01 | negative tests, history and independent verifier | Open |
| GAP-006 | High | Backup/restore round-trip, corruption and atomicity unproven | DSA-01 / QAA-01 | exact-HEAD browser test evidence | Open |
| GAP-007 | High | Product-wide user journeys not validated with users | PDD-01 | research protocol and field/user evidence | Open |
| GAP-008 | High | Current canonical design vs design-system source mapping incomplete | PDD-01 | screen/state and token/component mapping | Open |
| GAP-009 | High | LocalStorage/shared-device/export privacy risks need assessment | AS-01 / IA-01 | threat model and mitigations | Open |
| GAP-010 | Medium | 3D requirement not implemented; current process visual is SVG | PDD-01 / DSA-01 | user task, proof-of-value, fallback and performance gate | Open |
| GAP-011 | High | Metric semantics and source lineage not fully proven | PM-01 / QAA-01 | metric dictionary, denominators, period and record links | Open |
| GAP-012 | Medium | Document register includes planned-not-created records | PM-01 / document control | register-to-file reconciliation | Open |
| GAP-013 | High | Role roster and competence register not consolidated | HR-01 | unique role IDs, competence status, reporting/reviewer conflicts | Open |
| GAP-014 | High | Exact-current-HEAD browser/accessibility evidence incomplete | IVV-01 / QAA-01 | run IDs, logs, screenshots and limitations | Open |
| GAP-015 | High | Duplicate/conflict/orphan data scan incomplete | DSA-01 / INSP-DATA-03 | record-level validation report | Open |
| GAP-016 | Medium | Shift handover/offline interruption states not proven | OP-01 / QAA-01 | hypothetical operational walkthrough and tests | Open |

## Change control
No source data has been deleted, rewritten or silently normalized. All items remain open until evidence and independent review are attached.
