# OP-01 — Operational Integration Review / ISEP Cycle 01

**Review ID:** OP-C01-RVW-001  
**Reviewed plan:** `ISEP_CYCLE_01_BALANCED_WORK_PLAN.md`  
**Date:** 2026-12-19  
**Reviewer:** OP-01 Operations Manager  
**Status:** ACCEPT WITH CONDITIONS — PLANNING/READ-ONLY CYCLE ONLY

## 1. Operational review

The ten work packages are ordered so that product coverage and design/source/data baselines precede implementation decisions. Operations is represented in product scenario mapping and in the integration gate rather than being deferred until after software development. This is appropriate for a platform whose audit and CAPA workflows must reflect actual food-manufacturing operations.

## 2. Required operational conditions

1. C01-01 must include the end-to-end journey from organization/site setup through process and product scope, audit programme, inspection, evidence, finding, containment/correction, root-cause analysis, corrective action, implementation verification, effectiveness and reporting.
2. C01-02 design contracts must include operational states: shift handover, incomplete inspection, interrupted/offline inspection, evidence pending, overdue action, rejected evidence, reopened CAPA and escalation.
3. C01-03 data-flow inventory must identify the authoritative owner of each operational record and the relationship among site, area, line, process, product, hazard, control measure, inspection, evidence, NC and CAPA.
4. C01-05 must not assume a single FSSC category or PRP part before site/activity applicability is assessed. No classification is inferred from a product label alone.
5. C01-07 must use a clearly labelled hypothetical manufacturing scenario until real site information is supplied/authorized. It must not create fake site evidence or imply a real audit.
6. C01-08 must test the practical consequence of local data loss, shared-device exposure, shift access and backup restore without adding paid infrastructure.
7. C01-09 must test handoff continuity and interrupted work in addition to happy paths.
8. Department managers must submit their employee-level verification packets before PM-01 integrates the cycle.

## 3. Cross-department interfaces

| Interface | Required handoff |
|---|---|
| Food Safety ↔ Data Architecture | Requirement applicability and evidence relationship must have stable IDs, source/version and rationale |
| Food Safety ↔ Operations | Hazard/control decisions tied to process context; no generic automatic CCP/OPRP assignment |
| Design ↔ Operations | UI flows represent actual operator/auditor sequence, not dashboard-first assumptions |
| Engineering ↔ QA | Every operational rule has testable acceptance criteria and negative cases |
| HR ↔ all department heads | Named role owner, capability boundary and reviewer independence |
| Operations ↔ CAPA | A finding cannot close before implementation and effectiveness checks required by its approved lifecycle |
| Operations ↔ Reporting | Every metric traces to operational records, scope, denominator and period |

## 4. Operational findings

- OP-01-01 / HIGH: no verified site-specific operating context exists. Use a hypothetical scenario and label all assumptions.
- OP-01-02 / HIGH: current source inventory does not prove a complete end-to-end operational state model. C01-01 and C01-07 must produce it.
- OP-01-03 / MEDIUM: shift handover, interrupted/offline work and multi-role review need explicit acceptance tests.
- OP-01-04 / HIGH: process/product/category applicability must remain unresolved where site evidence is absent.

## 5. Decision

**ACCEPT WITH CONDITIONS** for C01-01 through C01-10 as a planning and read-only validation cycle only. No implementation, normative catalogue promotion, merge or deployment is authorized by this review.

**Return path:** Department heads → PM-01 integrated revision → OP-01 final operational check → Board with inspector/IVV/IA reports → GM-01 disposition → KM-01 record.
