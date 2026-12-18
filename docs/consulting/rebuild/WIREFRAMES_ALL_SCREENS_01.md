# Low-Fidelity Wireframes — All Current Screens — 01

Status: PROPOSED / DESIGN REVIEW REQUIRED
Owner: Senior Product Designer + UX Architect
Scope: six current prototype pages plus shared shell and interaction states
Date: 2026-12-19

These are structural wireframes, not final visual comps. They preserve the current page inventory and specify content hierarchy and responsive behavior. No feature described as future is presented as implemented.

## 0. Shared application shell

### Desktop (>= 851px)

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ ATLAS BRAND     Workspace / Facility Context       Backup   User / Status   │
├────────────────┬─────────────────────────────────────────────────────────────┤
│ MAIN NAV       │ Breadcrumb / Page Title                   Primary Action   │
│ Overview       │                                                             │
│ Scope          │ Page content                                                │
│ Inspection     │                                                             │
│ CAPA           │                                                             │
│ References     │                                                             │
│ Documents      │                                                             │
│                │                                                             │
│ Local-only     │                                                             │
└────────────────┴─────────────────────────────────────────────────────────────┘
```

### Mobile (<= 850px)

```text
┌───────────────────────────────────┐
│ Brand                     Backup  │
│ [Menu] Page Context               │
├───────────────────────────────────┤
│ Page Title                        │
│ Primary Action                    │
│                                   │
│ Content cards / forms             │
│ Stack to one column               │
│                                   │
│ Sticky/visible action where needed│
└───────────────────────────────────┘
Drawer: right-side navigation, dismissible toggle + Escape + backdrop,
with focus return to trigger. Drawer must never cover its own close control.
```

## 1. Overview — Control Room

### Desktop

```text
┌─────────────────────────────────────────────────────────────────────────────┐
│ FOOD SAFETY ATLAS / CONTROL ROOM       [Create audit scope]                 │
│ Page title + concise purpose                                                 │
├─────────────────────────────────────────────────────────────────────────────┤
│ CONTEXT SPINE: Workspace | Facility | Product / Process | Local data state  │
├───────────────────────────────────────────────┬─────────────────────────────┤
│ PROCESS ATLAS                                 │ ACTION RAIL                 │
│ [Interactive process map / 2D fallback]       │ 01 Inspection queue         │
│ [Zone details + accessible list alternative] │ 02 Findings / CAPA           │
│ [Legend + selection state]                   │ 03 References                │
│                                               │ Data trust / prototype note │
├───────────────────────────────────────────────┴─────────────────────────────┤
│ WORKSPACE SIGNALS (source, denominator, scope, window)                      │
│ [Assessed] [Open findings] [Progress] [Pending evidence]                    │
├───────────────────────────────────────┬─────────────────────────────────────┤
│ WORKFLOW                               │ QUALITY GATES                       │
│ Scope → Inspect → CAPA → Report        │ Reference / Evidence / Closure      │
└───────────────────────────────────────┴─────────────────────────────────────┘
```

Rules: never show invented activity, users, completion or compliance metrics. If sample data is active, label it as sample. Each metric links to its source records and shows scope/denominator/time window.

## 2. Scope Setup

### Desktop

```text
┌─────────────────────────────────────────────────────────────────────────────┐
│ Define facility and audit scope                          [Save scope]       │
├───────────────────────────────────────┬─────────────────────────────────────┤
│ SCOPE FORM                            │ LIVE SCOPE SUMMARY                  │
│ 1 Industry        [Select]            │ Facility: not selected              │
│ 2 Facility type   [Select]            │ Product: not selected               │
│ 3 Product         [Select]            │ Process: not selected               │
│ 4 Process / Line  [Select]            │ Audit type / standard edition       │
│ Site name         [Text]              │ Validation state                    │
│ Audit type        [Select]            │                                     │
│ Standard edition [Select]            │ [Reset scope]                       │
│ Notes             [Textarea]          │                                     │
│ [Save and continue]                   │                                     │
└───────────────────────────────────────┴─────────────────────────────────────┘
```

Mobile: one column; scope summary becomes a collapsible summary below the form; save action remains visible after the final field. Child selectors remain disabled until parent values exist. Parent changes clearly explain which descendant choices will be cleared.

## 3. Inspection

### Desktop

```text
┌─────────────────────────────────────────────────────────────────────────────┐
│ Inspection / Requirement assessment                     [Scope context]     │
├─────────────────────────────────────────────────────────────────────────────┤
│ Search [________________] Status [All v] Group [All v] [Clear filters]      │
├──────────────────────────────────────┬──────────────────────────────────────┤
│ REQUIREMENT QUEUE                    │ REQUIREMENT DETAIL                   │
│ ID / title / group / status          │ Requirement title                    │
│ [row]                                │ Source / Edition / Clause             │
│ [row selected]                       │ Applicability + verification state   │
│ [row]                                │ Assessment result                    │
│                                      │ [Conformity] [Observation] [NC]       │
│                                      │ Evidence type / note / attachment*   │
│                                      │ [Save assessment]                     │
└──────────────────────────────────────┴──────────────────────────────────────┘
*Attachment upload is not currently implemented; do not display as functional.
```

Mobile: queue first, detail opens as a full-width panel below/next screen; filters wrap and remain visible; result controls are full-width; evidence text is not hidden behind sticky actions.

## 4. Findings & CAPA

### Desktop

```text
┌─────────────────────────────────────────────────────────────────────────────┐
│ Findings & CAPA                                           [New finding]      │
├──────────────────────────────────────┬──────────────────────────────────────┤
│ FINDINGS / CAPA QUEUE                │ SELECTED CAPA                        │
│ Search / Status / Risk               │ Linked requirement + evidence        │
│ [Finding row / state / due date]     │ 01 Containment                       │
│ [Finding row / state / due date]     │ 02 Root cause                        │
│ [Finding row / state / due date]     │ 03 Corrective action + owner         │
│                                      │ 04 Implementation evidence            │
│                                      │ 05 Independent effectiveness check   │
│                                      │ [Save] [Request review] [Close*]     │
└──────────────────────────────────────┴──────────────────────────────────────┘
*Close remains disabled until evidence and independent effectiveness gates pass.
```

Mobile: queue cards stack; CAPA detail uses a stepper with current stage and completion state; preserve entered values when moving between stages; show why a stage is blocked.

## 5. Standards & References

```text
┌─────────────────────────────────────────────────────────────────────────────┐
│ Standards & References                                    [Add source]*     │
├─────────────────────────────────────────────────────────────────────────────┤
│ Search [____________] Family [All v] Edition [All v] Verification [All v]   │
├─────────────────────────────────────────────────────────────────────────────┤
│ Reference / Publisher | Edition | Date | License | Verification             │
│ ISO / FSSC / Codex ...                                                      │
├─────────────────────────────────────────────────────────────────────────────┤
│ SELECTED REFERENCE                                                          │
│ Publisher + official source link                                            │
│ Edition, amendment, publication date, access/license                        │
│ Clause mapping + verification status + reviewer evidence                   │
│ [Mark verified]* (restricted; requires evidence and independent review)    │
└─────────────────────────────────────────────────────────────────────────────┘
*Current prototype is informational only; no source-ingestion or verification workflow is implemented.
```

Mobile: reference rows become cards with edition and verification state prominent; provenance detail opens below the selected card.

## 6. Documents

### Current-state safe design

```text
┌─────────────────────────────────────────────────────────────────────────────┐
│ Document Control                                          [Not available]   │
├─────────────────────────────────────────────────────────────────────────────┤
│ DOCUMENT CONTROL IS UNDER DEVELOPMENT                                       │
│ No document upload, approval, revision control or secure storage is active. │
│ Future scope: Library | Search | Revision | Review | Approval | History     │
│ [Return to Overview]                                                        │
└─────────────────────────────────────────────────────────────────────────────┘
```

Do not render nonfunctional upload, approval, edit or publish buttons. The current empty state is intentional until data model and permissions are implemented.

## 7. Shared dialogs and system states

- New CAPA modal: linked finding (read-only), title, owner (not identity-verified), due date, create/cancel.
- Reset confirmation: explain what local state is reset; cancel is the safe default.
- Save success: identify what was saved and whether it is local-only.
- Validation error: field-level message plus summary; retain valid input.
- Empty list: explain how to create/populate data without fabricating records.
- Storage unavailable/quota: explain risk and prevent claiming persistence.
- Unverified reference: visible warning and prevent use as confirmed audit criterion.
- Offline/local state: show explicit local-only status, not cloud-sync iconography.

## 8. Design review checklist

- All six existing routes have a wireframe.
- No existing feature is silently removed.
- Future features are explicitly labeled and have no misleading active affordance.
- Critical task has one clear primary action per stage.
- Context survives route changes.
- Responsive layout preserves task order and controls.
- Keyboard focus order follows visual order.
- Empty/error/blocked/success states are designed, not improvised.
- PDD-01 and OP-01 review; Accessibility Specialist and QA Designer independently inspect before visual implementation.
