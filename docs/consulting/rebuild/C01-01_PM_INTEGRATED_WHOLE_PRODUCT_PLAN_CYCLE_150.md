# PM-01 Integrated Whole-Product Plan — C01-01 Cycle 150

**Date:** 2026-12-19  
**Opening baseline branch:** `rebuild/consulting-app-from-zero`  
**Verified starting HEAD:** `ad71b530501f5a072437ae67c40e6811a8302fe8`  
**Accountable executive:** GM-01  
**Governance oversight:** PCH-01  
**Scope:** public-source research, read-only repository inspection, documentary analysis and planning only.

## 1. Opening decision context

Cycle 140 closed with **ACCEPT WITH LIMITATIONS — DOCUMENTARY OUTPUTS ONLY; IMPLEMENTATION HOLD**. Its material correction identifies the official FAO Open Knowledge Rome 2023 Codex publication and corrects the Section 19 locator structure. C140-D19 remains OPEN because the downstream-use audit has not been completed.

Cycle 150 follows the inspector reorientation and must preserve whole-product balance. It is not a standards-catalogue-only cycle.

## 2. Verified opening state

- Branch exists: `rebuild/consulting-app-from-zero`.
- Latest branch HEAD independently resolved by fetching the branch ref: `ad71b530501f5a072437ae67c40e6811a8302fe8`.
- Operating Board and KM continuity record were read from this branch.
- Cycle 140 GM disposition was read back: documentary outputs accepted with limitations; implementation HOLD.
- Cycle 140 Codex Rome 2023 locator map, rights/monitoring control, source register and HR matrix were read back.
- Targeted downstream inspection of the following branch files found only generic Codex references or current official publication links, not the superseded CXC 1-1969 workspace PDF URL:
  - `office/ACTIVITY_AND_HANDOFF_LEDGER.md`
  - `projects/FSSC22000_V7/LABORATORY_SOURCE_REGISTER_AND_COMPLIANCE_REVIEW.md`
  - `docs/consulting/audit-library/source-register.md`
  - `projects/FSSC22000_V7/LABORATORY_TESTING_MASTER_PLAN.md`
- This is a bounded sample, not a repository-wide or runtime audit. The exact Cycle 130 locator artifact has not yet been identified in the current branch; no claim is made that all downstream references have been found.
- Current known source evidence: FAO Rome 2023 CXC 1-1969 PDF, DOI 10.4060/cc6125en; ISO copyright and licence pages; BRCGS Publishing Licensing page.

## 3. Cycle 150 objectives

### A. C140-D19 — downstream-use audit
1. Identify the exact Cycle 130 Codex locator artifact and any superseded source URL/edition/locator references.
2. Trace every identified downstream document, register, task, user-facing catalogue, crosswalk, checklist, audit prompt, report template and app source reference that consumes the old map.
3. Classify each occurrence: historical record, current internal reference, user-facing content, normative/audit criterion, or unknown.
4. Compare any CXC 1-1969 locators against the canonical Rome 2023 source. Do not infer equivalence or site applicability.
5. Record each affected path, exact locator, evidence, impact, required correction, owner and independent reviewer.
6. Keep D19 OPEN until the relevant repository and application surfaces are demonstrably covered. Historical records may remain unchanged when clearly marked superseded; do not rewrite history.

### B. ISO and BRCGS rights boundaries
- ISO official copyright page: https://www.iso.org/copyright.html
- ISO End Customer Licence Agreement: https://www.iso.org/terms-conditions-licence-agreement.html
- BRCGS Publishing Licensing: https://www.brcgs.com/publishing-licensing
- Distinguish personal licensed access from permission to reproduce, share, embed, transform, translate, operationalize or commercially distribute content.
- No clause extraction, derivative clause database, AI ingestion, translation, public copy, or commercial embedding without the applicable express permission/licence.
- User-supplied files do not automatically grant redistribution or product-integration rights. No full-text ISO/BRCGS work is authorized by this plan.

### C. Source archive and hash feasibility — design only
- Do not download, mirror, commit or redistribute protected standards.
- Evaluate a metadata-only source manifest containing publisher, title, edition, version, publication/effective date, official URL, retrieval timestamp, access class, rights status, reviewer and recheck trigger.
- A digest of a public metadata manifest may be considered if reproducible and useful.
- A PDF content hash may be considered only if a lawfully held copy is later supplied, its licence permits local processing, and the digest is kept in an appropriately controlled evidence location. No protected file or content-derived extract is to be uploaded to the public repository.
- No file hashing, downloads, uploads or archive creation are authorized in Cycle 150.

### D. Manual source monitoring governance
- Define pre-use checks for dynamic publisher registers and a monthly manual review target.
- Record source change, retrieval time, reviewer, affected content, impact, disposition and next review.
- Do not claim a scheduler, background monitor, notification or automation exists.

### E. Competence evidence
- Separate virtual role assignment from verified human qualification and independence.
- Define evidence fields: person, issuing body, credential/experience, domain and level, dates/expiry, verification source, verifier, conflict check and decision.
- Unknown evidence remains NOT ESTABLISHED. Do not invent hires, certificates, human review or competence.

### F. Whole-product balance
Maintain explicit review of:
- Operations: inspection, PRPs, CCP/OPRP decision boundaries, NC/CAPA, handover, authority and recovery.
- Data/evidence: source lineage, immutable audit snapshots, evidence integrity, persistence and backup/restore.
- Security/privacy: input-to-sink boundaries, hostile imported data, secrets and access control.
- UX/accessibility: Arabic RTL, mobile, keyboard, focus, dialogs, screen readers and citation freshness states.
- Analytics: KPI population, numerator/denominator cohort and record drill-through.
- QA/runtime/DevOps: exact-HEAD reproducibility, dependency licences, test evidence and zero-cost constraints.
- Product/design: end-to-end operational workflow; standards research must not displace core inspection and CAPA journeys.

## 4. Work packages and separation of duties

| ID | Work package | Owner | Manager | Reviewer |
|---|---|---|---|---|
| C150-01 | Continuity, branch and decision reconciliation | KM-01 | PM-01 | PCH-01 |
| C150-02 | C140-D19 downstream-use audit | IA-01 | GM-01 | PCH-01 |
| C150-03 | ISO copyright/licence boundary | RA-ISO-01 | RA-01-MGR | INSP-STD-02 |
| C150-04 | BRCGS publishing/licence boundary | RA-BRC-01 | RA-01-MGR | INSP-STD-02 |
| C150-05 | Metadata manifest and hash feasibility | FE-01 | DSA-01 | IVV-01 |
| C150-06 | Manual source-monitoring governance | RA-STD-01 | PM-01 | INSP-STD-02 |
| C150-07 | Competence evidence and role independence | HR-01 | GM-01 | PCH-01 |
| C150-08 | Operational impact pathways | OP-01 | OP-01-MGR | INSP-OPS-08 |
| C150-09 | Data lineage and evidence integrity | FE-01 | DSA-01 | INSP-DATA-03 |
| C150-10 | Security/privacy carry-forward | AS-01 | AS-01-MGR | INSP-SEC-06 |
| C150-11 | UX/accessibility carry-forward | UX-AR-01 | UI-DS-01 | INSP-UX-05 |
| C150-12 | KPI and analytics lineage | ES-01 | ES-01-MGR | INSP-PROD-04 |
| C150-13 | QA/runtime/cost evidence plan | QAA-01 | DV-01 | INSP-QA-07 |

Every row has distinct owner, manager and reviewer identifiers. These are virtual role assignments, not human appointments or proof of competence.

## 5. Ten-step control sequence

1. KM retrieval, current branch/source readback, PM integrated plan, PCH challenge, HR assignment proposal and GM documentary authorization.
2. HR competence/independence audit; source-rights employee packets.
3. C140-D19 downstream trace and source-use classification; ISO/BRCGS rights analysis.
4. Metadata/hash feasibility, manual monitoring, operations/data/security/UX/KPI/QA whole-product packets.
5. Department-manager reconciliation and independent inspector checkpoint.
6. PM integrated reconciliation, open-defect and dependency review.
7. OP-01 operational coherence review.
8. IVV-01 technical-evidence review and IA-01 governance/impartiality review.
9. Independent inspector checkpoint and dissent.
10. All-role Board hearing, GM executive disposition and KM continuity close.

No role approves its own work. Inspector authority includes STOP / REORIENT / REWORK / CONDITIONAL PASS / PASS. The Step 05 and Step 09 reviews are mandatory; Step 10 must hear all required role positions and preserve dissent.

## 6. Defect carry-forward

- C100-D01..D10 remain OPEN.
- C120-D11..D15 remain OPEN.
- C130-D16, D17 and D18 remain CLOSED only within their recorded narrow scope.
- C140-D19 remains OPEN until downstream use is fully traced and reviewed.
- No documentary plan closes a code, security, accessibility, runtime, KPI, data-integrity or backup/restore defect.

## 7. Hard constraints

Zero cost. No paid service, trial, metered API, billing or spending. No secrets or private data. No account, security, permission, collaborator, connector or Pages setting changes. No destructive action on main, history or unrelated branches. No application source, schema, catalogue or dependency changes; no downloads, installations, test execution, hosted CI, merge, deployment or live replacement. No normative promotion, equivalence, site applicability, audit criterion, CCP/OPRP assignment or compliance claim without exact lawful source and relevant evidence.

## 8. PM-01 opening recommendation

**AUTHORIZE DOCUMENTARY RESEARCH AND READ-ONLY REPOSITORY INSPECTION ONLY.** Keep implementation, tests and release on HOLD. D19 remains open pending a complete downstream-use inventory. ISO/BRCGS use remains restricted to official links, bibliographic metadata and independently authored material within applicable terms.


## Principal clarification — independent interpretation model (2026-12-19)

The intended Atlas content is **not verbatim clause reproduction**. The working method is to identify the exact standard/edition/clause number, review the source through lawful access, and author an independently worded professional explanation of the requirement, practical intent, evidence to examine and audit questions. Do not copy sentence structure, distinctive examples, tables or extended source phrasing.

This is the content-design direction, not a blanket legal clearance. ISO's current End Customer Licence Agreement separately describes digital integration, structuring, transformation and operationalization of ISO Publications in software, databases, compliance systems and AI-enabled tools as licence-controlled uses. BRCGS separately requires permission for content used in products for resale/profit or products designed for training/general guidance. Codex Rome 2023 carries CC BY-NC-SA 3.0 IGO, so commercial adaptation remains restricted absent applicable permission.

Therefore:
- independent wording is the intended authoring method;
- no verbatim text or source-derived tables are to be copied;
- exact clause-number references and bibliographic metadata may be recorded as identifiers, subject to accurate citation;
- whether a particular independently worded interpretation stored in a commercial digital product is permitted must be confirmed against the applicable publisher licence/permission;
- do not use an ISO publication as AI input or ask an AI system to summarize/process its protected text under the current ISO terms without express permission;
- the user may provide their own independently authored notes for editorial structuring, but that does not by itself establish product-integration rights.

The product design must distinguish **source reference**, **independent interpretation**, **operational guidance**, and **audit evidence**. Never label an authored interpretation as the exact wording of the standard or as an officially approved interpretation.
