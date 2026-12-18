# IA-002 — Corrective Action Plan and Follow-up Register

**Linked review:** IA-002_REPOSITORY_AND_FSMS_DOCUMENT_REVIEW.md  
**Management decision:** REVISE  
**Date opened:** 2026-12-18  
**Owner:** GM-01  
**Tracking:** PM-01 / KM-01  
**Closure authority:** GM-01 after independent verification; IA-01 cannot approve its own revised audit artefacts.

## 1. Root-cause themes

- **RC-IA-01 — normative source control failure:** The project register was built from topic prompts and earlier source review, without a mandatory complete clause-by-clause reconciliation against the current Scheme and latest BoS decisions.
- **RC-IA-02 — weak technical traceability:** Matrix rows accepted broad clause labels and did not force the source-register ID, clause applicability and test-purpose justification to align.
- **RC-IA-03 — incomplete validator specification:** The CSV script's acceptance criteria were not derived from the actual 20-column matrix header and did not test negative cases.
- **RC-IA-04 — configuration drift:** Status definitions and dashboard links were not governed from a single canonical source.
- **RC-IA-05 — incomplete repository document control:** Controlled project methods and review records were created without a complete document-register reconciliation.

## 2. Corrective action register

| Action | Root cause | Required action | Owner | Evidence required | Independent verification | Current state |
|---|---|---|---|---|---|---|
| IA2-CA-01 | RC-IA-01 | Rebuild Additional Requirements register with all 2.5.1–2.5.18 clause IDs, subclause applicability, conditional categories, evidence and status | FS-01 / RA-01 | 18 main-clause rows exist, but actual CSV has only high-level summary fields; separate subclause-to-evidence mapping is incomplete. IA-01 Section G has detailed prompts but does not replace the register. | Independent competent human reviewer / GM-01 | REWORK REQUIRED — not implemented to full acceptance criteria |
| IA2-CA-02 | RC-IA-01 | Add December 2026 BoS Decision List and effective-date impact assessment to source control | RA-01 | Controlled PDF reference, decisions #1–#5, effective date and transition notes | IVV-01 | IMPLEMENTED — review pending |
| IA2-CA-03 | RC-IA-01 | Expand IA checklist to clause-level checks including 2.5.14, 2.5.17 and conditional 2.5.18 | IA-01 | Section G expanded to 18 subclause-focused audit prompts; read-back verified | Independent competent human reviewer required | IMPLEMENTED — independent review pending |
| IA2-CA-04 | RC-IA-02 | Correct 27 matrix rows' references, separate quality vs safety vs legal vs PRP basis, and add SRC IDs | FS-01 / RA-01 | Updated 27-row matrix with source IDs and applicability wording | IVV-01 | IMPLEMENTED — technical verification pending |
| IA2-CA-05 | RC-IA-03 | Replace weak CSV validator with exact 20-column schema validation and positive/negative test fixtures | DSA-01 | GitHub Actions run #50227288013: actual 27-row matrix PASS; 8/8 negative fixtures rejected; full logs retained in run record | IVV-01 | TEST EXECUTION PASS — independent review pending |
| IA2-CA-06 | RC-IA-04 | Align task card, GM charter and office charter to canonical task statuses and review gates | KM-01 / PM-01 / GM-01 | Updated files and search/read-back across status definitions | IA-01 with independent safeguard | IMPLEMENTED — consistency scan pending |
| IA2-CA-07 | RC-IA-04 | Change dashboard internal links from source repository to canonical Ai-office target | DSA-01 | docs/index.html now has 0 Office-ai links and 26 canonical Ai-office links; all role and footer destinations sampled/fetched from target | IVV-01 | IMPLEMENTED — browser navigation test pending |
| IA2-CA-08 | RC-IA-05 | Remove duplicated laboratory README section and accurately label source register as desk research | KM-01 / FS-01 | Clean README read-back | IA-01 | IMPLEMENTED — verified |
| IA2-CA-09 | RC-IA-05 | Remove unnecessary Principal-specific career details from public PRP framework | KM-01 / FS-01 | Sanitized framework read-back | IA-01 | IMPLEMENTED — verified |
| IA2-CA-10 | RC-IA-05 | Reconcile the FSSC project document register with controlled methods, source registers, implementation plan and review records | KM-01 / PM-01 | DOCUMENT_REGISTER.csv expanded to FSMS-033 with owners, revisions, statuses, approval and review fields; 33 data rows, 11 columns each; read-back verified | IA-01 with independent safeguard | IMPLEMENTED — verification pending |
| IA2-CA-11 | RC-IA-04 | Add safe localStorage write-failure handling and test dashboard in mobile/desktop browser | DSA-01 | app.js now catches storage write failures and displays a status message; Node syntax check passed | IVV-01 | PARTIALLY IMPLEMENTED — browser behavior pending |
| IA2-CA-12 | RC-IA-03 | Run validator on actual matrix and negative fixtures: extra cell, missing cell, duplicate header, missing header, duplicate ID, blank cell, invalid status, missing source ID | DSA-01 | Actual committed script ran against actual CSV and all 8 adversarial fixtures in GitHub Actions run #50227288013; hosted workflow removed after run to avoid recurring usage | IVV-01 | EXECUTION PASS — independent review pending |

| IA2-CA-13 | RC-IA-01 | Perform subclause-level technical cross-check of revised register and checklist against official V7 Scheme | IVV-01 | IVV-002 report; 18 clauses checked against official Part 2 Section 2.5; no material category mismatch identified; limitations recorded | Independent competent human reviewer | DESK CROSS-CHECK COMPLETE — human review pending |

## 3. Technical source anchors

- FSSC 22000 Scheme V7.0, Part 2, Section 2.5 (official English PDF): https://www.fssc.com/wp-content/uploads/2026/04/FSSC-22000-Scheme-Version-7-Main-changes.pdf
- FSSC V7 Board of Stakeholders Decision List, December 2026 (official): https://www.fssc.com/wp-content/uploads/2026/04/BoS-list-FSSC-22000-V7_December-2026.pdf

The current BoS list contains mandatory decisions #1–#5 with effective date 1 May 2027. The register must preserve effective dates and not apply future-effective text prematurely.

## 4. Verification and closure criteria

An action is not closed because the corresponding file was edited. Closure requires:
1. Read-back of the exact updated file.
2. Evidence that the action's acceptance criteria are met.
3. Independent technical/process verification by a role/person who did not prepare or implement the work.
4. Test evidence where the action changes code, schema or workflow.
5. GM-01 acceptance with rationale.
6. Effectiveness review after representative operation where applicable.

## 5. Current disposition

The document corrections IA2-CA-02 through IA2-CA-10 are implemented/read-back verified to the stated limited scope; IA2-CA-01 requires rework because the register remains a high-level summary rather than a complete subclause-to-evidence crosswalk. Independent verification and effectiveness remain pending. IA2-CA-11 is partially implemented (Node syntax check passed; browser behavior pending). IA2-CA-05 and IA2-CA-12: execution evidence PASS — GitHub Actions run #50227288013 ran the committed validator against the actual matrix (27 rows, exact 20-column schema) and passed all eight negative fixtures. Independent technical review remains pending. Hosted workflow was then removed to avoid ongoing hosted-runner usage; manual local execution remains the zero-cost default; no recurring hosted workflow remains. IA2-CA-13 has a virtual technical desk cross-check report; independent human review remains pending. No action is closed. No FSSC project artefact is promoted to approved site use by this plan.
