# RA-01 — Requirement and Journey Index

**Task:** C01-01-PM-01  
**Owner:** RA-01  
**Status:** DELIVERED FOR PM-01 REVIEW; no implementation acceptance  
**Evidence:** PHASE1_STEP03_PRODUCT_REQUIREMENTS.md, INFORMATION_ARCHITECTURE_USER_FLOWS_01.md, canonical index.html/app.js, C01-01 coverage matrix

| Req | Journey | Canonical route(s) | Data / evidence domain | Status from source |
|---|---|---|---|---|
| FR-001 | J-01 | setup, home | organization/facility/workspace | Partial |
| FR-002 | J-02 | setup, audit | industry/product/process/scope | Partial |
| FR-003 | J-02/J-03 | home, audit, nc, library, reports | search/filter state | Source present; runtime unverified |
| FR-004 | J-03 | audit | audit/requirement/assessment | Partial |
| FR-005 | J-03/J-04 | audit, nc | evidence and finding | Partial |
| FR-006 | J-03/J-04 | audit, nc, reports | source edition/clause/applicability | Partial/HOLD |
| FR-007 | J-03/J-04 | audit, reports | verification status/provenance | Partial control; rendering needs verification |
| FR-008 | J-04 | nc | nonconformity/owner/due date | Partial |
| FR-009 | J-04 | nc | CAPA lifecycle/effectiveness/reviewer | Partial/demo |
| FR-010 | J-03/J-04 | reports | report/scope/sample/traceability | Partial |
| FR-011 | J-06 | reports | export/import/local persistence | Partial; round-trip not proven |
| FR-012 | J-07 | shared shell | service worker/cache/offline data | Partial |
| FR-013 | J-05 | library | controlled document/revision | Partial |
| FR-014 | J-03/J-04/J-05 | all relevant routes | event/audit history | Not verified |
| FR-015 | J-04/J-08 | nc, library | owner/reviewer role metadata | Partial; no authentication |
| FR-016 | J-02/J-03 | home/setup | process/zone visualization | Illustrative SVG only |
| FR-017 | cross-cutting | shell | licensed contextual assets | Not verified |
| FR-018 | J-01/J-03/J-04 | home/reports | metric definitions/source records | Partial/not accepted |

NFR-001..010 map respectively to zero-cost governance, J-06 recovery, all journeys privacy, J-01..J-07 responsive, all journeys accessibility, J-02..J-07 reliability, heavy visualizations, J-07 fallback, all data/UI boundaries maintainability and all routes responsive visual quality.

## Unresolved mappings
- Requirement-to-test mapping is incomplete; the requirements document explicitly leaves it for Step 10.
- The canonical route map contains six routes, but the capability matrix includes additional role/admin/identity workflows that are not implemented as authenticated routes.
- FR-007 requires runtime proof that provisional references remain visibly provisional in every display/export/report path.
- This index is a navigation aid, not a claim that any FR/NFR is accepted.
