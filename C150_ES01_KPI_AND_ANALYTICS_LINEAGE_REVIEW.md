# ES-01 — Cycle 150 KPI and Analytics Lineage Review

**Date:** 2026-12-19  
**Decision:** KPI SEMANTICS REQUIREMENTS ONLY — NO METRIC APPROVED.

## Required KPI contract
Every metric must declare:
- business question and operational decision supported;
- event/record grain and eligible population;
- numerator and denominator from the same cohort and time window;
- inclusion/exclusion rules and status mapping;
- time basis, timezone and refresh/freshness rule;
- source tables/records and drill-through path;
- missing/late/duplicate data handling;
- owner, target and guardrail with documented rationale.

## Current defects and restrictions
- C100-D01 remains OPEN: numerator/denominator cohort mismatch.
- No source freshness KPI may be shown without a defined eligible-source population and observation period.
- No audit completion, NC closure, CAPA effectiveness or source monitoring metric may be fabricated or inferred from static mock data.
- A zero count is not equivalent to missing data or no activity.

No live data source, metric query, dashboard or validated calculation was tested.

**ES-01 disposition:** do not approve production KPIs. Metric design only.
