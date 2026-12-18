# IIC — C01-01 Employee Deliverables Challenge

**Review ID:** IIC-C01-01-CH-01  
**Date:** 2026-12-19  
**Reviewed:** capability matrix, task cards, RA-01 index, ES-01 gap register, PDD design packet, DSA engineering/data packet, FS standards packet, OP hypothetical scenario, IVV/QAA baseline, AS-01 security map  
**Reviewers:** INSP-PROD-04, INSP-DATA-03, INSP-STD-02, INSP-FS-01, INSP-UX-05, INSP-SEC-06, INSP-QA-07, INSP-OPS-08  
**Decision:** CONDITIONAL PASS FOR BASELINE DOCUMENTS; REWORK REQUIRED BEFORE DEPARTMENT COMPLETION

## 1. Governance deviation

The five-step inspector checkpoint should have been run immediately after the first five evidence-backed C01-01 deliverables. It was run after additional department packets had already been created. This is a sequencing deviation. It is recorded transparently; no further employee package should be added until this review is dispositioned. Future five-step gates must be observed in sequence.

## 2. Findings

| ID | Inspector | Severity | Finding | Required action |
|---|---|---|---|---|
| IIC-C01-01-01 | INSP-PROD-04 | High | Matrix maps 18 FRs/10 NFRs, but some capabilities such as site admin, role model, source update lifecycle, retention and support/recovery are not yet explicit user journeys. | PM-01 expand capability list; no orphan capability. |
| IIC-C01-01-02 | INSP-DATA-03 | High | Conceptual entity chain is useful but does not identify current-vs-proposed entities and record-level relationships for every implemented route. | DSA-01 provide entity-by-route/data ownership and relation evidence; no schema build. |
| IIC-C01-01-03 | INSP-STD-02 | Critical | Canonical app.js contains 62 PRP clause candidate strings, all flagged needs-review, while reference library exact mapping is disabled. Candidate IDs remain unverified. | Keep all 62 candidates provisional; verify display/export/report cannot imply verification; do not edit content until authorized sources are available. |
| IIC-C01-01-04 | INSP-FS-01 | High | FS packet correctly blocks normative claims but does not yet show competence evidence for seven specialist roles. | HR-01 gather bounded sample competence packs; no normative assignments meanwhile. |
| IIC-C01-01-05 | INSP-UX-05 | High | Design packet is source inventory; no screenshots or actual interaction/keyboard execution. | Keep design acceptance open; run current-HEAD visual/keyboard review before any redesign. |
| IIC-C01-01-06 | INSP-SEC-06 | High | Threat map is preliminary and does not inspect every import/render sink or workflow permission. | Keep security clearance blocked; perform source sink review and safe local negative tests. |
| IIC-C01-01-07 | INSP-QA-07 | High | QA baseline is a test plan, not executed test results. | No PASS claims; run only after exact-HEAD safe environment verified. |
| IIC-C01-01-08 | INSP-OPS-08 | High | Hypothetical workflow is useful but not validated against field users or a real site. | Label scenario as hypothetical and keep operational acceptance pending. |

## 3. Department packet status

- PM-01: PARTIAL — matrix/index/gap register exist; capability coverage not yet exhaustive.
- PDD-01: PARTIAL — source/state inventory; no visual/field validation.
- DSA-01: PARTIAL — source/persistence inventory; no full entity/relationship reconciliation.
- FS-01: PARTIAL/BLOCKED — source/record inventory only; competence and authorized source access missing.
- OP-01: PARTIAL — hypothetical journey only.
- IVV-01/QAA-01: PARTIAL — test plan only, no new execution.
- AS-01: PARTIAL — threat inventory only.
- HR-01: OPEN — consolidated role/competence register not yet delivered.
- KM-01: OPEN — update evidence/decision ledger after dispositions.

## 4. Inspector decision

**CONDITIONAL PASS** for using these documents as planning baselines only. **REWORK** required for the above findings before any department may recommend C01-01 complete. The 62 PRP clause candidates remain unverified; the 99 generic checklist questions remain demonstration content. No normative content promotion, implementation, merge or deployment.

## 5. Required next actions

1. PM-01 adds missing journeys/capabilities and updates matrix.
2. DSA-01 maps current entities and data ownership by route, separately from proposed future schema.
3. PDD-01 prepares visual/interaction evidence plan; no redesign.
4. HR-01 consolidates roles and competence status; no credentials inferred.
5. RA-STD-01 records source access/licensing status and blocks inaccessible material.
6. AS-01 inspects import/render sinks in source and proposes safe local tests.
7. IVV-01/QAA-01 bind tests to acceptance criteria and identify executable current-HEAD tests.
8. OP-01 maintains hypothetical boundary and field-validation requirement.
9. Department heads return revised packets to PM-01; PM-01 → OP-01 → inspectors/IVV/IA → Board → GM-01.
