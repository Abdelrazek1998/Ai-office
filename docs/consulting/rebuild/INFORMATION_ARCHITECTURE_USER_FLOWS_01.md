# Information Architecture & User Flows — 01

Status: PROPOSED BASELINE — pending human validation
Owner: UX Architect; reviewers: UX Researcher, Senior Product Designer, Operations Manager
Date: 2026-12-19

## 1. IA principles

- Organize around the user's work, not internal technical modules.
- Preserve the audit context (organization, facility, product, process/line, audit scope, standard edition) across inspection and findings.
- Make provenance and verification status visible at the point of use.
- Keep the primary work queue and the records that explain it one navigation step apart.
- Do not expose future capabilities as active controls.
- Use Arabic-first labels with stable domain terminology; retain common technical acronyms (HACCP, CAPA, FSSC, ISO) where they are the established user vocabulary.
- Mobile navigation must be dismissible, keyboard-operable and must not obscure primary actions.

## 2. Proposed global structure

```text
FOOD SAFETY ATLAS
├── Workspace Context
│   ├── Organization / Client (future)
│   ├── Facility / Site
│   ├── Product
│   ├── Process / Line
│   ├── Audit / Scope
│   └── Standard Edition
├── Overview — Control Room
│   ├── Context Spine
│   ├── Process Atlas
│   ├── Action Rail
│   ├── Evidence-backed Signals
│   └── Workflow Progress
├── Scope Setup
│   ├── Industry
│   ├── Facility Type
│   ├── Product
│   ├── Process / Line
│   ├── Audit Type / Standard
│   └── Scope Notes
├── Inspection
│   ├── Requirement Queue
│   ├── Search / Status / Group Filters
│   ├── Requirement Detail
│   ├── Source / Edition / Clause / Applicability
│   ├── Assessment Result
│   └── Evidence Capture
├── Findings & CAPA
│   ├── Findings Queue
│   ├── Finding Detail
│   ├── Containment
│   ├── Root Cause
│   ├── Corrective Action
│   ├── Implementation Evidence
│   └── Independent Effectiveness Check
├── Standards & References
│   ├── Standard Register
│   ├── Edition / Source Provenance
│   ├── Requirement Mapping
│   └── Verification State
├── Document Control (future)
│   ├── Document Library
│   ├── Revision / Review
│   ├── Approval
│   └── Effective / Superseded
└── Workspace Data (local prototype)
    ├── Export Backup
    ├── Import / Restore (not currently implemented)
    └── Storage Status
```

## 3. Current prototype navigation mapping

| Current page ID | User-facing label | Primary task | Current capability |
|---|---|---|---|
| overview | مركز القيادة | Understand context and next work | Prototype dashboard with sample data |
| scope | نطاق المنشأة | Select industry/facility/product/process | Local state and cascade selectors |
| inspection | التفتيش | Filter requirements, inspect and record | Prototype requirement set and evidence text |
| capa | عدم المطابقة و CAPA | Manage corrective action workflow | Prototype local CAPA records and gates |
| references | المراجع | Inspect standards/source status | Informational list; not authoritative clause library |
| documents | الوثائق | Controlled document lifecycle | Empty-state placeholder; not implemented |

## 4. Primary flow — Define scope

```mermaid
flowchart TD
 A[Open workspace] --> B[Open Scope]
 B --> C[Choose Industry]
 C --> D[Choose Facility Type]
 D --> E[Choose Product]
 E --> F[Choose Process or Line]
 F --> G[Choose Audit Type and Standard]
 G --> H{Required scope fields valid?}
 H -- No --> C
 H -- Yes --> I[Save Scope]
 I --> J[Open Inspection]
```

Rules: changing a parent selection clears invalid descendants; preserve previously saved data unless the user confirms reset; show the active scope context on downstream pages.

## 5. Primary flow — Inspect requirement

```mermaid
flowchart TD
 A[Open Inspection] --> B[Search / Filter queue]
 B --> C[Select requirement]
 C --> D[Show source, edition, clause and applicability]
 D --> E{Reference verified and applicable?}
 E -- No --> F[Mark unverified / out of scope; do not present as confirmed criterion]
 E -- Yes --> G[Assess requirement]
 G --> H{Result}
 H -- Conformity --> I[Record evidence or rationale]
 H -- Observation --> J[Record observation and evidence]
 H -- Nonconformity --> K[Require finding and objective evidence]
 I --> L[Save assessment]
 J --> L
 K --> M[Create linked finding / CAPA]
 M --> L
 F --> N[Return to queue]
 L --> N
```

Rules: do not invent normative clause numbers; do not mark an unverified source as verified; a nonconformity cannot be saved without required evidence; preserve links to scope and reference.

## 6. Primary flow — CAPA

```mermaid
flowchart TD
 A[Open finding] --> B[Immediate correction / containment]
 B --> C[Root cause analysis]
 C --> D[Corrective action and owner]
 D --> E[Implementation evidence]
 E --> F[Independent effectiveness review]
 F --> G{Predefined criteria met?}
 G -- No --> H[Return / reopen with reason]
 H --> C
 G -- Yes --> I[Close CAPA with audit trail]
```

Rules: the independent reviewer must be distinct from the implementer; text entry alone does not prove identity; closure requires evidence and effectiveness criteria; retain reopening reason and previous state.

## 7. Secondary flows

### Reference verification
Open reference → identify authoritative publisher/source → confirm edition/date/errata → verify exact clause and applicability → record provenance/license/status → expose as confirmed only after verification.

### Documents (future)
Open library → search/filter → open document → create revision → review → approve by authorized role → set effective date → supersede prior revision → preserve version history. Current page is an explicit placeholder; do not imply these actions exist.

### Local backup
Open export action → serialize supported local records → download JSON → show completion/error. Import/restore is not currently implemented and must not be advertised as available.

## 8. Navigation and interaction requirements

- Every page has a stable page title and active navigation state.
- Breadcrumb/context shows facility and process when a scope exists.
- Filter state is visible, clearable and does not silently change the saved scope.
- Back navigation preserves unsaved form values or warns before loss.
- Empty, loading, success, error and blocked states are defined.
- Destructive reset requires a clear confirmation and an undo/recovery explanation where feasible.
- Mobile drawer opens from an accessible button, traps no focus, closes via same button, Escape and backdrop; focus returns to trigger.
- All controls are keyboard operable with visible focus; touch targets should be at least 44×44 CSS px where practical.

## 9. Validation needed

The IA is source-based and proposed. Validate labels, grouping and hierarchy through real-user interviews, open card sorting and tree testing before calling the architecture user-validated. Test the main flows with representative QA managers, auditors and consultants.
