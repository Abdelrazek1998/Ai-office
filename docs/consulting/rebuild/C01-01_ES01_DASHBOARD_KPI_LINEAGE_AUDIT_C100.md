# ES-01 — Dashboard KPI Lineage and Metric Integrity Audit

**Date:** 2026-12-19  
**Cycle:** C01-01 / Cycle 100 Step 04  
**Employee owner:** ES-01  
**Department manager:** PM-01  
**Independent reviewer:** INSP-PROD-04  
**Status:** SOURCE-BASED METRIC REVIEW — NO UI CHANGE

## Exact baseline

- Source: \`docs/consulting/app.js\`
- Blob SHA: \`f667ed3b42ae35ab030f37857e13cdc7c653fd15\`
- Dashboard uses filtered audits, NCs and documents; global filters affect visible counts.

## KPI lineage and issues

| Display | Current source/formula | Interpretation / issue | Required definition |
|---|---|---|---|
| Total audits | \`filteredAudits().length\` | Count of audits after active filters, not necessarily all audits | Label as filtered audit count; expose filter scope |
| Checked items | Sum of \`score(a).assessed\` across visible audits; assessed = yes + no | Excludes NA and pending; count is not coverage percentage | Define assessed count separately from reviewed incl. NA |
| Open NC | Visible NCs with status not equal closed | Includes open, in progress and waiting effectiveness; depends on filters | Explicitly define open lifecycle states and filter scope |
| Documents | Visible docs after search filter | Search can alter count; no status/approval distinction | Label as matching documents; separate approved/current docs only if proven |
| Review coverage | (yes + no + na) / all items | NA is included as reviewed; may be valid coverage but differs from score denominator | Publish formula and show NA separately |
| Compliance percentage | yes / (yes + no) | Excludes NA and pending; internal indicator only | Never label as certification/pass; show denominator |
| NC stage distribution | visible count per stage / total unfiltered db.ncs.length | Under active filters, percentages can sum below 100% | Fix denominator to same visible cohort or label explicitly as global denominator |
| Recent audit percentage | score(a).pct | yes / (yes + no), excludes NA | Use “among assessed applicable items” with denominator |

## Material integrity issue

The NC stage distribution currently calculates each visible stage numerator using \`visibleNCs\` but divides by \`db.ncs.length\` (all NCs). When global filters are active, displayed stage percentages use mismatched cohorts and can understate the distribution. This is a concrete metric-definition defect, not a cosmetic issue.

## Metric acceptance contract

Every KPI must expose:
1. Name and plain-language interpretation.
2. Formula and numerator/denominator.
3. Grain and unit.
4. Time window and filter cohort.
5. Source entity/fields and refresh trigger.
6. Treatment of NA, pending, deleted, duplicate and invalid records.
7. Empty and partial-data states.
8. Traceable link to source records.
9. Warning that internal indicators are not certification decisions unless independently validated.

## ES-01 disposition

**ACCEPT METRIC AUDIT WITH ONE CONFIRMED FORMULA/COHORT DEFECT.** No metric UI change was made. PM-01 must prioritize the denominator mismatch for a future bounded implementation package after authorization.
