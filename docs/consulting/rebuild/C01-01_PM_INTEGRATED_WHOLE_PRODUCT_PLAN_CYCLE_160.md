# PM-01 Integrated Whole-Product Plan — C01-01 Cycle 160

**Date:** 2026-12-19  
**Opening branch HEAD:** `b9b96090c012f3019bc76ba180ad4aaedfa93cc0`  
**Branch:** `rebuild/consulting-app-from-zero`  
**Cycle:** 160  
**Principal direction:** Continue and build Food Safety Atlas on the isolated rebuild branch.  
**Executive owner:** GM-01; **oversight:** PCH-01.

## 1. Authorization and boundary

The Principal explicitly instructed the team to continue building. The Principal confirms that they hold licensed copies of the relevant standards and that the application is intended as a non-commercial tool to guide implementation according to the Principal's understanding.

This supersedes the Cycle 150 documentary-only hold **for controlled implementation on this isolated branch**. It does not supersede the release gates or authorize publishing, merging, deployment, changing account settings, adding collaborators, connecting services, spending money, or altering main/history/unrelated branches.

Use standards as source material to understand requirements. Atlas content must be original professional interpretation, not copied clause text. Keep exact standard title, edition, amendment, clause locator and source provenance. The Principal's licence attestation is recorded as user-provided context; the exact legal scope of digital redistribution is not independently verified here. Do not embed source PDFs or reproduce protected text. No restricted source text is to be uploaded to AI unless its terms expressly permit that processing.

## 2. Opening evidence

- Current branch HEAD independently read: `b9b96090c012f3019bc76ba180ad4aaedfa93cc0`.
- Commit tree SHA from branch metadata: `5f116356b17a0b246b5d4e9eaef90db2dada2f71`.
- Recursive Git tree returned 557 entries with `truncated=false`.
- Current canonical app assets include `docs/consulting/index.html`, `app.js`, `app.css`, `reference-library.js`, and `audit-library/*`.
- Current app is a static Arabic RTL HTML/CSS/JavaScript application; it uses browser LocalStorage. No production database, authenticated multi-user system, or secure evidence object store is established by this inspection.
- Existing app screens: Home, Setup, Audit, NC/CAPA, Library and Reports.
- Existing audit library has draft industry/process questions and a reference library whose exact clause mapping is disabled pending verification.
- Cycle 150 left C100-D01..D10, C120-D11..D15 and C140-D19 OPEN. C130-D16..D18 retain only their narrow previous closure.
- Security, accessibility, data integrity/restore, runtime and QA are not cleared. Release remains blocked.

## 3. Standards/source baseline checked on 2026-12-19

- FSSC 22000 Version 7 was officially released on 1 May 2026. Its official Scheme Documents page includes the V7 Scheme and the Board of Stakeholders Decision List, last updated 11 December 2026.
- FSSC's official FAQ states that a food manufacturer applies ISO 22002-100:2025 together with the relevant sector-specific PRP part. V6 audits are allowed through 30 April 2027; V7 upgrade audits run from 1 May 2027 through 30 April 2028.
- ISO 22000:2018 remains the published edition, with Amendment 1:2024; ISO/DIS 22000 is under development. Do not treat a draft as an effective replacement.
- BRCGS Food Safety remains Issue 9 on the official page; F926 position statement changes were announced as effective 10 August 2026. Recheck current position statements before any Issue 9 audit content is promoted.
- Codex CXC 1-1969 official Rome 2023 publication is available through FAO Open Knowledge, DOI 10.4060/cc6125en, under CC BY-NC-SA 3.0 IGO. Any adapted Codex-derived content must preserve attribution and applicable share-alike/non-commercial conditions.

Official source links:
- https://www.fssc.com/fssc-22000/scheme-documents/
- https://www.fssc.com/fssc-22000/version-7-faq/
- https://www.iso.org/standard/22000
- https://www.brcgs.com/our-standards/food-safety
- https://www.brcgs.com/about-brcgs/news/2026/important-update-position-statements-effective-from-10-august-2026
- https://openknowledge.fao.org/3/cc6125en/cc6125en.pdf

## 4. Product build direction

Build the product as an operational control room, not a static checklist dump. The intended end-to-end journey is:

1. Establishment profile and audit scope.
2. Industry/category and product/process selection with explicit applicability rationale.
3. Standards and editions selected for the audit.
4. Requirement navigator: exact source locator + independently authored Atlas interpretation + practical intent + application guidance + audit questions.
5. Inspection execution: requirement-specific prompts, observation/interview/record sampling, evidence and finding.
6. Nonconformity: containment/correction, cause analysis, corrective action, responsibility, due date, implementation evidence and effectiveness verification.
7. Review/approval trail, handover and management review.
8. Reports with traceable source edition, clause, audit snapshot, evidence and open actions.
9. Offline-first persistence and validated backup/restore, without pretending LocalStorage is a secure multi-user database.

The application must distinguish:
- source metadata and edition;
- exact clause/section locator;
- Atlas's original interpretation;
- practical implementation suggestions;
- auditor questions;
- facility-specific applicability and evidence;
- findings/CAPA;
- review/approval state;
- source rights and content publication status.

No requirement is an approved audit criterion until its locator, edition, applicability and competent review are evidenced. Similar clauses do not establish equivalence.

## 5. Work packages and accountable roles

| Work package | Owner | Manager | Independent reviewer | Exit evidence |
|---|---|---|---|---|
| WP160-A: continuity, inventory and C140-D19 | KM-01 / IA-01 | PM-01 | PCH-01 | exact tree inventory, source-reference scan, limits and disposition |
| WP160-B: source and edition register | RA-STD-01 | RA-01-MGR | INSP-STD-02 | official metadata, edition, date, amendment/BoS/position statement status |
| WP160-C: requirement/interpretation model | FE-01 / FS-MAP-01 | DSA-01 | IVV-01 | schema, source lineage, rights status, versioning and validation rules |
| WP160-D: initial verified content tranche | FS-ISO-01 / FS-FSSC-01 / FS-PRP-01 / FS-CODEX-01 / FS-BRC-01 | FS-01 | competent independent reviewer when evidenced | small source-checked sample; no invented clause or requirement |
| WP160-E: operational journeys | OP-01 | OP-01-MGR | INSP-OPS-08 | scope-to-inspection-to-CAPA walkthrough |
| WP160-F: security/data integrity | AS-01 / FE-01 | DSA-01 | INSP-SEC-06 / INSP-DATA-03 | source-to-sink, import, persistence, audit event and restore tests |
| WP160-G: design/accessibility | UX-AR-01 / UI-DS-01 | PDD-01 | INSP-UX-05 | RTL/mobile interaction states, keyboard and accessibility evidence |
| WP160-H: QA/runtime/cost | QAA-01 / DV-01 | PM-01 | INSP-QA-07 | exact-HEAD reproducible test results and zero-cost evidence |

Role identifiers remain virtual task roles. They are not evidence of human employment, credentials, independence or background execution.

## 6. Ten-step execution sequence

1. KM-01 retrieves current branch, board, continuity and GM decision; PM-01 integrates; PCH-01 challenges; GM records scoped implementation authorization.
2. HR-01 reconciles owner/manager/reviewer separation and evidence required for human competence.
3. RA-STD-01 and specialists verify official source metadata, editions, amendments, BoS decisions and position statements; rights status is recorded by intended use.
4. D19 scan and requirement model: inventory source references; implement a versioned interpretation record model and prepare a small, clearly status-labelled content tranche.
5. Independent inspector checkpoint; STOP/HOLD findings remain binding for release and affected work.
6. PM-01 reconciles implementation backlog, defect dependencies, data architecture and migration boundaries.
7. OP-01 validates complete user journeys and operational decision boundaries.
8. IVV-01, IA-01 and domain reviewers inspect implementation, evidence, security, data, UX, analytics and test coverage.
9. Independent inspector checkpoint; preserve dissent and require rework where necessary.
10. Board hearing of all role positions, GM disposition, KM continuity update and readback.

## 7. Defects and release gates

C100-D01..D10, C120-D11..D15 and C140-D19 remain OPEN until their individual closure criteria are met. No documentation or partial UI implementation closes them.

Implementation may proceed only on this branch and only with reversible changes. The live application remains untouched. Release requires:
- exact-current-HEAD functional tests;
- security and import/XSS review;
- accessibility and RTL validation;
- data migration, persistence, export/import and isolated backup/restore evidence;
- standards-content source and competent-review evidence;
- operational journey walkthrough;
- dependency/licence and zero-cost proof;
- independent inspector and GM release decision.

No new paid dependency, metered API, trial, secret, account connection, permissions change, Pages setting change, merge, or deployment.

## 8. PM-01 opening recommendation

**PROCEED WITH CONTROLLED BRANCH IMPLEMENTATION; KEEP RELEASE HOLD.** Start with D19 and the requirement model, then deliver the first integrated user journey. Do not claim verified standards coverage or production readiness prematurely.
