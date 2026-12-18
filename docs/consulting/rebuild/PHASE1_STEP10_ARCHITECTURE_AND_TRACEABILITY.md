# Phase 1 — Step 10: Architecture Baseline and Requirements Traceability

**Owner:** PM-01 / DSA-01  
**Review:** OP-01, FS-01, RA-01, IVV-01, IA-01  
**Gate:** Phase 1 / Gate 1

## 1. Proposed architecture (zero-cost, offline-first baseline)

```mermaid
flowchart TB
 U[User / Browser] --> UI[Presentation layer<br/>Arabic RTL responsive UI]
 UI --> APP[Application services<br/>scope • filters • audit • CAPA • docs • reports]
 APP --> DOMAIN[Domain model and validation<br/>requirements • evidence • lifecycle]
 DOMAIN --> REPO[Repository adapters]
 REPO --> IDB[(IndexedDB local workspace)]
 APP --> CATALOG[Versioned reference catalog]
 CATALOG --> DOMAIN
 UI --> ASSET[Local visual asset library]
 ASSET --> SCENE[Optional lazy 3D scene module]
 APP --> EXPORT[Backup / restore / report adapters]
 EXPORT --> FILES[User-controlled local files]
 SW[Service worker / PWA shell] --> UI
```

### Architectural boundaries

1. **Presentation:** accessible Arabic-first interface, navigation, responsive layout and visual interaction.
2. **Application services:** user actions and workflows; coordinates domain operations without owning persistence details.
3. **Domain model:** establishment, scope, requirement applicability, inspection results, evidence rules, CAPA gates and document lifecycle.
4. **Reference catalog:** versioned standards/source metadata, requirement records and applicability rules, kept distinct from audit results.
5. **Persistence adapters:** IndexedDB/local browser storage; explicit backup and migration.
6. **Visual asset layer:** locally available images, avatars and 3D models with recorded licenses.
7. **Progressive 3D module:** loaded only for screens where spatial understanding adds value; no-3D fallback for all core tasks.
8. **PWA shell:** offline app assets, update/version safety and explicit local-only status.

## 2. Technology selection process

DSA-01 leads technical evaluation and presents an internal recommendation to GM-01. The Principal is not required to choose frameworks or libraries.

Every candidate must be scored for:
- Maintenance activity and maturity.
- License and redistribution rights.
- Browser compatibility and mobile performance.
- Offline/local operation and bundle size.
- Accessibility and non-3D fallback.
- Security and dependency/supply-chain risk.
- Zero-cost operation with no billing exposure.
- Ease of testing and long-term maintainability.

No framework or library is approved by popularity or visual novelty alone. Avoid adding a dependency when native browser capabilities provide the required quality.

## 3. 3D / creative experience architecture

- 3D scenes are separate, lazy-loaded modules with explicit entry/exit points.
- Initial shell, inspection, filters, evidence and reports do not wait for 3D rendering.
- 3D content is task-based: factory/line orientation, process flow, equipment/zone hotspots and risk context.
- Generic example scenes must be labeled as illustrative, never presented as a customer's actual facility.
- Use local optimized assets and document licenses.
- Provide static diagram/list fallback and reduced-motion behavior.
- Professional avatars identify workflow roles and task ownership only; no simulated live presence or fake autonomous agents.
- D3.js or Three.js are candidates only; final choice follows prototype, license, performance and offline tests.
- Any undefined technology label is resolved internally through evidence, not by asking the Principal to choose a package.

## 4. Requirements traceability baseline

| Requirement IDs | Primary module | Planned verification |
|---|---|---|
| FR-001 | Establishment service + setup UI | E2E setup/edit/reopen |
| FR-002, FR-003 | Scope and filter service | Filter dependency matrix + E2E |
| FR-004, FR-005 | Audit and evidence services | Audit lifecycle + evidence persistence |
| FR-006, FR-007 | Reference catalog + traceability service | Source audit and report assertions |
| FR-008, FR-009 | Finding/CAPA domain service | Gate tests and independent verifier checks |
| FR-010 | Reporting service | Report fixture and content/denominator assertions |
| FR-011, FR-012 | Persistence adapter + PWA shell | Backup round-trip, failure injection and offline reload |
| FR-013, FR-014 | Document revision + audit event services | Revision/approval and history tests |
| FR-015 | Role assignment model | Role representation tests; no security claim until backend exists |
| FR-016, FR-017 | Optional 3D and asset modules | Task usability, license, fallback and performance checks |
| FR-018 | Analytics module | Metric definition, source data and calculation validation |
| NFR-001 | Dependency and cost register | Official price/license review; no billing exposure |
| NFR-002, NFR-003 | Import validation, storage and security | Malformed import, secret scan, network/privacy inspection |
| NFR-004, NFR-005 | UI and accessibility | Viewport, keyboard, touch, contrast and reduced-motion checks |
| NFR-006, NFR-007, NFR-008, NFR-009, NFR-010 | Architecture and QA | Browser regression, performance and maintainability review |

## 5. Phase 1 exit checklist

- [x] Step 01 — Repository inventory.
- [x] Step 02 — Reuse/rebuild/exclude classification.
- [x] Step 03 — Product requirements and acceptance criteria.
- [x] Step 04 — User roles and permission model.
- [x] Step 05 — End-to-end product workflows.
- [x] Step 06 — Standards and source register.
- [x] Step 07 — Domain data model.
- [x] Step 08 — Dependent filter engine specification.
- [x] Step 09 — Offline persistence and recovery model.
- [x] Step 10 — Architecture and requirements traceability baseline.

## 6. Gate 1 result

**Status: Ready for formal review, not yet authorized to start Phase 2.**

Outstanding review items:
- Technical architecture requires specialist challenge before design/build.
- Every standard mapping still needs clause-level evidence review.
- IndexedDB is a recommendation, not an implemented or benchmarked fact.
- 3D technology choice remains a specialist evaluation decision.
- CI/Actions billing safety must be confirmed before workflow execution.
- No browser tests were executed as part of these planning steps.

GM-01 must record the Phase 1 review meeting and decide whether to proceed, proceed with bounded actions or rework. No Phase 2 build begins before that decision.
