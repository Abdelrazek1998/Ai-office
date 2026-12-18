# UX Research, User Hypotheses & Journeys — 01

Status: DESK-RESEARCH BASELINE / NOT HUMAN-VALIDATED
Owner: UX Researcher; reviewers: Senior Product Designer, Operations Manager, Food Safety Specialist
Product: Solutions Online — Food Safety Atlas
Date: 2026-12-19

## 1. Evidence boundary

This synthesis is grounded in the repository's current prototype, its six rendered page sections, its current controls and data structures, and the product's stated food-safety inspection/CAPA/document workflows. It is not based on customer interviews, production analytics, recordings or a field study. The roles below are **target-user hypotheses**, not verified customer demographics or direct quotations.

Observed current prototype:
- Six navigable page sections: Overview, Scope, Inspection, CAPA, References, Documents.
- Scope cascading selectors: industry → facility → product → process.
- Inspection search, status and group filters; requirement detail/result/evidence entry.
- CAPA list and modal/action workflow with closure gate.
- Reference status labels explicitly warn that edition/clause verification is incomplete.
- Documents view is an explicit under-construction empty state.
- Local browser storage and JSON backup; no real sign-in, shared workspace, hosted database, cloud sync, or secure evidence repository is implemented.
- No production analytics or real organizational data is present.

## 2. Product job-to-be-done

Help food-safety professionals define an auditable facility/process scope, inspect applicable requirements, capture traceable evidence, manage findings and corrective actions, and produce controlled records—without confusing unverified standards content or prototype data with verified compliance evidence.

## 3. Target-user hypotheses

| Role hypothesis | Primary job | Key decisions | Likely friction / risk | Evidence status |
|---|---|---|---|---|
| Food Safety / QA Manager | Maintain site-level food safety system and coordinate audits | Scope, applicability, risk priority, CAPA closure | Fragmented records; unclear ownership; misleading dashboard metrics | Inferred |
| Internal Auditor / Inspector | Assess requirements and record objective evidence | Conformity, observation, NC, evidence sufficiency | Dense standards; lost context; weak traceability; mobile data entry | Inferred |
| Food Safety Consultant | Configure client/site scope and conduct assessments across facilities | Which standards/editions apply; what is verified; client deliverables | Cross-client separation, repeatable templates, source provenance | Inferred |
| CAPA Owner / Department Lead | Contain issue, analyze cause, implement action, provide evidence | Action adequacy, due date, effectiveness | Ambiguous handoffs, closure without proof, duplicated entry | Inferred |
| Executive / Site Leadership | Understand exposure, overdue actions and audit readiness | Escalation, resources, risk acceptance | Vanity metrics, no drill-down, stale or unscoped figures | Inferred |
| Document Controller / System Administrator | Maintain approved procedures and controlled revisions | Review, approval, effective date, access | Uncontrolled versions, unclear approval trail | Inferred |

Roles can be combined in smaller organizations. Permissions and segregation of duties must not be inferred from job titles alone; a real role/permission model is not implemented in this prototype.

## 4. Critical task matrix

1. Start workspace → define organization/site → select industry/facility → select product/process → save scope.
2. Choose applicable standard/edition → review requirement and applicability → inspect → record result and objective evidence.
3. Raise finding → immediate containment → cause analysis → corrective action → attach implementation evidence → independent effectiveness check → close or reopen.
4. Review reference provenance → confirm edition, clause, source and applicability → exclude unverified content from confirmed audit criteria.
5. Find documents → inspect revision/status → create or revise controlled document → review/approve → publish/export (future workflow; not currently implemented).
6. Review dashboard → identify open work → navigate to underlying records → export a backup (local prototype only).

## 5. Journey A — Auditor conducts an inspection

| Stage | User goal | Required system support | Failure mode to prevent |
|---|---|---|---|
| Prepare | Know site, product, process and audit scope | Persistent scope context; edition and applicability | Inspecting wrong line or product |
| Select criterion | Understand what is being assessed | Verified source, edition, clause, requirement and guidance | Invented or unverified clause reference |
| Observe | Collect objective evidence | Evidence type, timestamp, location/process context, notes | Vague opinion mistaken for evidence |
| Decide | Record conformity / NC / observation | Clear result definitions and evidence rules | Result saved without required evidence |
| Follow up | Create action and owner | Linked finding/CAPA and due-date state | Disconnected corrective action |
| Report | Explain result and trace to source | Exportable record with immutable references (future) | Report loses provenance |

Success criteria (proposed): user can complete a scoped inspection item without losing scope context; every nonconformity has a linked finding and evidence requirement; every displayed requirement has explicit verification state.

## 6. Journey B — QA manager controls CAPA

1. Open the finding queue and filter by status/risk/area.
2. Open finding with original criterion, evidence and scope preserved.
3. Record immediate correction/containment and verify it.
4. Record root-cause method and evidence supporting the cause.
5. Assign corrective action, owner and due date.
6. Attach implementation evidence.
7. An independent reviewer records effectiveness against predefined criteria.
8. Close only if gates pass; otherwise return/reopen with reason.
9. View history and report.

Critical guardrail: the person who implemented the action must not self-approve the independent effectiveness check. The current prototype's text-name field is not identity verification and must not be represented as such.

## 7. Journey C — Consultant configures a new site

1. Create/select client workspace (future multi-tenant capability).
2. Create organization and facility.
3. Select sector, product categories, processes and lines.
4. Define audit scope and applicable standard editions.
5. Validate source/edition/clauses and applicability.
6. Begin inspection using the scoped requirements.
7. Produce client-specific findings and report.

Current limitation: client workspaces, multi-user accounts, tenant isolation and cloud persistence do not exist in the prototype. Do not simulate them as working features.

## 8. Research plan before production release

- Recruit representative QA managers, internal auditors, consultants and CAPA owners; do not invent participant counts or findings.
- Observe users performing the six critical tasks on their current tools and the prototype.
- Ask participants to demonstrate current workarounds and evidence-handling practices.
- Run open card sorting / tree testing for navigation labels and standards/reference hierarchy.
- Conduct moderated task-based usability sessions on desktop and mobile.
- Capture completion, errors, recovery, time-on-task and confidence only with consent and documented method.
- Update this file with date, anonymized participant role, method, observed evidence, limitations and decisions.

## 9. Open questions (must be resolved with users or product governance)

- Is the primary user usually a consultant working across clients, or an internal site team?
- Which audit/report outputs are mandatory for each target role?
- How do users distinguish requirement, guidance, evidence, finding and observation in their current workflow?
- What evidence formats and retention rules are needed?
- What is the real approval/independence model for CAPA and document control?
- Which language and bilingual requirements are necessary per role and facility?

No invented answer is recorded for these questions.
