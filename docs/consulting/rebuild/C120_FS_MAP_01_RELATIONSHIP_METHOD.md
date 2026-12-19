# FS-MAP-01 — Cross-Standard Relationship Method (Cycle 120)

**Status:** METHOD PROPOSAL ONLY — NO REQUIREMENT CROSSWALK PROMOTED  
**Owner:** FS-MAP-01 | **Manager:** PM-01 | **Reviewer:** INSP-DATA-03

## Purpose

Define how Food Safety Atlas may represent relationships among ISO 22000, FSSC 22000, ISO 22002-x, Codex HACCP and BRCGS without assuming equivalence from similar wording.

## Relationship types

| Type | Meaning | Minimum evidence |
|---|---|---|
| DIRECT_REFERENCE | One source explicitly references another document/requirement | Exact reference in authoritative source and edition |
| COMMON_TOPIC | Both address a similar subject; no equivalence implied | Verified source locators on both sides |
| SHARED_CONTROL_INTENT | Controls have related intended outcome but may differ in scope | Requirement text/authorized summary and technical rationale |
| ADDITIONAL_REQUIREMENT | One scheme adds a requirement beyond a base framework | Scheme-specific source and exact locator |
| SECTOR_EXTENSION | A sector-specific PRP adds detail to common PRP | Common and sector source locators plus sector applicability |
| GUIDANCE_SUPPORTS | Guidance explains or illustrates a normative requirement | Normative requirement source and guidance source |
| CONFLICT_OR_DIVERGENCE | Sources differ in scope, terminology, threshold or obligation | Exact evidence from both sources and impact analysis |
| NOT_COMPARABLE | No defensible relationship established | Recorded reason and reviewer |
| SUPERSEDES_OR_AMENDS | A later source formally amends/replaces an earlier source | Official publisher status/effective date |

## Required relationship record

Each relationship must carry:
- source A document ID, edition and exact clause/page locator;
- source B document ID, edition and exact clause/page locator;
- relationship type;
- concise rationale based on the available authorized evidence;
- scope/applicability conditions;
- known differences and exclusions;
- confidence state: PROPOSED, PARTIALLY_VERIFIED, VERIFIED, REJECTED;
- source access/licensing status;
- analyst, manager and independent reviewer;
- effective date and review trigger.

## Non-negotiable rules

1. Similar subject headings do not prove equivalence.
2. A Codex HACCP concept cannot automatically be relabelled as an ISO/FSSC OPRP.
3. FSSC Additional Requirements remain separate from ISO 22000 requirements.
4. ISO 22002-100 common PRPs and sector-specific parts remain distinct and linked.
5. BRCGS interpretation guidance is not an auditable requirement.
6. Third-party explanations may inform a question or research lead, never prove a normative clause.
7. A missing full-text locator makes the relationship BLOCKED or PROPOSED, never VERIFIED.
8. No universal crosswalk should imply that all requirements apply to all food sectors.

## Pilot candidates (not asserted mappings)

- FSSC V7 scheme architecture → ISO 22000 + relevant ISO 22002-x PRPs + FSSC Additional Requirements (DIRECT_REFERENCE / scheme composition; exact details must be checked in scheme).
- ISO 22002-100 common PRPs ↔ ISO 22002-1 food manufacturing PRPs (SECTOR_EXTENSION; only high-level relation confirmed from official abstracts/FAQ).
- Codex CXC 1-1969 HACCP guidance ↔ ISO 22000 operational hazard-control framework (COMMON_TOPIC; not equivalence).
- BRCGS Issue 9 requirements ↔ ISO/FSSC food safety management topics (COMMON_TOPIC only until both licensed normative sources are available).

## Disposition

This method can guide future data design and review. No clause-to-clause mapping, equivalence, applicability decision or audit criterion is approved in Cycle 120.
