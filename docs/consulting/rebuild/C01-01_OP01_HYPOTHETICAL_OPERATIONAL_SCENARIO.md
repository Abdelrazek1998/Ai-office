# OP-01 — Hypothetical Operational Scenario and Handoff Map

**Task:** C01-01-OPS-01/02  
**Status:** SCENARIO MODEL ONLY — NOT A REAL SITE OR AUDIT  
**Owner:** OP-01  
**Reviewer:** INSP-OPS-08

## Scenario boundary
A fictional food-manufacturing site is used only to test product workflow continuity. No company, product, hazard, process parameter, CCP/OPRP or objective site evidence is asserted. Any technical decision would require actual site information and competent review.

## Journey and accountable record

1. **Workspace/site setup:** organization and facility identity, scope, site activity and audit owner.
2. **Product/process definition:** product families, raw materials, packaging, process steps, storage and dispatch.
3. **Hazard/process context:** process flow, hazard analysis references, control measure decisions and verification basis. No automatic CCP/OPRP assignment.
4. **Audit planning:** standard edition, applicable requirements, PRP profile, modules, sample plan and audit dates.
5. **Inspection execution:** section selection, question, source verification state, observation, objective evidence, result and auditor conclusion.
6. **Finding:** link to the exact requirement and evidence; record condition, location, product/line/lot context where available.
7. **Containment/correction:** immediate product/process control, owner, timestamp and evidence.
8. **Root cause:** method, evidence, cause statement and review.
9. **Corrective action:** action owner, due date, resources, implementation evidence and completion check.
10. **Effectiveness:** defined criteria, sample/time window, reviewer, result and reopen path if ineffective.
11. **Document control:** controlled procedure/record revision; draft vs approved state clearly separated.
12. **Reporting:** scope, audit coverage, sample, results, open findings, evidence and explicit limitations.

## Operational states to test
- Shift handover with an audit/finding/CAPA in progress.
- Device loses network or browser closes before save.
- Local save fails or quota is exhausted.
- User returns to an unsaved audit and must see recoverable state or explicit loss warning.
- Evidence file/record is missing, malformed or linked to the wrong requirement.
- Reviewer is the same local role/name as the implementer; system must not claim authenticated independence.
- CAPA due date passes; item is overdue and remains visible.
- Effectiveness check fails; finding reopens or remains open.
- Import is cancelled or fails; existing local records remain unchanged.

## Handoff ownership
Auditor → department/process owner (containment and correction) → CAPA owner (root cause/action) → independent reviewer (effectiveness) → audit owner (closure/report). The app must represent role attribution honestly and cannot claim identity-backed segregation.

## Exit evidence
A scenario walkthrough with record IDs, expected state transitions, negative cases and linked test IDs. This file is not proof of a live implementation.
