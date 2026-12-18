# Information Architecture & User Flows — 02 (Canonical App)

Status: PROPOSED BASELINE — aligned to the canonical six-route application; pending human validation
Owner: UX Architect; reviewers: UX Researcher, Senior Product Designer, Operations Manager
Date: 2026-12-19

## 1. Source of truth

The canonical app is `docs/consulting/index.html` with routes `home`, `setup`, `audit`, `nc`, `library`, and `reports`. The separate prototype routes are not the canonical navigation and must not be substituted for these routes.

## 2. IA principles

- Organize around the end-to-end audit and food-safety management work.
- Preserve the current local data model and route/DOM hooks.
- Keep audit context, selected standards, product/process scope and evidence linked across the workflow.
- Separate source provenance, requirement mapping, assessment, finding, corrective action and verification.
- Expose the actual local/offline state; do not imply accounts, cloud sync or secure shared evidence.
- Keep the Operations Studio v2 light UI as canonical visual foundation; Atlas identity may be layered only where it clarifies work.
- Arabic-first RTL labels; keep technical abbreviations and standard IDs in stable forms.

## 3. Canonical global structure

```text
FOOD SAFETY ATLAS / Operations Studio
├── Shared workspace controls
│   ├── Local save / unsaved state
│   ├── Online/offline state
│   ├── Global filters (search, industry, section, product, process, status, date)
│   └── Backup action
├── Home — Operational overview
│   ├── Facility/process illustration (illustrative only)
│   ├── Operational metrics from local database
│   ├── Coverage / status insights
│   └── Recent audits and linked actions
├── Setup — New audit
│   ├── Contact / organization / country / city
│   ├── Industry / category
│   ├── Product selection (searchable multi-picker)
│   ├── Process selection (searchable multi-picker)
│   ├── Standard and PRP profile
│   ├── Audit type and date
│   └── Audit modules
├── Audit — Execute selected audit
│   ├── Audit context and progress
│   ├── Section navigation
│   ├── Question list and status filters
│   ├── Evidence and assessment state
│   ├── Primary clause/reference fields
│   ├── FSSC V7 clause navigator / paragraph mapping
│   └── Cross-reference and verification status
├── NC & CAPA — Corrective action management
│   ├── Linked audit / question
│   ├── Clause and description
│   ├── Grade and context
│   ├── Correction / containment
│   ├── Root cause / corrective action
│   ├── Owner / due date
│   ├── Implementation / effectiveness evidence
│   ├── Verifier / status / history
│   └── Advisory suggestions
├── Library — Document control workspace
│   ├── Search and type filter
│   ├── Document list and status/revision
│   ├── Editor and document metadata
│   ├── Purpose / scope / responsibilities / procedure
│   ├── Monitoring / records / verification
│   ├── Approver / approval date
│   └── Preview / print / TXT export
└── Reports & Data
    ├── Report preview
    ├── Print report
    ├── JSON export / backup
    ├── JSON import
    ├── Restore preview and record counts
    └── Explicit cancel or confirm replace
```

## 4. Canonical route inventory

| Route ID | Arabic label | Primary task | Existing behavior to preserve |
|---|---|---|---|
| home | الرئيسية / مركز التشغيل | Understand audit workload and progress | Data-derived metrics, insights, recent audit open |
| setup | مراجعة جديدة | Configure a new audit | Required-field validation, multi-pickers, PRP mapping, modules |
| audit | التدقيق الحالي | Assess requirements and record evidence | Sections, statuses, evidence, filters, clause/reference mapping |
| nc | عدم المطابقة و CAPA | Manage findings and corrective action | Grading, evidence fields, owner/date, history, gate validation |
| library | مكتبة الوثائق | Edit and control document drafts | Search/filter, editor, revision, preview, print/export |
| reports | التقارير والبيانات | Review, print and move local data safely | Print, backup/export, import preview, cancel/confirm restore |

## 5. User flow — Create an audit

```mermaid
flowchart TD
 A[Home] --> B[New audit]
 B --> C[Enter contact and organization]
 C --> D[Choose country, city and industry]
 D --> E[Select products]
 E --> F[Select processes]
 F --> G[Choose standard and PRP profile]
 G --> H[Choose audit type, date and modules]
 H --> I{Required fields valid?}
 I -- No --> C
 I -- Yes --> J[Create audit record]
 J --> K[Open audit]
```

Guardrails: retain searchable multi-select behavior; avoid replacing the data model; do not infer certification category from industry alone; preserve explicit PRP profile applicability and provisional reference labels.

## 6. User flow — Execute an audit

```mermaid
flowchart TD
 A[Open selected audit] --> B[Review scope and standard]
 B --> C[Choose section]
 C --> D[Filter / search questions]
 D --> E[Open question]
 E --> F[Review criterion and reference]
 F --> G[Record status]
 G --> H[Record objective evidence]
 H --> I[Record primary clause and related references]
 I --> J{Reference verified?}
 J -- No --> K[Keep provisional / needs review]
 J -- Yes --> L[Show verified provenance]
 K --> M[Save item]
 L --> M
 M --> N[Update coverage and progress]
 N --> D
```

Rules: status and evidence must remain tied to the selected audit/question; keep not-applicable and not-assessed out of the conformity score denominator as already defined; do not mark provisional references verified.

## 7. User flow — NC/CAPA

```mermaid
flowchart TD
 A[Create or open finding] --> B[Link audit and question]
 B --> C[Set grade and describe evidence]
 C --> D[Record correction / containment]
 D --> E[Analyze root cause]
 E --> F[Define action, owner and due date]
 F --> G[Attach implementation evidence]
 G --> H[Record effectiveness evidence]
 H --> I[Independent verifier and status]
 I --> J{Closure gate passes?}
 J -- No --> K[Keep open / request missing evidence]
 K --> D
 J -- Yes --> L[Close after verification]
 L --> M[Retain history]
```

A typed verifier name is not identity authentication. Never claim true segregation of duties without a real identity/permission model.

## 8. User flow — Document lifecycle

Open library → search/filter → open editor → edit controlled fields → review preview → save revision → draft/internal approval state → print or TXT export. The app currently supports a local editor/revision/preview/print/export experience. It does not implement authenticated signatures or a tamper-proof approval record; labels must remain honest.

## 9. User flow — Backup and restore

Export: Reports → JSON export → download file → record backup timestamp.
Restore: Reports → choose JSON → validate size/schema → preview counts → cancel or explicitly confirm replacement → normalize imported data → save locally.
Never replace existing records before explicit confirmation. Preserve backward compatibility for legacy document records.

## 10. Shared filter model

Global filters are separate from the audit data and include search, industry, section, product, process, status and date range. They can be saved/reset locally and shared as filter criteria only, not as site records. Filter changes must update counts and the visible result set consistently across routes.

## 11. Responsive and accessibility behavior

- Desktop: persistent navigation and broad work canvas.
- Tablet: collapse navigation and reflow data panels.
- Mobile: single-column content, filters collapse behind an explicit control, inputs remain usable and actions stay visible.
- All routes preserve the same semantic order and essential capability.
- All interactive elements support keyboard, visible focus and accessible names.
- Dialogs/restore preview have cancel path, correct focus handling and clear consequences.
- Reduced-motion preference is respected.
- No horizontal overflow at 320px, 360px, 390px, 768px and 1024px.

## 12. Validation needed

The IA is based on source and existing automated tests. It is not yet validated with real users. Validate route labels and task hierarchy using interviews, card sorting/tree testing and moderated task-based sessions with QA managers, auditors and consultants.
