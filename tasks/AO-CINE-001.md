# Task Card — AO-CINE-001

- **Task ID:** AO-CINE-001
- **Title:** Apply cinematic-web training P01–P09 to the AI-Office product
- **Objective:** Transfer verified engineering capabilities from the learning stream into the existing AI-Office product through a governed, incremental, accessible and zero-cost implementation.
- **Requested by:** Principal
- **Accountable owner:** DSA-01
- **Supporting roles:** GM-01 (delivery control), PM-01 (dependencies), TR-01 (competency assessment), KM-01 (continuity), IVV-01 (technical verification), PCH-01 (portfolio oversight)
- **Priority:** P1 — controlled incremental implementation under Principal waiver PD-2026-12-23-01
- **Due date:** Not specified
- **Constraints:** 0 SAR / 0 USD; preserve vanilla HTML/CSS/JS; no paid services, metered APIs, card trials, new accounts, secrets, confidential employer/site information, public deployment, merge to main, or permission changes without approval.
- **Required inputs:** P01–P09 learning log; AI-Office master context; operating board; current dashboard and design system; IA-003 portfolio review disposition; Principal's release decision.
- **Deliverable:** Incremental redesign of the AI-Office dashboard and product interaction system, with tests and evidence. The Food Safety Consulting Office retains its separate FIELDNOTES identity.
- **Acceptance criteria:**
  1. Principal interim waiver of external human review recorded; internal review limitations disclosed; remaining reconciliation and Principal disposition recorded.
  2. UX/navigation map and component/state inventory cover all existing workflows.
  3. Semantic Arabic-first RTL dashboard implemented without removing existing functionality.
  4. Reduced-motion, keyboard, focus, status semantics and responsive behavior implemented.
  5. Optional WebGL enhancement only after semantic shell, with lazy loading, static fallback, context-loss handling and resource disposal.
  6. Functional regression, RTL, accessibility and real-device tests executed and recorded.
  7. Zero-cost, privacy and security checks pass.
  8. IVV-01 technical verification and GM-01 ACCEPT/REVISE/HOLD recorded as internal, non-independent checks; Principal release approval before merge/deploy.
- **Evidence/sources required:** Repository files and commit SHAs; exact test commands/logs; before/after screenshots where browser testing is available; device/browser details; reviewer decision.
- **Approval required before external action:** YES — merge, deploy, public release, account/permission changes or any paid/billable service.
- **Status:** IN PROGRESS — Phase 1 delegated decision-center slice implemented on current branch; browser/runtime and accessibility verification pending; merge/deploy remain approval-gated.

## Work log
| Date | Action | Owner | Evidence/reference |
|---|---|---|---|
| 2026-12-23 | P01–P09 transfer plan created and read back | DSA-01 / TR-01 | `projects/AI_OFFICE_CINEMATIC_INTEGRATION/IMPLEMENTATION_PLAN.md` |
| 2026-12-23 | Training register and handoff ledger updated | TR-01 / KM-01 | `knowledge/TR01_TRAINING_CONTEXT_REGISTER.md`; `office/ACTIVITY_AND_HANDOFF_LEDGER.md` |
| 2026-12-23 | Portfolio gate rechecked against IA-003 and Operating Board | GM-01 / PCH-01 | `projects/FSSC22000_V7/IA-003_FULL_PORTFOLIO_REVIEW_AND_MANAGEMENT_CAPA.md`; `office/OPERATING_BOARD.md` |

## Mandatory quality gates
- **Owner self-check and evidence:** Plan and governance records read back from branch; application implementation not started.
- **Technical reviewer:** IVV-01 after implementation; reviewer must not be the sole verifier of work they designed or implemented.
- **Process/document inspector:** IA-01 only for process records outside IA-01's own work; IA-01's own review record requires independent human review.
- **Independence/conflict check:** The current authoring session produced the plan; any review by this same session is a self-check, not independent human approval.
- **Tests actually run and results:** GitHub file read-back only; no application tests run for this specification.
- **Findings and required corrections:** Principal waived independent human review for current phase. Source-target semantic reconciliation, full security scan and available browser/device testing remain outstanding.
- **Corrective action/root cause/effectiveness evidence if NC exists:** Follow IA-003 and existing CAPA records; do not close on document edits alone.
- **GM-01 acceptance decision and evidence:** Proceed with controlled incremental implementation after technical/privacy preflight; hold merge/deploy pending explicit Principal approval.

## Review
- **Scope met:** Planning/specification only.
- **Facts verified:** Existing dashboard is a local static prototype; P01–P09 learning evidence and IA-003 status were read from repository records.
- **Assumptions disclosed:** None used to claim product implementation.
- **Risks/open points:** No real browser/physical-device test in this turn; IA-003 review and Principal release gate remain open.
- **Reviewer:** Not independently reviewed.
- **Review result:** BLOCKED.

## Closure
- **Final deliverable location:** `projects/AI_OFFICE_CINEMATIC_INTEGRATION/IMPLEMENTATION_PLAN.md`
- **User decision:** Pending portfolio review recommendation and explicit release decision.
- **Follow-up:** Close IA-003 gates; then start Phase 1 of the implementation plan.


## ES-DEC-001 implementation log — 2026-12-23
- Added delegated authority/reserved decisions panel and local decision register.
- Evidence: tasks/ES-DEC-001_DELEGATED_DECISION_CENTER.md.
- Browser/runtime, accessibility and physical-device checks remain NOT RUN.
