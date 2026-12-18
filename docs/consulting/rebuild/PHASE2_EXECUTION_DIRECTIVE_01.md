# Board Execution Directive 01 — Phase 2

**Date:** 2026-12-19  
**Authority:** Principal's explicit delegation of project operating and technical decision authority to the virtual Board.  
**Executive accountable owner:** GM-01  
**Oversight:** PCH-01  
**Status:** ACTIVE — execution is turn-based and tool-assisted, not background automation.

## 1. Delegation received

The Principal directed: all project permissions and decision authority are returned to the Board; the Board is to execute fully, without shortcuts, and give every work item the effort it requires.

The Board accepts delegated authority over:
- Product and UX decisions within the approved product brief.
- Technical evaluation, architecture and implementation choices.
- Work sequencing, task ownership, specialist review and rework.
- Repository changes on the isolated rebuild branch.
- Internal acceptance/rejection of work products against the agreed criteria.
- Choosing to continue, hold, reassign or redo work when quality is inadequate.
- Preparing release decisions once all evidence gates are met.

The Board does not infer permission to spend money, activate paid trials, disclose private data, create external accounts, change account security/permissions, or use a metered service. The mandatory 0 SAR / 0 USD and privacy constraints remain binding. No destructive operation on main/history or existing branches is authorized.

Public release and replacement of the currently published application are Board-controlled release decisions only after all gates and security checks are met; no early deployment is permitted merely to create a preview.

## 2. Governance model

| Role | Accountability | Decision / review boundary |
|---|---|---|
| PCH-01 | Principal's interests, challenge and escalation | Can return weak executive recommendations; reports material risk |
| GM-01 | Overall delivery, integrated quality and gate decisions | Single accountable executive; cannot self-certify specialist evidence |
| OP-01 | Workflow completeness and operating usability | Owns operational journey and workflow integration |
| PM-01 | Scope, requirements, acceptance matrix and dependencies | Controls change requests and traceability |
| DSA-01 | Architecture, UI, data and implementation | Owns technical design and code; cannot approve own implementation |
| FS-01 | Food-safety domain logic and requirements | Must distinguish generic guidance from verified criteria |
| RA-01 | Standards research, source and license provenance | Cannot convert unavailable copyrighted text into fabricated clauses |
| IVV-01 | Independent validation and test evidence | Tests work independently; does not author/approve the same implementation |
| IA-01 | Governance, security, privacy, cost and assurance | Independent review; cannot audit its own authored work |
| KM-01 | Decision continuity, controlled records and migration history | Maintains decision ledger and provenance |
| ES-01 | Minutes, work package records and action register | Records decisions only after evidence/tool confirmation |

These are defined virtual roles used sequentially during active sessions. They are not human employees or always-on agents.

## 3. Active prototype baseline

A first interactive source prototype has been added under:
`docs/consulting/prototype/`

Files:
- `index.html`
- `studio.css`
- `studio.js`
- `README.md`

It contains an overview, illustrative process scene, cascading establishment selectors, searchable/filterable inspection list, evidence capture, a staged CAPA demonstration, local browser save and backup export.

The prototype is not yet accepted. It has not been browser-run, independently tested, published or validated as a production application. The factory image is an interactive isometric SVG illustration, not a genuine 3D engine scene. The README records these limitations explicitly.

## 4. Work packages and acceptance

### WP-11A — Design prototype review
**Owner:** DSA-01 / Design Lead  
**Review:** PM-01, OP-01, IVV-01  
Acceptance:
- Visual hierarchy, spacing, RTL typography, component states and responsive shell are coherent.
- Screens are product-specific, not a generic dashboard template.
- No fake activity, fabricated customer metrics or misleading agent presence.
- Accessibility, reduced motion and no-3D alternative are usable.

### WP-11B — Prototype functional verification
**Owner:** IVV-01 (test author and executor)  
**Implementation owner:** DSA-01  
Acceptance:
- Selector hierarchy and descendant reset behavior pass all branch combinations.
- Search/status/domain filters and result counts are correct.
- Inspection state and evidence survive refresh and export.
- CAPA closure cannot bypass required fields and independent review gate.
- No uncaught errors, broken controls or data corruption in supported flows.
- All outcomes are recorded as Pass / Fail / Blocked with reproducible evidence.

### WP-11C — Architecture/build feasibility
**Owner:** DSA-01  
**Review:** IA-01, IVV-01  
Acceptance:
- Reproducible local build path for the recommended React/TypeScript/Vite stack.
- Correct static base path for the existing project.
- Dependency lockfile, license inventory and vulnerability review.
- No external runtime dependencies, exposed secrets or paid service requirements.
- Production persistence design is separately benchmarked; prototype LocalStorage is not promoted without evidence.

### WP-11D — 3D proof of value
**Owner:** DSA-01  
**Review:** OP-01, IVV-01  
Acceptance:
- Real Three.js prototype, locally bundled; no CDN.
- One useful scene: selectable process zones and inspection checkpoints.
- 2D fallback contains equivalent information and controls.
- Lazy-load, mobile performance, reduced motion, no-WebGL and offline behavior tested.
- Scene explicitly labeled illustrative until populated with verified facility data.

### WP-11E — Food safety and source integrity
**Owner:** FS-01  
**Research:** RA-01  
**Independent review:** IA-01  
Acceptance:
- Every normative reference includes exact standard/edition, clause, source provenance, licensing/access status and verification state.
- Unverified clauses remain blocked from confirmed audit criteria.
- No invented FSSC/ISO/BRCGS clause numbers or unlicensed copied normative text.
- Applicability is conditional on verified establishment scope.

## 5. Execution order

1. IVV-01 first performs source-level review of the prototype and writes a defect register without changing implementation files.
2. DSA-01 corrects each defect and commits the correction separately.
3. IVV-01 repeats tests and records results.
4. PM-01 reconciles implemented controls against the requirements and WBS.
5. DSA-01 submits architecture and genuine 3D proof-of-value.
6. IA-01 reviews cost, dependency, privacy and security exposure.
7. FS-01/RA-01 verify a small, traceable reference sample before catalog expansion.
8. GM-01 issues ACCEPT / REVISE / HOLD with evidence.
9. PCH-01 challenges the decision and records escalation where needed.
10. Only after WP-11A through WP-11E pass does the Board authorize the next production build work packages.

## 6. Mandatory evidence and reporting format

Every task record must state:
- Task ID, single owner, reviewer and dependencies.
- Exact files/commit changed.
- What was implemented (not merely planned).
- Reproducible test steps and actual results.
- Defects, risks, assumptions and unverified items.
- Independent review and retest evidence.
- Final decision: ACCEPT / REVISE / HOLD / ESCALATE.

A commit proves a file change, not that the feature works. A test plan is not a test result. A prototype is not a production release.

## 7. Current release boundary

The rebuild branch remains isolated. Main, existing deployment, GitHub settings, repository permissions and external account connections are not to be changed during prototype execution. Release preparation is permitted only after all product, technical, food-safety, security and independent verification gates pass. Zero-cost and privacy rules remain in force.


## 8. Product design director and database authority

A dedicated **PDD-01 — Product Design Director** role is now established under GM-01. PDD-01 owns product identity, dashboard concept, information architecture, component/button behavior, visual direction, interaction/motion rules, responsive design and design critique. The role must direct implementation, inspect rendered outputs, require revisions and document at least two critique/revision rounds for the primary dashboard, scope builder and inspection workspace. It cannot self-approve its own implementation.

Required review chain: PDD-01 directs; DSA-01 implements and owns technical architecture; OP-01/PM-01 assess workflow fit and traceability; IVV-01 independently tests; IA-01 reviews accessibility/security/privacy/cost; GM-01 integrates; PCH-01 challenges; Board records the release decision.

PDD-01 and DSA-01 must map the data model to the dashboard before visual acceptance. The dashboard may show only metrics calculated from defined, traceable records; no invented KPIs or fake activity.

The current rebuild branch is a static prototype, not a production database application. The approved architecture direction is local-first IndexedDB behind typed repository services, with explicit migrations and backup/restore, subject to implementation and independent tests. A hosted PostgreSQL/API/auth/object-storage stack is deferred until a current zero-cost/no-billing-risk assessment is completed and the required approval is obtained. Object storage is not a relational database; privileged credentials must never enter the browser bundle.

See `PRODUCT_DESIGN_DIRECTOR_MANDATE_01.md` and `DATA_ARCHITECTURE_DIRECTION_01.md`.

## 9. Release request and evidence rule

The Principal has requested that the next project-level report be withheld until the application is actually published. This is a delivery target, not permission to bypass release gates, spend money, expose secrets, or replace the live app before acceptance. Continue work sequentially and tool-assisted; do not claim background agents. If an external blocker prevents publication, preserve the current production app and record the blocker rather than falsely claiming completion.


## 10. Delegated Board decision protocol — BR-001-A1

The Principal has explicitly directed that every material project decision that would otherwise require returning to the Principal is to be referred to the virtual Board; the Board records its decision and executes it without seeking routine re-approval. The Board owns ordinary product, design, architecture, sequencing, implementation, rework, internal acceptance and release-readiness decisions within the approved project scope.

Hard boundaries remain non-delegable: zero spending/billing, privacy/confidentiality, account/security/permission changes, destructive changes to main/history/unrelated branches/current production, truthful evidence, and food-safety/source integrity. If a task requires one of these, stop and document a blocker; do not assume permission. The Board may publish the rebuild after all release gates pass using already authorized capabilities. It may not alter GitHub Pages/repository permissions or security settings to force publication.

For each milestone: PM-01 defines the work package; specialists review sequentially; GM-01 records ACCEPT/REVISE/HOLD/REJECT; PCH-01 challenges material risks; the Board records the decision; the owner executes; IVV-01/IA-01 and domain reviewers independently verify; GM-01 closes only with read-back evidence. The Principal receives a concise decision/outcome report, not routine approval questions.

Full protocol: `BOARD_GOVERNANCE_ADDENDUM_01.md`.
