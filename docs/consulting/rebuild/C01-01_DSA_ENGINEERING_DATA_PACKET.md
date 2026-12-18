# DSA-01 — Engineering & Data Department Integration Packet / C01-01-ENG

**Department:** Digital Systems, Frontend and Data Architecture  
**Manager:** DSA-01  
**Date:** 2026-12-19  
**Status:** PARTIAL DEPARTMENT PACKET — SOURCE MAP DELIVERED; RECORD-LEVEL INTEGRITY AND ARCHITECTURE APPROVAL OPEN  
**Inputs:** canonical index.html/app.js/app.css/sw.js/manifest, data model spec, source library, audit library, tests, workflows, WP-A inventory

## 1. Employee task outputs

| Employee | Task | Output | Manager verification |
|---|---|---|---|
| FE-01 | C01-01-ENG-01 | Six-route static HTML/CSS/JS source map; index loads local reference-library.js and app.js; app behavior is DOM/event-driven. | ACCEPT as source inventory; no runtime PASS |
| DV-01 | C01-01-ENG-02 | PWA manifest/service worker and three GitHub Actions workflows exist; no package manifest or hosted build requirement for current static app. | PARTIAL: inspect workflow permissions, action versions, install sources and exact HEAD run before claiming CI current |
| DSA-01 | C01-01-ENG-03 | Current persistence and data-flow gap report below. | PARTIAL: record-level validation not complete |

## 2. Canonical source map

| Source | Role | Current evidence |
|---|---|---|
| `docs/consulting/index.html` | RTL shell, six routes, controls, labels, forms | Static source |
| `docs/consulting/app.css` | Layout, tokens usage, responsive and state styling | Static source |
| `docs/consulting/design-system/tokens.css` | Semantic design variables | Static source |
| `docs/consulting/reference-library.js` | Standard metadata and FSSC V7 additional requirement metadata | Static source; exact clause mapping disabled |
| `docs/consulting/app.js` | Application state, route interactions, local persistence, backup/import, filters, report logic | Static source |
| `docs/consulting/sw.js` | Offline shell/cache behavior | Static source; exact current browser cache test needed |
| `docs/consulting/manifest.webmanifest` | Installable app metadata | Static source |

## 3. Persistence and data-flow facts

- Canonical app stores state in LocalStorage under `fsco_offline_v1`, with additional keys for save time, backup time and global filters.
- Canonical app source contains JSON export and import/restore flow with preview/confirmation. This does not prove restore is atomic or round-trip safe.
- No IndexedDB implementation was found in canonical source.
- The approved data model specification proposes normalized IndexedDB stores and repository interfaces, but that architecture is not implemented.
- No backend, API, authentication, multi-user authorization, cloud sync or secure evidence object store exists in the canonical static app.
- The browser-local data model is not an authenticated audit trail and cannot enforce genuine reviewer segregation.
- Imported JSON is untrusted input; validation, escaping, size limits, atomic replacement and corruption handling need explicit tests.

## 4. Data entity and relationship inventory

The product domain requires the following conceptual chain. Current implementation completeness varies and must be verified record-by-record:

Workspace → Organization → Facility → Product / Process / Line / Zone → StandardEdition → Requirement / Applicability → AuditScope → Audit → Assessment → ObjectiveEvidence → Finding / NC → Containment / Correction → RootCause → CorrectiveAction → ImplementationEvidence → EffectivenessCheck → IndependentReview → Closure → Report.

Cross-cutting records:
- Document / DocumentRevision / ApprovalState
- Source / Publisher / Edition / Amendment / License / RetrievalEvent
- RequirementRelationship (relationship type, direction, rationale, evidence, confidence, reviewer, status)
- UserRole attribution (local label only; no authenticated identity)
- AuditEvent / ChangeHistory (not yet proven append-only or tamper-resistant)
- Backup / RestoreEvent / Migration / IntegrityCheck

## 5. High-priority integrity and implementation gaps

| Finding | Severity | Evidence | Owner | Required action |
|---|---|---|---|---|
| ENG-DATA-01 | Critical | `app.js` uses LocalStorage, while approved model specifies IndexedDB | DSA-01 | Architecture decision and migration design before implementation |
| ENG-DATA-02 | Critical | No authenticated identity/permission layer | DSA-01 / HR-01 | Explicitly scope single-user local mode; do not claim independent approvals |
| ENG-DATA-03 | Critical | Source library disables exact-clause mapping, but app.js contains PRP question objects with clause candidates and `needs-review` flags | FE-01 / FS-01 | Verify every UI/report path preserves provisional state; no verified claim |
| ENG-DATA-04 | High | No record-level proof of requirement schema conformance | DSA-01 | Schema validation and error report |
| ENG-DATA-05 | High | No complete relationship graph/crosswalk evidence | FS-MAP-01 / DSA-01 | Typed relationship records with provenance |
| ENG-DATA-06 | High | Backup/import source exists; round-trip/atomicity/corruption behavior unverified | FE-01 / QAA-01 | Browser tests and failure-preservation checks |
| ENG-DATA-07 | High | Audit history and CAPA state transitions not proven immutable/append-only | DSA-01 | Event/history design and tamper/reopen tests |
| ENG-DATA-08 | High | Data duplication/conflicts/orphans not scanned at record level | DSA-01 | Non-destructive consistency report |
| ENG-DATA-09 | Medium | No hosted sync/backup; local data device/browser specific | DSA-01 | Clear user warning and manual backup/restore guidance |

## 6. Engineering department integration decision

DSA-01 verifies the employee source maps and confirms the major architecture gap. The team must not start React/TypeScript/Vite or IndexedDB implementation during the current read-only cycle. First produce a domain model/relationship acceptance packet and migration plan, then request a separate Board/GM-01 implementation gate.

**Department disposition:** PARTIAL — source mapping accepted; ENG-DATA-01 through ENG-DATA-09 remain open.

**Independent reviewer:** INSP-DATA-03 and INSP-SEC-06.
