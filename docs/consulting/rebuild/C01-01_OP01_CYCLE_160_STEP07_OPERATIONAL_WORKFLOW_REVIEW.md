# OP-01 — Cycle 160 Step 07: Operational Workflow Review

**Date:** 2026-12-19  
**Status:** OPERATIONAL FIT PARTIAL; END-TO-END READINESS NOT ESTABLISHED.

## 1. Operational tasks supported by the new slice

A user can:
1. Open Library → Requirement Explorer.
2. Search/filter records by source type, rights status and publication status.
3. Create a local draft using source metadata, edition, clause locator and independently authored interpretation.
4. Add practical intent, mandatory/recommendation boundary, audit questions and evidence examples.
5. Save locally and preserve the record in JSON backup/restore.
6. See explicit blockers for source verification, rights, human competence, reviewer independence, applicability and local-only approval.

## 2. Operational tasks not supported yet

- Select the correct standard/edition from a facility's actual certification and regulatory scope.
- Determine sector-specific PRP applicability from site/product/process facts.
- Generate or filter an inspection checklist from approved requirements.
- Link a requirement to a particular audit, process, product, line or facility.
- Capture objective evidence against the requirement during inspection.
- Create an NC with a traceable requirement link and preserve the exact source/edition/interpretation snapshot.
- Manage requirement revision history and impact analysis when the source changes.
- Route a record to a competent, independent human reviewer with verified identity and authority.
- Enforce multi-user roles, segregation of duties or tamper-resistant approval.

## 3. Workflow assessment

| Journey stage | State |
|---|---|
| Establishment scope → products/processes | Existing setup workflow; browser smoke-tested in its current scope |
| Source/edition selection | Metadata design documented; no controlled source registry UI yet |
| Requirement interpretation | Local draft authoring implemented |
| Applicability decision | Schema field exists; no facility-linked decision UI |
| Inspection | Existing audit flow exists; new requirement records are not connected |
| Objective evidence | Existing audit evidence field exists; no requirement-level evidence lineage |
| Finding / containment / CAPA | Existing CAPA demonstration workflow exists; no requirement record linkage |
| Effectiveness / reporting | Existing local reporting; no approved requirement coverage metric |
| Management review | Not established for the new requirement workflow |

## 4. Operational safeguards

- Keep all draft records visibly non-authoritative.
- Do not allow a draft to appear as a confirmed inspection criterion.
- Do not calculate compliance percentage from unverified requirement drafts.
- Do not infer applicability from the standard name or a similar clause in another standard.
- Preserve exact source edition and locator as historical snapshot when future linkage is introduced.
- Facility-specific evidence remains separate from source metadata and interpretation.

## 5. OP-01 disposition

**CONDITIONAL PASS** for the bounded source-linked draft-authoring workflow.

**NOT READY** for operational inspection execution, FSMS conformity evaluation, certification audit, facility readiness or commercial release.

## 6. Next operational increment

Cycle 170 should design and implement a scope-aware requirement-to-audit linkage that defaults to read-only draft references and only exposes authoritative criteria after an actual controlled human approval capability exists. Until then, the inspection workflow must not consume requirement drafts as pass/fail criteria.
