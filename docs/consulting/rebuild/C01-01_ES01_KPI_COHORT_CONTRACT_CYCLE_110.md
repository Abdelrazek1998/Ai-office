# ES-01 — KPI Cohort Contract and Deterministic Acceptance Cases

**Date:** 2026-12-19  
**Cycle:** C01-01 / Cycle 110 Step 03  
**Employee owner:** ES-01  
**Department manager:** PM-01  
**Independent reviewer:** INSP-PROD-04  
**Status:** METRIC SPECIFICATION — NO UI / SOURCE CHANGE

## 1. Confirmed source defect

Source: \`docs/consulting/app.js\`, blob SHA \`f667ed3b42ae35ab030f37857e13cdc7c653fd15\`, function \`renderInsights()\`, line 230.

Current numerator is computed from \`visibleNCs\`, after global filters. Current denominator is \`db.ncs.length\`, the unfiltered collection. Therefore, when a filter is active, numerator and denominator represent different cohorts.

## 2. Corrected cohort contract

For every NC stage:
- Cohort = exactly \`visibleNCs\`, after all active global filters.
- Numerator = number of visible NCs whose status equals the selected stage.
- Denominator = \`visibleNCs.length\`.
- Percentage = rounded numerator / denominator × 100.
- If denominator is zero, render an explicit empty state, not 0% and not NaN.
- The sum of all stage percentages may differ from 100 by rounding only; exact counts must sum to cohort count.
- UI must disclose whether filters are active and allow users to inspect underlying NC records.

This contract is an internal workflow distribution only. It is not a certification, compliance or risk-severity conclusion.

## 3. Deterministic acceptance examples

| Case | All NCs | Filter cohort | Stage counts in cohort | Expected result |
|---|---:|---:|---|---|
| KPI-C01 | 10 | 4 | open 2, in progress 1, waiting effectiveness 1, closed 0 | 50%, 25%, 25%, 0% |
| KPI-C02 | 10 | 2 | open 0, in progress 0, waiting 1, closed 1 | 0%, 0%, 50%, 50% |
| KPI-C03 | 10 | 0 | no stage records | Empty state; denominator 0; no percentage |
| KPI-C04 | 4 | 4 (no filter) | open 1, in progress 1, waiting 1, closed 1 | 25% each |
| KPI-C05 | 3 | 3 | open 1, in progress 1, waiting 1, closed 0 | 33%, 33%, 33%; counts remain exact |

## 4. Related KPI definitions

- Total audits = count of audits matching current filter cohort.
- Checked items = yes + no only; NA and pending are excluded. Label and denominator must make this explicit.
- Review coverage = (yes + no + NA) / all items; disclose NA inclusion.
- Compliance percentage = yes / (yes + no); label as internal assessed-item ratio only.
- Open NC count = visible NCs not in closed state; define the included lifecycle states.
- Documents = documents matching active search; do not imply approval/currentness without status filter.

## 5. Acceptance evidence required

A future implementation task must include unit-level deterministic tests for all cases above, exact source commit, test output and a browser-level filter interaction proving displayed cohort and count reconcile. No UI or source change is authorized in this cycle.

## ES-01 disposition

**METRIC CONTRACT ACCEPTED FOR INDEPENDENT REVIEW.** Source defect C100-D01 remains open until a separately authorized implementation and tests pass.
