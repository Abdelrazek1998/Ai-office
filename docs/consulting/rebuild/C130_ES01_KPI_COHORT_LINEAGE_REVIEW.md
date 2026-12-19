# ES-01 — KPI Cohort and Lineage Review (Cycle 130)

**Date:** 2026-12-19  
**Status:** METRIC CONTRACT ONLY — SOURCE DEFECT OPEN  
**Manager:** ES-01-MGR | **Independent reviewer:** INSP-PROD-04

## 1. C100-D01 remains the controlling defect

Prior source review identified the NC-stage distribution numerator using filtered `visibleNCs` while denominator used unfiltered `db.ncs.length`. This is a population mismatch. It must not be represented as corrected.

## 2. Metric contract

For any filtered metric:
- define eligible population and exclusions;
- use the same population for numerator and denominator;
- specify date field, time zone, period and filter semantics;
- define unknown, deleted, draft and archived states;
- define zero-denominator and empty-population behavior;
- link each displayed aggregate to underlying records;
- record refresh time and stale-data status.

## 3. Deterministic challenge cases

| Case | Expected behavior |
|---|---|
| No eligible NC records | Empty state; no divide-by-zero |
| Four eligible records, two in selected stage | 2 / 4 = 50% |
| Add NC outside selected site/date cohort | Metric unchanged |
| Move one eligible NC to another stage | Exactly one stage decreases and one increases |
| Clear filters | Numerator and denominator both use the full eligible cohort |

These are acceptance examples, not executed tests.

## 4. Whole-product impact

Reports, filters, NC/CAPA records and source drill-through are AFFECTED. Source catalogue refresh is NOT AFFECTED by the KPI calculation. No source/UI fix or test was performed.

**Disposition:** C100-D01 remains OPEN. KPI correctness NOT VERIFIED.
