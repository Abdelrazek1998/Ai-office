# Phase 1 Review Meeting 01 — Discovery and Baseline

**Project:** FSA-REBUILD-2026-01  
**Meeting:** Steps 01–10  
**Date:** 2026-12-19  
**Build reviewed:** `d36f06f0b664d03662fe07a669b99c9a92f84ab6`  
**Chair:** OP-01 (virtual role)  
**Minutes:** ES-01 (virtual role)  
**Decision authority:** GM-01 (virtual role)  
**Review model:** sequential role-based review in this session; not autonomous background employees.

## 1. Attendance / review roles

- OP-01 — operational workflow and delivery coordination.
- PM-01 — scope, requirements and traceability.
- DSA-01 — technical architecture and implementation risks.
- FS-01 — food-safety and standards integrity.
- RA-01 — source provenance and licensing.
- IVV-01 — testability, evidence and independent validation.
- IA-01 — governance, privacy, cost and independence.
- KM-01 — continuity and decision history.
- ES-01 — minutes and action register.
- GM-01 — integrated decision.

## 2. Step completion

| Step | Deliverable | Status | Review outcome |
|---:|---|---|---|
| 01 | Repository inventory | Complete | Full recursive tree (166 entries, not truncated), app entry points and existing quality assets identified |
| 02 | Reuse/rebuild/exclude register | Complete | Old UI classified for replacement; domain/data modules are candidates only; private/licensing restrictions recorded |
| 03 | Product requirements | Complete | Functional/non-functional requirements and acceptance criteria established |
| 04 | Roles and permissions | Complete | Separation of duties and static-app security limitations documented |
| 05 | End-to-end workflows | Complete | Setup, audit, evidence, CAPA, documents, reports, recovery and role representation mapped |
| 06 | Standards source register | Complete | Source hierarchy, verification states and copyright boundaries defined |
| 07 | Domain data model | Complete | Existing legacy shape and proposed entities/relationships documented |
| 08 | Filter engine specification | Complete | Dependent scope hierarchy, cross-cutting filters and regression scenarios documented |
| 09 | Offline and recovery model | Complete | Local-first storage, backup, restore, migration and offline safety requirements defined |
| 10 | Architecture and traceability baseline | Complete | Modular architecture proposal and requirement-to-test mapping prepared |

## 3. Specialist review notes

### DSA-01 — Technical architecture
- The legacy application is a large, tightly coupled HTML/CSS/JavaScript implementation. Blindly extending the existing UI would preserve coupling and constrain the redesign.
- Rebuild the presentation layer from a clean baseline; extract and test domain behavior before reuse.
- Keep a modular architecture with clear boundaries for domain logic, application workflows, persistence, reference data, reporting and visual assets.
- Evaluate a modern component-based frontend and typed application layer against the current static hosting and zero-cost constraints. Do not select a framework by trend alone.
- Evaluate 3D as an optional, task-driven rendering module. Heavy scenes must be lazy-loaded and must never block audit, search or filters.
- Use the requested 3D / immersive visual ambition as a product-quality target, not as a claim that a literal "5D" software standard exists.
- No final framework, 3D engine or chart library is approved at this meeting.

### OP-01 — Operational usability
- The primary user journey must be simple enough for an auditor to complete on a phone.
- Scope changes must not silently erase audit history.
- The application must show what is selected, what applies, what remains unassessed and what needs review.
- Factory scenes must be clearly illustrative unless based on verified site data.

### FS-01 / RA-01 — Standards integrity
- Existing catalogs are useful starting material but cannot be treated as fully verified.
- Each mapping requires exact edition, source, applicability, review status and clause evidence.
- Provisional mappings must remain visibly provisional and must not be used as confirmed audit criteria.
- Private or copyrighted source files must not be copied to the public repository without permission.

### IVV-01 — Verification
- Existing smoke-test source covers several important workflows, including filters, CAPA gates, document revisions, backup/restore, import sanitization, keyboard focus, reduced motion and viewport checks.
- Test source is not proof of a passing execution. The suite must be run safely after the rebuilt UI and logic are available.
- Independent verification remains mandatory; implementers do not approve their own work.

### IA-01 — Cost, privacy and governance
- Do not trigger GitHub Actions or install hosted build services until billing exposure is verified under the zero-cost policy.
- No remote assets, CDN, paid API, metered cloud or secret-bearing client integration.
- The current static product cannot claim secure multi-user authorization or cloud collaboration.
- No deployment or public release is authorized by this meeting.

## 4. Findings and actions

| ID | Finding / action | Owner | Priority | Acceptance evidence |
|---|---|---|---|---|
| M1-01 | Prepare technical architecture comparison (framework, typed code, build path, static hosting, testability, bundle and maintenance) | DSA-01 | High | Short decision record with alternatives, risks and zero-cost path |
| M1-02 | Prototype one representative 3D workflow scene and a no-WebGL fallback | DSA-01 | High | Measured load/interaction, mobile behavior, reduced-motion and fallback screenshots |
| M1-03 | Produce a new visual concept and design tokens, with task-based imagery/avatar rules | Design role under DSA-01 | High | Screens for home, scope, inspection and CAPA; critique against product requirements |
| M1-04 | Audit source mappings and mark verified/provisional/unavailable with evidence | FS-01 + RA-01 | High | Mapping register and sample independent source checks |
| M1-05 | Inspect CI and Actions billing constraints before any workflow execution | IA-01 | High | Written zero-cost determination and local alternative |
| M1-06 | Reconcile README feature claims against current code and executable test evidence | PM-01 + IVV-01 | Medium | Feature-to-test matrix and corrected limitations |
| M1-07 | Create extraction plan for domain services and legacy data migration | DSA-01 | High | Module dependency map, schema migration and rollback proposal |

## 5. Decisions

| Decision ID | Decision | Authority | Status |
|---|---|---|---|
| DEC-009 | Principal-facing communication must be product-focused and non-technical; specialists debate implementation and present one integrated recommendation | GM-01 | Approved |
| DEC-010 | Phase 2 may begin with bounded design exploration and technical prototypes only; production implementation waits for architecture/3D review | GM-01 | Approved |
| DEC-011 | Do not execute CI workflows until zero-cost safety is verified | GM-01 | Approved |
| DEC-012 | Do not merge, deploy, publish or change the live application during this phase | GM-01 | Approved |

## 6. Gate 1 decision

<badge>Proceed with bounded conditions</badge>

**Phase 1 is accepted as a planning and discovery baseline.** Phase 2 is authorized only for design exploration, technical comparison and isolated prototypes. Full application build is not yet authorized.

Conditions before production implementation:
1. DSA-01 provides the architecture recommendation and migration plan.
2. The design role demonstrates a distinctive, usable visual direction rather than a generic dashboard.
3. The 3D prototype proves value, performance and fallback behavior.
4. IA-01 verifies zero-cost build/test path.
5. FS-01/RA-01 begin source mapping verification before any clause is presented as confirmed.

## 7. Principal-facing summary

The team completed the first ten planning steps and documented what to replace, what may be reused, how the app should work and how it will be tested.

The old interface is not being carried forward. The technical team now owns technology selection and will show a working visual prototype. The target is a polished, modern product with meaningful 3D and professional role visuals, while keeping inspection, filtering and data safety reliable.

**No live application release or deployment occurred.**
