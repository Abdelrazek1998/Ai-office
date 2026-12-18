# OP-01 — C01-01 Operational Integration Review

**Task:** C01-01-OPS-03  
**Owner:** OP-01  
**Date:** 2026-12-19  
**Status:** CONDITIONAL / RETURN FOR REWORK  
**Reviewer:** INSP-OPS-08

## 1. Operational coherence assessment

The proposed handoff chain is coherent as a target workflow:
site/context → product/process → hazard/controls → audit planning → inspection/evidence → finding → containment/correction → root cause → corrective action → implementation evidence → effectiveness → independent review → closure/report.

However, the current canonical app only partially represents this chain. The local state fields and UI are not evidence of a complete controlled operational lifecycle. The app does not enforce authenticated role separation, and the import path can switch in-memory state before confirming persistence.

## 2. Operational challenge findings

| ID | Severity | Finding | Owner | Required response |
|---|---|---|---|---|
| OPS-01 | Critical | Process-checklist labels do not exactly align with the process selector catalogue: 47 occurrences across 21 labels. | DSA-01 / FS-01 | Approved alias map, preserve original values, test checklist activation/filtering. |
| OPS-02 | Critical | Import save failure can leave in-memory state different from persisted state. | DSA-01 / FE-01 | Stage candidate import and switch active state only after durable save; negative test. |
| OPS-03 | High | CAPA/independent effectiveness path is not proven end-to-end in canonical app. | FS-01 / DSA-01 | State machine and evidence-gated transition specification before implementation. |
| OPS-04 | High | Shift handover, interrupted inspection and offline resumption are not runtime verified. | OP-01 / QAA-01 | Scenario-based test cases with preserved data and explicit recovery outcomes. |
| OPS-05 | High | Owner/reviewer names are local text fields, not authenticated identities. | HR-01 / DSA-01 | Honest attribution labels; no claim of secure separation. |
| OPS-06 | High | Evidence notes are present but secure attachment/provenance, timestamp integrity and retention are not established. | DSA-01 / AS-01 | Evidence model and threat review before implementation. |
| OPS-07 | High | Metrics can appear operationally authoritative without explicit period, denominator and source record lineage. | PM-01 / QAA-01 | Metric dictionary and drill-down acceptance criteria. |
| OPS-08 | Medium | Document register mixes planned, template, draft, review and record statuses. | PM-01 / KM-01 | Status taxonomy and register-to-file reconciliation. |

## 3. Whole-product attention balance

OP-01 confirms the plan does not focus only on standards content. It includes design, frontend, data, source integrity, HR, operations, QA, accessibility, security, reporting and cross-domain integration. But those departments are at different evidence maturity levels and cannot be treated as complete.

**Cross-domain impact:** no department is marked NOT AFFECTED in this cycle; each domain has at least one documented finding or dependency.

## 4. Operational disposition

**CONDITIONAL / REWORK.** Return the process-alias and import integrity issues to DSA-01; return scope/metric and document-state issues to PM-01; return CAPA lifecycle to FS-01 + DSA-01; return interruption/handover test design to OP-01 + QAA-01. Department rework must pass through the established chain. No implementation authorization is granted.

