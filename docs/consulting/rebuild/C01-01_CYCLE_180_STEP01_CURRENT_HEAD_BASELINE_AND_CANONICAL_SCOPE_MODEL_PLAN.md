# C01-01 Cycle 180 / Step 01 — Current-Head Baseline and Canonical Scope Model Plan

**Date:** 2026-12-19  
**Owner:** PM-01 (integrated plan); DSA-01 (data architecture)  
**Contributors:** OP-01, FS-01, PDD-01, FE-01, AS-01, QAA-01, UX-01, KM-01  
**Independent challenge:** INSP-DATA-03, INSP-OPS-08, INSP-PROD-04  
**Authority:** GM-C01-01-170-10 — controlled Cycle 180 build only  
**Branch:** `rebuild/consulting-app-from-zero`  
**Verified opening HEAD:** `5675b1ab772507500a262f397b76258dd8ff8167`  
**Status:** BASELINE READ BACK; MODEL DESIGN CONTROLLED FOR IMPLEMENTATION

## 1. Authority and constraints

Cycle 170 is closed. Cycle 180 is authorized for controlled, reversible work on this branch only. This step does not authorize merge, deployment, main-branch changes, Pages/account/permission changes, paid services, billing, secrets, new external services, normative catalogue promotion or production-readiness claims.

The ISEP-001 whole-product governance sequence remains applicable. All domains must be impact-checked; virtual role assignments are not human credentials or evidence of independent professional review.

## 2. Exact current-head evidence

The following files were fetched from the verified opening HEAD:

| Artifact | Blob SHA | Observed purpose |
|---|---|---|
| `docs/consulting/requirement-lifecycle.js` | `db2957f4598dd13bd9d9e3c67dbb820010a5514d` | Local requirement revision, applicability, audit-draft link and source supersession engine |
| `docs/consulting/audit-library/requirement-lifecycle.schema.v1.json` | `9142f6d26fbcda111c3c6480896c97199a57bb3d` | Lifecycle bundle contract |
| `docs/consulting/app.js` | `ec62dc790d90a3beb040b95c0b1c50584ce16e51` | Canonical app persistence, audit creation and lifecycle integration |
| `docs/consulting/index.html` | `e9b315d8bdfe1f7b8b9543c9ecd7c429fffcb1a7` | Existing local applicability form and draft audit-link UI |
| `docs/consulting/app.css` | `dfe2a2014d85e0aec33763326ce2c9c4b8fb2d44` | Current app styling |
| `docs/consulting/sw.js` | `254bb45e7d35c45580bc58634652043895120196` | Offline shell cache v65 |
| `tests/consulting-smoke.js` | `9c66a31c685abab7d365e020d425a3f4be67f065` | Browser regression suite |
| `tests/requirement-lifecycle-engine-smoke.js` | `0d19363fc66e12b0000f5c5ff6433b52e9059d55` | Lifecycle invariant suite |

This is a source readback, not a fresh test run. The previous Cycle 170 test runs remain tied to their recorded commits and are not represented as current-HEAD evidence.

## 3. Confirmed current gap

The current applicability workflow stores:
- `facilityRef` as `FACILITY-SNAPSHOT:<audit.id>`;
- product and process as free-text references;
- line reference as an optional string not selected from a canonical register.

The lifecycle engine requires a non-empty facility reference and rationale but does not resolve facility/product/process/line references against a controlled master-data model. Therefore a syntactically populated reference is not proof that the referenced entity exists, belongs to the facility, or is applicable to the selected audit.

Existing audit records contain organization, site/city/country, industry, products and processes as descriptive values. These legacy values must not be silently promoted into verified master entities.

## 4. Canonical domain model — design decision for this cycle

Introduce a versioned, local-first registry with explicit stable IDs and parent relationships:

1. **Organization** — legal/operating entity identity; no inferred legal identity.
2. **Facility** — physical establishment/site owned by one organization; address and site identifier remain user-supplied and unverified until reviewed.
3. **Facility scope** — dated scope statement and status, with source/evidence references; never inferred from industry labels.
4. **Product family / product** — organization/facility-scoped catalog entries with active/inactive state.
5. **Process** — facility-scoped process definitions.
6. **Production line** — facility-scoped line definitions, optionally associated with one or more processes.
7. **Audit context** — points to one facility and snapshots the selected scope/product/process/line references at audit creation; historical audit snapshots are not silently rewritten when master data changes.

All IDs are opaque stable identifiers. Names are display attributes, not keys. Relationship validation must reject orphan, cross-facility and inactive references unless an explicit historical snapshot rule permits them.

### Legacy migration rule

- Existing audits remain readable and retain original descriptive values.
- Do not auto-create verified Organization/Facility/Product/Process/Line records from legacy text.
- A legacy audit may carry a clearly labelled unresolved legacy reference until a user explicitly maps it to a master entity.
- A mapping requires a recorded rationale and remains a draft/unreviewed mapping until a competent human review exists.
- No automatic applicability decision or audit pass/fail may result from migration.

## 5. Cycle 180 implementation slices

| Step | Deliverable | Acceptance gate |
|---:|---|---|
| 01 | Current-head baseline and model plan | Exact hashes and limitations recorded |
| 02 | Registry schema and pure normalization/validation engine | Stable IDs, parent/relationship integrity, bounds, hostile-input handling and migration tests |
| 03 | Lifecycle applicability integration | Exact canonical entity references; reject invalid/cross-facility selections; preserve legacy drafts |
| 04 | UI for organization/facility/scope/product/process/line management | Arabic RTL, accessible labels, empty/error/unsaved states; no implied verification |
| 05 | Independent inspector review | Data/operations/product scope, orphan and false-inference challenge |
| 06 | End-to-end browser journey | Create registry → create audit context → create requirement → revise → applicability → draft audit link → supersede source → impact review |
| 07 | Lifecycle-bearing backup/restore and failure tests | Round-trip, partial/corrupt import, rollback and compatibility evidence |
| 08 | Security/privacy review | Current-head trust boundaries, LocalStorage, import/export and HTML sinks |
| 09 | Manual UX/accessibility and integrated QA | Keyboard/responsive/assistive-technology limitations recorded; exact-HEAD tests |
| 10 | All-role Board hearing and GM disposition | Every active role heard, objections answered, KM readback; release hold maintained |

## 6. Cross-domain impact register

- Product/user journeys: AFFECTED — facility setup and audit-context journeys gain explicit master-data steps.
- Food safety and standards: AFFECTED — applicability becomes referentially grounded; no normative content is promoted.
- Data/persistence: AFFECTED — new entities, IDs, relationships, schema version and migration boundary.
- Inspection/CAPA/evidence: AFFECTED — audit snapshots must retain the exact scope context; CAPA remains unchanged unless a verified dependency is found.
- UX/accessibility: AFFECTED — management forms, selectors, validation and historical states.
- Security/privacy: AFFECTED — local master data and imported JSON remain editable/untrusted.
- Analytics/reporting: AFFECTED — future reporting must distinguish unresolved legacy references from mapped entities.
- Release/DevOps: NOT AFFECTED by this step; no workflow, Pages or deployment change.

## 7. Exit criteria and stop conditions

No implementation is accepted until:
- schema and engine tests cover valid and invalid relationships;
- legacy migration does not invent master entities or erase existing values;
- lifecycle decisions bind to exact canonical IDs and the selected audit's facility;
- audit snapshots remain stable when registry labels or status later change;
- import data cannot assert verification, approval or reviewer competence;
- manager review and independent inspector review are recorded separately.

Any ambiguity about entity identity, facility ownership, product/process scope or source evidence remains unresolved and blocks the affected mapping. The current release hold remains in force.
