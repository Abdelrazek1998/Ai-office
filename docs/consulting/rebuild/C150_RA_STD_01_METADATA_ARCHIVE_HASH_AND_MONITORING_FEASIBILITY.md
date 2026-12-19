# RA-STD-01 — Source Metadata, Archive/Hash Feasibility and Monitoring Control (Cycle 150)

**Review date:** 2026-12-19  
**Decision scope:** design assessment only; no downloads, archives, file hashing or automation.

## 1. Source archive/hash feasibility

### Public or openly licensed source metadata
A metadata-only record is feasible without storing a protected standard. Recommended fields:
- source_id and publisher;
- exact title, edition/version and document type;
- publication, revision, amendment and effective dates;
- official URL and DOI where available;
- access class (metadata, preview, public full text, licensed full text, dynamic register);
- rights status and permitted-use boundary;
- retrieval timestamp and reviewer;
- stable locator and source-change trigger;
- supersedes/superseded-by relation;
- evidence note and next review date.

A digest may be generated for the metadata manifest itself if reproducibility and tamper-evidence justify it. This is a design option only; no digest was computed in this cycle.

### Protected ISO/BRCGS content
- Do not download, mirror, commit, archive, parse or hash protected PDFs under the current authorization.
- A PDF content hash is not permission to possess, process, share or publish the file.
- If a user later supplies a lawfully licensed copy, first inspect the exact licence and confirm that local processing and the intended storage location are permitted.
- If permitted, any content hash should be computed locally in a controlled environment and kept outside the public repository; do not upload the PDF, extracted text, or other protected content.
- If the licence does not permit the intended handling, do not compute or retain a content-derived artifact.

### Current decision
**METADATA-ONLY PROVENANCE IS FEASIBLE; PROTECTED-FILE ARCHIVE/HASH IS NOT AUTHORIZED.** No PDF download, archive, upload, hash or binary handling occurred.

## 2. Manual source-monitoring governance

| Source family | Publisher page/register | Trigger | Required response |
|---|---|---|---|
| FSSC V7 / BoS | https://www.fssc.com/fssc-22000/scheme-documents/ | New Scheme version, BoS list revision, decision or effective date | Recheck exact decision, date, transition and affected product references |
| Codex CXC 1-1969 | https://www.fao.org/fao-who-codexalimentarius/codex-texts/codes-of-practice/en/ and official publication page | New edition, revision, corrigendum, erratum or source URL change | Revalidate source identity, licence and affected locators |
| ISO 22000/22002 | https://www.iso.org/standards.html and exact catalogue records | New edition, amendment, corrigendum, status or licence change | Update metadata; keep clause work blocked without appropriate licensed access |
| BRCGS Issue 9 / F926 | https://www.brcgs.com/document-resources-position-statements/ | New position-statement version, effective date or new standard issue | Record version and applicability boundary; do not infer unseen clauses |

### Cadence and event controls
1. Check dynamic publisher pages immediately before every audit, interpretation or product output that depends on them.
2. Perform one manual monthly review as an internal planning target.
3. Recheck immediately after a known publisher notification or identified source change.
4. Record reviewer, timestamp, old/new edition, change summary, affected records, impact decision, approval status and next review.
5. If current status cannot be verified, mark the source OUTDATED/UNVERIFIED and block normative output.

No scheduler, recurring job, background monitor, notification or automated feed is configured. Monthly review is a proposed manual control, not an active service.

## 3. Rights controls by source

- Codex Rome 2023: CC BY-NC-SA 3.0 IGO; commercial reuse/adaptation remains blocked absent written permission.
- ISO: use is governed by the exact End Customer Licence Agreement; digital/AI uses have additional restrictions. No reproduction or integration without express applicable rights.
- BRCGS: named-user licence and specific restrictions; commercial/product use, redistribution, shared server use and translation require permission as described by the publisher.
- FSSC: public access does not automatically authorize full-text republication or derivative commercial use. Use official links and limited source metadata until exact permitted use is confirmed.

## 4. Evidence status

- No protected source files downloaded or archived.
- No content hash generated.
- No metadata digest generated.
- No automated monitoring configured.
- No paid service, trial, metered API or billing used.
- No normative clause or source-derived audit criterion promoted.

## 5. Decision

**ACCEPT METADATA-ONLY PROVENANCE AND MANUAL MONITORING DESIGN.** Keep protected source archives, content hashing, automated monitoring and normative integration on HOLD pending specific authorization and licence review.


## Principal clarification — metadata versus independent interpretation

Metadata-only provenance remains the current safe default for protected ISO/BRCGS material. The product's intended content method is independently authored interpretation tied to an exact clause identifier, not copied standard text. That method is not an automatic licence exemption: ISO digital integration/AI terms and BRCGS product-use permission requirements still require review before product embedding. No protected source ingestion into AI, PDF archiving, content hash, or commercial promotion is authorized by this design note.
