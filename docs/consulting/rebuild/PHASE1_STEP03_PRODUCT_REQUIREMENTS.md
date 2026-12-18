# Phase 1 — Step 03: Product Requirements and Acceptance Criteria

**Owner:** PM-01  
**Review:** OP-01, FS-01, DSA-01, IVV-01, IA-01  
**Status:** Baseline requirements; implementation acceptance is verified later against running behavior.

## Priority
- **P0:** essential for a safe and usable product.
- **P1:** important product capability.
- **P2:** enhancement after core workflow is reliable.

## Functional requirements

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| FR-001 | P0 | Create and manage an establishment profile | User can create, edit and reopen a site profile without losing saved data; required fields and validation are explicit |
| FR-002 | P0 | Define audit scope using dependent selections | Industry/category, products, processes/lines, references and audit modules constrain downstream options; changing a parent removes invalid child selections |
| FR-003 | P0 | Search and filter the workspace | Search and filters return matching records only; counts update; reset restores the complete valid scope; empty/error states are clear |
| FR-004 | P0 | Run an inspection | Auditor can inspect applicable requirements, set compliant/nonconformity/N/A/not-assessed states and save progress |
| FR-005 | P0 | Capture objective evidence | Evidence is associated with the correct requirement/finding, timestamp/owner where available, and is retained through backup/restore |
| FR-006 | P0 | Trace requirement to source | Every reference displays source name, edition/version, clause, applicability and verification state; unverified mappings are visibly provisional |
| FR-007 | P0 | Prevent fabricated standards claims | No clause is marked verified without approved source evidence; report distinguishes verified, provisional, manual and unavailable mappings |
| FR-008 | P0 | Record a nonconformity | Finding records include requirement/source, objective evidence, description, severity rationale, containment/correction, owner and due date |
| FR-009 | P0 | Enforce CAPA lifecycle | Closure is blocked until required containment, root-cause analysis, action, implementation evidence, effectiveness criteria and independent verification are present |
| FR-010 | P0 | Produce an audit report | Report includes scope, sample/coverage, results, findings, objective evidence and traceability; it never claims certification or guaranteed compliance |
| FR-011 | P0 | Save locally and recover data | Save state is visible; export produces a portable backup; import is previewed and validated before replacement; failed import leaves existing data intact |
| FR-012 | P0 | Work offline | Core application shell, scope, audit, evidence, NC/CAPA and locally stored data remain usable offline after initial install/cache; offline state is explicit |
| FR-013 | P1 | Manage controlled documents | User can create, edit, revise, preview and print/export documents with owner, version, status and approval fields; draft is not represented as approved |
| FR-014 | P1 | Maintain audit history | Changes to critical findings, references, document revisions and status transitions are traceable |
| FR-015 | P1 | Represent role ownership | Work items can identify responsible/reviewer roles without pretending that a static app provides real authenticated multi-user access |
| FR-016 | P1 | Visualize production context | Interactive factory/process views explain scope, flow, equipment and risk hotspots; every 3D task has a clear non-3D equivalent |
| FR-017 | P1 | Use role avatars and contextual visuals | Visual assets clarify who owns a task or what process is being discussed; assets are licensed/local and never imply autonomous work |
| FR-018 | P2 | Offer advanced analytics | Charts use actual recorded data with clear denominators, dates and definitions; no sample numbers are presented as real customer data |

## Non-functional requirements

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| NFR-001 | P0 | Zero-cost operation | No payment, subscription, trial conversion, metered API or potential overage; official source and fallback reviewed before integration |
| NFR-002 | P0 | Data integrity | Malformed import is rejected safely; backup round-trip preserves records; migrations are explicit and recoverable |
| NFR-003 | P0 | Privacy by default | No customer/site data sent to third parties by default; no secrets in public source; no remote asset requests required for core UI |
| NFR-004 | P0 | Mobile usability | Core tasks work at 320, 360 and 390 px without horizontal overflow or hidden required controls |
| NFR-005 | P0 | Accessibility | Semantic labels, keyboard navigation, visible focus, sufficient contrast, touch usability and reduced-motion support |
| NFR-006 | P0 | Reliability | No uncaught runtime errors in supported core flows; failures provide actionable feedback and preserve existing data |
| NFR-007 | P1 | Performance | Initial shell remains fast; heavy scenes and assets load only when needed; slow-device fallback is available |
| NFR-008 | P1 | Progressive enhancement | Inspection and filtering remain usable when WebGL is unavailable or motion is reduced |
| NFR-009 | P1 | Maintainability | Domain logic, UI, data access, reference data and reporting have clear boundaries and repeatable tests |
| NFR-010 | P1 | Responsive visual quality | Layout, typography, density and navigation are deliberately designed for phone, tablet and desktop—not merely scaled |

## Product experience requirements (plain-language quality bar)

- The first screen must immediately communicate what the application does and where to begin.
- The interface should feel like a polished professional product, not a generic admin template or a repainted old screen.
- 3D should create spatial understanding and meaningful interaction, not distract from inspection.
- Navigation, filters and actions should be discoverable without training or technical knowledge.
- Every important action must have clear feedback, undo/recovery where appropriate, and safe empty/error/loading states.
- No fake activity feed, fake metrics, fake team presence, fake AI decisions or fabricated customer/factory imagery.
- The user should be able to complete a realistic inspection workflow with minimal friction on a phone.

## Exclusions

- Automated certification decisions or guarantee of compliance.
- AI-generated legal/standard interpretation without source validation.
- Multi-user security, identity or cloud sync before an approved, zero-cost and secure backend exists.
- External AI APIs or paid media/3D services.

## Step 03 acceptance

- [x] Functional and non-functional requirements have unique IDs.
- [x] P0/P1/P2 priorities and testable acceptance criteria are defined.
- [x] User experience and visual quality are treated as product requirements.
- [x] Safety, privacy and zero-cost boundaries are explicit.
- [ ] Requirements traceability to test cases: complete in Step 10.
