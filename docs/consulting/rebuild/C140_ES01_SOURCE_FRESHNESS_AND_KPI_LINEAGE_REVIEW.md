# ES-01 Employee Packet — Source Freshness and KPI Lineage

**Date:** 2026-12-19

## Source freshness measures

A source-freshness indicator must have a known denominator:
- eligible monitored sources;
- sources checked in the stated period;
- sources with confirmed revision status;
- sources awaiting review;
- sources stale/unavailable.

Do not show a percentage unless eligible source set, period, timestamp and calculation are defined. A monthly manual review proposal is not evidence that all sources were checked.

## KPI lineage requirements

- Every count has a defined entity, status inclusion rule and reporting period.
- Numerator and denominator use the same eligible cohort and time window.
- Drill-through must resolve to source records.
- Excluded/unknown records are explicitly handled.
- Source revision impacts must be traceable to affected audit records and report snapshots.

## Status

No source-freshness KPI is currently populated. No runtime analytics were tested. C100-D01 remains OPEN; do not publish fabricated freshness or compliance metrics.
