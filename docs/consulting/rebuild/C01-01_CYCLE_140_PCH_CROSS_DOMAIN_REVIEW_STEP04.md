# PCH-01 Cross-Domain Review — Cycle 140 Step 04

**Date:** 2026-12-19  
**Inputs:** Step 02 employee packets and Step 03 manager reviews  
**Decision:** ACCEPT WITH LIMITATIONS; SEND TO INDEPENDENT INSPECTORS.

## 1. Critical source integrity finding

The prior Cycle 130 Codex locator packet used the workspace PDF URL and pagination/section structure that does not match the Rome 2023 Open Knowledge publication. Cycle 140 has identified the canonical Rome 2023 publication and corrected its source identity, rights statement, Section 19 locators and step numbering.

This correction must be preserved as a formal supersession:
- Cycle 130 Codex map is historical and superseded where it conflicts with the Rome 2023 source.
- Canonical Rome 2023 source is `https://openknowledge.fao.org/3/cc6125en/cc6125en.pdf`, DOI `10.4060/cc6125en`.
- For Rome 2023, 19.12 is documentation/records (Step 12) and 19.13 is training. Do not carry forward the earlier 19.11.3/19.12 structure.
- The official copyright page explicitly states CC BY-NC-SA 3.0 IGO; commercial reuse requires a separate rights request.

## 2. Whole-product balance

- Standards/source: source edition, BoS change and Codex locator evidence improved.
- Operations: source impact and site applicability boundaries documented.
- Data: source lineage and historical snapshot requirements documented.
- Security: untrusted-source and rights boundaries documented; clearance remains HOLD.
- UX/accessibility: citation freshness and stale states documented; no runtime validation.
- Analytics: source freshness and KPI lineage requirements documented; no fabricated metrics.
- QA/runtime: assertions defined; QA NOT RUN.
- HR/competence: no actual qualifications supplied; competence NOT ESTABLISHED.

## 3. Defects

All C100-D01..D10, C120-D11..D15 and C130-D16..D18 remain open pending independent evidence. The source edition correction is a new material issue:
- **C140-D19:** Cycle 130 Codex map used a non-canonical/mismatched source URL and conflicting Section 19 pagination/numbering. Cycle 140 has supplied a corrected Rome 2023 source map; the historical record must remain and be explicitly superseded, not silently rewritten.

## 4. Challenge questions for inspectors

1. Does the official BoS PDF fully support the Decision #4 summary and all transition metadata?
2. Does the canonical Rome 2023 PDF support every Section 19 locator and the 12-step / 19.13 training distinction?
3. Does the rights decision correctly separate CC BY-NC-SA non-commercial reuse from commercial product use?
4. Are source monitoring and product stale-source states traceable and operationally coherent?
5. Have all whole-product workstreams retained their limitations and defect carry-forward?

**PCH disposition:** ACCEPT FOR INSPECTOR REVIEW ONLY. Implementation and normative promotion remain HOLD.
