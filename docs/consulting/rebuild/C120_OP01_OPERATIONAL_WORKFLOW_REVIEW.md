# OP-01 — Integrated Food Safety Operational Workflow Review (Cycle 120)

**Status:** DOCUMENTARY WORKFLOW REVIEW — NOT RUNTIME VALIDATED  
**Owner:** OP-01 | **Manager:** OP-01-MGR | **Reviewer:** INSP-OPS-08

## Product workflow scope

Food Safety Atlas must connect the facility context to operational controls and corrective action. It must not be reduced to a clause browser or generic checklist.

### A. Facility and process context
- Organization, site, food-chain category and activity scope.
- Products, ingredients, packaging, intended use and consumer groups.
- Process flow, rework, utilities, storage, dispatch and outsourced activities.
- Site-specific legal, customer and certification scope.
- Explicit unknowns and approval owner.

### B. Risk and control planning
- Hazard analysis linked to actual process steps and product characteristics.
- GHP/PRP baseline and evidence of implementation.
- Control measure classification under the selected framework.
- CCP/OPRP decisions with rationale, validation and approval.
- Monitoring limits/criteria, frequency, responsible role and reaction plan.

### C. Inspection and verification
- Inspection plan, source framework and controlled edition.
- Requirement/criterion locator and applicability decision.
- Objective evidence: record, observation, interview, measurement or test.
- Result, severity/risk rationale, auditor notes and review.
- Follow-up and verification of corrective action.

### D. NC/CAPA lifecycle
1. Detect and record the deviation.
2. Contain affected product/process and define scope.
3. Assess food-safety and legal/customer impact.
4. Investigate root cause with evidence.
5. Define correction and corrective action separately.
6. Assign accountable owner and due date.
7. Verify implementation.
8. Verify effectiveness after an appropriate period.
9. Close only with independent approval and traceable evidence.

### E. Shift handover and exception management
- Open CCP/OPRP deviations, holds, pending verification, overdue CAPA and equipment status.
- Named outgoing/incoming accountable roles.
- Escalation if owner unavailable, shift changes, site closed or system offline.
- Acknowledgement, timestamp, unresolved risk and authority to accept.
- Site-defined response times and escalation hierarchy; these cannot be invented by the software.

### F. Records and evidence
- Controlled document version, effective date and approval.
- Record provenance, creator, timestamp, source and immutable revision history.
- Attachments protected from silent replacement.
- Retention, retrieval, backup and restore validation.

## Critical product requirements

- One NC should link to source requirement, process, product/lot (when applicable), evidence, containment, CAPA and effectiveness verification.
- One CCP/OPRP deviation must support immediate containment and escalation, not just a checklist fail.
- A finding must not be closed solely because a corrective action text field is filled.
- Dashboards must derive from live records with transparent filters and denominator definitions.
- Offline mode must make sync state, conflict and pending uploads visible; never imply evidence has synced when it has not.
- The workflow must preserve separate roles for creator, owner, verifier and approver.

## Site-specific blockers

No facility profile, process flow, HACCP study, critical limits, escalation authority, retention schedule or customer requirements were supplied. Therefore this review does not establish actual controls, CCPs, OPRPs, response times or legal compliance.

## Disposition

The workflow requirements are accepted as documentary design inputs only. No runtime drill, operational readiness or application behavior is validated by this review.
