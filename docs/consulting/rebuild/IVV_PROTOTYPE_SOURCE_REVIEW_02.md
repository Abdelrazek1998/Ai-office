# IVV-01 Independent Source Review — Prototype 02

**Review ID:** IVV-SR-002  
**Date:** 2026-12-19  
**Reviewed branch:** `rebuild/consulting-app-from-zero`  
**Reviewed source:** `docs/consulting/prototype/index.html`, `studio.css`, `studio.js`, `README.md`, `tests/consulting-prototype-smoke.js`, `.github/workflows/consulting-prototype-quality.yml`  
**Review authority:** PHASE2_EXECUTION_DIRECTIVE_01.md, execution order item 1  
**Reviewer:** IVV-01 (independent source-level review)  
**Decision:** **REVISE — prototype functional smoke PASS does not establish product or workflow acceptance.**  
**Implementation files changed by this review:** None.

## 1. Scope and method

Read the prototype source, test script, workflow and README directly from the rebuild branch. This is a static source review. The existing prototype browser run #23 (ID `50407400057`) is acknowledged as a prior automated smoke PASS only; no new browser execution or rendered visual review is claimed in this record. The canonical application quality run #328 and toolchain run #21 apply to the canonical app/toolchain, not to the prototype's food-safety correctness or production readiness.

## 2. Defect register

| ID | Severity | Area | Finding | Evidence / impact | Required correction and acceptance |
|---|---|---|---|---|---|
| IVV-P02-01 | **P1 / High** | CAPA reviewer independence | The reviewer is a free-text field. The only anti-self-review check compares the text to the exact literal `منفذ الإجراء`. Any other text, including the action owner's own name, passes. The browser test uses the phrase `مراجع مستقل — بيانات اختبار` and then accepts closure. | `studio.js`: `editCapa()` reviewer input and `c.reviewer.toLowerCase()==="منفذ الإجراء"` condition. This is not identity, role authorization or separation of duties. | Keep prototype wording explicitly illustrative; do not present this as enforced independent approval. Production acceptance requires authenticated actor IDs, authorization policy and server-enforced separation of duties; tests must prove the action owner cannot approve. |
| IVV-P02-02 | **P1 / High** | CAPA lifecycle integrity | A closed CAPA remains editable through the same `editCapa()` path. No immutable closure event, reopen reason, revision number or audit trail is enforced. | `renderCapa()` always renders an edit/view button; `editCapa()` always builds editable fields and can re-save the record. | Separate view from edit for closed records. Any authorized reopening must create a traceable event/reason and preserve the prior closed snapshot. Add tests for closed-record mutation and unauthorized reopen. |
| IVV-P02-03 | **P1 / High** | Local state validation | `load()` accepts persisted state when only `items` is an array of the expected length, then shallow-merges the entire object into application state. It does not validate item fields, allowed status values, selected IDs, CAPA shape, hierarchy keys or schema version. | `studio.js`: `load()` checks `v&&Array.isArray(v.items)&&v.items.length===catalog.length` only. Rendering later interpolates `x.status` into a class attribute and assumes known status labels. Malformed/stale local state can break screens or inject unexpected markup through unvalidated attributes. | Implement strict schema/version validation and allowlists for every enum/identifier; reject or quarantine malformed records without silently accepting partial state. Add corrupted, stale-version and hostile-value fixtures. |
| IVV-P02-04 | **P1 / High** | Evidence and auditability | Inspection evidence is a plain text field on a client-side item. No evidence object, author, timestamp, source/attachment metadata, integrity hash, edit history or audit event exists. | `state.items` stores `evidence` and status directly; `save()` writes the entire object to LocalStorage. | Do not label this a controlled evidence repository. Production model must separate evidence records, immutable audit events, actor/time/source metadata and attachment lifecycle; verify backup/restore and integrity. |
| IVV-P02-05 | **P1 / High** | Normative reference integrity | The prototype has 12 generic demonstration questions and a small list of standard names. The catalog has no standard edition identifier, exact clause, source URI/provenance, license/access status or applicability decision. Text correctly marks clauses unverified, but the question set is still not an authoritative checklist. | `catalog` at top of `studio.js`; references section in `index.html`; README says sample records are demonstration data. | Keep every item visibly marked as demonstration/unverified and blocked from confirmed audit criteria. Do not expand or promote the catalog until FS-01/RA-01 verify exact edition, clause, source, license and applicability. |
| IVV-P02-06 | **P2 / Medium** | Scope persistence and save state | Several scope controls update in-memory state and summary but do not call `save()` on change: site name, audit type, standard and scope notes. They are only persisted if the user later presses Save Scope. The page also labels scope as locally saved before that commit. | `bind()` handlers for `#site-name`, `#audit-type`, `#standard`, `#scope-notes`; `renderScope()` displays the local-save label. | Make save semantics explicit (dirty/unsaved/saved), or persist on change with truthful confirmation. Add refresh tests for each field independently and for navigation before saving. |
| IVV-P02-07 | **P2 / Medium** | CAPA progress semantics | Stage is calculated as the count of non-empty fields among containment, cause, action and evidence, not as a validated sequential lifecycle. A later field can be filled while an earlier gate is missing, producing a misleading progress stage. | `editCapa()`: `stages.filter(Boolean).length`; status label indexes the stage array. | Calculate the highest contiguous completed stage with explicit prerequisites; expose missing prerequisites. Add out-of-order completion tests. |
| IVV-P02-08 | **P2 / Medium** | Backup and recovery | Prototype supports JSON export only. It has no import/restore, schema migration, checksum, size limit or round-trip verification. | `exportBackup()` emits JSON; README explicitly says import is not implemented. | Keep export clearly labeled as a demo export, not a tested backup/restore system. Production persistence gate requires versioned export, validation, checksum, atomic restore, migration and round-trip/corruption tests. |
| IVV-P02-09 | **P2 / Medium** | Metrics and dashboard interpretation | Dashboard metrics are calculated from the 12-item sample catalog and client-side CAPA list. They are correctly labeled as demo data, but could be misread if the demo disclaimer is visually separated from the metrics. | `index.html` metrics section labels “مجموعة العرض التجريبية”; `updateMetrics()` calculates totals from `state.items`. | Preserve persistent demo labeling and zero-data empty states. Production dashboard metrics require approved definitions, denominators, scope, time window and links to source records. |
| IVV-P02-10 | **P2 / Medium** | Interaction and accessibility | The prototype test covers keyboard focus and reduced motion, but there is no explicit automated test for dialog focus trapping/restoration, Escape close, accessible field errors, or keyboard-only completion of CAPA modal. | `editCapa()` appends a modal and only wires Cancel/Save; no focus management or Escape handler is present in source. | Add dialog semantics, initial focus, focus trap, Escape behavior, focus restoration and error announcements; verify with keyboard tests and a manual assistive-technology pass. |

## 3. Existing controls that are sound and should be preserved

- The sample catalog deliberately marks clause references as unverified; preserve that honesty.
- `esc()` is used for most dynamic text content inserted into HTML.
- The scope hierarchy resets dependent selections when a parent changes.
- Nonconformity requires a non-empty evidence note in the demonstration flow.
- Reduced-motion CSS and a keyboard/touch-accessible process-list alternative exist.
- Prototype README clearly states that the SVG is not a genuine Three.js scene, that LocalStorage is not production persistence, and that typed reviewer text is not proof of independence.
- Browser smoke run #23 passed for its covered flows; this is useful evidence but does not negate the defects above.

## 4. Work order to DSA-01

1. Address IVV-P02-01 through IVV-P02-03 before extending CAPA or persistence behavior.
2. Resolve IVV-P02-04 and IVV-P02-05 as explicit architecture/domain gates; do not fake a production evidence system or normative catalog in the prototype.
3. Correct IVV-P02-06 through IVV-P02-10 or formally mark a prototype limitation with a visible UI disclosure and corresponding acceptance exclusion.
4. Submit one focused commit per coherent defect group with tests.
5. Request IVV-01 retest against exact commit SHA. Implementer must not self-approve.

## 5. Work-package disposition

- WP-11A Design prototype review: **PARTIAL / REVISE**. Source direction is promising; no new rendered critique round is claimed here.
- WP-11B Functional verification: **PARTIAL PASS WITH DEFECTS**. Existing smoke test #23 passed its covered demo journey; this source review identifies lifecycle, validation, accessibility and integrity gaps outside its assertions.
- WP-11C Architecture/build feasibility: **NOT ACCEPTED**. Prototype is plain HTML/CSS/JS with LocalStorage; no reproducible React/TypeScript/Vite build, lockfile, IndexedDB repository or migration proof.
- WP-11D Three.js proof of value: **NOT STARTED**. Current scene is an SVG illustration.
- WP-11E Food safety/source integrity: **NOT ACCEPTED**. No authoritative clause/source/applicability sample has been independently verified.

## 6. Overall IVV-01 decision

**REVISE.** Keep the prototype isolated and explicitly illustrative. Do not promote it to production, do not claim independent CAPA approval, verified standards coverage, secure evidence retention, tested restore, or production readiness. DSA-01 may proceed with the bounded corrections above; IVV-01 will retest after each correction group. The canonical app's automated PASS does not override this prototype-specific review.
