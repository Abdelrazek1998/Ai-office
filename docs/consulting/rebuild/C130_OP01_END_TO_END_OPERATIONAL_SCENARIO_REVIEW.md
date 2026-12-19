# OP-01 — End-to-End Operational Scenario Review (Cycle 130)

**Date:** 2026-12-19  
**Status:** DOCUMENTARY SCENARIO REVIEW — NOT SITE OR RUNTIME VALIDATED  
**Manager:** OP-01-MGR | **Independent reviewer:** INSP-OPS-08

## 1. End-to-end operational chain

1. Establish organization/site identity, scope, activity, products, intended use and responsible authority.
2. Define process steps, materials, packaging, utilities, rework, outsourced activities, storage and dispatch.
3. Link GHP/PRP controls to processes and evidence.
4. Perform product/process-specific hazard analysis; record rationale and framework.
5. Determine and approve control-measure classification under the selected framework; do not infer CCP/OPRP from generic examples.
6. Create audit scope with exact standard, edition, amendment/position statement and applicability decision.
7. Record inspection evidence (observation, record, interview, measurement/test), finding, source locator and review.
8. If deviation: contain affected product/process, define scope, assess safety/legal/customer impact, record authorized disposition.
9. Separate correction, root-cause analysis, corrective action, implementation verification and effectiveness review.
10. Handover open risks, pending verification, product holds, overdue actions and equipment status with named outgoing/incoming owners and acknowledgement.

## 2. Scenario challenge matrix

| Scenario | Required system behavior | Missing site-owned input |
|---|---|---|
| CCP/OPRP deviation during shift | Record deviation, immediate containment, escalation, affected lot/time range and authorized disposition | Approved control plan, limits, escalation authority |
| CAPA owner unavailable at shift change | Keep action open, flag unavailable owner, escalate using approved hierarchy | Named deputy, hierarchy, response time |
| Offline inspection | Clearly mark local/pending state; prevent false sync/closure claim | Approved offline operating procedure |
| Evidence upload/save failure | Preserve unsaved work, show failure, reconcile before closure | Site retention and recovery policy |
| Effectiveness check fails | Reopen/re-escalate; do not close CAPA | Approved effectiveness criteria and reviewer |
| New ingredient/process change | Trigger scope/hazard/PRP review and controlled approval | Site change-control process |
| Audit criterion superseded mid-audit | Preserve audit snapshot and flag impact assessment | Controlled standard and effective-date policy |

## 3. Workflow acceptance requirements

- Creator, action owner, verifier and approver remain distinct.
- Finding cannot close on action-text completion alone.
- Product hold/release and market action decisions belong only to authorized site personnel.
- Site response times, escalation thresholds, critical limits and retention periods must be supplied by the site, not invented by the product.
- Audit snapshot preserves the source version and decision set used at that time.
- Offline and failure states must never imply that data has synchronized or evidence has been secured when this is not verified.

## 4. Whole-product impact

Operations and workflow design AFFECTED. Source versioning and audit snapshots AFFECTED. Data integrity, security and accessibility are dependent controls. Analytics/QA are NOT independently validated by this scenario review. No site visit, process drill or runtime execution occurred.

**Disposition:** Accept as scenario requirements only. C100-D06 remains OPEN; operations NOT READY.
