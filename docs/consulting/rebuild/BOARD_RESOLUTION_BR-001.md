# Board Resolution BR-001 — Consulting Application Rebuild

**Project:** FSA-REBUILD-2026-01  
**Resolution date:** 2026-12-19  
**Repository branch:** `rebuild/consulting-app-from-zero`  
**Resolution status:** FORMAL VIRTUAL BOARD RECOMMENDATION — AWAITING PRINCIPAL RATIFICATION  
**Record type:** Tool-assisted governance record; not a claim that a legal corporate board or autonomous agents met.

## 1. Board composition for this project review

| Seat | Role | Contribution |
|---|---|---|
| Chair / Office oversight | PCH-01 | Principal's interests, governance and escalation |
| Executive decision owner | GM-01 | Integrated recommendation and gate decision |
| Operations | OP-01 | Workflow feasibility and delivery coordination |
| Technical authority | DSA-01 | Architecture, implementation and technology |
| Product / programme | PM-01 | Scope, priorities and acceptance criteria |
| Food safety authority | FS-01 | Technical food-safety and standards integrity |
| Research | RA-01 | Source verification and licensing |
| Independent validation | IVV-01 | Testability and verification evidence |
| Internal audit / assurance | IA-01 | Governance, independence, privacy and cost |
| Knowledge continuity | KM-01 | Decision history and records |
| Secretariat | ES-01 | Minutes, actions and decision register |

The above are role-based reviews carried out sequentially with available tools. They are not independent human employees or continuously running agents. PCH-01/GM-01 remain accountable for escalation and the Principal retains reserved approval rights.

## 2. Matters considered

The Board review considered:
- The Principal's instruction to remove the old design completely and retain only useful, reviewed capabilities.
- The requirement for a premium, creative, smooth, dark, responsive product with meaningful 3D, contextual imagery and professional role avatars.
- The need for real, usable food-safety workflows: establishment setup, scope, dependent filters, standards references, inspection, evidence, nonconformity, CAPA, documents, reports and backup/restore.
- The public repository and currently published application, which must remain protected.
- The mandatory zero-cost policy and privacy constraints.
- The discovery outputs and the ten-step Phase 1 baseline.
- The technical stack recommendation and the need for isolated 3D and design prototypes before production implementation.

## 3. Resolutions

### BR-001.1 — Rebuild direction
**RESOLVED:** Recommend a complete replacement of the legacy visual interface on the isolated rebuild branch. Reuse business logic or data structures only after inspection, tests and migration review. Do not preserve the old design merely by reskinning it.

### BR-001.2 — Product quality
**RESOLVED:** Adopt a premium, distinctive, dark-first, Arabic-first responsive experience. Purposeful 3D, contextual imagery and consistent role avatars are product requirements. 3D must be optional/progressive and may not block inspection, filtering, accessibility or low-performance devices. Do not fabricate customer facilities, live team activity or AI execution.

### BR-001.3 — Technical direction
**RESOLVED:** Authorize an isolated prototype evaluation of React + TypeScript + Vite, Three.js for selected 3D scenes, and D3.js selectively for actual data visualizations. These are recommended candidates, not yet an approved production dependency set. DSA-01 owns the final technical comparison and prototype evidence. The Principal is not required to select libraries or discuss implementation details.

### BR-001.4 — Functional integrity
**RESOLVED:** No feature may be accepted on appearance alone. Filters must return correct results; references must show source edition and verification status; inspection must retain evidence; CAPA closure must require evidence and independent effectiveness verification; reports must not imply certification or guaranteed compliance.

### BR-001.5 — Zero-cost and privacy
**RESOLVED:** Maintain a strict 0 SAR / 0 USD target. No paid API, subscription, metered service, billing-capable integration, external asset CDN or public secret. Any exception requires prior explicit Principal approval. Standard GitHub-hosted runners may be used only within the verified public-repository free path and without uncontrolled artifact storage.

### BR-001.6 — Protection of production
**RESOLVED:** Continue exclusively on `rebuild/consulting-app-from-zero`. Do not merge to main, modify the live deployment, publish, enable Pages or change account/repository permissions without separate explicit Principal approval.

### BR-001.7 — Governance and review cadence
**RESOLVED:** Work is divided into sequential work packages with one accountable owner per task and file. An implementer cannot independently approve their own work. A formal review is required after each ten-step cycle; findings must become assigned actions with evidence and closure criteria.

## 4. Phase gate decision

**Board recommendation: CONDITIONAL PROCEED.**

- Phase 1 discovery and planning: accepted as a baseline.
- Phase 2 design exploration and isolated technical prototypes: authorized within the controls above.
- Full production implementation: held pending evidence below.
- Merge, public deployment and live application replacement: not authorized.

### Conditions precedent to full implementation

1. DSA-01 submits the architecture comparison, module migration plan and a reproducible local build.
2. Design lead submits working screens for home, scope, inspection and CAPA that demonstrate the approved visual direction.
3. Three-dimensional prototype demonstrates meaningful interaction, mobile performance, reduced-motion support and a 2D fallback.
4. IVV-01 independently tests the prototype and records results.
5. IA-01 confirms that the build/test path remains within the zero-cost policy.
6. FS-01/RA-01 identify source-verification gaps and prevent unverified clauses from being represented as confirmed.

## 5. Action register

| Action | Accountable owner | Due gate | Required evidence |
|---|---|---|---|
| Architecture and migration proposal | DSA-01 | Before production build | Decision record, dependency map, local build and rollback plan |
| Visual design prototype | Design lead / DSA-01 | Before production build | Four representative screens and design critique |
| 3D scene prototype | DSA-01 | Before production build | Working scene, performance observations and accessible fallback |
| Standards mapping sample audit | FS-01 + RA-01 | Before requirement catalogue implementation | Source/edition/clause evidence and independent review |
| Cost and privacy validation | IA-01 | Before CI or external integration | Written zero-cost review and network/secret inspection |
| Prototype verification | IVV-01 | Before Gate 2 | Test cases, results, defects and retest evidence |
| Consolidated executive recommendation | GM-01, overseen by PCH-01 | Gate 2 | ACCEPT / REVISE / HOLD recommendation with open risks |

## 6. Reserved matters and ratification

This resolution is an internal virtual-board recommendation. The Principal remains the final product owner and retains approval over spending, public release, deployment, destructive changes, account connections, permission changes and any departure from the zero-cost/privacy constraints.

**Principal ratification:** PENDING.  
No Principal approval is implied by recording this resolution.

## 7. Approval record

| Role | Recorded position |
|---|---|
| DSA-01 | Technical recommendation submitted; production stack remains conditional |
| OP-01 | Recommends conditional proceed |
| FS-01 | Supports subject to source verification and food-safety integrity controls |
| IVV-01 | Supports conditional proceed; independent prototype testing outstanding |
| IA-01 | Supports only within zero-cost/privacy controls |
| GM-01 | Conditional proceed recommendation |
| PCH-01 | Oversight and escalation; Principal ratification reserved |
| Principal | Pending |

## 8. Related records

- `PHASE1_REVIEW_MEETING_01.md`
- `TECHNICAL_STACK_RECOMMENDATION.md`
- `PHASE2_STEP11_DESIGN_SYSTEM_BRIEF.md`
- `COST_AND_BUILD_PIPELINE_REVIEW.md`
- `DECISION_LOG.md`


## 9. Subsequent delegation clarification — BR-001-A1

On 2026-12-19 the Principal explicitly directed that every material project decision that would otherwise require returning to the Principal be referred to the virtual Board, which must record and execute its decision. The Board therefore owns ordinary product, design, architecture, sequencing, implementation, rework, internal acceptance and release-readiness decisions within the approved project scope. Routine re-approval is not required.

This supersedes any earlier wording that required the Principal to approve ordinary project choices. It does **not** waive the hard limits: zero spend/billing exposure, privacy/confidentiality, account/security/repository permission changes, destructive changes, truthful evidence, and food-safety/source integrity. Publication may proceed after all gates pass only through already authorized capabilities; settings/permission changes remain prohibited.

See `BOARD_GOVERNANCE_ADDENDUM_01.md`. The current release remains unauthorized until the required evidence gates pass.
