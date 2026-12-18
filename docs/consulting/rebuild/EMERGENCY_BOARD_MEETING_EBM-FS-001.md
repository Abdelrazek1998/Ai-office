# Emergency Board Meeting — Food Safety Knowledge-Base Integrity Incident

**Meeting ID:** EBM-FS-001  
**Date:** 2026-12-19  
**Chair:** PCH-01  
**Executive accountable:** GM-01  
**Secretary / continuity:** KM-01  
**Meeting type:** Emergency quality and product-integrity review  
**Status:** DECISIONS RECORDED — containment actions authorized on the isolated rebuild branch.

## 1. Attendance and roles

PCH-01 (chair and challenge); GM-01 (executive decision); HR-01 (staffing); FS-01 (food-safety domain); RA-01 (research and provenance); DSA-01 (data architecture and implementation); PM-01 (requirements and traceability); OP-01 (operational workflow); IVV-01 (independent verification); IA-01 (risk and governance); KM-01 (memory and controlled records); ES-01 (minutes).

Specialist roles authorized by this meeting are virtual task roles used sequentially during active sessions, not human employees, credentialed auditors or always-on agents. Their competence must be evidenced by source quality, documented reasoning, review and limitations; role names do not confer professional certification.

## 2. Incident statement

The Principal challenged whether the food-safety knowledge base and data model were built by specialists who understand each standard and the relationships among them.

The Board's evidence review confirms a material product-integrity gap:

- The current prototype has 12 generic demonstration inspection questions and a short list of standard names.
- The prototype does not contain a verified, edition-specific normative requirements catalogue or a validated cross-standard relationship map.
- The current prototype stores demo state in browser LocalStorage. It is not a production database or authoritative knowledge base.
- The architecture document defines useful future entities such as StandardEdition, Requirement, ApplicabilityDecision, Inspection and Evidence, but a proposed schema is not populated or verified data.
- The independent IVV-01 source review (IVV-SR-002) explicitly found no edition, exact clause, source provenance, licensing/access status or applicability decision for the prototype's sample catalog and rejected its promotion as an authoritative checklist.
- The canonical application's earlier automated QA passes concern software behavior and accessibility; they do not validate food-safety content.

**Severity:** CRITICAL — trust and domain-validity risk.  
**Confirmed scope:** prototype and current rebuild evidence reviewed.  
**Not established:** whether every legacy/canonical data artifact is empty or invalid. A full inventory and reconciliation is required before making that broader claim.

The Board acknowledges that representing the data model as specialist-grounded or the standards knowledge base as complete would be inaccurate. This is a governance and product acceptance failure, not a cosmetic defect.

## 3. Immediate containment decisions

### EBM-FS-001-D1 — Freeze normative-data claims
**Decision: APPROVED.** No demo question, unverified reference, inferred clause or sample record may be presented as a verified standard requirement, audit criterion, compliance score or authoritative checklist. Existing sample data must remain visibly labelled DEMONSTRATION / UNVERIFIED.

### EBM-FS-001-D2 — Block expansion and release
**Decision: APPROVED.** Freeze expansion of the normative catalogue, clause mapping, compliance dashboards and any workflow that implies verified standards coverage until the evidence gates in this record pass. No merge to main, production publication or replacement of the live app is authorized by this meeting.

### EBM-FS-001-D3 — Preserve, inventory, do not silently erase
**Decision: APPROVED.** Do not delete or overwrite existing data. Inventory all current standard-related files, records, references, question banks, mappings and UI labels across the rebuild branch and relevant canonical app. Classify each item as VERIFIED, PARTIALLY VERIFIED, UNVERIFIED, DEMONSTRATION, STALE, DUPLICATE or CONFLICTED, with evidence and exact source location.

### EBM-FS-001-D4 — Separate schema from knowledge content
**Decision: APPROVED.** The data architecture must distinguish:
1. Standard/edition metadata and official provenance.
2. Atomic requirement records with exact clause identifiers and controlled summaries.
3. Cross-standard relationship assertions with direction, relationship type and rationale.
4. Sector/organization/process applicability decisions with evidence.
5. Inspection criteria generated only from approved requirement records.
6. Evidence, findings, CAPA, approvals and immutable audit events.
No relationship or applicability is inferred merely because two clauses have similar wording.

### EBM-FS-001-D5 — No invented content or copyright shortcuts
**Decision: APPROVED.** No fabricated clause numbers, paraphrases presented as official text, or bulk copying of copyrighted standards. If an authoritative source cannot be legally accessed and checked, the record remains BLOCKED / UNVERIFIED. Zero-cost constraints remain binding; no purchase, subscription, trial, billing activation or account connection is authorized.

## 4. HR-01 staffing decision

HR-01 is directed to establish the following specialist virtual task roles, with written job descriptions, competence evidence requirements, boundaries and acceptance tests before assigning substantive catalogue work:

| Role ID | Specialist mandate | Primary accountability |
|---|---|---|
| FS-ISO-01 | ISO 22000:2018 and applicable amendments | Management-system requirements, clause interpretation and evidence logic |
| FS-FSSC-01 | FSSC 22000 V7 | Scheme-specific additional requirements, interpretation and version control |
| FS-PRP-01 | ISO 22002-100:2025 and applicable sector-specific parts | PRP common/sector requirements and applicability boundaries |
| FS-CODEX-01 | Codex HACCP | Hazard analysis, control measure selection, CCP/OPRP distinctions and verification |
| FS-BRC-01 | BRCGS Food Safety | Edition-specific requirements, audit protocol and scheme-specific distinctions |
| FS-MAP-01 | Cross-standard harmonization | Relationship taxonomy, duplicate/overlap/conflict analysis and traceable crosswalks |
| RA-STD-01 | Standards source and licensing researcher | Official source, edition, publication status, access/licensing and amendment provenance |

These are capability assignments, not claims that credentialed human auditors have been hired. HR-01 must not mark a role competent based on its title alone. Where a task requires licensed standard text, formal auditor credentials, site evidence or human expert judgement unavailable in this zero-cost environment, it must be marked BLOCKED and escalated honestly.

## 5. Approved ten-step recovery plan

| Step | Owner | Deliverable | Acceptance gate |
|---|---|---|---|
| 1 | KM-01 | Incident context, prior decisions and evidence ledger | Readback of latest board, continuity and IVV review |
| 2 | HR-01 | Seven role charters and competence/evidence matrix | No unsupported credential claims; GM-01 approval |
| 3 | PM-01 + RA-STD-01 | Full inventory of standards data and references | Every artifact classified with path, version and provenance |
| 4 | FS-ISO-01 / FS-FSSC-01 / FS-PRP-01 / FS-CODEX-01 / FS-BRC-01 | Standard edition and source register | Edition/source/access/license status verified or explicitly blocked |
| 5 | FS-MAP-01 + specialists | Relationship taxonomy and mapping method | Every relationship has evidence, rationale, direction and reviewer |
| 6 | DSA-01 | Revised normalized domain model and traceability design | Schema supports provenance, editions, applicability, relationships, evidence and audit events |
| 7 | FS specialists + RA-STD-01 | Small representative verified sample only | Every sample item has source, exact clause, edition, controlled summary and independent check |
| 8 | IVV-01 + IA-01 | Independent content/data-integrity challenge | No fabricated clauses, unsupported relationships or silent defaults |
| 9 | OP-01 + PM-01 | End-to-end traceability walkthrough | Requirement → applicability → inspection → evidence → finding → CAPA → effectiveness |
| 10 | GM-01 + PCH-01 + KM-01 | Board review, decision and continuity update | ACCEPT / REVISE / HOLD with evidence; no release shortcut |

## 6. Data model acceptance contract

Each normative requirement record must carry, at minimum:
- stable requirement ID;
- standard family, exact edition/version, publication/effective date and amendment status;
- exact clause identifier (or explicit reason not applicable);
- source publisher, official URL/document identifier, retrieval date and source type;
- licensing/access status and permitted-use boundary;
- controlled summary clearly distinguished from normative quotation;
- verification state, verifier, reviewer, date and evidence;
- sector/category applicability conditions and decision rationale;
- relationships to other requirements with relationship type, direction, rationale and source;
- superseded-by / supersedes links where relevant;
- change history and immutable audit event reference.

Relationship types must be explicit and not collapsed into a generic "mapped" flag: equivalent intent, partial overlap, prerequisite, additional scheme requirement, sector-specific elaboration, supporting control, potential conflict, or no established relationship. Each mapping must state whether it is exact, interpretive or provisional.

## 7. Release and trust gates

No standard requirement can feed an audit checklist, dashboard compliance metric or AI answer as verified unless:
1. edition and source are confirmed;
2. exact clause identifier is checked against an authorized/official source;
3. controlled summary is reviewed;
4. applicability is assessed for the defined context;
5. cross-reference claims are independently reviewed;
6. evidence and change history are traceable.

Until then the product must display a clear UNVERIFIED / DEMONSTRATION / BLOCKED state and exclude the item from compliance calculations.

## 8. Board disposition

**PCH-01:** concurs; classifies the issue as a critical trust failure requiring containment before feature expansion.  
**HR-01:** staffing action authorized as above; competence evidence required before substantive assignment.  
**FS-01 / RA-01:** current content cannot be represented as a validated standards knowledge base.  
**DSA-01:** must not build downstream audit or dashboard logic on unverified catalogue entries.  
**IVV-01:** independent review required at steps 8 and 10; implementers cannot self-approve.  
**IA-01:** confirms zero-cost, privacy, licensing and provenance gates remain mandatory.  
**GM-01:** **HOLD** on normative catalogue expansion and any release claim of verified standards coverage; **APPROVE** the ten-step recovery cycle.  
**KM-01:** record this meeting as the controlling decision and brief all roles before work resumes.

## 9. Principal notification

The Board accepts responsibility for failing to distinguish a proposed data architecture from a populated, specialist-verified standards knowledge base in its prior progress framing. The existing prototype is not a verified food-safety knowledge base. This meeting freezes unsupported claims and establishes a controlled recovery plan. No claim is made that the entire historical repository has been inventoried yet.

