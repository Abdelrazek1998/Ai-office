# UX Research, User Hypotheses & Journeys — 02 (Canonical App)

Status: SOURCE-BASED RESEARCH BASELINE / NOT HUMAN-VALIDATED
Owner: UX Researcher; reviewers: Senior Product Designer, Operations Manager, Food Safety Specialist
Product: FOOD SAFETY ATLAS — Operations Studio
Date: 2026-12-19

## 1. Evidence boundary

This synthesis is grounded in the canonical six-route app in docs/consulting/index.html, its app.js data model and workflows, its audit-library files, existing design-rebuild critique and automated test suite. It is not based on customer interviews, production analytics, session recordings or a field study. Roles below are target-user hypotheses, not verified customer demographics or direct quotations.

Observed canonical routes and behavior:
- Home: local database metrics, audit insights, recent audits, illustrative process-zone interaction.
- Setup: contact and organization, country/city, industry, searchable multi-select products/processes, standard, FSSC PRP profile, audit type/date and modules.
- Audit: audit context, sections, question statuses, evidence, reference fields, FSSC V7 clause navigator and related references.
- NC/CAPA: linked audit/question, grade, context, correction, root cause, action, owner, due date, implementation/effectiveness evidence, verifier, status and history.
- Library: document search/filter, editor, metadata, revision, preview, print and text export.
- Reports: print preview, JSON backup/export, JSON import validation, restore preview and explicit confirmation.
- Shared: global filters, local save state, online/offline indicator, localStorage and service-worker offline shell.

Not implemented: hosted database, server API, secure file evidence storage, cloud sync, real authentication, multi-user/tenant authorization, identity-backed approvals or tamper-proof audit logs.

## 2. Product job-to-be-done

Help food-safety professionals define a valid audit scope, assess requirements, record objective evidence, manage findings and corrective actions, maintain useful document drafts, and report/export their work—while preserving traceability and not confusing provisional references or local records with verified compliance evidence.

## 3. Target-user hypotheses

| Role hypothesis | Primary job | Key decisions | Likely friction / risk | Evidence |
|---|---|---|---|---|
| Food Safety / QA Manager | Maintain site-level FSMS and coordinate audits | Scope, applicability, risk priority, CAPA progress | Fragmented records; weak visibility; unclear evidence sufficiency | Inferred |
| Internal Auditor / Inspector | Assess requirements and record objective evidence | Conformity, observation, NC, evidence quality | Dense standards; lost context; manual clause mapping | Inferred |
| Food Safety Consultant | Configure and assess multiple client sites | Standard/edition applicability; source provenance; client reporting | Repeatable setup, multiple facilities, local data separation | Inferred |
| CAPA Owner / Department Lead | Contain issue, analyze cause and implement action | Action adequacy, owner, due date, effectiveness | Ambiguous handoffs; closure without proof | Inferred |
| Executive / Site Leadership | Understand audit progress and outstanding risk | Escalation and resource allocation | Vanity metrics, stale or unscoped figures | Inferred |
| Document Controller / System Administrator | Maintain procedures and records | Revision, review, approval state | Uncontrolled versions and unclear approval evidence | Inferred |

Small organizations may combine roles. A typed role/name does not establish identity or segregation of duties.

## 4. Critical task matrix (canonical routes)

1. Home → setup → create an audit with organization, scope, products, processes, standard, PRP profile, type/date and modules.
2. Open audit → select section → search/filter questions → assess status → record evidence → record primary/related references and FSSC V7 mapping → save.
3. Create finding from an audit question → grade and describe → correction/containment → root cause → action/owner/due date → implementation evidence → effectiveness evidence → verifier/status/history.
4. Open document library → search/filter → create or edit document → complete purpose/scope/responsibilities/procedure/monitoring/records/verification → review preview → save revision → print or export.
5. Open reports → inspect report preview → print; or export JSON backup.
6. Select JSON import → validate and preview audit/NC/document counts → cancel or explicitly confirm replacement.
7. Apply global filters → view matching audits, findings and documents → save/reset/share filter criteria without exporting the underlying records.

## 5. Journey A — Auditor creates and performs an audit

| Stage | User goal | System support | Failure mode |
|---|---|---|---|
| Configure | Define organization/site and audit context | Required-field validation and clear scope controls | Incomplete or wrong scope |
| Select | Choose sector, products, processes and modules | Searchable grouped multi-pickers with selected counts | Accidental omission or wrong category |
| Start | Create audit | Clear confirmation and saved record | Duplicate or unsaved audit |
| Assess | Review questions by section | Status filters, progress and context | Losing section/scope context |
| Evidence | Record objective evidence | Evidence field and linked requirement | Opinion mistaken for evidence |
| Reference | Map clause and related requirements | Source/edition, provisional/verified status | Unsupported clause treated as verified |
| Report | Review progress and findings | Denominator explanation and drill-down | Misleading score |

Success criteria: user can create a valid audit without losing selected product/process data; assessment status and evidence persist; score denominator remains transparent; unverified references remain clearly marked.

## 6. Journey B — QA manager controls CAPA

1. Open NC register and select linked audit/question.
2. Review grade, evidence and context.
3. Record correction/containment.
4. Record root-cause analysis.
5. Define corrective action, owner and due date.
6. Attach implementation evidence.
7. Define and record effectiveness evidence.
8. Record verifier and status; retain history.
9. Close only when the actual gate permits; otherwise keep open and explain missing evidence.

Risk: a verifier text field is not authenticated identity. Do not claim independent approval is technically enforced unless a real identity/permission model exists.

## 7. Journey C — Consultant prepares document evidence

1. Open library and filter by type/search.
2. Open a document and review code, type, status and revision.
3. Edit purpose, scope, responsibilities, procedure, monitoring, records and verification.
4. Set approver/date fields only where appropriate; do not imply authenticated signature.
5. Preview content and save a new revision.
6. Print or export text for further controlled review.

Current limitation: local editor/revision/preview/print/export exists, but there is no secure multi-user document approval workflow.

## 8. Journey D — Preserve and move local data

1. Export JSON backup.
2. Confirm backup timestamp and download file.
3. On restore, choose a file; reject malformed/oversized content.
4. Review record counts before replacing current data.
5. Cancel safely or confirm replacement explicitly.
6. Normalize legacy document records and preserve backward compatibility.

Success criteria: cancel never mutates existing data; malformed import does not overwrite; valid legacy data remains usable.

## 9. Research plan before production release

- Recruit QA managers, internal auditors, consultants and CAPA owners.
- Observe current audit setup, assessment, CAPA, document and restore workflows.
- Ask participants to demonstrate workarounds rather than speculate about preferences.
- Run card sorting/tree testing for nav labels, audit sections and document categories.
- Conduct task-based moderated usability sessions on desktop and mobile.
- Measure task completion, error recovery, time-on-task and confidence only with consent and a documented method.
- Record anonymized role, method, evidence, limitations and resulting design decisions.

## 10. Open questions

- Is the primary buyer/operator an independent consultant or an internal QA team?
- Which standard references and evidence outputs are mandatory for each target role?
- How do users distinguish an observation, NC, correction and corrective action?
- What approval authority and independence rules are actually required?
- Which document formats, retention periods and audit-trail requirements apply?
- What languages and localization needs exist beyond Arabic-first RTL?

No invented answers are recorded.
