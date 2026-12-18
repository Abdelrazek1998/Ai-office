# Decision Log — Consulting App Rebuild

| ID | Date | Decision | Authority | Rationale / evidence | Status |
|---|---|---|---|---|---|
| DEC-001 | 2026-12-19 | Rebuild the consulting UI from a clean visual baseline; preserve only audited reusable capabilities | Principal | Explicit instruction to remove the old design completely; retain only useful functionality | Approved |
| DEC-002 | 2026-12-19 | Work on `rebuild/consulting-app-from-zero`; do not modify main, merge PRs, delete branches or rewrite history during rebuild | Project governance | Protect published application and existing work | Active |
| DEC-003 | 2026-12-19 | Adopt a fully dark, Arabic-first, responsive interface | Principal | Explicit design preference in project context | Approved |
| DEC-004 | 2026-12-19 | Purposeful 3D, contextual imagery and professional role avatars are core design requirements; 3D must never block core inspection/filtering | Principal | Latest design direction; quality/performance safeguards | Approved |
| DEC-005 | 2026-12-19 | D3.js and Three.js are candidates only; no library is integrated until license, offline behavior, bundle size, accessibility and performance are validated | DSA-01 proposal | D3.js serves data visualization; Three.js serves WebGL 3D; avoid premature dependency choice | Pending technical validation |
| DEC-006 | 2026-12-19 | The term “D5” is unresolved; do not infer a product/library or integrate it until clarified | GM-01 | Ambiguous technical label | Open |
| DEC-007 | 2026-12-19 | Maintain a strict 0 SAR / 0 USD budget and avoid billing-capable usage services | Principal | Mandatory zero-cost policy | Approved |
| DEC-008 | 2026-12-19 | No deployment/public release without a separate explicit Principal approval | Principal | Protect public repository and user control | Approved |

| DEC-009 | 2026-12-19 | Principal-facing communication is product-focused and non-technical; specialists debate implementation and present one integrated recommendation | GM-01 | Principal is the product owner/end user, not the technical implementer | Approved |
| DEC-010 | 2026-12-19 | Phase 2 begins with bounded design exploration and technical prototypes; production build waits for architecture/3D review | GM-01 | Gate 1 review meeting M1-01 to M1-07 | Approved |
| DEC-011 | 2026-12-19 | Do not execute GitHub Actions/CI until zero-cost billing safety is verified | GM-01 | Mandatory zero-cost policy | Approved |
| DEC-012 | 2026-12-19 | No merge, deployment, publication or live-app change during the rebuild review phase | GM-01 | Protect live application and preserve user control | Approved |

## Decision record template
- ID / date:
- Request or issue:
- Options considered:
- Evidence and assumptions:
- Cost/privacy/security implications:
- Decision and authority:
- Consequences:
- Review trigger:

| DEC-013 | 2026-12-19 | Principal ratified Board Resolution BR-001; proceed with Phase 2 design exploration and isolated prototypes under its conditions. Production build and public release remain separately gated | Principal | Explicit approval in project conversation | Ratified |

| DEC-014 | 2026-12-19 | Delegate project operating, technical, design, sequencing, implementation and internal acceptance authority to the Board; Board controls release decision only after all gates, with 0-cost/privacy/security constraints retained | Principal | Explicit delegation in project conversation | Active |


| DEC-015 | 2026-12-19 | Establish PDD-01 as dedicated Product Design Director with authority over product identity, dashboard, interaction system and iterative design critique; design must be data-model-aware and independently verified | Principal delegation / GM-01 execution | User explicitly directed a specialist to own database-aware product design, imagine iconic controls/dashboard, guide designers, inspect work and iterate | Active |
| DEC-016 | 2026-12-19 | Adopt local-first IndexedDB behind typed repository interfaces as the proposed first production persistence layer; defer hosted database/API/auth/object storage until current no-billing-risk review and required approval | GM-01 / DSA-01 recommendation | Current rebuild is static-only; GitHub Pages is not a secure API/database host; mandatory zero-cost constraint | Approved direction; implementation pending |

| DEC-017 | 2026-12-19 | Adopt FOOD SAFETY ATLAS / Context Spine / Process Atlas / Action Rail as the iconic design direction for exploration; reject incremental polishing of the current generic dashboard; require rendered critique and two revision rounds | GM-01 / Board review BRD-01 | PDD-01 source critique PDD-CR-001 and sequential role review | Approved for exploration; current prototype not accepted |
| DEC-018 | 2026-12-19 | Add a dedicated Playwright browser test workflow for the isolated rebuild prototype without artifact uploads; no browser acceptance until a real successful run is inspected | GM-01 / Board review BRD-04 | Test file and workflow created; no run result observed | Active; execution pending |
