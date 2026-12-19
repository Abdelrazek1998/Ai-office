# ES-01 — KPI Lineage and Cohort Review (Cycle 120)

**Status:** METRIC CONTRACT REVIEW — SOURCE DEFECT OPEN  
**Owner:** ES-01 | **Manager:** ES-01-MGR | **Reviewer:** INSP-PROD-04

## Required metric contract

Every KPI must define:
- business question and decision supported;
- numerator and denominator;
- identical eligible population/filter cohort unless explicitly justified;
- time window, timezone and date field;
- excluded/unknown states;
- unit, rounding and zero-denominator behavior;
- source table/collection and field lineage;
- refresh time and stale-data state;
- drill-through records and reproducible query logic;
- owner and approval history.

## Carry-forward defect C100-D01

Prior review found an NC-stage distribution contract mismatch: numerator filtered to visibleNCs while denominator used unfiltered db.ncs.length. The same cohort must drive both numerator and denominator.

## Acceptance cases

1. No NC records: show a truthful empty/zero state; no division by zero.
2. Filtered cohort with 4 records, 2 in a stage: numerator 2, denominator 4.
3. Add a record outside selected site/date filters: KPI unchanged.
4. Move one record between stages: exactly one category decreases and another increases.
5. Clear filters: numerator and denominator both return to the full eligible cohort.

## Product implications

- Display filter scope, period, denominator and last-updated state near every KPI.
- Provide record-level drill-through.
- Do not display percentages when denominator is zero.
- Do not use demo/static values as operational metrics.
- KPI calculations must use the same filtered cohort throughout.

**Disposition:** Contract retained; source correction and executable verification remain unauthorized and open.
