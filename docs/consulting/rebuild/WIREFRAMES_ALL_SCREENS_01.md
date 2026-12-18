# Low-Fidelity Wireframes — Canonical Application — 02

Status: PROPOSED / DESIGN REVIEW REQUIRED
Owner: Senior Product Designer + UX Architect
Canonical source: docs/consulting/index.html (six routes)
Date: 2026-12-19

These structural wireframes cover the real application, not the smaller experimental prototype. They preserve existing IDs/data hooks and core workflows. They do not authorize removing or renaming current controls.

## 0. Shared shell

### Desktop
~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Brand / FOOD SAFETY ATLAS         Local Save • Offline State • Backup        │
├────────────────┬─────────────────────────────────────────────────────────────┤
│ Navigation     │ Global Filters: Search | Industry | Section | Product       │
│ Home           │                 Process | Status | Date range | Save/Reset   │
│ New Audit      ├─────────────────────────────────────────────────────────────┤
│ Current Audit  │ Page Title / Current Context / One Primary Action            │
│ NC & CAPA      │                                                             │
│ Document Lib.  │ Page content                                                │
│ Reports & Data │                                                             │
└────────────────┴─────────────────────────────────────────────────────────────┘
~~~

### Mobile
~~~text
┌───────────────────────────────────┐
│ Brand                       Save  │
│ [Navigation toggle] Offline state │
├───────────────────────────────────┤
│ [Show / Hide global filters]      │
│ Search                            │
│ Page title                        │
│ Context / primary action          │
│ Single-column task content        │
└───────────────────────────────────┘
~~~

Shared states: local saved / dirty / save error; online/offline; filter panel expanded/collapsed; empty results; toast; validation; import preview; print mode. No cloud sync or account avatar should be implied.

## 1. Home — Operational overview

~~~text
┌─────────────────────────────────────────────────────────────────────────────┐
│ Headline: من أرض المصنع إلى قرار موثّق.                 [New audit]         │
│ Short explanation of local food-safety audit workspace                      │
├─────────────────────────────────────────────────────────────────────────────┤
│ PROCESS ILLUSTRATION (clearly labelled illustrative)                        │
│ [Receive] [Process] [Pack] → contextual note on selected zone               │
├─────────────────────────────────────────────────────────────────────────────┤
│ REAL DATABASE SIGNALS                                                       │
│ Audits | Assessed items | Open NCs | Documents                               │
│ Coverage | Assessment states | NC stages                                    │
├─────────────────────────────────────────────────────────────────────────────┤
│ Recent audits (organization, sector, standard, date, progress, NC count)    │
└─────────────────────────────────────────────────────────────────────────────┘
~~~

Rules: figures derive from local database and current filters; no fake activity, no implied plant-specific layout. The process illustration is a teaching aid, not a site map.

## 2. Setup — Create a new audit

~~~text
┌─────────────────────────────────────────────────────────────────────────────┐
│ إعداد مراجعة جديدة                                      [Create audit]      │
├──────────────────────────────────────┬──────────────────────────────────────┤
│ CONTACT & ORGANIZATION               │ SCOPE SUMMARY                        │
│ Contact name [____________]          │ Selected industry                    │
│ Organization [____________]          │ Selected products (count + list)     │
│ Country [v] City [____________]      │ Selected processes (count + list)   │
│                                      │ Standard / PRP profile               │
│ SCOPE                                │ Audit type / date                    │
│ Industry [v]                         │ Selected modules                     │
│ Products [Search] [Grouped picker]   │                                      │
│ Selected product chips / clear       │                                      │
│ Processes [Search] [Grouped picker]  │                                      │
│ Selected process chips / clear       │                                      │
│ Standard [v] PRP profile [locked/sel]│                                      │
│ Audit type [v] Date [date]           │                                      │
│ Modules [grouped checklist]          │                                      │
│ [Create / Start audit]               │                                      │
└──────────────────────────────────────┴──────────────────────────────────────┘
~~~

Mobile: progressive grouped form; searchable multi-pickers open as accessible sheet/list; selected counts and clear actions remain visible. Keep native underlying data synchronization and all current setup IDs.

## 3. Audit — Execute review

~~~text
┌─────────────────────────────────────────────────────────────────────────────┐
│ Audit context: Organization • Location • Standard • Date • Scope            │
├─────────────────────────────────────────────────────────────────────────────┤
│ Coverage: assessed / total | Yes | NC | N/A | Pending                       │
│ Progress bar + explanation of denominator                                   │
├───────────────────┬─────────────────────────────────────────────────────────┤
│ SECTION NAV       │ QUESTIONS / REQUIREMENTS                                │
│ Leadership        │ Search / status / reference filters                     │
│ Support           │ ┌─────────────────────────────────────────────────────┐ │
│ PRPs              │ │ Question text / status / evidence / clause fields   │ │
│ HACCP             │ │ Primary ISO/standard reference                       │ │
│ Operations        │ │ Related references / FSSC clause navigator            │ │
│ Traceability      │ │ Evidence field and status controls                   │ │
│ Lab / NC / etc.   │ └─────────────────────────────────────────────────────┘ │
└───────────────────┴─────────────────────────────────────────────────────────┘
~~~

Mobile: section picker precedes question list; one question card at a time or a compact queue with clear detail expansion. Evidence and reference inputs remain reachable without horizontal scrolling. Keep all existing audit selectors and clause mapping hooks.

## 4. NC & CAPA — Findings and corrective actions

~~~text
┌─────────────────────────────────────────────────────────────────────────────┐
│ حالات عدم المطابقة والإجراءات التصحيحية                                     │
├──────────────────────────────────────┬──────────────────────────────────────┤
│ FINDING QUEUE                        │ FINDING / CAPA EDITOR                 │
│ Audit / grade / status / due          │ Linked audit + clause/question       │
│ Search / status filter                │ Description + grade + context        │
│ [NC card: issue / owner / due]        │ Correction / containment              │
│ [NC card]                             │ Root cause                            │
│ [NC card]                             │ Corrective action + owner + due date  │
│                                       │ Implementation evidence               │
│                                       │ Effectiveness evidence                │
│                                       │ Verifier + status + history            │
│                                       │ [Save / cancel / apply advice]         │
└──────────────────────────────────────┴──────────────────────────────────────┘
~~~

Mobile: list and editor become separate stacked sections; stage fields grouped in order; validation and closure gate remain explicit; do not imply verifier identity is authenticated.

## 5. Library — Document workspace

~~~text
┌─────────────────────────────────────────────────────────────────────────────┐
│ مكتبة الإجراءات والسجلات                                                   │
├──────────────────────────────┬──────────────────────────────────────────────┤
│ SEARCH / TYPE FILTER         │ DOCUMENT EDITOR                              │
│ [Search] [Type v]            │ Title / Code / Type / Status                 │
│ [Document card]              │ Purpose / Scope / Responsibilities           │
│ [Document card]              │ Procedure / Monitoring / Records             │
│ [Document card]              │ Verification / Approver / Approval date      │
│                              │ [Save revision] [Print] [TXT export]         │
│                              ├──────────────────────────────────────────────┤
│                              │ LIVE DOCUMENT PREVIEW                        │
└──────────────────────────────┴──────────────────────────────────────────────┘
~~~

Mobile: document list opens first; selecting an item moves to the editor; preview follows editor or opens a clearly labelled view. Avoid modal-first editing. State clearly that local draft/typed approval fields do not create authenticated signatures or an immutable approval audit trail.

## 6. Reports & Data — Reporting, backup and restore

~~~text
┌─────────────────────────────────────────────────────────────────────────────┐
│ التقارير وإدارة البيانات                                                   │
├──────────────────────────────────────┬──────────────────────────────────────┤
│ REPORT PREVIEW                       │ DATA ACTIONS                          │
│ Organization / audit scope           │ [Print report]                        │
│ Assessment coverage and results      │ [Export JSON backup]                  │
│ Findings / grades / action status    │ [Choose JSON file to import]           │
│ Document list / revisions            │ Last backup timestamp                 │
├──────────────────────────────────────┴──────────────────────────────────────┤
│ RESTORE PREVIEW (only after valid file selected)                            │
│ Summary: audits / NCs / docs                                                 │
│ [Cancel]                                   [Confirm replace current data]   │
└─────────────────────────────────────────────────────────────────────────────┘
~~~

Mobile: report content first, action buttons full width; restore preview must state replacement consequence and require explicit confirmation. Cancel preserves current records.

## 7. Global filters

Desktop: persistent horizontal filter region above route content; group search, industry, section, product, process, status and date range. Save/reset/share criteria are distinct actions.
Mobile: collapsed by default with an explicit aria-expanded toggle; counts and current filter state remain visible. Sharing filters must not export site records.

## 8. Shared states and dialogs

- Required-field error: field-level message, aria-invalid and aria-describedby.
- Dirty form: visible unsaved state and beforeunload warning.
- Save success/error: local-only wording.
- Empty state: actionable and honest.
- No matching results: preserve filters and offer clear/reset.
- Reference needs review: warning and provenance visible.
- CAPA gate blocked: explain missing fields/evidence.
- Document draft/internal approval: label as local draft, not secure signature.
- Restore preview: counts, validation, explicit cancel/confirm.
- Offline: show local mode and storage limitations.
- Reduced motion: transitions reduced without losing state feedback.

## 9. Review checklist

- All six canonical routes represented.
- Every current functional field/control represented or mapped.
- No IDs, data attributes, localStorage keys or workflows removed.
- Prototype-only routes are not treated as replacements.
- Mobile flow remains complete at 320px and text scaling.
- Primary and secondary states defined.
- Future capabilities clearly distinguished from current behavior.


## 10. Home hierarchy — Iteration 02

The canonical Home order is:
1. Primary start-audit action and concise product purpose.
2. Data-derived local metrics.
3. Audit coverage and CAPA pipeline insights.
4. Recent audit queue with direct open action.
5. Specialist helper-role disclosures as secondary context, explicitly not independent employees or background services.
6. Usage/data limitations notice.

This moves helper-role cards below the user's operational records. It does not remove their content or behavior.
