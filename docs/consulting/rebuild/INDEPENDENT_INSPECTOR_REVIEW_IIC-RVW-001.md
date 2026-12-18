# Independent Inspector Council Review — IIC-RVW-001

**Date:** 2026-12-19  
**Parent:** IIC-001 / EBM-FS-001  
**Reviewed material:** Phase 2 progress report, Phase 2 execution directive, IVV prototype source review 02, emergency meeting recovery plan.  
**Review status:** COMPLETED AS A DOCUMENT/EVIDENCE REVIEW; no live site or production database inspection is claimed.

## 1. Executive finding

**Decision: REORIENT — HOLD broad implementation until the recovery plan is balanced.**

The emergency meeting correctly contained the standards-content risk, but its first ten-step plan over-concentrated on standards specialists and catalogue recovery. That is necessary, but insufficient for the actual Food Safety Atlas objective. The team must not turn the entire project into a standards-library exercise while neglecting the product's operational integrity, architecture, data lifecycle, security, user workflow and release gates.

This is a scope-balance failure in the recovery plan. The current prototype is not a verified knowledge base, but the remedy is not to build a knowledge base in isolation.

## 2. Evidence-backed findings

| ID | Severity | Finding | Evidence / consequence |
|---|---|---|---|
| IIC-01 | Critical | Normative catalogue is not verified | IVV-SR-002 says WP-11E is NOT ACCEPTED; sample data lacks authoritative clause/source/applicability verification. |
| IIC-02 | Critical | Proposed recovery plan is too narrowly focused | EBM-FS-001 ten steps prioritize specialist/source/mapping work but do not give equal work packages to architecture implementation, CAPA lifecycle, secure evidence, persistence/migration, audit trail, operational workflow and end-to-end product acceptance. |
| IIC-03 | High | Architecture remains proposal, not implementation | Phase 2 records static HTML/CSS/JS and LocalStorage; no React/TS/Vite build, IndexedDB repository or migration proof. |
| IIC-04 | High | Known prototype domain/control defects remain | IVV-SR-002 identifies CAPA lifecycle, scope persistence, backup/restore, metrics semantics, evidence integrity and dialog accessibility defects/limitations. |
| IIC-05 | High | Production-grade data controls are absent | No production database, server-side auth, multi-user permissions, secure evidence storage or cloud sync. These are not to be faked by client-side demo state. |
| IIC-06 | High | User research and field validation are incomplete | Personas/journeys are hypotheses; no external customer interviews or physical-device testing are recorded. |
| IIC-07 | Medium | Automated quality is being over-read if treated as product acceptance | Canonical run #328 and axe run #21 pass their software test scope; neither validates standards content, full accessibility conformance, production security or operational fitness. |

## 3. Inspector role conclusions

- **INSP-FS-01:** Keep the normative-data HOLD. Do not create confirmed inspection criteria from demo questions. In parallel, preserve hazard analysis, PRP, CCP/OPRP, evidence and CAPA as operational domains that must eventually connect to verified requirements.
- **INSP-STD-02:** Require edition-specific official provenance and licensing. Distinguish base ISO, FSSC additional requirements, PRP common requirements and sector-specific parts. Do not assume applicability.
- **INSP-DATA-03:** Reject any claim that the proposed entity list is an implemented database. Require normalized schema, migrations, provenance, relationship evidence, applicability decisions, audit events and import/export validation.
- **INSP-PROD-04:** REORIENT. The recovery plan must cover the complete product and its user journeys, not just the standards catalogue.
- **INSP-UX-05:** Automated accessibility/browser results are useful but not equivalent to physical device and assistive-technology validation. Require operational walkthroughs and explicit empty/error/unsaved/offline states.
- **INSP-SEC-06:** No production evidence store, auth or multi-user security exists. Maintain zero-cost/privacy boundaries; do not introduce hosted services or billing.
- **INSP-QA-07:** Keep exact-commit test evidence, but define acceptance criteria for each domain and require independent retest.
- **INSP-OPS-08:** Require a complete real-world workflow: facility/scope → process/product → hazard and PRP assessment → requirements applicability → inspection → evidence → finding → containment/correction/CAPA → effectiveness → management review/reporting.

## 4. Corrected recovery plan — ten work packages

| WP | Owner | Work package | Required exit evidence |
|---|---|---|---|
| A | KM-01 + PM-01 | Full current-state inventory and continuity baseline | File/data inventory; feature matrix; verified/unverified/demo classifications; dependencies and open defects |
| B | HR-01 + RA-STD-01 | Specialist competence and source-access assessment | Role evidence packs; official edition/source/license register; blocked items explicit |
| C | FS specialists + FS-MAP-01 | Bounded standards and relationship pilot | Small verified sample; exact clauses; applicability; crosswalk rationale; independent review |
| D | DSA-01 + INSP-DATA-03 | Domain model and data architecture | Approved schema, typed repository design, migrations, versioning, audit/event model, backup/restore threat model |
| E | DSA-01 + FS-01 + INSP-OPS-08 | Core operational workflow model | Traceable end-to-end process and acceptance scenarios across inspection, evidence, NC/CAPA and effectiveness |
| F | DSA-01 + QAA-01 | CAPA, evidence and record integrity remediation | Sequential lifecycle gates, evidence provenance, reviewer independence, safe edit/closure, validation tests |
| G | DSA-01 + DV-01 + AS-01 | Local-first persistence and security foundation | IndexedDB implementation only after schema approval; migration/restore tests; privacy and offline threat review; no paid dependencies |
| H | PDD-01 + UX-01 + INSP-UX-05 | UX and accessibility operational validation | Key workflows, empty/error/unsaved/offline states, keyboard and assistive-technology review plan, responsive device evidence |
| I | OP-01 + PM-01 + INSP-PROD-04 | Integrated product coverage and field simulation | Coverage matrix against product objectives; scenario walkthrough; prioritization and gap closure |
| J | IVV-01 + IA-01 + inspectors + GM-01 | Independent verification and Board gate | Exact-commit evidence, unresolved risk register, inspector dispositions, GM-01 ACCEPT/REVISE/HOLD |

## 5. Sequencing and control rules

1. Do not start WP-D implementation before WP-A inventory and WP-C pilot requirements are sufficiently defined; architecture design may proceed in parallel but must label assumptions.
2. Do not populate broad normative data until source/access and sample review gates pass.
3. Do not implement production audit criteria from unverified content.
4. Do not call LocalStorage a database or export a backup unless restore, migration and integrity are actually tested.
5. Do not build compliance KPIs until requirement applicability and source records are verified and metric definitions are approved.
6. Do not introduce React/TypeScript/Vite, IndexedDB or a hosted backend simply to satisfy a technology preference; require a bounded migration plan, zero-cost assessment and reversible implementation.
7. Do not claim security clearance, full accessibility conformance or real-world validation from automated browser tests alone.
8. Every five steps, inspectors challenge balance and neglected scope. Every ten steps, the Board holds a formal review. Any critical finding triggers REORIENT/STOP.
9. Inspectors review evidence and may block a work package. Implementers do not approve their own work.
10. Principal is not asked for routine technical choices; only non-delegable boundaries or external approvals are escalated.

## 6. Revised Board disposition

**IIC Council:** REORIENT — amend EBM-FS-001 plan to the ten work packages above.  
**PCH-01:** accepts the challenge and requires product-wide coverage at each review.  
**GM-01:** HOLD broad implementation pending WP-A current-state inventory and revised integrated backlog; allow bounded inventory, competence/source assessment and planning only.  
**OP-01 / PM-01:** rebuild the execution backlog around the full product journey and dependencies.  
**KM-01:** this review supersedes the sequencing emphasis of the initial EBM-FS-001 ten-step plan, but does not cancel its containment decisions.  
**Release:** no merge, production deployment, Pages changes or live app replacement.

## 7. Explicit limits

This is a repository/document evidence review using existing recorded findings. It is not a physical facility inspection, external expert audit, live application penetration test, standards certification audit or review of data not yet inventoried.
