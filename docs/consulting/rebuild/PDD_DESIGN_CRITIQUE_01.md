# PDD-01 Design Critique 01 — Source-Level Review and Redirection

**Review ID:** PDD-CR-001  
**Reviewer role:** PDD-01 Product Design Director  
**Date:** 2026-12-19  
**Implementation reviewed:** `docs/consulting/prototype/index.html`, `studio.css`, `studio.js`  
**Review type:** Source-level design inspection only. No rendered-browser visual inspection has been performed; no visual acceptance is implied.

## 1. Executive design decision

**Decision: REVISE — do not scale the current visual language into production.**

The current prototype is a useful interaction sketch. It is not yet an iconic product. It establishes a dark RTL shell and several domain workflows, but its visual signature is still too close to a conventional dashboard: a generic hero panel, four metric cards, text-glyph navigation, and a single illustrative factory diagram. Several screens are placeholders. The current SVG is not genuine 3D.

The design direction is hereby elevated from “dark premium dashboard” to:

# FOOD SAFETY ATLAS — The Operational Control Room

A distinctive product built around a live *workspace context* and an interactive *process atlas*. The product's visual signature is the relationship between facility, process, requirement, evidence and action — not a decorative 3D factory or a grid of KPI cards.

The experience should feel like a specialist operations instrument: calm, precise, tactile, spatially aware and highly legible. It must remain a serious professional application, not a game or sci-fi dashboard.

## 2. Current source findings

| Area | Observed source state | PDD-01 decision |
|---|---|---|
| Brand identity | “FS / FOOD SAFETY OPERATIONS STUDIO” wordmark | Replace with a distinct Atlas identity system; do not rely on a generic initials tile |
| Dashboard | Hero panel plus four generic metric cards | Recompose around facility/process context and next-action queue; metrics become secondary |
| Process visualization | Interactive isometric SVG | Keep as a temporary 2D fallback; do not label as 3D |
| Navigation | Unicode text glyphs (⌂, ▦, ☷, ◈, etc.) | Replace with one consistent, locally bundled icon system |
| Buttons | Generic primary/secondary styles | Define a semantic action hierarchy and precise state language |
| Scope builder | Four cascading selects | Preserve dependency behavior; redesign as a guided scope path with visible ancestry and reset state |
| Inspection | List and detail panel | Evolve into a persistent inspection cockpit with requirement context, source status, evidence and result |
| CAPA | Modal with long textareas | Replace with staged lifecycle workspace, explicit gate checklist and immutable event history |
| References/documents | Basic placeholder sections | Do not present as completed product capabilities |
| Role identity | One text user chip | Create a role ownership/work queue system; avatars must not imply background autonomous work |
| Data | LocalStorage demo state and hardcoded fixture catalogue | Design screens from a defined domain model; never represent fixture values as real performance |
| Responsive/accessibility | Some responsive and focus styling in source | Requires browser/device testing; source styling alone is not acceptance |

## 3. Signature dashboard composition

The dashboard must have a clear three-part composition:

### A. Context spine
A persistent header strip that answers:
- Current organization and facility.
- Active audit or workspace.
- Product/process scope.
- Current data mode: local device / synchronized (only if sync is implemented).
- Save/backup state and last successful backup.

The active scope must be visible wherever the user inspects or records evidence.

### B. Process Atlas (signature visual)
A large central spatial map, not a background:
- Start with a process-flow/facility overview.
- Select a zone or process node to open its linked requirements and checkpoints.
- Show material flow and hygienic separation only where supported by facility data.
- Distinguish actual site map, user-created schematic and generic demo illustration.
- Three.js may enhance the scene, but a 2D map and ordered list must expose identical data and actions.
- Camera movement is constrained, reversible and never required to complete a task.

### C. Action rail
A compact, prioritized work queue:
- Inspections waiting for evidence.
- Findings requiring containment or root-cause analysis.
- CAPA actions due / awaiting effectiveness review.
- Documents awaiting review.
- References awaiting verification.

Each queue item must open the underlying record. Counts are derived from saved records and show a clear empty state. No fabricated urgency or live activity.

### Supporting metrics
At most a small number of metrics appear beneath or beside the atlas, and only when their definitions and denominators are approved. No percentages before the applicability denominator is known. Every metric opens the underlying filtered records.

## 4. Button and control system

PDD-01 directs the designer to create a coherent button family:

| Type | Visual behavior | Use |
|---|---|---|
| Primary | Solid high-contrast teal/sea-glass surface, compact rounded rectangle, strong verb label | One dominant action per panel |
| Secondary | Quiet outlined surface with clear hover/focus/pressed state | Adjacent safe actions |
| Tertiary | Text action with restrained icon | Navigation and low-risk utilities |
| Destructive | Semantic red surface/outline plus explicit confirmation | Delete, discard or irreversible action |
| Icon-only | Consistent 20–22 px vector icon, visible focus ring, tooltip and accessible name | Dense toolbars only |
| Workflow gate | Disabled or blocked state plus adjacent reason and missing prerequisite | CAPA closure, approval, publish |
| Filter chip | Selected state, count if meaningful, removable state and clear-all behavior | Search and filtering |
| Save state | Explicit unsaved / saving / saved / failed / conflict state | All editable records |

### Button rules
- Use action verbs: “حفظ النطاق”، “تسجيل النتيجة”، “إضافة دليل”، “إرسال للمراجعة”.
- Do not use vague labels such as “OK”, “Done” or unlabeled arrows.
- Avoid multiple primary buttons competing in the same visual region.
- Minimum touch target 44×44 CSS px where practical.
- Provide keyboard focus, pressed, disabled, loading and error states.
- A button must never claim a record is saved before the persistence layer confirms the write.
- A disabled workflow action must explain what is missing.
- Do not use Unicode glyphs as the final icon library.

## 5. Color, typography, surfaces and motion

### Color
- Base: deep ink / midnight blue-black.
- Raised surfaces: layered graphite with subtle tonal separation, not heavy blur.
- Primary accent: controlled teal/sea-glass for normal actions and process state.
- Secondary accent: muted brass for provenance, attention and selected spatial details.
- Semantic colors: green for verified/success, amber for pending/attention, red for nonconformity/error, blue for information. Never rely on color alone.

### Typography
- Arabic-first type scale with excellent legibility at dense inspection text sizes.
- Use local/system-safe font stack or locally bundled, licensed font files.
- Keep standard names, clause IDs and Latin identifiers visually distinct without breaking RTL order.
- Numeric values use tabular numerals.
- No tiny low-contrast helper text.

### Surfaces
- Distinct layers for workspace, panel, record, overlay and modal.
- Subtle borders and depth; no generic gradient/glow effects.
- Tables and long requirement text prioritize scanability over visual decoration.

### Motion
- 120–220 ms for simple UI state changes where motion is useful.
- Spatial transitions only when they explain selection or location.
- Reduced-motion mode removes nonessential movement.
- No constant pulsing dashboard, floating cards or avatar animations that imply fake activity.

## 6. Directed design work orders

| Work order | Owner | Required output | Independent reviewer |
|---|---|---|---|
| PDD-W01 | Design implementation / DSA-01 | New dashboard composition: Context Spine + Process Atlas + Action Rail | OP-01, PM-01, IVV-01 |
| PDD-W02 | Design implementation / DSA-01 | Button, icon, input, select, filter, badge and status component specification | PDD-01 first review; IVV-01 accessibility test |
| PDD-W03 | Design implementation / DSA-01 | Scope builder redesigned as a visible cascading path | OP-01 workflow review; IVV-01 interaction tests |
| PDD-W04 | Design implementation / DSA-01 | Inspection cockpit with reference provenance and evidence sequence | FS-01, OP-01, IVV-01 |
| PDD-W05 | Design implementation / DSA-01 | CAPA lifecycle workspace with explicit blocked/ready states | FS-01, IA-01, IVV-01 |
| PDD-W06 | Design implementation / DSA-01 | Locally bundled icon system and original role avatar art direction | PDD-01; IA-01 asset/license review |
| PDD-W07 | Design implementation / DSA-01 | 2D Process Atlas first; separate genuine Three.js proof after bundle/performance review | IVV-01 |

## 7. Iterative critique protocol

- Round 1 (this record): source-level review; **REVISE**.
- Round 2: inspect rendered dashboard and primary workflows in actual browser at 320, 390, 768, 1024 and 1440 px; issue exact component-level corrections.
- Round 3: inspect revised version and run keyboard, touch, reduced-motion and task-completion checks; PDD-01 recommends ACCEPT or REVISE.
- IVV-01 independently verifies behavior; OP-01/PM-01 confirm task fit. No designer self-approval.
- Any significant change to the data model, navigation or audit workflow reopens the affected design review.

## 8. Current blockers

1. No browser-rendered review evidence has been obtained yet.
2. No React/TypeScript/Vite app or package manifest exists in the rebuild branch at the inspected reference.
3. No IndexedDB implementation exists.
4. No genuine Three.js scene exists.
5. No production identity, permissions, evidence store or cloud sync exists.
6. Role avatars and the full role work queue are not implemented.
7. References and documents are placeholders and cannot be presented as complete features.

## 9. PDD-01 recommendation

**REVISE.** Preserve only the proven interaction ideas from the current prototype. Redesign the product around the FOOD SAFETY ATLAS identity and the Context Spine / Process Atlas / Action Rail composition. Do not add more generic KPI cards or polish the existing layout incrementally before the new composition is approved.

This is a source-level design direction and review record, not evidence that the visual redesign has been implemented or browser-accepted.
