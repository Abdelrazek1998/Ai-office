# PM-01 — Planning Department Review of RA-01 Scope/NFR Addendum

**Date:** 2026-12-19  
**Task:** C01-01-PM-09  
**Department Manager:** PM-01  
**Status:** ACCEPT FOR BOARD DECISION — SCOPE RECOMMENDATION

## 1. Employee review

RA-01 delivered J-08 to J-11 scope recommendations, NFR-001..010 traceability and candidate FR-019..021. PM-01 verified that the proposal distinguishes existing source from target capability and preserves the zero-cost, privacy and no-unlicensed-standard-content constraints.

**Manager decision:** ACCEPT FOR BOARD DECISION. The proposal is not yet a final product-scope authorization.

## 2. PM-01 recommendation

| Journey | Planning recommendation | Reason |
|---|---|---|
| J-08 Role ownership/admin | Keep role attribution and conflict visibility in current local-first scope; authenticated multi-user identity and permissions remain out of current release scope | Current app has no auth/RBAC and no approved secure zero-cost backend. Do not misrepresent text fields as access control. |
| J-09 Source edition lifecycle | Include manual controlled source register and supersession/impact workflow in target product | Standard edition/version control is necessary to prevent stale or untraceable audit criteria. Source access/licensing and competence gates remain mandatory. |
| J-10 Retention/export/clear | Include as P0 core user-control/data-integrity capability | A local-first product must let users export, retain and clear data safely and verify the outcome. Existing backup alone does not cover lifecycle/clear. |
| J-11 First-run help/recovery | Include as P1 core usability/reliability capability | Users need clear setup guidance and safe recovery from import/save/offline errors without paid telemetry/support services. |

## 3. Requirement treatment

- **FR-019 (P1):** accept as a proposed requirement for controlled source edition register, review, supersession and impact assessment.
- **FR-020 (P0):** accept as a proposed requirement for user-controlled retention/export/clear and verification; align with FR-011 without duplicating backup acceptance.
- **FR-021 (P1):** accept as a proposed requirement for first-run help and local error/recovery guidance.
- **FR-015/J-08:** maintain local attribution only; authenticated multi-user remains explicitly out of scope for current release unless future architecture passes zero-cost/security review.
- **NFR-001..010:** accept the detailed mapping for planning, but test IDs remain planned and unexecuted.

## 4. Planning department findings

1. The whole-product matrix should add FR-019..021 as proposed requirements and show each linked journey, route, owner and test ID.
2. NFR mapping should remain individually traceable; no generic "all journeys" mapping may replace concrete route/test evidence.
3. J-09 source governance must not imply automated source ingestion or permission to store copyrighted standard text.
4. J-10 deletion must include confirmation, scope preview, backup implications and post-action readback; no silent deletion.
5. J-11 diagnostics must exclude evidence text, customer identifiers, secrets and full database dumps.
6. PM-01 will integrate the updated matrix after PDD/DSA/AS/QA/OP returns.

## 5. PM-01 disposition

**ACCEPT FOR BOARD DECISION.** Planning recommendation is J-09 P1, J-10 P0, J-11 P1, with J-08 authenticated multi-user excluded from current release. No implementation authorization. Return to OP-01 and independent inspectors, then Board/GM-01.
