# Phase 1 — Step 06: Standards and Source Register

**Owner:** FS-01  
**Research support:** RA-01  
**Independent check:** IA-01  
**Status:** source inventory and verification policy; not a declaration that every clause mapping in the application is correct.

## 1. Source hierarchy

1. Official scheme owner / publisher document for the exact edition.
2. Official publisher catalog and amendment/corrigendum records.
3. Licensed copy of the standard for clause-level verification.
4. Official interpretation decisions, FAQ and board decisions where relevant.
5. Secondary explanations only as research leads; never as final evidence for a verified clause.

## 2. Identified source families

| Source family | Edition / scope to track | Official source already recorded | Verification required |
|---|---|---|---|
| FSSC 22000 Scheme | Version 7.0; Part 1, Part 2, Part 3, annexes and current Board of Stakeholders decisions | FSSC scheme documents and version 7 publication links in existing source register | Verify current effective dates, category scope, requirements, audit reporting and decisions against official documents |
| ISO 22000 | ISO 22000:2018 plus applicable amendments/corrigenda | ISO catalog record in existing source register | Confirm current edition/status and all applicable amendments; clause mapping requires licensed text |
| ISO 22002-100 | Edition 1 (2025) | ISO catalog record in existing source register | Confirm exact clause wording and applicability with licensed copy |
| ISO 22002 sector parts | Relevant sector parts, including manufacturing, transport/storage, catering, packaging, feed and retail as applicable | ISO catalog records to be collected per part | Map only the part applicable to actual food-chain activity and effective scheme rules |
| Codex General Principles of Food Hygiene | Current published revision of CXC 1-1969 | Codex official codes page | Confirm current revision and HACCP annex references |
| BRCGS | Applicable standard, issue and interpretation/guideline set | Official BRCGS source to be added for selected standard | User must choose applicable standard and edition; do not assume one universal BRCGS checklist |
| Legal/customer requirements | Jurisdiction, product, market and customer specific | Official regulator/customer-controlled source | Capture jurisdiction, effective date, source, license/permission and applicability |

## 3. Data required for every requirement/reference

Each record must carry:
- Stable requirement ID.
- Standard/scheme name and exact edition/version.
- Part/annex/table where applicable.
- Clause/subclause/paragraph exactly as printed in the licensed/official source.
- Original question wording created by the product team, not copied protected text.
- Source URL or controlled source identifier and retrieval/review date.
- Applicability rule, including sector/category and exclusions.
- Relationship to other requirements (cross-reference, not duplicate clause).
- Verification status: `verified`, `provisional`, `manual`, `not-applicable`, or `source-unavailable`.
- Reviewer, review date and evidence note.
- License/permission status and redistribution restrictions.

## 4. Reference status rules

- **Verified:** reviewed against the authoritative source edition and approved by FS-01 plus independent review.
- **Provisional:** likely mapping or draft content that still needs licensed-source confirmation; must be visibly labeled and excluded from claims of verified conformity.
- **Manual:** auditor-entered mapping; retained with an explicit manual-origin marker and audit history.
- **Source unavailable:** no reliable evidence available; do not display a definitive clause.
- **Not applicable:** applicability was assessed and a rationale recorded; do not use this as a shortcut for missing information.

## 5. Copyright and licensing controls

- Do not reproduce full ISO/BRCGS/FSSC copyrighted text without rights.
- Prefer original audit prompts with accurate source identifiers.
- Store only permitted metadata and links when full-text redistribution is not licensed.
- Private/source-only documents must not be copied to the public repository.
- A public web page or search result does not grant permission to redistribute a standard.

## 6. Current source register reconciliation

The existing `docs/consulting/audit-library/source-register.md` already records FSSC Version 7, ISO 22000:2018, ISO 22002-100:2025, ISO 22002-1:2025 and Codex CXC 1-1969. It also contains links to official source pages and a requirement to verify clause numbers against licensed ISO text.

The current `process-checklists.json` and `reference-library.js` contain clause identifiers and source metadata. Their presence is not proof that every mapping is correct. Each mapping must be independently reconciled to its source edition and applicability before it can be promoted to verified.

## 7. Step 06 acceptance

- [x] Source hierarchy and required metadata are defined.
- [x] Verification states and promotion rules are explicit.
- [x] Copyright and public-repository restrictions are recorded.
- [x] Existing source register is acknowledged without blanket approval of its mappings.
- [ ] Clause-by-clause verification: separate evidence-led content audit; not claimed complete here.
